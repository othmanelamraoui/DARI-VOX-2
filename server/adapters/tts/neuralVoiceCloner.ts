import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type * as OrtModule from 'onnxruntime-node';

const SAMPLE_RATE = 22050;
const N_FFT = 1024;
const HOP_SIZE = 256;
const WIN_SIZE = 1024;
const REFLECT_PAD = (N_FFT - HOP_SIZE) / 2; // 384
const N_BINS = N_FFT / 2 + 1; // 513
const EMBEDDING_DIM = 256;

const MODEL_CACHE_DIR = path.join(os.tmpdir(), 'darivox-cache', 'openvoice-v2');
const HF_BASE_URL = 'https://huggingface.co/voiceclonnx/openvoice-v2/resolve/main';

export const OTHMANE_VOICEPRINT_PATH = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'audio',
  'othmane',
  'othmane_se.json'
);

export const JAMAL_VOICEPRINT_PATH = path.resolve(
  process.cwd(),
  'public',
  'assets',
  'audio',
  'othmane',
  'jamal_se.json'
);

interface VoiceprintFile {
  version: number;
  engine: 'openvoice-v2-onnx';
  speaker: string;
  sampleRate: number;
  dim: number;
  segmentsCount: number;
  sourceDurationSec: number;
  createdAt: string;
  embedding: number[];
}

// ============================================================================
// Pure TypeScript Radix-2 Cooley-Tukey FFT (1024 pts) + PyTorch-exact STFT
// ============================================================================

const HANN_WINDOW = new Float32Array(WIN_SIZE);
for (let n = 0; n < WIN_SIZE; n++) {
  // Periodic Hann window matching torch.hann_window(1024, periodic=True)
  HANN_WINDOW[n] = 0.5 * (1 - Math.cos((2 * Math.PI * n) / WIN_SIZE));
}

const BIT_REVERSAL = new Uint16Array(N_FFT);
{
  const bits = Math.log2(N_FFT);
  for (let i = 0; i < N_FFT; i++) {
    let rev = 0;
    let x = i;
    for (let b = 0; b < bits; b++) {
      rev = (rev << 1) | (x & 1);
      x >>= 1;
    }
    BIT_REVERSAL[i] = rev;
  }
}

const TWIDDLE_COS = new Float64Array(N_FFT / 2);
const TWIDDLE_SIN = new Float64Array(N_FFT / 2);
for (let k = 0; k < N_FFT / 2; k++) {
  const angle = (-2 * Math.PI * k) / N_FFT;
  TWIDDLE_COS[k] = Math.cos(angle);
  TWIDDLE_SIN[k] = Math.sin(angle);
}

