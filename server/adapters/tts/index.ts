import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { escapeXml } from '../../lib/security.ts';
import {
  buildGeminiDarijaStyleInstruction,
  ELEVENLABS_DARIJA_CONTEXT_ANCHOR,
  hasArabicScript,
  prepareDarijaForEdgeTts,
  prepareDarijaForElevenLabs,
  prepareDarijaForGeminiTts,
  prepareDarijaForTts,
} from '../../lib/darijaTtsNormalizer.ts';
import {
  ensureOthmaneClonedVoiceId,
  getOthmaneReferenceAudioPath,
  getOthmaneVoiceStatus,
  matchOthmaneStudioClip,
  OTHMANE_STUDIO_CLIPS,
} from './othmaneVoice.ts';
import {
  cloneSpeechToOthmaneVoice,
  ensureNeuralClonerReady,
  getCachedJamalVoiceprint,
  getNeuralClonerStatus,
} from './neuralVoiceCloner.ts';
import {
  DEFAULT_FASIHTTS_SAMI_VOICE_ID,
  fetchFasihUsage,
  getFasihStatus,
  getFasihVoiceId,
  getLastFasihError,
  isFasihAvailable,
  isFasihConfigured,
  synthesizeWithFasihSami,
} from './fasihVoice.ts';
import {
  getStaticSamiLibraryStats,
  hasStaticSamiAudio,
  lookupStaticSamiAudio,
  saveStaticSamiAudio,
} from './samiLibrary.ts';
import type {
  MoroccanVoiceId,
  ProviderAvailability,
  TtsLanguage,
  TtsProviderId,
  TtsResult,
} from '../../../src/shared/types.ts';

export {
  DEFAULT_FASIHTTS_SAMI_VOICE_ID,
  ensureNeuralClonerReady,
  ensureOthmaneClonedVoiceId,
  fetchFasihUsage,
  getFasihStatus,
  getFasihVoiceId,
  getLastFasihError,
  getNeuralClonerStatus,
  getOthmaneReferenceAudioPath,
  getOthmaneVoiceStatus,
  getStaticSamiLibraryStats,
  hasStaticSamiAudio,
  lookupStaticSamiAudio,
  matchOthmaneStudioClip,
  OTHMANE_STUDIO_CLIPS,
  saveStaticSamiAudio,
};

export interface TtsSynthesizeInput {
  textArabic: string;
  voiceId: MoroccanVoiceId;
  slow?: boolean;
  language?: TtsLanguage;
}

export interface TtsAdapter {
  id: TtsProviderId;
  label: string;
  modelOrLocale: string;
  isConfigured(): boolean;
  synthesize(input: TtsSynthesizeInput): Promise<TtsResult>;
}

const VOICE_LABELS: Record<MoroccanVoiceId, string> = {
  'fasihtts-sami': 'Sami (Darija) · Principale',
  'othmane-official': 'Othmane · Voix clonée Darivox',
  'ar-MA-JamalNeural': 'Jamal (homme · ar-MA)',
  'ar-MA-MounaNeural': 'Mouna (femme · ar-MA)',
  'gemini-asad': 'Asad · Gemini TTS (Casablanca · Charon)',
  'gemini-salma': 'Salma · Gemini TTS (Rabat · Kore)',
  'elevenlabs-rachel': 'Rachel · ElevenLabs (21m00Tcm4TlvDq8ikWAM)',
};

const MULTILINGUAL_NEURAL_VOICES: Record<
  Exclude<TtsLanguage, 'ar-MA'>,
  { male: string; female: string; xmlLang: string; googleLang: string; label: string }
> = {
  fr: {
    male: 'fr-FR-HenriNeural',
    female: 'fr-FR-DeniseNeural',
    xmlLang: 'fr-FR',
    googleLang: 'fr',
    label: 'Français',
  },
  en: {
    male: 'en-US-AndrewNeural',
    female: 'en-US-AvaNeural',
    xmlLang: 'en-US',
    googleLang: 'en',
    label: 'English',
  },
  es: {
    male: 'es-ES-AlvaroNeural',
    female: 'es-ES-ElviraNeural',
    xmlLang: 'es-ES',
    googleLang: 'es',
    label: 'Español',
  },
  it: {
    male: 'it-IT-DiegoNeural',
    female: 'it-IT-ElsaNeural',
    xmlLang: 'it-IT',
    googleLang: 'it',
    label: 'Italiano',
  },
  de: {
    male: 'de-DE-ConradNeural',
    female: 'de-DE-KatjaNeural',
    xmlLang: 'de-DE',
    googleLang: 'de',
    label: 'Deutsch',
  },
  nl: {
    male: 'nl-NL-MaartenNeural',
    female: 'nl-NL-ColetteNeural',
    xmlLang: 'nl-NL',
    googleLang: 'nl',
    label: 'Nederlands',
  },
};

export const OFFICIAL_ELEVENLABS_VOICE_ID = '21m00Tcm4TlvDq8ikWAM';
const SAFE_REGION_RE = /^[a-z0-9-]{2,32}$/i;
const SAFE_ELEVENLABS_VOICE_ID_RE = /^[A-Za-z0-9]{10,64}$/;
const SAFE_ELEVENLABS_MODEL_RE = /^[a-z0-9_.-]{4,48}$/i;
const MAX_TTS_CACHE_ENTRIES = 800;
const DISK_CACHE_DIR = path.join(os.tmpdir(), 'darivox-cache', 'tts-v15-fasihtts-sami');
const MIN_VALID_AUDIO_BYTES = 400;

const ttsCache = new Map<string, TtsResult>();
const inflightServerTts = new Map<string, Promise<TtsResult>>();

