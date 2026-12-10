import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { TtsResult } from '../../../src/shared/types.ts';
import {
  isValidPackedEntry,
  normalizeSamiAudioKey,
  SAFE_SAMI_FILENAME_RE,
  SAFE_SAMI_PACK_RE,
  type SamiLibraryManifest,
  type SamiManifestEntry,
} from '../../../src/shared/samiAudioKey.ts';
import { DEFAULT_FASIHTTS_SAMI_VOICE_ID } from './fasihVoice.ts';

export const SAMI_LIBRARY_DIR = path.resolve(process.cwd(), 'public', 'assets', 'audio', 'sami');
export const SAMI_MANIFEST_PATH = path.join(SAMI_LIBRARY_DIR, 'manifest.json');
const MIN_STATIC_MP3_BYTES = 300;

interface LoadedManifestState {
  packs: string[];
  entries: Record<string, SamiManifestEntry>;
}

let cachedState: LoadedManifestState | null = null;
let cachedManifestMtimeMs = -1;

function ensureLibraryDir(): void {
  if (!fs.existsSync(SAMI_LIBRARY_DIR)) {
    fs.mkdirSync(SAMI_LIBRARY_DIR, { recursive: true });
  }
}

function loadStateFromDisk(): LoadedManifestState {
  try {
    if (!fs.existsSync(SAMI_MANIFEST_PATH)) {
      cachedState = { packs: [], entries: {} };
      cachedManifestMtimeMs = 0;
      return cachedState;
    }
    const stat = fs.statSync(SAMI_MANIFEST_PATH);
    if (cachedState && stat.mtimeMs === cachedManifestMtimeMs) {
      return cachedState;
    }
    const raw = fs.readFileSync(SAMI_MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<SamiLibraryManifest>;
    const packs: string[] = [];
    if (Array.isArray(parsed?.packs)) {
      for (const p of parsed.packs) {
        if (typeof p === 'string' && SAFE_SAMI_PACK_RE.test(p)) {
          packs.push(p);
        }
      }
    }
    const entries: Record<string, SamiManifestEntry> = {};
    if (parsed && parsed.entries && typeof parsed.entries === 'object') {
      for (const [k, v] of Object.entries(parsed.entries)) {
        if (typeof k !== 'string') continue;
        if (typeof v === 'string' && SAFE_SAMI_FILENAME_RE.test(v)) {
          entries[k] = v;
        } else if (isValidPackedEntry(v) && v[0] < packs.length) {
          entries[k] = v;
        }
      }
    }
    cachedState = { packs, entries };
    cachedManifestMtimeMs = stat.mtimeMs;
    return cachedState;
  } catch {
    cachedState = cachedState ?? { packs: [], entries: {} };
    return cachedState;
  }
}

export function computeSamiAudioFilename(normalizedKey: string): string {
  const hash = crypto.createHash('sha256').update(normalizedKey, 'utf8').digest('hex').slice(0, 16);
  return `${hash}.mp3`;
}

function resolveSafeFilePath(filename: string, pattern: RegExp): string | null {
  if (!pattern.test(filename)) return null;
  const fullPath = path.resolve(SAMI_LIBRARY_DIR, filename);
  if (!fullPath.startsWith(SAMI_LIBRARY_DIR + path.sep)) return null;
  return fullPath;
}

function readClipBuffer(state: LoadedManifestState, entry: SamiManifestEntry): Buffer | null {
  try {
    if (typeof entry === 'string') {
      const fullPath = resolveSafeFilePath(entry, SAFE_SAMI_FILENAME_RE);
      if (!fullPath) return null;
      const buf = fs.readFileSync(fullPath);
      return buf.length >= MIN_STATIC_MP3_BYTES ? buf : null;
    }

    if (isValidPackedEntry(entry)) {
      const [packIdx, offset, length] = entry;
      const packName = state.packs[packIdx];
      if (!packName) return null;
      const packPath = resolveSafeFilePath(packName, SAFE_SAMI_PACK_RE);
      if (!packPath) return null;
      const fd = fs.openSync(packPath, 'r');
      try {
        const buf = Buffer.alloc(length);
        const bytesRead = fs.readSync(fd, buf, 0, length, offset);
        if (bytesRead < MIN_STATIC_MP3_BYTES) return null;
        return bytesRead === length ? buf : buf.subarray(0, bytesRead);
      } finally {
        fs.closeSync(fd);
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function hasStaticSamiAudio(rawArabicText: string): boolean {
  const key = normalizeSamiAudioKey(rawArabicText);
  if (!key) return false;
  const state = loadStateFromDisk();
  const entry = state.entries[key];
  if (!entry) return false;

  if (typeof entry === 'string') {
    const fullPath = resolveSafeFilePath(entry, SAFE_SAMI_FILENAME_RE);
    if (!fullPath) return false;
    try {
      const stat = fs.statSync(fullPath);
      return stat.isFile() && stat.size >= MIN_STATIC_MP3_BYTES;
    } catch {
      return false;
    }
  }

  if (isValidPackedEntry(entry)) {
    const [packIdx, offset, length] = entry;
    const packName = state.packs[packIdx];
    if (!packName) return false;
    const packPath = resolveSafeFilePath(packName, SAFE_SAMI_PACK_RE);
    if (!packPath) return false;
    try {
      const stat = fs.statSync(packPath);
      return stat.isFile() && offset + length <= stat.size;
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Recherche instantanée sur disque (0 appel API, 0 crédit FasihTTS) d'un MP3 Sami pré-enregistré
 * (supporte les paquets pack_XX.bin v2 par lecture directe d'offset et les fichiers .mp3 individuels).
 */
export function lookupStaticSamiAudio(rawArabicText: string): TtsResult | null {
  const key = normalizeSamiAudioKey(rawArabicText);
  if (!key) return null;
  const state = loadStateFromDisk();
  const entry = state.entries[key];
  if (!entry) return null;

  const buf = readClipBuffer(state, entry);
  if (!buf) return null;

  return {
    providerId: 'fasihtts',
    providerLabel: 'FasihTTS · Sami (bibliothèque statique locale)',
    model: `fasihtts-hd · ${DEFAULT_FASIHTTS_SAMI_VOICE_ID} (static)`,
    voiceId: 'fasihtts-sami',
    voiceLabel: 'Sami (Darija)',
    sentText: rawArabicText.trim(),
    audioBase64: buf.toString('base64'),
    mimeType: 'audio/mpeg',
    latencyMs: 0,
    characterCount: rawArabicText.trim().length,
    estimatedCostUsd: 0,
    isDemo: false,
    cached: true,
  };
}

/**
 * Archive définitivement un nouveau MP3 généré par FasihTTS Sami dans /public/assets/audio/sami/
 * en préservant tous les paquets binaires existants dans manifest.json.
 */
export function saveStaticSamiAudio(rawArabicText: string, mp3Buffer: Buffer): string | null {
  const key = normalizeSamiAudioKey(rawArabicText);
  if (!key || !mp3Buffer || mp3Buffer.length < MIN_STATIC_MP3_BYTES) {
    return null;
  }

  try {
    ensureLibraryDir();
    const filename = computeSamiAudioFilename(key);
    const fullPath = resolveSafeFilePath(filename, SAFE_SAMI_FILENAME_RE);
    if (!fullPath) return null;

    const tmpAudioPath = `${fullPath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpAudioPath, mp3Buffer);
    fs.renameSync(tmpAudioPath, fullPath);

    const prev = loadStateFromDisk();
    const entries: Record<string, SamiManifestEntry> = { ...prev.entries, [key]: filename };
    const manifest: SamiLibraryManifest = {
      version: prev.packs.length > 0 ? 2 : 1,
      voice: DEFAULT_FASIHTTS_SAMI_VOICE_ID,
      count: Object.keys(entries).length,
      updatedAt: new Date().toISOString(),
      ...(prev.packs.length > 0 ? { packs: prev.packs } : {}),
      entries,
    };
    const tmpManifestPath = `${SAMI_MANIFEST_PATH}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpManifestPath, JSON.stringify(manifest), 'utf8');
    fs.renameSync(tmpManifestPath, SAMI_MANIFEST_PATH);

    const stat = fs.statSync(SAMI_MANIFEST_PATH);
    cachedState = { packs: prev.packs, entries };
    cachedManifestMtimeMs = stat.mtimeMs;
    return filename;
  } catch (err) {
    console.warn(
      '[SamiLibrary] Impossible d’archiver le MP3 statique :',
      err instanceof Error ? err.message : String(err)
    );
    return null;
  }
}

export function getStaticSamiLibraryStats(): {
  count: number;
  packs: number;
  manifestExists: boolean;
} {
  const state = loadStateFromDisk();
  return {
    count: Object.keys(state.entries).length,
    packs: state.packs.length,
    manifestExists: fs.existsSync(SAMI_MANIFEST_PATH),
  };
}