function fft1024InPlace(re: Float64Array, im: Float64Array): void {
  for (let i = 0; i < N_FFT; i++) {
    const j = BIT_REVERSAL[i];
    if (j > i) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  for (let size = 2; size <= N_FFT; size <<= 1) {
    const half = size >> 1;
    const step = N_FFT / size;
    for (let start = 0; start < N_FFT; start += size) {
      let twIdx = 0;
      for (let k = 0; k < half; k++) {
        const evenIdx = start + k;
        const oddIdx = evenIdx + half;
        const wr = TWIDDLE_COS[twIdx];
        const wi = TWIDDLE_SIN[twIdx];
        const or = re[oddIdx];
        const oi = im[oddIdx];
        const tr = wr * or - wi * oi;
        const ti = wr * oi + wi * or;
        re[oddIdx] = re[evenIdx] - tr;
        im[oddIdx] = im[evenIdx] - ti;
        re[evenIdx] += tr;
        im[evenIdx] += ti;
        twIdx += step;
      }
    }
  }
}

function reflectPadAudio(samples: Float32Array, pad: number): Float32Array {
  const n = samples.length;
  if (n <= 1) {
    return new Float32Array(n + 2 * pad);
  }
  const out = new Float32Array(n + 2 * pad);
  // Left reflect (PyTorch F.pad mode='reflect' does not repeat index 0)
  for (let i = 0; i < pad; i++) {
    let idx = pad - i;
    while (idx >= n || idx < 0) {
      if (idx >= n) idx = 2 * n - 2 - idx;
      if (idx < 0) idx = -idx;
    }
    out[i] = samples[idx];
  }
  out.set(samples, pad);
  // Right reflect (does not repeat index n - 1)
  for (let i = 0; i < pad; i++) {
    let idx = n - 2 - i;
    while (idx >= n || idx < 0) {
      if (idx < 0) idx = -idx;
      if (idx >= n) idx = 2 * n - 2 - idx;
    }
    out[pad + n + i] = samples[idx];
  }
  return out;
}

/**
 * Computes linear STFT magnitude matching upstream OpenVoice `spectrogram_torch`:
 * Hann window (periodic), n_fft=1024, hop=256, win=1024, reflect-pad 384, sqrt(Re^2 + Im^2 + 1e-6).
 * Returns BOTH layouts needed by the ONNX graphs:
 *  - timeMajor: [T, 513] for tone_ref_encoder
 *  - freqMajor: [513, T] for tone_converter
 */
export function computeOpenVoiceSpectrogram(samples: Float32Array): {
  frames: number;
  timeMajor: Float32Array;
  freqMajor: Float32Array;
} {
  const padded = reflectPadAudio(samples, REFLECT_PAD);
  const frames = Math.max(1, Math.floor((padded.length - N_FFT) / HOP_SIZE) + 1);
  const timeMajor = new Float32Array(frames * N_BINS);
  const freqMajor = new Float32Array(N_BINS * frames);

  const re = new Float64Array(N_FFT);
  const im = new Float64Array(N_FFT);

  for (let t = 0; t < frames; t++) {
    const offset = t * HOP_SIZE;
    for (let n = 0; n < N_FFT; n++) {
      const sample = offset + n < padded.length ? padded[offset + n] : 0;
      re[n] = sample * HANN_WINDOW[n];
      im[n] = 0;
    }
    fft1024InPlace(re, im);

    const tBase = t * N_BINS;
    for (let f = 0; f < N_BINS; f++) {
      const mag = Math.sqrt(re[f] * re[f] + im[f] * im[f] + 1e-6);
      timeMajor[tBase + f] = mag;
      freqMajor[f * frames + t] = mag;
    }
  }

  return { frames, timeMajor, freqMajor };
}

// ============================================================================
// FFmpeg Audio Decode / Encode Helpers (safe execFile, no shell)
// ============================================================================

function runFfmpeg(args: string[], input?: Buffer, timeoutMs = 15000): Promise<Buffer> {
  return new Promise<Buffer>((resolve, reject) => {
    const child = execFile(
      'ffmpeg',
      args,
      {
        encoding: 'buffer',
        maxBuffer: 64 * 1024 * 1024,
        timeout: timeoutMs,
      },
      (err, stdout, stderr) => {
        if (err) {
          const detail = stderr ? stderr.toString('utf8').slice(-260) : err.message;
          reject(new Error(`ffmpeg error: ${detail}`));
          return;
        }
        resolve(stdout);
      }
    );
    if (input && child.stdin) {
      child.stdin.on('error', () => {
        // ignore EPIPE if ffmpeg exited early
      });
      child.stdin.end(input);
    }
  });
}

export async function decodeAudioBufferToPcm22k(
  audioBuffer: Buffer,
  stripSilence = false
): Promise<Float32Array> {
  const args = ['-hide_banner', '-loglevel', 'error', '-i', 'pipe:0'];
  if (stripSilence) {
    args.push(
      '-af',
      'highpass=f=70,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-38dB:stop_periods=-1:stop_duration=0.18:stop_threshold=-38dB'
    );
  }
  args.push('-ac', '1', '-ar', String(SAMPLE_RATE), '-f', 'f32le', 'pipe:1');

  const raw = await runFfmpeg(args, audioBuffer);
  const sampleCount = Math.floor(raw.byteLength / 4);
  const out = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    out[i] = raw.readFloatLE(i * 4);
  }
  return out;
}

export async function decodeAudioFileToPcm22k(
  filePath: string,
  stripSilence = false
): Promise<Float32Array> {
  const args = ['-hide_banner', '-loglevel', 'error', '-i', filePath];
  if (stripSilence) {
    args.push(
      '-af',
      'highpass=f=70,silenceremove=start_periods=1:start_silence=0.05:start_threshold=-38dB:stop_periods=-1:stop_duration=0.18:stop_threshold=-38dB'
    );
  }
  args.push('-ac', '1', '-ar', String(SAMPLE_RATE), '-f', 'f32le', 'pipe:1');

  const raw = await runFfmpeg(args);
  const sampleCount = Math.floor(raw.byteLength / 4);
  const out = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    out[i] = raw.readFloatLE(i * 4);
  }
  return out;
}