// Cooldown fin par modèle pour éviter qu'un 429 sur un modèle ne bloque un autre modèle Gemini TTS
let elevenLabsCooldownUntilMs = 0;
let lastElevenLabsError: string | null = null;
const geminiModelCooldownUntilMs: Record<string, number> = {};
let lastGeminiTtsError: string | null = null;

export const GEMINI_DARIJA_TTS_CONFIG = {
  officialProvider: 'gemini' as const,
  primaryModel: 'gemini-3.8-flash-lite-tts' as const,
  fallbackModel: 'gemini-3.8-flash-tts' as const,
  models: ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'] as const,
  defaultVoiceId: 'gemini-asad' as MoroccanVoiceId,
  voices: {
    'gemini-asad': { prebuiltVoice: 'Charon' as const, gender: 'male' as const, label: 'Asad · Gemini TTS (Casa)' },
    'gemini-salma': { prebuiltVoice: 'Kore' as const, gender: 'female' as const, label: 'Salma · Gemini TTS (Rabat)' },
  },
} as const;

function hasAnyAvailableGeminiTtsModel(): boolean {
  const now = Date.now();
  return GEMINI_DARIJA_TTS_CONFIG.models.some((m) => now >= (geminiModelCooldownUntilMs[m] ?? 0));
}

export function getOfficialElevenLabsVoiceId(): string {
  const custom = process.env.ELEVENLABS_VOICE_ID?.trim();
  if (custom && SAFE_ELEVENLABS_VOICE_ID_RE.test(custom)) {
    return custom;
  }
  return OFFICIAL_ELEVENLABS_VOICE_ID;
}

export function getLastElevenLabsError(): string | null {
  return lastElevenLabsError;
}

export function getLastGeminiTtsError(): string | null {
  return lastGeminiTtsError;
}

function ensureDiskCacheDir(): void {
  try {
    if (!fs.existsSync(DISK_CACHE_DIR)) {
      fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
    }
  } catch {
    // Ignore si lecture seule
  }
}

function getDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return path.join(DISK_CACHE_DIR, `${hash}.json`);
}

function getCachedTts(key: string): TtsResult | null {
  const existing = ttsCache.get(key);
  if (existing) {
    ttsCache.delete(key);
    ttsCache.set(key, existing);
    return {
      ...existing,
      latencyMs: 0,
      estimatedCostUsd: 0,
      cached: true,
    };
  }

  try {
    const filePath = getDiskCachePath(key);
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as TtsResult;
      if (parsed && typeof parsed.audioBase64 === 'string' && parsed.audioBase64.length > 500) {
        ttsCache.set(key, parsed);
        return {
          ...parsed,
          latencyMs: 0,
          estimatedCostUsd: 0,
          cached: true,
        };
      }
    }
  } catch {
    // Cache corrompu : on regénère proprement
  }
  return null;
}

function setCachedTts(key: string, value: TtsResult): void {
  if (!value.audioBase64 || value.audioBase64.length < 500) return;

  if (ttsCache.size >= MAX_TTS_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);

  try {
    ensureDiskCacheDir();
    fs.writeFileSync(getDiskCachePath(key), JSON.stringify(value), 'utf8');
  } catch {
    // Ignore si impossible d'écrire sur disque
  }
}

