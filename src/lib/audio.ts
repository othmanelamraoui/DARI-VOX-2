import { MAX_UTTERANCE_SECONDS } from '../shared/labPhrases.ts';

export const TARGET_SAMPLE_RATE = 16000;

/**
 * Rééchantillonne un signal mono Float32 vers 16 kHz et l'encode en WAV PCM 16-bit mono.
 * Fonction pure testable directement sous Node et dans le navigateur.
 */
export function encodePcmToWav16kMono(
  samples: Float32Array,
  sourceSampleRate: number
): Uint8Array {
  const resampled = resampleTo16k(samples, sourceSampleRate);
  const numSamples = resampled.length;
  const dataByteLength = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  // RIFF header
  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(view, 8, 'WAVE');

  // fmt chunk (PCM = 1, mono = 1, 16000 Hz, 16-bit)
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, TARGET_SAMPLE_RATE, true);
  view.setUint32(28, TARGET_SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);

  // data chunk
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataByteLength, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i += 1) {
    const clamped = Math.max(-1, Math.min(1, resampled[i]));
    const int16 = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
    view.setInt16(offset, int16, true);
    offset += 2;
  }

  return new Uint8Array(buffer);
}

export function resampleTo16k(samples: Float32Array, sourceSampleRate: number): Float32Array {
  if (sourceSampleRate === TARGET_SAMPLE_RATE || samples.length === 0) {
    return samples;
  }
  const ratio = sourceSampleRate / TARGET_SAMPLE_RATE;
  const newLength = Math.max(1, Math.round(samples.length / ratio));
  const result = new Float32Array(newLength);

  if (ratio > 1) {
    // Downsampling par moyenne locale pour éviter l'aliasing sur mobile (44.1/48 kHz -> 16 kHz)
    for (let i = 0; i < newLength; i += 1) {
      const start = Math.floor(i * ratio);
      const end = Math.min(samples.length, Math.floor((i + 1) * ratio));
      let sum = 0;
      let count = 0;
      for (let j = start; j < end; j += 1) {
        sum += samples[j];
        count += 1;
      }
      result[i] = count > 0 ? sum / count : samples[Math.min(start, samples.length - 1)];
    }
  } else {
    // Upsampling linéaire
    for (let i = 0; i < newLength; i += 1) {
      const srcIdx = i * ratio;
      const i0 = Math.floor(srcIdx);
      const i1 = Math.min(samples.length - 1, i0 + 1);
      const frac = srcIdx - i0;
      result[i] = samples[i0] * (1 - frac) + samples[i1] * frac;
    }
  }
  return result;
}

export function computeRmsEnergy(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sumSq = 0;
  for (let i = 0; i < samples.length; i += 1) {
    sumSq += samples[i] * samples[i];
  }
  return Math.sqrt(sumSq / samples.length);
}

function writeAscii(view: DataView, offset: number, str: string): void {
  for (let i = 0; i < str.length; i += 1) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

// ============================================================================
// Déblocage audio Safari iOS & lecteur réutilisable
// ============================================================================

let sharedAudioEl: HTMLAudioElement | null = null;
let sharedAudioCtx: AudioContext | null = null;
let activeBufferSource: AudioBufferSourceNode | null = null;
let activeObjectUrl: string | null = null;
let activePlaybackToken = 0;
let activeFinishCallback: ((outcome: 'completed' | 'aborted') => void) | null = null;
let audioUnlocked = false;

function getAudioContextConstructor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  );
}

/**
 * À appeler dès le premier toucher utilisateur pour débloquer la lecture audio sur Safari iOS.
 */
export function unlockAudioPlayback(): void {
  if (typeof window === 'undefined') return;
  try {
    const Ctor = getAudioContextConstructor();
    if (Ctor) {
      if (!sharedAudioCtx) {
        sharedAudioCtx = new Ctor();
      }
      if (sharedAudioCtx.state === 'suspended') {
        void sharedAudioCtx.resume();
      }
      if (!audioUnlocked) {
        const buffer = sharedAudioCtx.createBuffer(1, 1, 22050);
        const src = sharedAudioCtx.createBufferSource();
        src.buffer = buffer;
        src.connect(sharedAudioCtx.destination);
        src.start(0);
      }
    }
    if (!sharedAudioEl) {
      sharedAudioEl = new Audio();
      sharedAudioEl.setAttribute('playsinline', 'true');
      sharedAudioEl.preload = 'auto';
    }
    audioUnlocked = true;
  } catch {
    // Certains navigateurs bloquent tant qu'il n'y a pas d'interaction directe ; on réessaiera au clic.
  }
}

function revokeActiveUrl(): void {
  if (activeObjectUrl) {
    try {
      URL.revokeObjectURL(activeObjectUrl);
    } catch {
      // Ignore
    }
    activeObjectUrl = null;
  }
}