export async function encodePcm22kToMp3(samples: Float32Array): Promise<Buffer> {
  // Peak-normalize gently so output volume matches studio clips cleanly
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const a = Math.abs(samples[i]);
    if (a > peak) peak = a;
  }
  const gain = peak > 0.01 ? Math.min(2.2, 0.92 / peak) : 1.0;

  const pcmBuf = Buffer.allocUnsafe(samples.length * 4);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-0.99, Math.min(0.99, samples[i] * gain));
    pcmBuf.writeFloatLE(v, i * 4);
  }

  return runFfmpeg(
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-f',
      'f32le',
      '-ar',
      String(SAMPLE_RATE),
      '-ac',
      '1',
      '-i',
      'pipe:0',
      '-af',
      'highpass=f=65,alimiter=limit=0.95',
      '-c:a',
      'libmp3lame',
      '-b:a',
      '128k',
      '-f',
      'mp3',
      'pipe:1',
    ],
    pcmBuf
  );
}

// ============================================================================
// ONNX Session Manager (lazy-loaded & auto-downloaded if missing)
// ============================================================================

let ortMod: typeof OrtModule | null = null;
let refEncoderSession: OrtModule.InferenceSession | null = null;
let converterSession: OrtModule.InferenceSession | null = null;
let activeConverterModelName: 'tone_converter.onnx' | 'tone_converter_q8.onnx' = 'tone_converter.onnx';
let sessionInitPromise: Promise<void> | null = null;
let lastNeuralCloneError: string | null = null;

function shouldUseQuantizedConverter(): boolean {
  // Default to full FP32 tone_converter.onnx for cleaner vocal fidelity unless explicitly overridden
  return process.env.OPENVOICE_QUANTIZED === 'true';
}

