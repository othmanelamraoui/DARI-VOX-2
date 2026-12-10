/**
 * Script résumable de pré-enregistrement statique de la voix Sami (FasihTTS)
 * dans /public/assets/audio/sami/ + manifest.json.
 *
 * Chaque phrase générée par le serveur local (/api/tts) est archivée définitivement
 * sur disque -> 0 crédit FasihTTS consommé en ligne (y compris sur hébergement statique Hostinger).
 *
 * Usage :
 *   npx tsx scripts/prebake-sami.ts --limit 100 --concurrency 4
 *   npx tsx scripts/prebake-sami.ts --only sounds
 *   npx tsx scripts/prebake-sami.ts --all
 */
import { DARIJA_SOUNDS } from '../src/shared/darijaSounds.ts';
import { MOROCCO_REGIONS } from '../src/shared/moroccoCulture.ts';
import { PROGRESSIVE_UNITS } from '../src/shared/progressiveCurriculum.ts';
import { LISTENING_SITUATIONS, VOCABULARY_DECK } from '../src/shared/extraContent.ts';
import { DEFAULT_LAB_PHRASES } from '../src/shared/labPhrases.ts';
import { normalizeSamiAudioKey } from '../src/shared/samiAudioKey.ts';
import {
  getStaticSamiLibraryStats,
  hasStaticSamiAudio,
} from '../server/adapters/tts/samiLibrary.ts';

interface PhraseItem {
  category: 'sounds' | 'regions' | 'curriculum' | 'situations' | 'vocab' | 'lab';
  text: string;
  key: string;
}

function collectAllPlayablePhrases(only: string): PhraseItem[] {
  const seen = new Set<string>();
  const items: PhraseItem[] = [];

  const push = (category: PhraseItem['category'], raw?: string) => {
    if (!raw || typeof raw !== 'string') return;
    if (only !== 'all' && only !== category) return;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const key = normalizeSamiAudioKey(trimmed);
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push({ category, text: trimmed, key });
  };

  // 1. Guide des sons Darija (priorité 1 : tout premier écran audio)
  for (const s of DARIJA_SOUNDS) {
    for (const ex of s.examples) {
      push('sounds', ex.darijaArabic);
    }
  }

  // 2. Expressions régionales (Carte du Maroc)
  for (const r of MOROCCO_REGIONS) {
    for (const ex of r.speech.expressions) {
      push('regions', ex.darijaArabic);
    }
  }

  // 3. Phrases de référence Lab
  for (const lp of DEFAULT_LAB_PHRASES) {
    push('lab', lp.darijaArabic);
  }

  // 4. Parcours progressif 500 niveaux (mots puis phrases puis répliques)
  for (const unit of PROGRESSIVE_UNITS) {
    for (const lesson of unit.lessons) {
      for (const entry of lesson.entries) {
        push('curriculum', entry.darijaArabic);
        push('curriculum', entry.sentenceArabic);
        push('curriculum', entry.promptArabic);
      }
    }
  }

  // 5. 55 Situations du quotidien
  for (const sit of LISTENING_SITUATIONS) {
    for (const line of sit.dialogue) {
      push('situations', line.darijaArabic);
    }
  }

  // 6. Lexique complet (1 382 mots CSV + parcours)
  for (const word of VOCABULARY_DECK) {
    push('vocab', word.darijaArabic);
  }

  return items;
}

function parseArg(flag: string, fallback: string): string {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  return fallback;
}

