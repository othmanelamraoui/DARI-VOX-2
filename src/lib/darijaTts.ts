import { useEffect, useState } from 'react';
import {
  playBase64Audio,
  playBase64AudioUntilEnded,
  stopAudioPlayback,
  unlockAudioPlayback,
} from './audio.ts';
import type { MoroccanVoiceId, TtsLanguage, TtsResult } from '../shared/types.ts';

export interface DarijaTtsPlaybackOptions {
  textArabic: string;
  voiceId?: MoroccanVoiceId;
  slow?: boolean;
  language?: TtsLanguage;
  /** Clé facultative pour indiquer quel bouton est en chargement/lecture */
  clipKey?: string;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export interface DarijaTtsState {
  status: 'idle' | 'loading' | 'playing' | 'error';
  activeKey: string | null;
  error: string | null;
}

interface CachedAudioClip {
  audioBase64: string;
  mimeType: string;
  providerId: string;
  model?: string;
  voiceLabel: string;
}

const MAX_CLIENT_CACHE = 300;
const VOICE_PREF_KEY = 'darivox_moroccan_voice_v5';
const clientTtsCache = new Map<string, CachedAudioClip>();
const inflightRequests = new Map<string, Promise<CachedAudioClip>>();

const STATIC_OTHMANE_STUDIO_CLIPS: ReadonlyArray<{ id: string; variants: string[] }> = [
  { id: 'salam', variants: ['السلام', 'سلام'] },
  { id: 'labas', variants: ['لاباس'] },
  { id: 'kidayr', variants: ['كيداير', 'كي داير', 'كيف داير', 'كيف حالك'] },
  { id: 'bghit_nakol', variants: ['بغيت ناكل'] },
  { id: 'bghit_n3as', variants: ['بغيت نعس', 'بغيت ننعس'] },
  { id: 'ana_mrid', variants: ['انا مريض', 'مريض'] },
  { id: 'labas_3lik', variants: ['لاباس عليك'] },
  { id: 'ana_smiti_othmane', variants: ['انا سميتي عثمان ونتا', 'سميتي عثمان ونتا', 'انا سميتي عثمان وانت'] },
  { id: 'hakimi_marka_bit', variants: ['حكيمي ماركا واحد البيت واعر', 'حكيمي ماركا بيت واعر'] },
  { id: 'lkora', variants: ['الكورة', 'لكورة', 'كورة'] },
  { id: 'bayda', variants: ['بيضة', 'البيضة', 'بيض'] },
  { id: 'fromaja', variants: ['فرماجة', 'الفرماجة', 'فرماج', 'الفرماج'] },
];

function normalizeStudioLookup(raw: string): string {
  return raw
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[؟?!.,،؛:"'«»()[\]{}\-—–/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STATIC_STUDIO_MAP = new Map<string, string>();
for (const entry of STATIC_OTHMANE_STUDIO_CLIPS) {
  for (const v of entry.variants) {
    STATIC_STUDIO_MAP.set(normalizeStudioLookup(v), entry.id);
  }
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function tryStaticOthmaneClip(
  text: string,
  voiceId: MoroccanVoiceId,
  slow: boolean,
  language: TtsLanguage,
  signal?: AbortSignal
): Promise<CachedAudioClip | null> {
  if (language !== 'ar-MA' || voiceId !== 'othmane-official') return null;
  const clipId = STATIC_STUDIO_MAP.get(normalizeStudioLookup(text));
  if (!clipId) return null;
  try {
    const url = `/assets/audio/othmane/${clipId}${slow ? '_slow' : ''}.mp3`;
    const res = await fetch(url, { signal });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('text/html')) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 400) return null;
    return {
      audioBase64: arrayBufferToBase64(buf),
      mimeType: 'audio/mpeg',
      providerId: 'othmane',
      model: `othmane-studio-${clipId}${slow ? '-slow' : ''}`,
      voiceLabel: 'Othmane · Voix officielle',
    };
  } catch {
    return null;
  }
}

let activeAbortController: AbortController | null = null;
let playbackSeq = 0;

export function loadPreferredVoice(): MoroccanVoiceId {
  try {
    const raw = window.localStorage.getItem(VOICE_PREF_KEY);
    if (
      raw === 'othmane-official' ||
      raw === 'ar-MA-JamalNeural' ||
      raw === 'ar-MA-MounaNeural' ||
      raw === 'gemini-asad' ||
      raw === 'gemini-salma' ||
      raw === 'elevenlabs-rachel'
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'othmane-official';
}

let preferredMoroccanVoice: MoroccanVoiceId =
  typeof window !== 'undefined' ? loadPreferredVoice() : 'othmane-official';

const voiceListeners = new Set<(voice: MoroccanVoiceId) => void>();

export function getPreferredMoroccanVoice(): MoroccanVoiceId {
  return preferredMoroccanVoice;
}

export function setPreferredMoroccanVoice(voice: MoroccanVoiceId): void {
  if (preferredMoroccanVoice === voice) return;
  preferredMoroccanVoice = voice;
  try {
    window.localStorage.setItem(VOICE_PREF_KEY, voice);
  } catch {
    // ignore storage errors
  }
  for (const listener of voiceListeners) {
    listener(preferredMoroccanVoice);
  }
}

export function usePreferredMoroccanVoice(): [MoroccanVoiceId, (voice: MoroccanVoiceId) => void] {
  const [voice, setVoice] = useState<MoroccanVoiceId>(preferredMoroccanVoice);

  useEffect(() => {
    voiceListeners.add(setVoice);
    setVoice(preferredMoroccanVoice);
    return () => {
      voiceListeners.delete(setVoice);
    };
  }, []);

  return [voice, setPreferredMoroccanVoice];
}

let currentState: DarijaTtsState = {
  status: 'idle',
  activeKey: null,
  error: null,
};

const listeners = new Set<(state: DarijaTtsState) => void>();

function emitState(next: DarijaTtsState) {
  currentState = next;
  for (const listener of listeners) {
    listener(currentState);
  }
}

function makeCacheKey(
  text: string,
  voiceId: MoroccanVoiceId,
  slow: boolean,
  language: TtsLanguage
): string {
  return `${language}|${voiceId}|${slow ? 'slow' : 'normal'}|${text.trim()}`;
}

function saveToClientCache(key: string, clip: CachedAudioClip) {
  if (clientTtsCache.size >= MAX_CLIENT_CACHE) {
    const oldest = clientTtsCache.keys().next().value;
    if (oldest) clientTtsCache.delete(oldest);
  }
  clientTtsCache.set(key, clip);
}

async function requestTtsFromServer(
  text: string,
  voiceId: MoroccanVoiceId,
  slow: boolean,
  language: TtsLanguage,
  signal?: AbortSignal
): Promise<CachedAudioClip> {
  // 1) Lecture directe des clips studio statiques d'Othmane (fonctionne même en hébergement statique sans backend)
  const staticClip = await tryStaticOthmaneClip(text, voiceId, slow, language, signal);
  if (staticClip) {
    return staticClip;
  }

  const attempt = async (): Promise<CachedAudioClip> => {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        textArabic: text.trim(),
        voiceId,
        slow,
        language,
      }),
      signal,
    });

    const isJson = res.headers.get('content-type')?.includes('application/json');
    if (!isJson) {
      throw new Error('Le serveur audio n’est pas actif sur cet hébergement.');
    }

    const data = (await res.json().catch(() => ({}))) as {
      result?: TtsResult;
      error?: string;
    };

    if (!res.ok || !data.result?.audioBase64) {
      throw new Error(
        data.error || 'La voix est momentanément indisponible. Réessaie dans un instant.'
      );
    }

    return {
      audioBase64: data.result.audioBase64,
      mimeType: data.result.mimeType || 'audio/mpeg',
      providerId: data.result.providerId,
      model: data.result.model,
      voiceLabel: data.result.voiceLabel,
    };
  };