async function ensureModelFile(filename: string): Promise<string> {
  if (!fs.existsSync(MODEL_CACHE_DIR)) {
    fs.mkdirSync(MODEL_CACHE_DIR, { recursive: true });
  }
  const targetPath = path.join(MODEL_CACHE_DIR, filename);
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 500_000) {
    return targetPath;
  }

  const url = `${HF_BASE_URL}/${filename}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
  if (!res.ok) {
    throw new Error(`Impossible de télécharger ${filename} (HTTP ${res.status}).`);
  }
  const arr = Buffer.from(await res.arrayBuffer());
  const tmpPath = `${targetPath}.tmp`;
  fs.writeFileSync(tmpPath, arr);
  fs.renameSync(tmpPath, targetPath);
  return targetPath;
}

export async function ensureNeuralClonerReady(): Promise<void> {
  if (refEncoderSession && converterSession) return;
  if (sessionInitPromise) return sessionInitPromise;

  sessionInitPromise = (async () => {
    try {
      const converterFile: 'tone_converter.onnx' | 'tone_converter_q8.onnx' =
        shouldUseQuantizedConverter() ? 'tone_converter_q8.onnx' : 'tone_converter.onnx';
      activeConverterModelName = converterFile;

      const [refPath, convPath] = await Promise.all([
        ensureModelFile('tone_ref_encoder.onnx'),
        ensureModelFile(converterFile),
      ]);

      const ort = ortMod ?? (await import('onnxruntime-node'));
      ortMod = ort;

      const sessionOpts: OrtModule.InferenceSession.SessionOptions = {
        executionProviders: ['cpu'],
        intraOpNumThreads: 2,
        interOpNumThreads: 1,
        graphOptimizationLevel: 'all',
      };

      const [refSess, convSess] = await Promise.all([
        ort.InferenceSession.create(refPath, sessionOpts),
        ort.InferenceSession.create(convPath, sessionOpts),
      ]);

      refEncoderSession = refSess;
      converterSession = convSess;
      lastNeuralCloneError = null;
    } catch (err) {
      lastNeuralCloneError = err instanceof Error ? err.message : String(err);
      throw err;
    }
  })();

  try {
    await sessionInitPromise;
  } finally {
    sessionInitPromise = null;
  }
}

// ============================================================================
// Speaker Embedding Extraction & Voiceprint Persistence
// ============================================================================

async function runRefEncoder(samples: Float32Array): Promise<Float32Array> {
  await ensureNeuralClonerReady();
  if (!refEncoderSession || !ortMod) {
    throw new Error('OpenVoice tone_ref_encoder session non initialisée.');
  }
  const { frames, timeMajor } = computeOpenVoiceSpectrogram(samples);
  const specTensor = new ortMod.Tensor('float32', timeMajor, [1, frames, N_BINS]);
  const results = await refEncoderSession.run({ spec: specTensor });
  const embTensor = results.tone_embedding;
  if (!embTensor || embTensor.data.length !== EMBEDDING_DIM) {
    throw new Error('Embedding vocal OpenVoice invalide.');
  }
  return new Float32Array(embTensor.data as Float32Array);
}

/**
 * Extracts a clean 256-dim speaker embedding from speech-only segments (matching OpenVoice se_extractor).
 */
export async function extractSpeakerEmbeddingFromPcm(samples: Float32Array): Promise<{
  embedding: Float32Array;
  segmentsCount: number;
  durationSec: number;
}> {
  const durationSec = samples.length / SAMPLE_RATE;
  // Split into ~3.5s chunks (matching OpenVoice reference chunking) and average embeddings
  const chunkSamples = Math.floor(3.5 * SAMPLE_RATE);
  const minChunkSamples = Math.floor(1.0 * SAMPLE_RATE);

  const embeddings: Float32Array[] = [];
  if (samples.length <= chunkSamples + minChunkSamples) {
    embeddings.push(await runRefEncoder(samples));
  } else {
    for (let start = 0; start < samples.length; start += chunkSamples) {
      const end = Math.min(samples.length, start + chunkSamples);
      if (end - start < minChunkSamples && embeddings.length > 0) break;
      const chunk = samples.subarray(start, end);
      embeddings.push(await runRefEncoder(chunk));
    }
  }

  const avg = new Float32Array(EMBEDDING_DIM);
  for (const emb of embeddings) {
    for (let i = 0; i < EMBEDDING_DIM; i++) {
      avg[i] += emb[i] / embeddings.length;
    }
  }

  return {
    embedding: avg,
    segmentsCount: embeddings.length,
    durationSec: Number(durationSec.toFixed(2)),
  };
}

function loadVoiceprint(filePath: string): Float32Array | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as VoiceprintFile;
    if (
      raw &&
      Array.isArray(raw.embedding) &&
      raw.embedding.length === EMBEDDING_DIM &&
      raw.embedding.every((n) => typeof n === 'number' && Number.isFinite(n))
    ) {
      return Float32Array.from(raw.embedding);
    }
  } catch {
    // ignore corrupt file
  }
  return null;
}

function saveVoiceprint(
  filePath: string,
  speaker: string,
  embedding: Float32Array,
  segmentsCount: number,
  sourceDurationSec: number
): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const payload: VoiceprintFile = {
    version: 1,
    engine: 'openvoice-v2-onnx',
    speaker,
    sampleRate: SAMPLE_RATE,
    dim: EMBEDDING_DIM,
    segmentsCount,
    sourceDurationSec,
    createdAt: new Date().toISOString(),
    embedding: Array.from(embedding),
  };
  fs.writeFileSync(filePath, JSON.stringify(payload), 'utf8');
}

let cachedOthmaneEmbedding: Float32Array | null = null;
let cachedJamalEmbedding: Float32Array | null = null;

export async function getOthmaneVoiceprint(referenceAudioPath: string): Promise<Float32Array> {
  if (cachedOthmaneEmbedding) return cachedOthmaneEmbedding;
  const fromDisk = loadVoiceprint(OTHMANE_VOICEPRINT_PATH);
  if (fromDisk) {
    cachedOthmaneEmbedding = fromDisk;
    return fromDisk;
  }

  const pcm = await decodeAudioFileToPcm22k(referenceAudioPath, true);
  if (pcm.length < SAMPLE_RATE) {
    throw new Error('Audio de référence Othmane trop court pour extraire son empreinte vocale.');
  }
  const { embedding, segmentsCount, durationSec } = await extractSpeakerEmbeddingFromPcm(pcm);
  saveVoiceprint(OTHMANE_VOICEPRINT_PATH, 'othmane-official', embedding, segmentsCount, durationSec);
  cachedOthmaneEmbedding = embedding;
  return embedding;
}

export function getCachedJamalVoiceprint(): Float32Array | null {
  if (cachedJamalEmbedding) return cachedJamalEmbedding;
  const fromDisk = loadVoiceprint(JAMAL_VOICEPRINT_PATH);
  if (fromDisk) {
    cachedJamalEmbedding = fromDisk;
  }
  return cachedJamalEmbedding;
}

export async function saveJamalVoiceprintFromAudioBuffer(mp3Buffer: Buffer): Promise<Float32Array> {
  const pcm = await decodeAudioBufferToPcm22k(mp3Buffer, true);
  const { embedding, segmentsCount, durationSec } = await extractSpeakerEmbeddingFromPcm(pcm);
  saveVoiceprint(JAMAL_VOICEPRINT_PATH, 'ar-MA-JamalNeural', embedding, segmentsCount, durationSec);
  cachedJamalEmbedding = embedding;
  return embedding;
}

// ============================================================================
// Core Neural Voice Cloning Conversion (Source Speech -> Othmane's Voice)
// ============================================================================

// Serialize heavy ONNX converter calls to keep 2-vCPU latency predictable and memory bounded
let conversionQueue: Promise<unknown> = Promise.resolve();

function enqueueConversion<T>(fn: () => Promise<T>): Promise<T> {
  const next = conversionQueue.then(fn, fn);
  conversionQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

/**
 * Converts a base Moroccan Darija audio clip (MP3/WAV buffer) into Othmane's exact neural voice clone
 * using OpenVoice v2 Tone Color Converter (VITS flow + HiFi-GAN vocoder in ONNX).
 */
export async function cloneSpeechToOthmaneVoice(params: {
  sourceAudioBuffer: Buffer;
  referenceAudioPath: string;
  baseSpeakerEmbedding?: Float32Array | null;
}): Promise<{
  mp3Buffer: Buffer;
  modelName: string;
  conversionMs: number;
}> {
  return enqueueConversion(async () => {
    const start = performance.now();
    await ensureNeuralClonerReady();
    if (!converterSession) {
      throw new Error('Session OpenVoice tone_converter non initialisée.');
    }

    const [sourcePcm, targetEmbedding] = await Promise.all([
      decodeAudioBufferToPcm22k(params.sourceAudioBuffer, false),
      getOthmaneVoiceprint(params.referenceAudioPath),
    ]);

    if (sourcePcm.length < 2048) {
      throw new Error('Audio source trop court pour la conversion vocale.');
    }

    const { frames, timeMajor, freqMajor } = computeOpenVoiceSpectrogram(sourcePcm);

    // Use the clean multi-sentence Jamal base speaker embedding when available (much cleaner on short words),
    // blended lightly with the utterance's own embedding for smooth prosody preservation.
    const ort = ortMod!;
    let srcEmbedding = params.baseSpeakerEmbedding ?? getCachedJamalVoiceprint();
    if (!srcEmbedding) {
      const specRef = new ort.Tensor('float32', timeMajor, [1, frames, N_BINS]);
      const refOut = await refEncoderSession!.run({ spec: specRef });
      srcEmbedding = new Float32Array(refOut.tone_embedding.data as Float32Array);
    }

    const specTensor = new ort.Tensor('float32', freqMajor, [1, N_BINS, frames]);
    const specLengthsTensor = new ort.Tensor('int64', BigInt64Array.from([BigInt(frames)]), [1]);
    const srcGTensor = new ort.Tensor('float32', srcEmbedding, [1, EMBEDDING_DIM, 1]);
    const tgtGTensor = new ort.Tensor('float32', targetEmbedding, [1, EMBEDDING_DIM, 1]);

    const out = await converterSession.run({
      spec: specTensor,
      spec_lengths: specLengthsTensor,
      src_g: srcGTensor,
      tgt_g: tgtGTensor,
    });

    const audioTensor = out.audio;
    if (!audioTensor || audioTensor.data.length < 1024) {
      throw new Error('Sortie audio OpenVoice vide ou invalide.');
    }

    const wavSamples = audioTensor.data as Float32Array;
    const mp3Buffer = await encodePcm22kToMp3(wavSamples);

    return {
      mp3Buffer,
      modelName: `openvoice-v2-${activeConverterModelName === 'tone_converter_q8.onnx' ? 'q8' : 'fp32'}`,
      conversionMs: Math.round(performance.now() - start),
    };
  });
}

export function getNeuralClonerStatus() {
  const voiceprintExists = fs.existsSync(OTHMANE_VOICEPRINT_PATH);
  const jamalVoiceprintExists = fs.existsSync(JAMAL_VOICEPRINT_PATH);
  const modelsDownloaded =
    fs.existsSync(path.join(MODEL_CACHE_DIR, 'tone_ref_encoder.onnx')) &&
    (fs.existsSync(path.join(MODEL_CACHE_DIR, 'tone_converter.onnx')) ||
      fs.existsSync(path.join(MODEL_CACHE_DIR, 'tone_converter_q8.onnx')));

  return {
    engine: 'OpenVoice v2 ONNX (local neural voice cloning)',
    ready: Boolean(voiceprintExists || modelsDownloaded),
    loadedInMemory: Boolean(refEncoderSession && converterSession),
    activeModel: activeConverterModelName,
    othmaneVoiceprintReady: voiceprintExists,
    baseSpeakerVoiceprintReady: jamalVoiceprintExists,
    lastError: lastNeuralCloneError,
  };
}