function decodeBase64Bytes(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function playWithWebAudio(
  bytes: Uint8Array<ArrayBuffer>,
  myToken: number,
  onDone: () => void,
  playbackRate = 1
): Promise<void> {
  const Ctor = getAudioContextConstructor();
  if (!Ctor) {
    throw new Error('Impossible de lire l’audio sur ce navigateur. Touche à nouveau pour écouter.');
  }
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    await sharedAudioCtx.resume();
  }
  if (myToken !== activePlaybackToken) return;

  const decoded = await sharedAudioCtx.decodeAudioData(bytes.buffer.slice(0));
  if (myToken !== activePlaybackToken) return;

  const source = sharedAudioCtx.createBufferSource();
  activeBufferSource = source;
  source.buffer = decoded;
  source.playbackRate.value = Math.max(0.5, Math.min(1.5, playbackRate));
  source.connect(sharedAudioCtx.destination);
  source.onended = () => {
    if (activeBufferSource === source) {
      activeBufferSource = null;
    }
    if (myToken === activePlaybackToken) {
      onDone();
    }
  };
  source.start(0);
}

/**
 * Arrête proprement toute lecture audio en cours sans déclencher les callbacks d'un autre clip.
 */
export function stopAudioPlayback(): void {
  activePlaybackToken += 1;

  const pendingCb = activeFinishCallback;
  activeFinishCallback = null;

  if (sharedAudioEl) {
    sharedAudioEl.onended = null;
    sharedAudioEl.onerror = null;
    try {
      sharedAudioEl.pause();
      sharedAudioEl.removeAttribute('src');
      sharedAudioEl.load();
    } catch {
      // Ignore
    }
  }
  revokeActiveUrl();

  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
    } catch {
      // Déjà arrêté
    }
    activeBufferSource = null;
  }

  pendingCb?.('aborted');
}

export async function playBase64Audio(
  base64: string,
  mimeType: string,
  onEnded?: () => void,
  playbackRate = 1
): Promise<void> {
  unlockAudioPlayback();
  stopAudioPlayback();

  const myToken = activePlaybackToken;
  const safeRate = Math.max(0.5, Math.min(1.5, playbackRate));
  const bytes = decodeBase64Bytes(base64);
  if (bytes.length < 100) {
    throw new Error('Fichier audio reçu vide.');
  }

  const normalizedMime = mimeType || 'audio/mpeg';
  const blob = new Blob([bytes], { type: normalizedMime });
  const objectUrl = URL.createObjectURL(blob);
  activeObjectUrl = objectUrl;

  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.setAttribute('playsinline', 'true');
    sharedAudioEl.preload = 'auto';
  }

  let finished = false;
  const finishOnce = (outcome: 'completed' | 'aborted') => {
    if (finished) return;
    finished = true;
    if (activeFinishCallback === finishOnce) {
      activeFinishCallback = null;
    }
    if (activeObjectUrl === objectUrl) {
      revokeActiveUrl();
    } else {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch {
        // Ignore
      }
    }
    if (outcome === 'completed' && myToken === activePlaybackToken) {
      onEnded?.();
    }
  };
  activeFinishCallback = finishOnce;

  sharedAudioEl.onended = () => {
    if (myToken === activePlaybackToken) {
      finishOnce('completed');
    }
  };

  sharedAudioEl.onerror = () => {
    if (myToken !== activePlaybackToken) return;
    // Si <audio> échoue à décoder, on bascule automatiquement vers Web Audio API au lieu de couper en silence
    if (sharedAudioEl) {
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
    }
    void playWithWebAudio(bytes, myToken, () => finishOnce('completed'), safeRate).catch(() => {
      finishOnce('completed');
    });
  };

  sharedAudioEl.src = objectUrl;
  sharedAudioEl.playbackRate = safeRate;

  try {
    await sharedAudioEl.play();
  } catch {
    if (myToken !== activePlaybackToken) return;
    // Repli Web Audio API si Safari/Chrome bloque <audio>.play() après un appel réseau asynchrone
    if (sharedAudioEl) {
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
    }
    if (activeObjectUrl === objectUrl) {
      revokeActiveUrl();
    }
    await playWithWebAudio(bytes, myToken, () => finishOnce('completed'), safeRate);
  }
}

/**
 * Joue un flux audio base64 et résout UNIQUEMENT quand la lecture est terminée ou interrompue.
 * Indispensable pour le Mode Écoute et les Situations séquentielles.
 */
export function playBase64AudioUntilEnded(
  base64: string,
  mimeType: string,
  playbackRate = 1
): Promise<'completed' | 'aborted'> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const settle = (val: 'completed' | 'aborted') => {
      if (settled) return;
      settled = true;
      resolve(val);
    };

    playBase64Audio(base64, mimeType, () => settle('completed'), playbackRate)
      .then(() => {
        // Si interrompu juste après le démarrage, wrap activeFinishCallback
        const prevCb = activeFinishCallback;
        if (prevCb && !settled) {
          activeFinishCallback = (outcome) => {
            prevCb(outcome);
            settle(outcome);
          };
        }
      })
      .catch((err) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      });
  });
}

// ============================================================================
// Enregistreur vocal compatible Safari iOS & Chrome Android -> WAV 16 kHz mono
// ============================================================================