  try {
    return await attempt();
  } catch (err) {
    if (signal?.aborted) throw err;
    await new Promise((r) => setTimeout(r, 240));
    if (signal?.aborted) throw err;
    return await attempt();
  }
}

async function fetchDarijaAudioClip(
  text: string,
  voiceId: MoroccanVoiceId,
  slow: boolean,
  language: TtsLanguage,
  signal?: AbortSignal
): Promise<CachedAudioClip> {
  const key = makeCacheKey(text, voiceId, slow, language);
  const cached = clientTtsCache.get(key);
  if (cached) {
    return cached;
  }

  // Réutilise la promesse en cours si déjà préchargée (évite les doubles requêtes)
  const existing = inflightRequests.get(key);
  if (existing) {
    return existing;
  }

  const promise = requestTtsFromServer(text, voiceId, slow, language, signal)
    .then((clip) => {
      saveToClientCache(key, clip);
      return clip;
    })
    .finally(() => {
      inflightRequests.delete(key);
    });

  inflightRequests.set(key, promise);
  return promise;
}

/**
 * Arrête immédiatement toute lecture ou requête vocale en cours.
 */
export function stopDarijaTts(): void {
  playbackSeq += 1;
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }
  stopAudioPlayback();
  if (currentState.status !== 'idle' || currentState.activeKey !== null) {
    emitState({ status: 'idle', activeKey: null, error: null });
  }
}

export function clearDarijaTtsError(): void {
  if (currentState.error) {
    emitState({
      ...currentState,
      status: currentState.status === 'error' ? 'idle' : currentState.status,
      error: null,
    });
  }
}

/**
 * Précharge discrètement un extrait audio en cache client (réutilisé au clic sans double appel).
 */
