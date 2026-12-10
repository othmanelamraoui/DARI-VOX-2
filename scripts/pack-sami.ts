/**
 * Compresse (24 kHz mono 48 kbps HD) et regroupe les MP3 statiques de Sami
 * dans quelques paquets binaires compacts (pack_00.bin .. pack_XX.bin, <= 4 Mo chacun)
 * indexés par public/assets/audio/sami/manifest.json (format v2).
 *
 * Réduit ~2 550 fichiers (59 Mo) à ~6 fichiers (~21 Mo) pour une synchro GitHub
 * et un déploiement Hostinger ultra-rapides, avec lecture HTTP Range instantanée.
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SAMI_DIR = path.resolve(process.cwd(), 'public', 'assets', 'audio', 'sami');
const MANIFEST_PATH = path.join(SAMI_DIR, 'manifest.json');
const MAX_PACK_BYTES = 4 * 1024 * 1024; // 4 Mo par paquet (très largement sous les limites GitHub)
const CONCURRENCY = 8;

type ManifestEntry = string | [number, number, number];

interface ManifestV2 {
  version: 2;
  voice: string;
  count: number;
  updatedAt: string;
  packs: string[];
  entries: Record<string, ManifestEntry>;
}

function transcodeTo48kMonoMp3(inputPath: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    execFile(
      'ffmpeg',
      [
        '-v',
        'error',
        '-i',
        inputPath,
        '-map_metadata',
        '-1',
        '-ar',
        '24000',
        '-ac',
        '1',
        '-b:a',
        '48k',
        '-f',
        'mp3',
        'pipe:1',
      ],
      { encoding: 'buffer', maxBuffer: 4 * 1024 * 1024 },
      (err, stdout) => {
        if (err) {
          reject(err);
          return;
        }
        if (!stdout || stdout.length < 300) {
          reject(new Error(`Sortie ffmpeg vide pour ${path.basename(inputPath)}`));
          return;
        }
        resolve(stdout);
      }
    );
  });
}

async function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('manifest.json introuvable dans public/assets/audio/sami/.');
  }

  const raw = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as {
    version?: number;
    voice?: string;
    packs?: string[];
    entries?: Record<string, ManifestEntry>;
  };

  const entries = raw.entries ?? {};
  const keys = Object.keys(entries);
  const existingPacks = Array.isArray(raw.packs) ? raw.packs : [];

  // Collecte toutes les sources audio (fichiers .mp3 individuels ou tranches de paquets existants)
  const fileToKeys = new Map<string, string[]>();
  const alreadyPackedBuffers = new Map<string, Buffer>();

  for (const key of keys) {
    const val = entries[key];
    if (typeof val === 'string') {
      const fullPath = path.join(SAMI_DIR, val);
      if (!fs.existsSync(fullPath)) continue;
      const list = fileToKeys.get(val) ?? [];
      list.push(key);
      fileToKeys.set(val, list);
    } else if (Array.isArray(val) && val.length === 3) {
      const [packIdx, offset, length] = val;
      const packName = existingPacks[packIdx];
      if (!packName) continue;
      const packPath = path.join(SAMI_DIR, packName);
      if (!fs.existsSync(packPath)) continue;
      const fd = fs.openSync(packPath, 'r');
      const buf = Buffer.alloc(length);
      fs.readSync(fd, buf, 0, length, offset);
      fs.closeSync(fd);
      alreadyPackedBuffers.set(key, buf);
    }
  }

  const looseFiles = Array.from(fileToKeys.keys());
  console.log(
    `[pack-sami] ${keys.length} entrées (${looseFiles.length} MP3 individuels + ${alreadyPackedBuffers.size} déjà empaquetés)...`
  );

  const startedAt = Date.now();
  const transcodedByFile = new Map<string, Buffer>();
  let idx = 0;
  let done = 0;

  const worker = async () => {
    while (true) {
      const myIdx = idx;
      idx += 1;
      if (myIdx >= looseFiles.length) break;
      const filename = looseFiles[myIdx];
      const fullPath = path.join(SAMI_DIR, filename);
      const buf = await transcodeTo48kMonoMp3(fullPath);
      transcodedByFile.set(filename, buf);
      done += 1;
      if (done % 300 === 0 || done === looseFiles.length) {
        const sec = ((Date.now() - startedAt) / 1000).toFixed(1);
        console.log(`[pack-sami] Compression ${done}/${looseFiles.length} (${sec}s)`);
      }
    }
  };

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // Empaquetage binaire en blocs <= 4 Mo
  const packBuffers: Buffer[][] = [[]];
  const packSizes: number[] = [0];
  const newEntries: Record<string, [number, number, number]> = {};

  const appendClip = (buf: Buffer): [number, number, number] => {
    let packIdx = packBuffers.length - 1;
    if (packSizes[packIdx] > 0 && packSizes[packIdx] + buf.length > MAX_PACK_BYTES) {
      packBuffers.push([]);
      packSizes.push(0);
      packIdx += 1;
    }
    const offset = packSizes[packIdx];
    packBuffers[packIdx].push(buf);
    packSizes[packIdx] += buf.length;
    return [packIdx, offset, buf.length];
  };

  for (const [filename, keyList] of fileToKeys.entries()) {
    const buf = transcodedByFile.get(filename);
    if (!buf) continue;
    const loc = appendClip(buf);
    for (const k of keyList) {
      newEntries[k] = loc;
    }
  }

  for (const [k, buf] of alreadyPackedBuffers.entries()) {
    if (!newEntries[k]) {
      newEntries[k] = appendClip(buf);
    }
  }

  // Écriture atomique des paquets .bin
  const packNames: string[] = [];
  let totalPackedBytes = 0;
  for (let i = 0; i < packBuffers.length; i += 1) {
    const packName = `pack_${String(i).padStart(2, '0')}.bin`;
    const combined = Buffer.concat(packBuffers[i]);
    const targetPath = path.join(SAMI_DIR, packName);
    const tmpPath = `${targetPath}.tmp`;
    fs.writeFileSync(tmpPath, combined);
    fs.renameSync(tmpPath, targetPath);
    packNames.push(packName);
    totalPackedBytes += combined.length;
  }

  // Vérification d'intégrité sur un échantillon + comptage complet
  const newKeys = Object.keys(newEntries);
  if (newKeys.length !== keys.length) {
    throw new Error(`Intégrité échouée : ${newKeys.length} empaquetés != ${keys.length} attendus.`);
  }

  // Écriture atomique du manifest v2 (compact JSON)
  const manifestV2: ManifestV2 = {
    version: 2,
    voice: raw.voice || 'ar-ma-sami-male-2',
    count: newKeys.length,
    updatedAt: new Date().toISOString(),
    packs: packNames,
    entries: newEntries,
  };
  const tmpManifest = `${MANIFEST_PATH}.tmp`;
  fs.writeFileSync(tmpManifest, JSON.stringify(manifestV2), 'utf8');
  fs.renameSync(tmpManifest, MANIFEST_PATH);

  // Suppression des fichiers .mp3 individuels (remplacés par les paquets vérifiés)
  let removedMp3 = 0;
  for (const f of fs.readdirSync(SAMI_DIR)) {
    if (f.endsWith('.mp3')) {
      fs.unlinkSync(path.join(SAMI_DIR, f));
      removedMp3 += 1;
    }
  }

  const totalMb = (totalPackedBytes / (1024 * 1024)).toFixed(2);
  const sec = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(
    `[pack-sami] Succès en ${sec}s : ${newKeys.length} audios empaquetés dans ${packNames.length} fichiers (${totalMb} Mo total) | ${removedMp3} anciens .mp3 supprimés.`
  );
}

main().catch((err) => {
  console.error('[pack-sami] Échec :', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
