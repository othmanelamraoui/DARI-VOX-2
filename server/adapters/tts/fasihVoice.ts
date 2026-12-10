import crypto from 'node:crypto';
import type { TtsLanguage, TtsResult } from '../../../src/shared/types.ts';
import {
  buildFasihDarijaStyleInstruction,
  prepareDarijaForFasihTts,
} from '../../lib/darijaTtsNormalizer.ts';

const FASIHTTS_API_BASE = 'https://api.fasihtts.com';
export const DEFAULT_FASIHTTS_SAMI_VOICE_ID = 'ar-ma-sami-male-2';
export const DEFAULT_FASIHTTS_DIALECT = 'ar-ma';
const SAFE_VOICE_ID_RE = /^[a-z0-9-]{4,64}$/i;

const PRIVATE_HOST_RE =
  /^(localhost|127\.|10\.|192\.168\.|169\.254\.|0\.|\[?::1\]?|172\.(1[6-9]|2\d|3[01])\.)/i;

let fasihCooldownUntilMs = 0;
let lastFasihError: string | null = null;

export function getFasihVoiceId(): string {
  const custom = process.env.FASIHTTS_VOICE_ID?.trim();
  if (custom && SAFE_VOICE_ID_RE.test(custom)) {
    return custom;
  }
  return DEFAULT_FASIHTTS_SAMI_VOICE_ID;
}

export function isFasihConfigured(): boolean {
  return Boolean(process.env.FASIHTTS_API_KEY?.trim());
}

export function isFasihAvailable(): boolean {
  return isFasihConfigured() && Date.now() >= fasihCooldownUntilMs;
}

export function getLastFasihError(): string | null {
  return lastFasihError;
}

function assertSafeDownloadUrl(rawUrl: string): URL {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error('URL audio FasihTTS refusée (protocole HTTPS requis).');
  }
  const host = parsed.hostname.toLowerCase();
  if (!host || PRIVATE_HOST_RE.test(host) || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('URL audio FasihTTS refusée (hôte non public).');
  }
  return parsed;
}