function wrapPcm24kMonoToWav(pcm: Buffer): Buffer {
  const sampleRate = 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function normalizeGeminiAudioBuffer(
  buf: Buffer,
  rawMimeType: string
): { buf: Buffer; mimeType: string } {
  const lower = rawMimeType.toLowerCase();
  const hasRiffHeader = buf.length > 44 && buf.subarray(0, 4).toString('ascii') === 'RIFF';
  if (hasRiffHeader) {
    return { buf, mimeType: 'audio/wav' };
  }
  if (lower.includes('l16') || lower.includes('pcm') || lower.includes('wav')) {
    return { buf: wrapPcm24kMonoToWav(buf), mimeType: 'audio/wav' };
  }
  return { buf, mimeType: rawMimeType || 'audio/wav' };
}

export function validateAudioBuffer(buf: Buffer, mimeType: string): boolean {
  if (!buf || buf.length < MIN_VALID_AUDIO_BYTES) return false;
  if (mimeType.includes('wav')) {
    // Vérifie l'en-tête RIFF WAVE si WAV
    return buf.length > 44 && buf.subarray(0, 4).toString('ascii') === 'RIFF';
  }
  return true;
}

export function prepareTextForLanguageTts(rawText: string, language: TtsLanguage): string {
  if (language === 'ar-MA') {
    return prepareDarijaForTts(rawText);
  }
  return rawText
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    .replace(/[«»"“”()[\]{}*_~`]/g, ' ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/[—–]+/g, ', ')
    .replace(/!+/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

function isFemaleVoiceId(voiceId: MoroccanVoiceId): boolean {
  return voiceId === 'gemini-salma' || voiceId === 'ar-MA-MounaNeural' || voiceId === 'elevenlabs-rachel';
}

function resolveNeuralVoiceForLanguage(
  language: TtsLanguage,
  voiceId: MoroccanVoiceId
): { voiceName: string; xmlLang: string; voiceLabel: string } {
  const female = isFemaleVoiceId(voiceId);
  if (language === 'ar-MA') {
    const neuralVoice = female ? 'ar-MA-MounaNeural' : 'ar-MA-JamalNeural';
    return {
      voiceName: neuralVoice,
      xmlLang: 'ar-MA',
      voiceLabel: VOICE_LABELS[neuralVoice],
    };
  }
  const meta = MULTILINGUAL_NEURAL_VOICES[language];
  const voiceName = female ? meta.female : meta.male;
  return {
    voiceName,
    xmlLang: meta.xmlLang,
    voiceLabel: `${meta.label} (${voiceName})`,
  };
}

function getAzureRegion(): string {
  const raw = (process.env.AZURE_SPEECH_REGION || 'francecentral').trim();
  if (!SAFE_REGION_RE.test(raw)) {
    throw new Error('AZURE_SPEECH_REGION invalide.');
  }
  return raw;
}

let sharedTtsGeminiClient: GoogleGenAI | null = null;
let sharedTtsGeminiKey: string | null = null;
function getGeminiTtsClient(): GoogleGenAI {
  const key = process.env.GEMINI_API_KEY?.trim() || '';
  if (!sharedTtsGeminiClient || sharedTtsGeminiKey !== key) {
    sharedTtsGeminiKey = key;
    sharedTtsGeminiClient = new GoogleGenAI({
      apiKey: key,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return sharedTtsGeminiClient;
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timeout (${ms}ms)`)), ms);
    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// ============================================================================
// 0. ElevenLabs TTS — Voix officielle Rachel (21m00Tcm4TlvDq8ikWAM) en darija
//    Fine-tuned sur eleven_multilingual_v2 + réglages officiels Rachel
//    Clé API strictement côté serveur (process.env.ELEVENLABS_API_KEY)
// ============================================================================
export const ELEVENLABS_RACHEL_PROFILE = {
  voice_id: OFFICIAL_ELEVENLABS_VOICE_ID,
  name: 'Rachel',
  category: 'professional',
  primary_model: 'eleven_multilingual_v2',
  high_quality_base_model_ids: [
    'eleven_multilingual_v2',
    'eleven_flash_v2_5',
    'eleven_turbo_v2_5',
  ] as const,
  settings: {
    stability: 1,
    use_speaker_boost: true,
    similarity_boost: 1,
    style: 0,
    speed: 1,
  },
} as const;

function resolveElevenLabsLanguageCode(language: TtsLanguage): string {
  return language === 'ar-MA' ? 'ar' : language;
}

async function callElevenLabsModel(params: {
  apiKey: string;
  officialVoiceId: string;
  modelId: string;
  text: string;
  language: TtsLanguage;
  slow: boolean;
}): Promise<Buffer> {
  const { apiKey, officialVoiceId, modelId, text, language, slow } = params;
  const supportsLanguageCode =
    modelId.includes('v2_5') || modelId.toLowerCase().includes('v3');
  const speed = slow ? 0.82 : ELEVENLABS_RACHEL_PROFILE.settings.speed;

  const body: Record<string, unknown> = {
    text,
    model_id: modelId,
    ...(supportsLanguageCode ? { language_code: resolveElevenLabsLanguageCode(language) } : {}),
    ...(modelId === 'eleven_multilingual_v2' && language === 'ar-MA'
      ? { previous_text: ELEVENLABS_DARIJA_CONTEXT_ANCHOR }
      : {}),
    voice_settings: {
      stability: ELEVENLABS_RACHEL_PROFILE.settings.stability,
      similarity_boost: ELEVENLABS_RACHEL_PROFILE.settings.similarity_boost,
      style: ELEVENLABS_RACHEL_PROFILE.settings.style,
      use_speaker_boost: ELEVENLABS_RACHEL_PROFILE.settings.use_speaker_boost,
      speed,
    },
  };

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(officialVoiceId)}?output_format=mp3_44100_128`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(
      `ElevenLabs HTTP ${res.status}${detail ? ` : ${detail.slice(0, 160)}` : ''}`
    );
  }

  const buf = Buffer.from(await res.arrayBuffer());
  if (!validateAudioBuffer(buf, 'audio/mpeg')) {
    throw new Error('Flux audio ElevenLabs vide ou invalide.');
  }
  return buf;
}

export const elevenLabsTtsAdapter: TtsAdapter = {
  id: 'elevenlabs',
  label: `ElevenLabs · Rachel (${OFFICIAL_ELEVENLABS_VOICE_ID})`,
  modelOrLocale: `eleven_multilingual_v2 · Rachel (${OFFICIAL_ELEVENLABS_VOICE_ID})`,
  isConfigured() {
    return Boolean(process.env.ELEVENLABS_API_KEY?.trim());
  },
  async synthesize({ textArabic, voiceId, slow = false, language = 'ar-MA' }) {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (!apiKey) {
      throw new Error('ELEVENLABS_API_KEY absente côté serveur.');
    }
    if (Date.now() < elevenLabsCooldownUntilMs) {
      throw new Error('ElevenLabs TTS en pause temporaire suite à une erreur de quota ou de clé.');
    }

    const preparedText =
      language === 'ar-MA'
        ? prepareDarijaForElevenLabs(textArabic)
        : prepareTextForLanguageTts(textArabic, language);
    if (!preparedText) {
      throw new Error('Texte vide après normalisation.');
    }

    const officialVoiceId = getOfficialElevenLabsVoiceId();
    const envModel = process.env.ELEVENLABS_MODEL_ID?.trim();
    const candidateModels: string[] = [];
    if (envModel && SAFE_ELEVENLABS_MODEL_RE.test(envModel)) {
      candidateModels.push(envModel);
    }
    for (const fallbackModel of ELEVENLABS_RACHEL_PROFILE.high_quality_base_model_ids) {
      if (!candidateModels.includes(fallbackModel)) {
        candidateModels.push(fallbackModel);
      }
    }

    const start = performance.now();
    let lastErr: unknown = null;
    for (const modelId of candidateModels) {
      try {
        const buf = await callElevenLabsModel({
          apiKey,
          officialVoiceId,
          modelId,
          text: preparedText,
          language,
          slow,
        });
        lastElevenLabsError = null;
        const latencyMs = Math.round(performance.now() - start);
        return {
          providerId: 'elevenlabs',
          providerLabel: 'ElevenLabs · Rachel (Darija)',
          model: `${modelId} · ${officialVoiceId}`,
          voiceId,
          voiceLabel: `Rachel · ElevenLabs (${officialVoiceId})`,
          sentText: preparedText,
          audioBase64: buf.toString('base64'),
          mimeType: 'audio/mpeg',
          latencyMs,
          characterCount: preparedText.length,
          estimatedCostUsd: estimateTtsCostUsd('elevenlabs', preparedText.length),
          isDemo: false,
          cached: false,
        };
      } catch (err) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : String(err);
        lastElevenLabsError = `${modelId}: ${msg.slice(0, 200)}`;
        if (
          msg.includes('HTTP 401') ||
          msg.includes('HTTP 402') ||
          msg.includes('HTTP 429') ||
          msg.includes('quota_exceeded')
        ) {
          elevenLabsCooldownUntilMs = Date.now() + 5 * 60 * 1000;
          break;
        }
      }
    }

    throw lastErr instanceof Error ? lastErr : new Error('ElevenLabs TTS indisponible.');
  },
};

// ============================================================================
// 000. FasihTTS — Voix principale Sami (ar-ma-sami-male-2) en darija marocaine HD
//      Clé API strictement côté serveur (process.env.FASIHTTS_API_KEY)
// ============================================================================
export const fasihTtsAdapter: TtsAdapter = {
  id: 'fasihtts',
  label: 'FasihTTS · Sami (Moroccan Darija HD)',
  modelOrLocale: 'fasihtts-hd · ar-ma-sami-male-2 (Darija ar-MA)',
  isConfigured() {
    return isFasihConfigured();
  },
  async synthesize({ textArabic, slow = false, language = 'ar-MA' }) {
    return synthesizeWithFasihSami({
      textArabic,
      slow,
      language,
    });
  },
};

// ============================================================================
// 00. Voix officielle d'Othmane (clips studio réels + clonage neuronal local OpenVoice v2)
// ============================================================================
export const othmaneOfficialTtsAdapter: TtsAdapter = {
  id: 'othmane',
  label: 'Othmane · Voix officielle clonée (OpenVoice v2)',
  modelOrLocale: 'studio-clips (12 phrases) + OpenVoice v2 ONNX neural clone (ar-MA)',
  isConfigured() {
    return Boolean(getOthmaneReferenceAudioPath());
  },
  async synthesize({ textArabic, voiceId, slow = false, language = 'ar-MA' }) {
    // 1) Pour les 12 mots/phrases de son enregistrement studio, lecture 100% directe de sa vraie voix
    if (language === 'ar-MA' && !isFemaleVoiceId(voiceId)) {
      const studioHit = matchOthmaneStudioClip(textArabic, slow);
      if (studioHit) {
        return studioHit;
      }
    }

    const referenceAudioPath = getOthmaneReferenceAudioPath();
    if (!referenceAudioPath) {
      throw new Error('Fichier audio de référence Othmane introuvable.');
    }

    const normalized = prepareTextForLanguageTts(textArabic, language);
    if (!normalized) {
      throw new Error('Texte vide après normalisation.');
    }

    const start = performance.now();

    // 2) Optionnel : si ELEVENLABS_OTHMANE_VOICE_ID est explicitement configuré avec une clé valide, on l'autorise
    const explicitEnvVoiceId = process.env.ELEVENLABS_OTHMANE_VOICE_ID?.trim();
    const elevenApiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (
      explicitEnvVoiceId &&
      elevenApiKey &&
      Date.now() >= elevenLabsCooldownUntilMs &&
      SAFE_ELEVENLABS_VOICE_ID_RE.test(explicitEnvVoiceId)
    ) {
      try {
        const preparedEleven =
          language === 'ar-MA' ? prepareDarijaForElevenLabs(textArabic) : normalized;
        const buf = await callElevenLabsModel({
          apiKey: elevenApiKey,
          officialVoiceId: explicitEnvVoiceId,
          modelId: 'eleven_multilingual_v2',
          text: preparedEleven,
          language,
          slow,
        });
        return {
          providerId: 'othmane',
          providerLabel: 'Othmane · Voix officielle clonée (ElevenLabs)',
          model: `eleven_multilingual_v2 · ${explicitEnvVoiceId}`,
          voiceId: 'othmane-official',
          voiceLabel: 'Othmane · Voix officielle',
          sentText: preparedEleven,
          audioBase64: buf.toString('base64'),
          mimeType: 'audio/mpeg',
          latencyMs: Math.round(performance.now() - start),
          characterCount: preparedEleven.length,
          estimatedCostUsd: estimateTtsCostUsd('othmane', preparedEleven.length),
          isDemo: false,
          cached: false,
        };
      } catch {
        // Reprise immédiate sur notre clonage neuronal local OpenVoice v2
      }
    }

    // 3) Clonage neuronal local 100% autonome (OpenVoice v2 ONNX) :
    //    Base marocaine native (ar-MA-JamalNeural accordée au registre 128 Hz d'Othmane)
    //    -> conversion de timbre neuronal vers l'empreinte vocale 256-dim d'Othmane.
    const { voiceName } = resolveNeuralVoiceForLanguage(language, 'ar-MA-JamalNeural');
    const pitchTune = language === 'ar-MA' ? '-4Hz' : '+0Hz';

    const edgeText = language === 'ar-MA' ? prepareDarijaForEdgeTts(textArabic) : normalized;
    let baseMp3: Buffer;
    try {
      baseMp3 = await synthesizeEdgeOnce(edgeText, voiceName, slow, pitchTune);
    } catch {
      baseMp3 = await synthesizeEdgeOnce(edgeText, voiceName, slow, pitchTune);
    }

    const cloned = await cloneSpeechToOthmaneVoice({
      sourceAudioBuffer: baseMp3,
      referenceAudioPath,
      baseSpeakerEmbedding: language === 'ar-MA' ? getCachedJamalVoiceprint() : null,
    });

    return {
      providerId: 'othmane',
      providerLabel: 'Othmane · Voix officielle clonée (OpenVoice v2)',
      model: `${cloned.modelName} · ${voiceName} -> othmane`,
      voiceId: 'othmane-official',
      voiceLabel: 'Othmane · Voix officielle',
      sentText: normalized,
      audioBase64: cloned.mp3Buffer.toString('base64'),
      mimeType: 'audio/mpeg',
      latencyMs: Math.round(performance.now() - start),
      characterCount: normalized.length,
      estimatedCostUsd: 0,
      isDemo: false,
      cached: false,
    };
  },
};

// ============================================================================
// 1. Azure Speech Neural TTS officiel (si AZURE_SPEECH_KEY configurée)
// ============================================================================
export const azureTtsAdapter: TtsAdapter = {
  id: 'azure',
  label: 'Azure Speech TTS (ar-MA)',
  modelOrLocale: 'ar-MA-MounaNeural · ar-MA-JamalNeural',
  isConfigured() {
    return Boolean(process.env.AZURE_SPEECH_KEY?.trim());
  },
  async synthesize({ textArabic, voiceId, slow, language = 'ar-MA' }) {
    const key = process.env.AZURE_SPEECH_KEY?.trim();
    if (!key) {
      throw new Error('AZURE_SPEECH_KEY absente côté serveur.');
    }
    const normalized = prepareTextForLanguageTts(textArabic, language);
    if (!normalized) {
      throw new Error('Texte vide après normalisation.');
    }
    const region = getAzureRegion();
    const rate = slow ? '-18%' : '0%';
    const safeText = escapeXml(normalized);
    const { voiceName, xmlLang, voiceLabel } = resolveNeuralVoiceForLanguage(language, voiceId);

    const ssml = `<speak version="1.0" xml:lang="${xmlLang}"><voice xml:lang="${xmlLang}" name="${voiceName}"><prosody rate="${rate}">${safeText}</prosody></voice></speak>`;

    const start = performance.now();
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'HderBetaLab/1.0',
      },
      body: ssml,
      signal: AbortSignal.timeout(12000),
    });

    const latencyMs = Math.round(performance.now() - start);
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(
        `Azure Speech TTS a renvoyé HTTP ${res.status}${detail ? ` : ${detail.slice(0, 160)}` : ''}`
      );
    }

    const buf = Buffer.from(await res.arrayBuffer());
    if (!validateAudioBuffer(buf, 'audio/mpeg')) {
      throw new Error('Flux audio Azure vide ou corrompu.');
    }
    const audioBase64 = buf.toString('base64');
    const characterCount = normalized.length;
    const estimatedCostUsd = Number(((characterCount / 1_000_000) * 15).toFixed(6));

    return {
      providerId: 'azure',
      providerLabel: 'Azure Speech TTS (ar-MA)',
      model: voiceName,
      voiceId,
      voiceLabel,
      sentText: normalized,
      audioBase64,
      mimeType: 'audio/mpeg',
      latencyMs,
      characterCount,
      estimatedCostUsd,
      isDemo: false,
      cached: false,
    };
  },
};

// ============================================================================
// 2. Microsoft Edge Neural TTS natif (ar-MA-JamalNeural / ar-MA-MounaNeural + 6 langues)
//    Voix neuronales marocaines natives SANS plafond de 10 req/jour !
// ============================================================================
async function synthesizeEdgeOnce(
  normalized: string,
  voiceName: string,
  slow: boolean,
  pitch = '+0Hz'
): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  await withTimeout(
    tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3),
    5500,
    'Edge TTS handshake'
  );
  // Prosodie native pure (sans distorsion artificielle)
  const rate = slow ? '-18%' : '0%';

  const { audioStream } = tts.toStream(normalized, { rate, pitch });
  const chunks: Buffer[] = [];
  await withTimeout(
    (async () => {
      for await (const chunk of audioStream) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
    })(),
    7000,
    'Edge TTS stream'
  );
  try {
    tts.close();
  } catch {
    // Ignore close error
  }
  const buf = Buffer.concat(chunks);
  if (!validateAudioBuffer(buf, 'audio/mpeg')) {
    throw new Error('Flux audio Edge Neural vide.');
  }
  return buf;
}

