import { GoogleGenAI } from '@google/genai';
import type { ProviderAvailability, SttProviderId, SttResult } from '../../../src/shared/types.ts';

export interface SttTranscribeInput {
  wavBuffer: Buffer;
  durationSec: number;
  expectedHint?: string;
}

export interface SttAdapter {
  id: SttProviderId;
  label: string;
  modelOrLocale: string;
  isConfigured(): boolean;
  transcribe(input: SttTranscribeInput): Promise<SttResult>;
}

const SAFE_REGION_RE = /^[a-z0-9-]{2,32}$/i;

function getAzureRegion(): string {
  const raw = (process.env.AZURE_SPEECH_REGION || 'francecentral').trim();
  if (!SAFE_REGION_RE.test(raw)) {
    throw new Error('AZURE_SPEECH_REGION invalide (caractères alphanumériques et tirets uniquement).');
  }
  return raw;
}

function getAzureSttEndpoint(): string {
  const custom = process.env.AZURE_SPEECH_ENDPOINT?.trim();
  if (custom) {
    const parsed = new URL(custom);
    const allowedHost =
      parsed.protocol === 'https:' &&
      (parsed.hostname.endsWith('.cognitiveservices.azure.com') ||
        parsed.hostname.endsWith('.stt.speech.microsoft.com'));
    if (!allowedHost) {
      throw new Error('AZURE_SPEECH_ENDPOINT doit pointer vers un domaine Azure HTTPS officiel.');
    }
    const base = custom.replace(/\/+$/, '');
    return `${base}/stt/speech/recognition/conversation/cognitiveservices/v1?language=ar-MA&format=detailed`;
  }
  const region = getAzureRegion();
  return `https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=ar-MA&format=detailed`;
}

let sharedGeminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!sharedGeminiClient) {
    sharedGeminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return sharedGeminiClient;
}