export interface RecordedWavResult {
  wavBase64: string;
  durationSec: number;
  rms: number;
}

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  // Safari iOS préfère audio/mp4 ; Chrome Android / desktop préfère audio/webm;codecs=opus
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/mp4',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return '';
}

export class VoiceRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: BlobPart[] = [];
  private stopTimer: ReturnType<typeof setTimeout> | null = null;
  private tickTimer: ReturnType<typeof setInterval> | null = null;
  private startedAt = 0;
  private pendingResolve: ((res: RecordedWavResult) => void) | null = null;
  private pendingReject: ((err: Error) => void) | null = null;

  async start(options: {
    maxSeconds?: number;
    onTick?: (elapsedSec: number) => void;
    onAutoStop?: () => void;
  }): Promise<void> {
    unlockAudioPlayback();
    const maxSec = options.maxSeconds ?? MAX_UTTERANCE_SECONDS;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error(
        'Ton navigateur ne permet pas l’accès au micro (vérifie que la page est ouverte en HTTPS).'
      );
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        throw new Error(
          'Accès au micro refusé. Autorise le micro dans les réglages de ton navigateur puis réessaie.'
        );
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        throw new Error('Aucun micro détecté sur cet appareil.');
      }
      throw new Error('Impossible de démarrer le micro. Vérifie qu’aucune autre app ne l’utilise.');
    }

    this.chunks = [];
    const mimeType = pickSupportedMimeType();
    try {
      this.mediaRecorder = mimeType
        ? new MediaRecorder(this.stream, { mimeType })
        : new MediaRecorder(this.stream);
    } catch {
      this.cleanupStream();
      throw new Error('Format d’enregistrement non pris en charge par ce navigateur.');
    }

    this.mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      void this.finalizeRecording();
    };

    this.startedAt = performance.now();
    this.mediaRecorder.start(250);

    this.tickTimer = setInterval(() => {
      const elapsed = Math.min(maxSec, Math.floor((performance.now() - this.startedAt) / 1000));
      options.onTick?.(elapsed);
    }, 250);

    this.stopTimer = setTimeout(() => {
      options.onAutoStop?.();
    }, maxSec * 1000);
  }

  stop(): Promise<RecordedWavResult> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        reject(new Error('Aucun enregistrement actif.'));
        return;
      }
      this.pendingResolve = resolve;
      this.pendingReject = reject;
      this.clearTimers();
      this.mediaRecorder.stop();
    });
  }

  cancel(): void {
    this.clearTimers();
    this.pendingResolve = null;
    this.pendingReject = null;
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.onstop = null;
      this.mediaRecorder.stop();
    }
    this.cleanupStream();
  }

  private clearTimers(): void {
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.tickTimer) {
      clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
  }

  private cleanupStream(): void {
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    this.mediaRecorder = null;
  }

  private async finalizeRecording(): Promise<void> {
    const resolve = this.pendingResolve;
    const reject = this.pendingReject;
    this.pendingResolve = null;
    this.pendingReject = null;
    this.clearTimers();

    const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
    const rawBlob = new Blob(this.chunks, { type: mimeType });
    this.chunks = [];
    this.cleanupStream();

    if (rawBlob.size < 200) {
      reject?.(new Error('Enregistrement vide. Touche le micro et parle clairement.'));
      return;
    }

    try {
      const arrayBuffer = await rawBlob.arrayBuffer();
      const Ctor = getAudioContextConstructor();
      if (!Ctor) {
        throw new Error('Conversion WAV 16 kHz indisponible dans ce navigateur.');
      }
      const decodeCtx = sharedAudioCtx ?? new Ctor();
      sharedAudioCtx = decodeCtx;
      if (decodeCtx.state === 'suspended') {
        await decodeCtx.resume();
      }
      const audioBuffer = await decodeCtx.decodeAudioData(arrayBuffer.slice(0));

      // Mixage vers mono
      const length = audioBuffer.length;
      const mono = new Float32Array(length);
      if (audioBuffer.numberOfChannels === 1) {
        mono.set(audioBuffer.getChannelData(0));
      } else {
        const ch0 = audioBuffer.getChannelData(0);
        const ch1 = audioBuffer.getChannelData(1);
        for (let i = 0; i < length; i += 1) {
          mono[i] = (ch0[i] + ch1[i]) * 0.5;
        }
      }

      const rms = computeRmsEnergy(mono);
      if (rms < 0.0035) {
        reject?.(
          new Error(
            'On n’a détecté que du silence. Rapproche-toi du micro et parle un peu plus fort.'
          )
        );
        return;
      }

      const wavBytes = encodePcmToWav16kMono(mono, audioBuffer.sampleRate);
      const durationSec = Number(audioBuffer.duration.toFixed(2));
      if (durationSec < 0.25) {
        reject?.(new Error('Enregistrement trop court. Parle au moins une seconde.'));
        return;
      }

      resolve?.({
        wavBase64: uint8ToBase64(wavBytes),
        durationSec,
        rms,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Impossible de convertir l’enregistrement en WAV 16 kHz.';
      reject?.(new Error(message));
    }
  }
}