export const edgeTtsAdapter: TtsAdapter = {
  id: 'edge',
  label: 'Voix officielle marocaine (ar-MA Darija)',
  modelOrLocale: 'ar-MA-JamalNeural · ar-MA-MounaNeural (vocalisation darija)',
  isConfigured() {
    return true;
  },
  async synthesize({ textArabic, voiceId, slow = false, language = 'ar-MA' }) {
    const normalized = prepareTextForLanguageTts(textArabic, language);
    if (!normalized) {
      throw new Error('Texte vide après normalisation.');
    }
    const { voiceName, voiceLabel } = resolveNeuralVoiceForLanguage(language, voiceId);
    const start = performance.now();

    const edgeText = language === 'ar-MA' ? prepareDarijaForEdgeTts(textArabic) : normalized;
    let buf: Buffer;
    try {
      buf = await synthesizeEdgeOnce(edgeText, voiceName, slow);
    } catch {
      // Une tentative de reprise propre si le socket Edge a coupé
      buf = await synthesizeEdgeOnce(edgeText, voiceName, slow);
    }

    const latencyMs = Math.round(performance.now() - start);
    return {
      providerId: 'edge',
      providerLabel: 'Voix neuronale marocaine (Darija ar-MA)',
      model: voiceName,
      voiceId,
      voiceLabel,
      sentText: normalized,
      audioBase64: buf.toString('base64'),
      mimeType: 'audio/mpeg',
      latencyMs,
      characterCount: normalized.length,
      estimatedCostUsd: 0,
      isDemo: false,
      cached: false,
    };
  },
};

