/**
 * Normalisation canonique partagée (client + serveur) pour indexer les fichiers
 * MP3 pré-enregistrés de la voix Sami (FasihTTS) dans /public/assets/audio/sami/.
 * Supporte le format v2 empaqueté ([packIdx, offset, length] dans pack_XX.bin)
 * ainsi que les fichiers individuels (<hash>.mp3).
 */
export const SAFE_SAMI_FILENAME_RE = /^[a-f0-9]{16}\.mp3$/;
export const SAFE_SAMI_PACK_RE = /^pack_\d{2}\.bin$/;

export type SamiManifestEntry = string | [number, number, number];

export interface SamiLibraryManifest {
  version: 1 | 2;
  voice: string;
  count: number;
  updatedAt: string;
  packs?: string[];
  entries: Record<string, SamiManifestEntry>;
}

export function isValidPackedEntry(val: unknown): val is [number, number, number] {
  return (
    Array.isArray(val) &&
    val.length === 3 &&
    Number.isInteger(val[0]) &&
    val[0] >= 0 &&
    Number.isInteger(val[1]) &&
    val[1] >= 0 &&
    Number.isInteger(val[2]) &&
    val[2] >= 300 &&
    val[2] <= 4 * 1024 * 1024
  );
}

export function normalizeSamiAudioKey(rawArabicText: string): string {
  return rawArabicText
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[؟?!.,،؛:"'«»“”()[\]{}\-—–/\\…•·*]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