async function main() {
  const serverUrl = parseArg('--server', 'http://127.0.0.1:3000').replace(/\/+$/, '');
  const only = parseArg('--only', 'all');
  const concurrency = Math.max(1, Math.min(8, Number(parseArg('--concurrency', '4')) || 4));
  const delayMs = Math.max(0, Number(parseArg('--delayMs', '1100')) || 1100);
  const limitArg = parseArg('--limit', process.argv.includes('--all') ? '10000' : '150');
  const limit = Math.max(1, Number(limitArg) || 150);

  const allItems = collectAllPlayablePhrases(only);
  const pending = allItems.filter((item) => !hasStaticSamiAudio(item.text));
  const batch = pending.slice(0, limit);

  const byCat: Record<string, { total: number; pending: number }> = {};
  for (const item of allItems) {
    byCat[item.category] = byCat[item.category] ?? { total: 0, pending: 0 };
    byCat[item.category].total += 1;
  }
  for (const item of pending) {
    byCat[item.category].pending += 1;
  }

  const initialStats = getStaticSamiLibraryStats();
  console.log(
    `[prebake-sami] Inventaire (${only}) : ${allItems.length} phrases uniques | Déjà enregistrées : ${initialStats.count} | Restantes : ${pending.length} | Ce lot : ${batch.length} (concurrence=${concurrency}, pause=${delayMs}ms)`
  );
  console.log(
    `[prebake-sami] Par section : ${Object.entries(byCat)
      .map(([c, v]) => `${c}=${v.total - v.pending}/${v.total}`)
      .join(' · ')}`
  );

  if (batch.length === 0) {
    console.log('[prebake-sami] Tout est déjà enregistré sur disque !');
    return;
  }

  const waitUntilFasihReady = async (): Promise<{
    remaining?: number;
    limit?: number;
    used?: number;
  } | null> => {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const statusRes = await fetch(`${serverUrl}/api/tts/status?usage=1`);
      if (!statusRes.ok) {
        throw new Error(`Serveur local indisponible (${statusRes.status}).`);
      }
      const status = (await statusRes.json()) as {
        fasihVoice?: { configured?: boolean; available?: boolean; lastError?: string | null };
        fasihUsage?: {
          audioQuota?: { remaining?: number; limit?: number; used?: number };
        } | null;
      };
      if (!status.fasihVoice?.configured) {
        throw new Error('FASIHTTS_API_KEY non configurée sur le serveur.');
      }
      const quota = status.fasihUsage?.audioQuota ?? null;
      if (quota && typeof quota.remaining === 'number' && quota.remaining <= 2) {
        throw new Error(`Quota FasihTTS épuisé (${quota.used}/${quota.limit}s).`);
      }
      if (status.fasihVoice.available) {
        return quota;
      }
      const lastErr = status.fasihVoice.lastError ?? '';
      if (lastErr.includes('HTTP 401') || lastErr.includes('HTTP 402') || lastErr.includes('HTTP 403')) {
        throw new Error(`FasihTTS refusé (${lastErr}).`);
      }
      console.log(`[prebake-sami] Cooldown 429 en cours, reprise automatique dans 15s...`);
      await new Promise((r) => setTimeout(r, 15_000));
    }
    throw new Error('FasihTTS toujours en pause après 2 minutes.');
  };

  const quota = await waitUntilFasihReady();
  if (quota) {
    console.log('[prebake-sami] Quota audio FasihTTS :', JSON.stringify(quota));
  }

  const queue: PhraseItem[] = [...batch];
  let generated = 0;
  let cachedHits = 0;
  let stoppedReason: string | null = null;
  let pausePromise: Promise<void> | null = null;
  const startedAt = Date.now();

  const handleTemporaryCooldown = async () => {
    if (!pausePromise) {
      pausePromise = (async () => {
        console.log('[prebake-sami] Limite de débit 429 détectée -> pause propre avant reprise...');
        await new Promise((r) => setTimeout(r, 20_000));
        try {
          await waitUntilFasihReady();
        } catch (err) {
          stoppedReason = err instanceof Error ? err.message : String(err);
        } finally {
          pausePromise = null;
        }
      })();
    }
    await pausePromise;
  };

  const worker = async () => {
    while (!stoppedReason) {
      if (pausePromise) {
        await pausePromise;
        if (stoppedReason) break;
      }
      const item = queue.shift();
      if (!item) break;

      if (hasStaticSamiAudio(item.text)) {
        cachedHits += 1;
        continue;
      }

      try {
        const res = await fetch(`${serverUrl}/api/tts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            textArabic: item.text,
            voiceId: 'fasihtts-sami',
            slow: false,
            language: 'ar-MA',
          }),
          signal: AbortSignal.timeout(40_000),
        });

        if (res.status === 429) {
          queue.unshift(item);
          await new Promise((r) => setTimeout(r, 3500));
          continue;
        }

        const data = (await res.json().catch(() => ({}))) as {
          result?: {
            providerId?: string;
            cached?: boolean;
          };
          error?: string;
        };

        if (!res.ok || !data.result) {
          stoppedReason = `HTTP ${res.status}: ${data.error || 'erreur inconnue'}`;
          break;
        }

        if (data.result.providerId !== 'fasihtts') {
          queue.unshift(item);
          await handleTemporaryCooldown();
          continue;
        }

        if (data.result.cached) {
          cachedHits += 1;
        } else {
          generated += 1;
        }

        const totalDone = generated + cachedHits;
        if (totalDone % 25 === 0 || totalDone === batch.length) {
          const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
          const statsNow = getStaticSamiLibraryStats();
          console.log(
            `[prebake-sami] ${totalDone}/${batch.length} (+${generated} nouveaux) · Bibliothèque: ${statsNow.count}/${allItems.length} MP3 · ${elapsedSec}s`
          );
        }

        if (delayMs > 0) {
          await new Promise((r) => setTimeout(r, delayMs));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`[prebake-sami] Reprise après erreur sur "${item.text.slice(0, 28)}": ${msg}`);
        if (msg.includes('401') || msg.includes('402') || msg.includes('403')) {
          stoppedReason = msg;
          break;
        }
        // Remet l'élément en fin de file pour réessayer une fois
        queue.push(item);
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
  };

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const finalStats = getStaticSamiLibraryStats();
  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(
    `[prebake-sami] Lot terminé en ${elapsedSec}s — Nouveaux MP3 Sami: +${generated} | Total bibliothèque: ${finalStats.count}/${allItems.length}${stoppedReason ? ` | Arrêt: ${stoppedReason}` : ''}`
  );
}

main().catch((err) => {
  console.error('[prebake-sami] Échec :', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