// ============================================================================
// 3. Gemini 3.8 TTS (Voice Design ar-MA + multilingue, protégé contre les 429)
// ============================================================================
async function callGeminiTtsModel(
  model: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts',
  normalizedText: string,
  prebuiltVoice: 'Kore' | 'Charon',
  styleInstruction: string
): Promise<{ audioBase64: string; mimeType: string }> {
  const ttsAi = getGeminiTtsClient();
  const response = await withTimeout(
    ttsAi.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: normalizedText,
              speechMetadata: {
                style: styleInstruction,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: prebuiltVoice },
          },
        },
      },
    }),
    12000,
    `Gemini TTS (${model})`
  );

  const inline = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  const rawAudioBase64 = inline?.data ?? null;
  const rawMimeType = inline?.mimeType || 'audio/wav';
  if (!rawAudioBase64) {
    throw new Error(`Le modèle ${model} n’a renvoyé aucun flux audio.`);
  }
  const rawBuf = Buffer.from(rawAudioBase64, 'base64');
  const { buf, mimeType } = normalizeGeminiAudioBuffer(rawBuf, rawMimeType);
  if (!validateAudioBuffer(buf, mimeType)) {
    throw new Error(`Flux audio ${model} trop court ou invalide.`);
  }
  return { audioBase64: buf.toString('base64'), mimeType };
}