// 1. Azure Speech Service (ar-MA) — fournisseur principal
export const azureSttAdapter: SttAdapter = {
  id: 'azure',
  label: 'Azure Speech (ar-MA)',
  modelOrLocale: 'locale ar-MA · REST v1',
  isConfigured() {
    return Boolean(process.env.AZURE_SPEECH_KEY?.trim());
  },
  async transcribe({ wavBuffer, durationSec }) {
    const key = process.env.AZURE_SPEECH_KEY?.trim();
    if (!key) {
      throw new Error('AZURE_SPEECH_KEY absente côté serveur.');
    }
    const start = performance.now();
    const url = getAzureSttEndpoint();
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'audio/wav; codecs=audio/pcm; samplerate=16000',
        Accept: 'application/json',
      },
      body: new Uint8Array(wavBuffer),
      signal: AbortSignal.timeout(15000),
    });

    const latencyMs = Math.round(performance.now() - start);
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Azure Speech STT a renvoyé HTTP ${res.status}${detail ? ` : ${detail.slice(0, 160)}` : ''}`);
    }

    const data = (await res.json()) as {
      RecognitionStatus?: string;
      DisplayText?: string;
      NBest?: Array<{ Display?: string; Confidence?: number }>;
    };

    const best = data.NBest?.[0];
    const text = (best?.Display || data.DisplayText || '').trim();
    const confidence = typeof best?.Confidence === 'number' ? Number(best.Confidence.toFixed(3)) : undefined;
    // Azure Speech Standard STT: ~$1.00 / heure ($0.000278 / seconde)
    const estimatedCostUsd = Number(((durationSec / 3600) * 1.0).toFixed(6));

    return {
      providerId: 'azure',
      providerLabel: 'Azure Speech (ar-MA)',
      text,
      confidence,
      latencyMs,
      audioDurationSec: durationSec,
      estimatedCostUsd,
      isDemo: false,
      note:
        !text && data.RecognitionStatus && data.RecognitionStatus !== 'Success'
          ? `Statut Azure : ${data.RecognitionStatus}`
          : undefined,
    };
  },
};

// 2. Gemini 3.5 Transcribe — comparateur intégré côté serveur
export const geminiSttAdapter: SttAdapter = {
  id: 'gemini',
  label: 'Gemini 3.5 Transcribe',
  modelOrLocale: 'gemini-3.5-transcribe',
  isConfigured() {
    return Boolean(process.env.GEMINI_API_KEY?.trim());
  },
  async transcribe({ wavBuffer, durationSec }) {
    if (!process.env.GEMINI_API_KEY?.trim()) {
      throw new Error('GEMINI_API_KEY absente côté serveur.');
    }
    const start = performance.now();
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'audio/wav',
              data: wavBuffer.toString('base64'),
            },
          },
          {
            text:
              "Transcris fidèlement cet audio parlé en darija marocaine (avec les mots français tels que prononcés s'il y en a). " +
              "N'ajoute aucune traduction, explication ni ponctuation superflue. " +
              "Si aucun mot intelligible n'est prononcé, réponds uniquement par une chaîne vide.",
          },
        ],
      },
    });
    const latencyMs = Math.round(performance.now() - start);
    const text = (response.text ?? '').trim();
    // Estimation indicative (~$0.002 / min audio)
    const estimatedCostUsd = Number(((durationSec / 60) * 0.002).toFixed(6));

    return {
      providerId: 'gemini',
      providerLabel: 'Gemini 3.5 Transcribe',
      text,
      latencyMs,
      audioDurationSec: durationSec,
      estimatedCostUsd,
      isDemo: false,
    };
  },
};

// 3. OpenAI Audio Transcriptions — 2e comparateur optionnel
export const openaiSttAdapter: SttAdapter = {
  id: 'openai',
  label: 'OpenAI Transcribe',
  modelOrLocale: process.env.OPENAI_STT_MODEL?.trim() || 'gpt-transcribe',
  isConfigured() {
    return Boolean(process.env.OPENAI_API_KEY?.trim());
  },
  async transcribe({ wavBuffer, durationSec }) {
    const key = process.env.OPENAI_API_KEY?.trim();
    if (!key) {
      throw new Error('OPENAI_API_KEY absente côté serveur.');
    }
    const model = process.env.OPENAI_STT_MODEL?.trim() || 'gpt-transcribe';
    const start = performance.now();
    const formData = new FormData();
    formData.append('file', new Blob([new Uint8Array(wavBuffer)], { type: 'audio/wav' }), 'utterance.wav');
    formData.append('model', model);
    formData.append('language', 'ar');
    formData.append(
      'prompt',
      'Darija marocaine parlée au quotidien, mélange naturel avec des mots français.'
    );

    const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
      },
      body: formData,
      signal: AbortSignal.timeout(15000),
    });

    const latencyMs = Math.round(performance.now() - start);
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`OpenAI STT a renvoyé HTTP ${res.status}${detail ? ` : ${detail.slice(0, 160)}` : ''}`);
    }

    const data = (await res.json()) as { text?: string };
    // OpenAI gpt-transcribe: $0.0045 / minute
    const estimatedCostUsd = Number(((durationSec / 60) * 0.0045).toFixed(6));

    return {
      providerId: 'openai',
      providerLabel: `OpenAI (${model})`,
      text: (data.text ?? '').trim(),
      latencyMs,
      audioDurationSec: durationSec,
      estimatedCostUsd,
      isDemo: false,
    };
  },
};

// 4. Mode démo explicite (sans clé API)
export const demoSttAdapter: SttAdapter = {
  id: 'demo',
  label: 'Mode démo (simulé)',
  modelOrLocale: 'simulation locale sans clé',
  isConfigured() {
    return true;
  },
  async transcribe({ durationSec, expectedHint }) {
    const start = performance.now();
    await new Promise((resolve) => setTimeout(resolve, 320));
    const latencyMs = Math.round(performance.now() - start);
    const simulatedText = expectedHint?.trim()
      ? `[DÉMO] ${expectedHint.trim()}`
      : '[DÉMO] سلام، لاباس عليك؟';

    return {
      providerId: 'demo',
      providerLabel: 'Mode démo (simulé)',
      text: simulatedText,
      confidence: 0.94,
      latencyMs,
      audioDurationSec: durationSec,
      estimatedCostUsd: 0,
      isDemo: true,
      note: 'Résultat simulé : ajoute la clé API du fournisseur côté serveur pour une vraie transcription.',
    };
  },
};

const STT_REGISTRY: Record<SttProviderId, SttAdapter> = {
  azure: azureSttAdapter,
  gemini: geminiSttAdapter,
  openai: openaiSttAdapter,
  demo: demoSttAdapter,
};

export function getSttAdapter(id: SttProviderId): SttAdapter {
  return STT_REGISTRY[id];
}

export function listSttAvailability(): ProviderAvailability[] {
  return (['azure', 'gemini', 'openai', 'demo'] as SttProviderId[]).map((id) => {
    const adapter = STT_REGISTRY[id];
    return {
      id: adapter.id,
      label: adapter.label,
      configured: adapter.isConfigured(),
      modelOrLocale: adapter.modelOrLocale,
    };
  });
}

export function estimateSttCostUsd(providerId: SttProviderId, durationSec: number): number {
  if (providerId === 'azure') return Number(((durationSec / 3600) * 1.0).toFixed(6));
  if (providerId === 'openai') return Number(((durationSec / 60) * 0.0045).toFixed(6));
  if (providerId === 'gemini') return Number(((durationSec / 60) * 0.002).toFixed(6));
  return 0;
}