async function downloadSignedAudioUrl(rawUrl: string): Promise<{ buf: Buffer; mimeType: string }> {
  const safeUrl = assertSafeDownloadUrl(rawUrl);
  // Per FasihTTS OpenAPI spec: never send x-api-key to the signed audio download host
  const res = await fetch(safeUrl.toString(), {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Téléchargement audio FasihTTS HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 400) {
    throw new Error('Fichier audio FasihTTS vide ou trop court.');
  }
  const ct = (res.headers.get('content-type') || 'audio/mpeg').toLowerCase();
  const mimeType = ct.includes('wav') ? 'audio/wav' : 'audio/mpeg';
  return { buf, mimeType };
}

async function synthesizeViaFasihHdAsync(params: {
  apiKey: string;
  voiceId: string;
  text: string;
  styleInstruction: string;
}): Promise<{ buf: Buffer; mimeType: string; modelTag: string }> {
  const idempotencyKey = crypto.randomUUID();
  const submitRes = await fetch(`${FASIHTTS_API_BASE}/generate-tts-v2`, {
    method: 'POST',
    headers: {
      'x-api-key': params.apiKey,
      'Idempotency-Key': idempotencyKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      text: params.text,
      voice: params.voiceId,
      dialect: DEFAULT_FASIHTTS_DIALECT,
      styleInstruction: params.styleInstruction.slice(0, 480),
      model: 'hd',
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!submitRes.ok) {
    const detail = await submitRes.text().catch(() => '');
    throw new Error(
      `FasihTTS HD HTTP ${submitRes.status}${detail ? ` : ${detail.slice(0, 140)}` : ''}`
    );
  }

  const submitted = (await submitRes.json()) as {
    jobId?: string;
    status?: string;
    model?: string;
    audio_url?: string | null;
    audioContent?: string;
  };

  // Support direct inline audio if returned immediately
  if (submitted?.audioContent && typeof submitted.audioContent === 'string') {
    const buf = Buffer.from(submitted.audioContent, 'base64');
    if (buf.length >= 400) {
      return { buf, mimeType: 'audio/mpeg', modelTag: submitted.model || 'hd' };
    }
  }
  if (submitted?.audio_url && typeof submitted.audio_url === 'string') {
    const dl = await downloadSignedAudioUrl(submitted.audio_url);
    return { ...dl, modelTag: submitted.model || 'hd' };
  }

  if (!submitted?.jobId || typeof submitted.jobId !== 'string') {
    throw new Error('Réponse FasihTTS HD sans jobId.');
  }

  const jobId = submitted.jobId;
  const deadline = Date.now() + 22_000;
  let audioUrl: string | null = null;
  let status = (submitted.status || 'queued').toLowerCase();

  while (!audioUrl && Date.now() < deadline) {
    if (status === 'failed' || status === 'canceled' || status === 'error') {
      throw new Error(`Job FasihTTS HD ${status}.`);
    }
    await new Promise((r) => setTimeout(r, 450));

    const pollRes = await fetch(`${FASIHTTS_API_BASE}/get-long-tts-job`, {
      method: 'POST',
      headers: {
        'x-api-key': params.apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ id: jobId }),
      signal: AbortSignal.timeout(8000),
    });

    if (!pollRes.ok) {
      const detail = await pollRes.text().catch(() => '');
      throw new Error(
        `FasihTTS poll HTTP ${pollRes.status}${detail ? ` : ${detail.slice(0, 120)}` : ''}`
      );
    }

    const polled = (await pollRes.json()) as {
      job?: {
        status?: string;
        audio_url?: string | null;
        audioExpired?: boolean;
      };
      status?: string;
      audio_url?: string | null;
    };

    const jobData = polled.job ?? polled;
    status = (jobData?.status || status).toLowerCase();
    if (jobData?.audio_url && typeof jobData.audio_url === 'string') {
      audioUrl = jobData.audio_url;
      break;
    }
    if (status === 'completed' || status === 'done' || status === 'ready' || status === 'succeeded') {
      break;
    }
  }

  if (!audioUrl) {
    throw new Error(`Délai dépassé ou audio_url absente sur FasihTTS HD (status=${status}).`);
  }

  const dl = await downloadSignedAudioUrl(audioUrl);
  return { ...dl, modelTag: submitted.model || 'hd' };
}

async function synthesizeViaFasihLegacy(params: {
  apiKey: string;
  voiceId: string;
  text: string;
  styleInstruction: string;
}): Promise<{ buf: Buffer; mimeType: string; modelTag: string }> {
  const res = await fetch(`${FASIHTTS_API_BASE}/v1/tts`, {
    method: 'POST',
    headers: {
      'x-api-key': params.apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      text: params.text,
      voice: params.voiceId,
      dialect: DEFAULT_FASIHTTS_DIALECT,
      styleInstruction: params.styleInstruction.slice(0, 480),
    }),
    signal: AbortSignal.timeout(18000),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(
      `FasihTTS v1 HTTP ${res.status}${detail ? ` : ${detail.slice(0, 140)}` : ''}`
    );
  }

  const data = (await res.json()) as { audioContent?: string; format?: string };
  if (!data?.audioContent || typeof data.audioContent !== 'string') {
    throw new Error('Réponse FasihTTS v1 sans audioContent.');
  }
  const buf = Buffer.from(data.audioContent, 'base64');
  if (buf.length < 400) {
    throw new Error('Audio FasihTTS v1 vide ou trop court.');
  }
  const fmt = (data.format || 'mp3').toLowerCase();
  return {
    buf,
    mimeType: fmt.includes('wav') ? 'audio/wav' : 'audio/mpeg',
    modelTag: 'v1-legacy',
  };
}

export async function synthesizeWithFasihSami(params: {
  textArabic: string;
  slow?: boolean;
  language?: TtsLanguage;
}): Promise<TtsResult> {
  const apiKey = process.env.FASIHTTS_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('FASIHTTS_API_KEY absente côté serveur.');
  }
  if (Date.now() < fasihCooldownUntilMs) {
    throw new Error('FasihTTS temporairement en pause suite à une erreur ou limite de débit.');
  }

  const language: TtsLanguage = params.language ?? 'ar-MA';
  if (language !== 'ar-MA') {
    throw new Error('FasihTTS Sami est dédié à la darija marocaine (ar-MA).');
  }

  const slow = Boolean(params.slow);
  const voiceId = getFasihVoiceId();
  const preparedText = prepareDarijaForFasihTts(params.textArabic);
  if (!preparedText) {
    throw new Error('Texte vide à prononcer.');
  }

  const styleInstruction = buildFasihDarijaStyleInstruction({ slow });
  const start = performance.now();

  try {
    let generated: { buf: Buffer; mimeType: string; modelTag: string };
    try {
      generated = await synthesizeViaFasihHdAsync({
        apiKey,
        voiceId,
        text: preparedText,
        styleInstruction,
      });
    } catch (hdErr) {
      const hdMsg = hdErr instanceof Error ? hdErr.message : String(hdErr);
      // Do not retry legacy on auth/quota errors
      if (hdMsg.includes('HTTP 401') || hdMsg.includes('HTTP 402') || hdMsg.includes('HTTP 403')) {
        throw hdErr;
      }
      // Try legacy /v1/tts endpoint as clean fallback for eligible keys
      generated = await synthesizeViaFasihLegacy({
        apiKey,
        voiceId,
        text: preparedText,
        styleInstruction,
      });
    }

    lastFasihError = null;
    fasihCooldownUntilMs = 0;
    return {
      providerId: 'fasihtts',
      providerLabel: 'FasihTTS · Sami (Darija marocaine HD)',
      model: `fasihtts-${generated.modelTag} · ${voiceId}`,
      voiceId: 'fasihtts-sami',
      voiceLabel: 'Sami (Darija) · Principale',
      sentText: preparedText,
      audioBase64: generated.buf.toString('base64'),
      mimeType: generated.mimeType,
      latencyMs: Math.round(performance.now() - start),
      characterCount: preparedText.length,
      estimatedCostUsd: Number(((preparedText.length / 1_000_000) * 30).toFixed(6)),
      isDemo: false,
      cached: false,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    lastFasihError = msg.slice(0, 200);
    if (
      msg.includes('HTTP 401') ||
      msg.includes('HTTP 402') ||
      msg.includes('HTTP 403') ||
      msg.includes('HTTP 429')
    ) {
      fasihCooldownUntilMs = Date.now() + (msg.includes('HTTP 429') ? 30 * 1000 : 2 * 60 * 1000);
    }
    throw err;
  }
}

export function getFasihStatus() {
  const apiKey = process.env.FASIHTTS_API_KEY?.trim() || '';
  return {
    configured: Boolean(apiKey),
    available: isFasihAvailable(),
    targetVoice: 'Sami (Moroccan Darija)',
    voiceId: getFasihVoiceId(),
    dialect: DEFAULT_FASIHTTS_DIALECT,
    lastError: lastFasihError,
  };
}

let cachedUsage: { fetchedAt: number; data: Record<string, unknown> | null } = {
  fetchedAt: 0,
  data: null,
};

export async function fetchFasihUsage(): Promise<Record<string, unknown> | null> {
  const apiKey = process.env.FASIHTTS_API_KEY?.trim();
  if (!apiKey) return null;
  if (Date.now() - cachedUsage.fetchedAt < 30_000 && cachedUsage.data) {
    return cachedUsage.data;
  }
  try {
    const res = await fetch(`${FASIHTTS_API_BASE}/v1/usage`, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as Record<string, unknown>;
    cachedUsage = { fetchedAt: Date.now(), data: json };
    return json;
  } catch {
    return null;
  }
}