export const geminiTtsAdapter: TtsAdapter = {
  id: 'gemini',
  label: 'Gemini 3.8 TTS Officiel (Darija ar-MA)',
  modelOrLocale: 'gemini-3.8-flash-lite-tts · gemini-3.8-flash-tts (ar-MA Darija)',
  isConfigured() {
    return Boolean(process.env.GEMINI_API_KEY?.trim());
  },
  async synthesize({ textArabic, voiceId, slow = false, language = 'ar-MA' }) {
    if (!process.env.GEMINI_API_KEY?.trim()) {
      throw new Error('GEMINI_API_KEY absente côté serveur.');
    }

    const normalized =
      language === 'ar-MA'
        ? prepareDarijaForGeminiTts(textArabic)
        : prepareTextForLanguageTts(textArabic, language);
    if (!normalized) {
      throw new Error('Texte vide après normalisation.');
    }

    const female = isFemaleVoiceId(voiceId);
    const prebuiltVoice: 'Kore' | 'Charon' = female ? 'Kore' : 'Charon';
    const pace = slow
      ? 'Speak slowly and clearly for a language learner.'
      : 'Speak naturally at a relaxed conversational pace.';

    const styleInstruction =
      language === 'ar-MA'
        ? buildGeminiDarijaStyleInstruction({
            gender: female ? 'female' : 'male',
            slow,
          })
        : `Warm, clear native ${MULTILINGUAL_NEURAL_VOICES[language].label} speaker. ${pace}`;

    const now = Date.now();
    const candidateModels = GEMINI_DARIJA_TTS_CONFIG.models.filter(
      (model) => now >= (geminiModelCooldownUntilMs[model] ?? 0)
    );
    if (candidateModels.length === 0) {
      throw new Error('Quota Gemini TTS temporairement atteint, reprise automatique imminente.');
    }

    const start = performance.now();
    let lastErr: unknown = null;
    for (const model of candidateModels) {
      try {
        const payload = await callGeminiTtsModel(
          model,
          normalized,
          prebuiltVoice,
          styleInstruction
        );
        lastGeminiTtsError = null;
        const latencyMs = Math.round(performance.now() - start);
        return {
          providerId: 'gemini',
          providerLabel: 'Gemini 3.8 TTS Officiel (Darija ar-MA)',
          model,
          voiceId,
          voiceLabel: female
            ? 'Salma · Gemini TTS Darija (Kore)'
            : 'Asad · Gemini TTS Darija (Charon)',
          sentText: normalized,
          audioBase64: payload.audioBase64,
          mimeType: payload.mimeType,
          latencyMs,
          characterCount: normalized.length,
          estimatedCostUsd: Number(((normalized.length / 1_000_000) * 12).toFixed(6)),
          isDemo: false,
          cached: false,
        };
      } catch (err) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : String(err);
        lastGeminiTtsError = `${model}: ${msg.slice(0, 220)}`;
        if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('quota')) {
          // Pause courte uniquement sur CE modèle, pour laisser l'autre modèle Gemini TTS répondre
          geminiModelCooldownUntilMs[model] = Date.now() + 2 * 60 * 1000;
          continue;
        }
        if (msg.includes('403') || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
          geminiModelCooldownUntilMs[model] = Date.now() + 5 * 60 * 1000;
          continue;
        }
      }
    }
    throw lastErr instanceof Error ? lastErr : new Error('Gemini TTS indisponible.');
  },
};

