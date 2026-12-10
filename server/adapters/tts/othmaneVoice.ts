import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { TtsResult } from '../../../src/shared/types.ts';
import { getNeuralClonerStatus } from './neuralVoiceCloner.ts';

export const OTHMANE_VOICE_DIR = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'audio',
  'othmane'
);

export const OTHMANE_REFERENCE_AUDIO_PATH = path.join(OTHMANE_VOICE_DIR, 'reference_voice.mp3');
export const OTHMANE_ORIGINAL_SAMPLE_PATH = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'aistudio',
  'Nouvel_enregistrement_147_1f91cb7e.m4a'
);

const CLONE_STATE_PATH = path.join(os.tmpdir(), 'darivox-cache', 'othmane-cloned-voice.json');
const SAFE_VOICE_ID_RE = /^[A-Za-z0-9]{10,64}$/;

interface OthmaneClipEntry {
  id: string;
  label: string;
  variants: string[];
}

export const OTHMANE_STUDIO_CLIPS: readonly OthmaneClipEntry[] = [
  {
    id: 'salam',
    label: 'السلام',
    variants: ['السلام', 'سلام'],
  },
  {
    id: 'labas',
    label: 'لاباس',
    variants: ['لاباس'],
  },
  {
    id: 'kidayr',
    label: 'كيداير',
    variants: ['كيداير', 'كي داير', 'كيف داير', 'كيف حالك'],
  },
  {
    id: 'bghit_nakol',
    label: 'بغيت ناكل',
    variants: ['بغيت ناكل'],
  },
  {
    id: 'bghit_n3as',
    label: 'بغيت نعس',
    variants: ['بغيت نعس', 'بغيت ننعس'],
  },
  {
    id: 'ana_mrid',
    label: 'أنا مريض',
    variants: ['انا مريض', 'مريض'],
  },
  {
    id: 'labas_3lik',
    label: 'لاباس عليك',
    variants: ['لاباس عليك'],
  },
  {
    id: 'ana_smiti_othmane',
    label: 'أنا سميتي عثمان ونتا',
    variants: ['انا سميتي عثمان ونتا', 'سميتي عثمان ونتا', 'انا سميتي عثمان وانت'],
  },
  {
    id: 'hakimi_marka_bit',
    label: 'حكيمي ماركا واحد البيت واعر',
    variants: ['حكيمي ماركا واحد البيت واعر', 'حكيمي ماركا بيت واعر'],
  },
  {
    id: 'lkora',
    label: 'الكورة',
    variants: ['الكورة', 'لكورة', 'كورة'],
  },
  {
    id: 'bayda',
    label: 'بيضة',
    variants: ['بيضة', 'البيضة', 'بيض'],
  },
  {
    id: 'fromaja',
    label: 'فرماجة',
    variants: ['فرماجة', 'الفرماجة', 'فرماج', 'الفرماج'],
  },
];