export function prefetchDarijaTts(
  textArabic: string,
  voiceId: MoroccanVoiceId = getPreferredMoroccanVoice(),
  slow = false,
  language: TtsLanguage = 'ar-MA'
): void {
  const trimmed = textArabic.trim();
  if (!trimmed) return;
  const key = makeCacheKey(trimmed, voiceId, slow, language);
  if (clientTtsCache.has(key) || inflightRequests.has(key)) return;

  void fetchDarijaAudioClip(trimmed, voiceId, slow, language).catch(() => null);
}

/**
 * Joue un texte en darija marocaine (ou dans la langue choisie pour Mode Écoute) via le serveur (/api/tts).
 * N'utilise JAMAIS window.speechSynthesis ni aucun mode démo.
 */
export async function playDarijaTts(options: DarijaTtsPlaybackOptions): Promise<boolean> {
  const {
    textArabic,
    voiceId = getPreferredMoroccanVoice(),
    slow = false,
    language = 'ar-MA',
    clipKey,
    onEnd,
    onError,
  } = options;

  const trimmed = textArabic.trim();
  if (!trimmed) {
    onEnd?.();
    return false;
  }

  unlockAudioPlayback();

  playbackSeq += 1;
  const mySeq = playbackSeq;
  if (activeAbortController) {
    activeAbortController.abort();
  }
  stopAudioPlayback();

  const controller = new AbortController();
  activeAbortController = controller;
  const effectiveKey = clipKey || makeCacheKey(trimmed, voiceId, slow, language);

  emitState({ status: 'loading', activeKey: effectiveKey, error: null });

  try {
    const clip = await fetchDarijaAudioClip(trimmed, voiceId, slow, language, controller.signal);
    if (mySeq !== playbackSeq) {
      return false;
    }

    emitState({ status: 'playing', activeKey: effectiveKey, error: null });

    await playBase64Audio(clip.audioBase64, clip.mimeType, () => {
      if (mySeq === playbackSeq) {
        emitState({ status: 'idle', activeKey: null, error: null });
        onEnd?.();
      }
    });

    return true;
  } catch (err) {
    if (controller.signal.aborted || mySeq !== playbackSeq) {
      return false;
    }
    const message =
      err instanceof Error ? err.message : 'Impossible de lire la voix.';
    emitState({ status: 'error', activeKey: null, error: message });
    onError?.(message);
    if (!onError) {
      onEnd?.();
    }
    return false;
  } finally {
    if (activeAbortController === controller) {
      activeAbortController = null;
    }
  }
}

/**
 * Joue un extrait TTS et attend sa fin complète avant de résoudre.
 * Parfait pour Mode Écoute (Darija puis traduction) et dialogues séquentiels.
 */
export async function playTtsAndWait(
  options: Omit<DarijaTtsPlaybackOptions, 'onEnd' | 'onError'>
): Promise<'completed' | 'aborted' | 'error'> {
  const {
    textArabic,
    voiceId = getPreferredMoroccanVoice(),
    slow = false,
    language = 'ar-MA',
    clipKey,
  } = options;

  const trimmed = textArabic.trim();
  if (!trimmed) return 'completed';

  unlockAudioPlayback();

  playbackSeq += 1;
  const mySeq = playbackSeq;
  if (activeAbortController) {
    activeAbortController.abort();
  }
  stopAudioPlayback();

  const controller = new AbortController();
  activeAbortController = controller;
  const effectiveKey = clipKey || makeCacheKey(trimmed, voiceId, slow, language);

  emitState({ status: 'loading', activeKey: effectiveKey, error: null });

  try {
    const clip = await fetchDarijaAudioClip(trimmed, voiceId, slow, language, controller.signal);
    if (mySeq !== playbackSeq) return 'aborted';

    emitState({ status: 'playing', activeKey: effectiveKey, error: null });

    const outcome = await playBase64AudioUntilEnded(clip.audioBase64, clip.mimeType);
    if (mySeq === playbackSeq) {
      emitState({ status: 'idle', activeKey: null, error: null });
    }
    return mySeq === playbackSeq ? outcome : 'aborted';
  } catch (err) {
    if (controller.signal.aborted || mySeq !== playbackSeq) {
      return 'aborted';
    }
    const message = err instanceof Error ? err.message : 'Impossible de lire la voix.';
    emitState({ status: 'error', activeKey: null, error: message });
    return 'error';
  } finally {
    if (activeAbortController === controller) {
      activeAbortController = null;
    }
  }
}

/**
 * Hook React léger pour refléter l'état audio (chargement, lecture, erreur) sur les boutons.
 */
export function useDarijaTtsState(): DarijaTtsState & { clearError: () => void } {
  const [state, setState] = useState<DarijaTtsState>(currentState);

  useEffect(() => {
    listeners.add(setState);
    setState(currentState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return {
    ...state,
    clearError: clearDarijaTtsError,
  };
}