// ============================================================================
// 4. Google Server TTS (filet de sécurité rapide < 250ms, zéro coupure audio)
// ============================================================================
function splitForGoogleTts(text: string, maxLen = 175): string[] {
  if (text.length <= maxLen) return [text];
  const chunks: string[] = [];
  let remaining = text;
  while (remaining.length > maxLen) {
    let splitIdx = remaining.lastIndexOf('،', maxLen);
    if (splitIdx < 40) splitIdx = remaining.lastIndexOf(',', maxLen);
    if (splitIdx < 40) splitIdx = remaining.lastIndexOf(' ', maxLen);
    if (splitIdx < 20) splitIdx = maxLen;
    chunks.push(remaining.slice(0, splitIdx + 1).trim());
    remaining = remaining.slice(splitIdx + 1).trim();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

export const googleFallbackTtsAdapter: TtsAdapter = {
  id: 'google',
  label: 'Synthèse vocale serveur (secours)',
  modelOrLocale: 'google-tts-mp3',
  isConfigured() {
    return true;
  },
  async synthesize({ textArabic, voiceId, slow = false, language = 'ar-MA' }) {
    const normalized = prepareTextForLanguageTts(textArabic, language);
    if (!normalized) {
      throw new Error('Texte vide après normalisation.');
    }
    const tl = language === 'ar-MA' ? 'ar' : MULTILINGUAL_NEURAL_VOICES[language].googleLang;
    const chunks = splitForGoogleTts(normalized);
    const buffers: Buffer[] = [];
    const start = performance.now();

    for (const chunk of chunks) {
      const url =
        `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}` +
        `${slow ? '&ttsspeed=0.5' : ''}&q=${encodeURIComponent(chunk)}`;
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; HderAudio/1.0)',
        },
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok) {
        throw new Error(`Google TTS fallback HTTP ${res.status}`);
      }
      const b = Buffer.from(await res.arrayBuffer());
      if (b.length > 100) {
        buffers.push(b);
      }
    }

    const combined = Buffer.concat(buffers);
    if (!validateAudioBuffer(combined, 'audio/mpeg')) {
      throw new Error('Flux audio de secours vide.');
    }

    return {
      providerId: 'google',
      providerLabel: 'Synthèse vocale serveur (secours)',
      model: `google-tts-${tl}`,
      voiceId,
      voiceLabel: language === 'ar-MA' ? 'Voix arabe serveur' : MULTILINGUAL_NEURAL_VOICES[language].label,
      sentText: normalized,
      audioBase64: combined.toString('base64'),
      mimeType: 'audio/mpeg',
      latencyMs: Math.round(performance.now() - start),
      characterCount: normalized.length,
      estimatedCostUsd: 0,
      isDemo: false,
      cached: false,
    };
  },
};

// 5. Mode démo (désactivé)
export const demoTtsAdapter: TtsAdapter = {
  id: 'demo',
  label: 'Mode démo (désactivé)',
  modelOrLocale: 'aucune synthèse locale',
  isConfigured() {
    return false;
  },
  async synthesize() {
    throw new Error('Le mode démo vocal est désactivé.');
  },
};

const TTS_REGISTRY: Record<TtsProviderId, TtsAdapter> = {
  fasihtts: fasihTtsAdapter,
  othmane: othmaneOfficialTtsAdapter,
  elevenlabs: elevenLabsTtsAdapter,
  azure: azureTtsAdapter,
  edge: edgeTtsAdapter,
  gemini: geminiTtsAdapter,
  google: googleFallbackTtsAdapter,
  demo: demoTtsAdapter,
};

export function getTtsAdapter(id: TtsProviderId): TtsAdapter {
  return TTS_REGISTRY[id];
}

/**
 * Sélectionne le meilleur fournisseur TTS réel disponible :
 * 1) FasihTTS · Sami (ar-ma-sami-male-2) dès que FASIHTTS_API_KEY est configurée
 * 2) Voix clonée d'Othmane (OpenVoice v2 local + clips studio)
 * 3) Gemini 3.8 TTS / Azure / Microsoft Edge Neural ar-MA (secours illimité)
 */
export function resolveBestRealTtsProvider():
  | 'fasihtts'
  | 'othmane'
  | 'gemini'
  | 'azure'
  | 'edge'
  | 'elevenlabs'
  | 'google' {
  if (isFasihAvailable()) {
    return 'fasihtts';
  }
  if (othmaneOfficialTtsAdapter.isConfigured()) {
    return 'othmane';
  }
  if (geminiTtsAdapter.isConfigured() && hasAnyAvailableGeminiTtsModel()) {
    return 'gemini';
  }
  if (azureTtsAdapter.isConfigured()) return 'azure';
  return 'edge';
}

/**
 * Synthèse vocale fiable avec cache RAM + disque + cascade automatique zéro-panne :
 * FasihTTS Sami (Darija HD) -> Othmane (studio + OpenVoice v2) -> Gemini 3.8 -> Azure -> Edge Neural ar-MA -> Google.
 */