export function normalizeOthmaneLookupKey(rawText: string): string {
  return rawText
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[؟?!.,،؛:"'«»()[\]{}\-—–/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STUDIO_LOOKUP = new Map<string, OthmaneClipEntry>();
for (const entry of OTHMANE_STUDIO_CLIPS) {
  for (const variant of entry.variants) {
    STUDIO_LOOKUP.set(normalizeOthmaneLookupKey(variant), entry);
  }
}

/**
 * Retourne directement l'enregistrement studio authentique d'Othmane si le mot/phrase
 * fait partie de son échantillon officiel (latence ~0 ms, 100 % sa vraie voix).
 */
export function matchOthmaneStudioClip(textArabic: string, slow = false): TtsResult | null {
  const key = normalizeOthmaneLookupKey(textArabic);
  if (!key) return null;
  const entry = STUDIO_LOOKUP.get(key);
  if (!entry) return null;

  const filename = slow ? `${entry.id}_slow.mp3` : `${entry.id}.mp3`;
  const filePath = path.join(OTHMANE_VOICE_DIR, filename);
  if (!fs.existsSync(filePath)) return null;

  const start = performance.now();
  const buf = fs.readFileSync(filePath);
  if (buf.length < 400) return null;

  return {
    providerId: 'othmane',
    providerLabel: 'Othmane · Voix officielle enregistrée (Studio Darivox)',
    model: `othmane-studio-${entry.id}${slow ? '-slow' : ''}`,
    voiceId: 'othmane-official',
    voiceLabel: 'Othmane · Voix officielle',
    sentText: entry.label,
    audioBase64: buf.toString('base64'),
    mimeType: 'audio/mpeg',
    latencyMs: Math.max(1, Math.round(performance.now() - start)),
    characterCount: entry.label.length,
    estimatedCostUsd: 0,
    isDemo: false,
    cached: true,
  };
}

interface PersistedCloneState {
  voiceId: string;
  keyFingerprint: string;
  createdAt: string;
  sourceFile: string;
}

let cachedClonedVoiceId: string | null = null;
let lastCloneError: string | null = null;
let cloneCooldownUntilMs = 0;
let inflightClone: Promise<string | null> | null = null;

function fingerprintKey(apiKey: string): string {
  return crypto.createHash('sha256').update(apiKey).digest('hex').slice(0, 12);
}

function readPersistedClone(apiKey: string): string | null {
  try {
    if (!fs.existsSync(CLONE_STATE_PATH)) return null;
    const raw = JSON.parse(fs.readFileSync(CLONE_STATE_PATH, 'utf8')) as PersistedCloneState;
    if (
      raw &&
      typeof raw.voiceId === 'string' &&
      SAFE_VOICE_ID_RE.test(raw.voiceId) &&
      raw.keyFingerprint === fingerprintKey(apiKey)
    ) {
      return raw.voiceId;
    }
  } catch {
    // ignore corrupt state
  }
  return null;
}

function savePersistedClone(apiKey: string, voiceId: string): void {
  try {
    const dir = path.dirname(CLONE_STATE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const payload: PersistedCloneState = {
      voiceId,
      keyFingerprint: fingerprintKey(apiKey),
      createdAt: new Date().toISOString(),
      sourceFile: 'public/assets/audio/othmane/reference_voice.mp3',
    };
    fs.writeFileSync(CLONE_STATE_PATH, JSON.stringify(payload, null, 2), 'utf8');
  } catch {
    // ignore write error
  }
}

export function getOthmaneReferenceAudioPath(): string | null {
  if (fs.existsSync(OTHMANE_REFERENCE_AUDIO_PATH)) {
    return OTHMANE_REFERENCE_AUDIO_PATH;
  }
  if (fs.existsSync(OTHMANE_ORIGINAL_SAMPLE_PATH)) {
    return OTHMANE_ORIGINAL_SAMPLE_PATH;
  }
  return null;
}

/**
 * Clone automatiquement la voix officielle d'Othmane sur ElevenLabs (Instant Voice Cloning)
 * à partir de `public/assets/audio/othmane/reference_voice.mp3` dès qu'une clé ELEVENLABS_API_KEY
 * valide est présente côté serveur, puis persiste le voice_id obtenu.
 */
export async function ensureOthmaneClonedVoiceId(): Promise<string | null> {
  const envVoiceId = process.env.ELEVENLABS_OTHMANE_VOICE_ID?.trim();
  if (envVoiceId && SAFE_VOICE_ID_RE.test(envVoiceId)) {
    cachedClonedVoiceId = envVoiceId;
    return envVoiceId;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) {
    lastCloneError = 'ELEVENLABS_API_KEY absente pour cloner la voix sur tout le dictionnaire.';
    return null;
  }

  if (cachedClonedVoiceId && SAFE_VOICE_ID_RE.test(cachedClonedVoiceId)) {
    return cachedClonedVoiceId;
  }

  const persisted = readPersistedClone(apiKey);
  if (persisted) {
    cachedClonedVoiceId = persisted;
    lastCloneError = null;
    return persisted;
  }

  if (Date.now() < cloneCooldownUntilMs) {
    return null;
  }

  if (inflightClone) {
    return inflightClone;
  }

  inflightClone = (async () => {
    const samplePath = getOthmaneReferenceAudioPath();
    if (!samplePath) {
      lastCloneError = 'Fichier audio de référence introuvable.';
      return null;
    }

    try {
      const audioBytes = fs.readFileSync(samplePath);
      const isMp3 = samplePath.endsWith('.mp3');
      const form = new FormData();
      form.append('name', 'Darivox - Othmane (Voix Officielle Darija)');
      form.append(
        'description',
        'Voix officielle marocaine darija enregistrée par Othmane pour Darivox.'
      );
      form.append('remove_background_noise', 'true');
      form.append(
        'labels',
        JSON.stringify({ accent: 'moroccan', language: 'ar-MA', app: 'darivox' })
      );
      form.append(
        'files',
        new Blob([audioBytes], { type: isMp3 ? 'audio/mpeg' : 'audio/mp4' }),
        path.basename(samplePath)
      );

      const res = await fetch('https://api.elevenlabs.io/v1/voices/add', {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
        },
        body: form,
        signal: AbortSignal.timeout(20000),
      });

      if (!res.ok) {
        const detail = await res.text().catch(() => '');
        lastCloneError = `ElevenLabs Voice Clone HTTP ${res.status}${detail ? ` : ${detail.slice(0, 180)}` : ''}`;
        cloneCooldownUntilMs = Date.now() + 5 * 60 * 1000;
        return null;
      }

      const data = (await res.json()) as { voice_id?: string };
      if (!data.voice_id || !SAFE_VOICE_ID_RE.test(data.voice_id)) {
        lastCloneError = 'Réponse ElevenLabs Voice Clone sans voice_id valide.';
        cloneCooldownUntilMs = Date.now() + 5 * 60 * 1000;
        return null;
      }

      cachedClonedVoiceId = data.voice_id;
      lastCloneError = null;
      savePersistedClone(apiKey, data.voice_id);
      return data.voice_id;
    } catch (err) {
      lastCloneError = err instanceof Error ? err.message.slice(0, 180) : String(err);
      cloneCooldownUntilMs = Date.now() + 2 * 60 * 1000;
      return null;
    }
  })();

  try {
    return await inflightClone;
  } finally {
    inflightClone = null;
  }
}

export function getOthmaneVoiceStatus() {
  const apiKey = process.env.ELEVENLABS_API_KEY?.trim() || '';
  const persisted = apiKey ? readPersistedClone(apiKey) : null;
  const envVoiceId = process.env.ELEVENLABS_OTHMANE_VOICE_ID?.trim() || null;
  const elevenLabsClonedVoiceId = envVoiceId || cachedClonedVoiceId || persisted || null;
  const neuralClone = getNeuralClonerStatus();

  return {
    sampleFile: '/assets/audio/othmane/reference_voice.mp3',
    sampleReady: Boolean(getOthmaneReferenceAudioPath()),
    studioClipsCount: OTHMANE_STUDIO_CLIPS.length,
    studioPhrases: OTHMANE_STUDIO_CLIPS.map((c) => c.label),
    clonedVoiceId: elevenLabsClonedVoiceId || (neuralClone.ready ? 'openvoice-v2-othmane-local' : null),
    cloneActive: Boolean(neuralClone.ready || elevenLabsClonedVoiceId),
    cloneEngine: neuralClone.ready ? neuralClone.engine : 'ElevenLabs',
    neuralClone,
    lastCloneError: neuralClone.ready ? neuralClone.lastError : lastCloneError,
  };
}