export async function synthesizeCachedMoroccanTts(
  preferredProvider: TtsProviderId,
  input: TtsSynthesizeInput
): Promise<TtsResult> {
  const language: TtsLanguage = input.language ?? 'ar-MA';

  // 0) Bibliothèque statique permanente de Sami (0 appel API, 0 crédit FasihTTS)
  if (language === 'ar-MA' && input.voiceId !== 'othmane-official') {
    const staticSami = lookupStaticSamiAudio(input.textArabic);
    if (staticSami) {
      return staticSami;
    }
  }

  if (language === 'ar-MA' && input.voiceId === 'othmane-official') {
    const directStudio = matchOthmaneStudioClip(input.textArabic, Boolean(input.slow));
    if (directStudio) {
      return directStudio;
    }
  }

  const normalized = prepareTextForLanguageTts(input.textArabic, language);
  if (!normalized) {
    throw new Error('Texte vide à prononcer.');
  }
  const effectiveLang: TtsLanguage =
    language === 'ar-MA' && !hasArabicScript(normalized) ? 'fr' : language;

  const fasihReady =
    effectiveLang === 'ar-MA' && input.voiceId === 'fasihtts-sami' && isFasihAvailable();
  const geminiReady = geminiTtsAdapter.isConfigured() && hasAnyAvailableGeminiTtsModel();
  const elevenLabsReady =
    elevenLabsTtsAdapter.isConfigured() && Date.now() >= elevenLabsCooldownUntilMs;
  const othmaneCloneReady =
    (input.voiceId === 'othmane-official' || input.voiceId === 'fasihtts-sami') &&
    othmaneOfficialTtsAdapter.isConfigured();

  const cacheNamespace = fasihReady
    ? 'fasihtts-sami-v15'
    : othmaneCloneReady
      ? 'othmane-darija-v15'
      : geminiReady
        ? 'gemini-darija-v15'
        : 'arma-darija-v15';
  const cacheKey = `${cacheNamespace}|${effectiveLang}|${input.voiceId}|${input.slow ? 'slow' : 'normal'}|${normalized}`;
  const cached = getCachedTts(cacheKey);
  if (cached) {
    return cached;
  }

  const inflight = inflightServerTts.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const task = (async () => {
    const chain: TtsProviderId[] = [];
    if (fasihReady) {
      chain.push('fasihtts');
    } else if (input.voiceId === 'othmane-official' && othmaneCloneReady) {
      chain.push('othmane');
    } else if (preferredProvider === 'fasihtts' && effectiveLang === 'ar-MA' && isFasihAvailable()) {
      chain.push('fasihtts');
    } else if (preferredProvider === 'gemini' && geminiReady) {
      chain.push('gemini');
    } else if (preferredProvider === 'azure' && azureTtsAdapter.isConfigured()) {
      chain.push('azure');
    } else if (preferredProvider === 'edge') {
      chain.push('edge');
    } else if (preferredProvider === 'elevenlabs' && elevenLabsReady) {
      chain.push('elevenlabs');
    }

    const defaultOrder: TtsProviderId[] = ['fasihtts', 'othmane', 'gemini', 'azure', 'edge', 'google'];

    for (const candidate of defaultOrder) {
      if (chain.includes(candidate)) continue;
      if (candidate === 'fasihtts' && !fasihReady) continue;
      if (candidate === 'othmane' && !othmaneCloneReady) continue;
      if (candidate === 'gemini' && !geminiReady) continue;
      if (candidate === 'azure' && !azureTtsAdapter.isConfigured()) continue;
      chain.push(candidate);
    }

    const errors: string[] = [];
    for (const pid of chain) {
      try {
        const result = await TTS_REGISTRY[pid].synthesize({
          ...input,
          // Pour FasihTTS Sami, on génère toujours un master à vitesse normale (le mode lent ralentit à 0.78x côté client)
          // afin de ne jamais consommer 2 crédits pour un même mot/phrase.
          slow: pid === 'fasihtts' ? false : input.slow,
          textArabic: pid === 'othmane' || pid === 'fasihtts' ? input.textArabic : normalized,
          language: effectiveLang,
        });
        // Ne jamais empoisonner le cache disque FasihTTS Sami avec une voix de secours lors d'un 429 temporaire
        const isFallbackUnderFasihKey = fasihReady && result.providerId !== 'fasihtts';
        if (!isFallbackUnderFasihKey) {
          setCachedTts(cacheKey, result);
        }
        // Archive automatiquement chaque MP3 Sami généré dans public/assets/audio/sami/ pour 0 crédit à vie
        if (
          result.providerId === 'fasihtts' &&
          effectiveLang === 'ar-MA' &&
          result.mimeType === 'audio/mpeg' &&
          result.audioBase64
        ) {
          saveStaticSamiAudio(input.textArabic, Buffer.from(result.audioBase64, 'base64'));
        }
        return result;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`${pid}: ${msg.slice(0, 120)}`);
        console.warn(`[TTS cascade] ${pid} failed -> trying next:`, msg.slice(0, 140));
      }
    }

    throw new Error(`Synthèse vocale momentanément indisponible (${errors.join(' | ')}).`);
  })();

  inflightServerTts.set(cacheKey, task);
  try {
    return await task;
  } finally {
    inflightServerTts.delete(cacheKey);
  }
}

export function listTtsAvailability(): ProviderAvailability[] {
  return (['fasihtts', 'othmane', 'gemini', 'edge', 'azure', 'elevenlabs'] as TtsProviderId[]).map((id) => {
    const adapter = TTS_REGISTRY[id];
    return {
      id: adapter.id,
      label: adapter.label,
      configured: adapter.isConfigured(),
      modelOrLocale: adapter.modelOrLocale,
    };
  });
}

export function estimateTtsCostUsd(providerId: TtsProviderId, charCount: number): number {
  if (providerId === 'fasihtts') {
    return Number(((charCount / 1_000_000) * 30).toFixed(6));
  }
  if (providerId === 'othmane') {
    return 0;
  }
  if (providerId === 'elevenlabs') {
    return Number(((charCount / 1_000_000) * 180).toFixed(6));
  }
  if (providerId === 'azure') return Number(((charCount / 1_000_000) * 15).toFixed(6));
  if (providerId === 'gemini') return Number(((charCount / 1_000_000) * 12).toFixed(6));
  return 0;
}
