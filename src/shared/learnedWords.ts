import { VOCABULARY_DECK } from './extraContent.ts';
import type { SpokenLanguage } from './learningPath.ts';

type VocabCard = (typeof VOCABULARY_DECK)[number];

export const CUSTOM_LEARNED_WORDS_STORAGE_KEY = 'hder_custom_learned_words_v1';
export const SOS_HISTORY_STORAGE_KEY = 'hder_sos_history_v1';

export interface CustomLearnedWord {
  id: string;
  darijaLatin: string;
  darijaArabic: string;
  meaning: string;
  note?: string;
  source: 'manual' | 'sos' | 'lesson';
  savedAt: string;
}

export interface UnifiedLearnedWord {
  id: string;
  kind: 'catalog' | 'custom';
  darijaLatin: string;
  darijaArabic: string;
  meaning: string;
  domain: string;
  note?: string;
  exampleDarija?: string;
  exampleArabic?: string;
  exampleTranslation?: string;
  source: 'catalog' | 'manual' | 'sos' | 'lesson';
  savedAt?: string;
}

export interface NewCustomWordDraft {
  darijaLatin: string;
  darijaArabic?: string;
  meaning: string;
  note?: string;
  source?: 'manual' | 'sos' | 'lesson';
}

export function loadCustomLearnedWords(): CustomLearnedWord[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_LEARNED_WORDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomLearnedWord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.darijaLatin === 'string' &&
        typeof item.meaning === 'string'
    );
  } catch {
    return [];
  }
}

export function saveCustomLearnedWords(words: CustomLearnedWord[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(CUSTOM_LEARNED_WORDS_STORAGE_KEY, JSON.stringify(words));
  } catch {
    // Ignore quota error
  }
}

/**
 * Ajoute un mot personnalisé appris en évitant les doublons sur (darijaLatin + meaning).
 */
export function addCustomLearnedWord(
  existing: CustomLearnedWord[],
  draft: NewCustomWordDraft
): CustomLearnedWord[] {
  const latin = draft.darijaLatin.trim();
  const meaning = draft.meaning.trim();
  if (!latin || !meaning) return existing;

  const key = latin.toLowerCase();
  const duplicateIdx = existing.findIndex((w) => w.darijaLatin.trim().toLowerCase() === key);
  if (duplicateIdx >= 0) {
    const updated = [...existing];
    updated[duplicateIdx] = {
      ...updated[duplicateIdx],
      darijaArabic: draft.darijaArabic?.trim() || updated[duplicateIdx].darijaArabic,
      meaning,
      note: draft.note?.trim() || updated[duplicateIdx].note,
      savedAt: new Date().toISOString(),
    };
    return updated;
  }

  const nextWord: CustomLearnedWord = {
    id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    darijaLatin: latin,
    darijaArabic: (draft.darijaArabic || '').trim(),
    meaning,
    note: draft.note?.trim() || undefined,
    source: draft.source || 'manual',
    savedAt: new Date().toISOString(),
  };

  return [nextWord, ...existing];
}

export function removeCustomLearnedWord(
  existing: CustomLearnedWord[],
  wordId: string
): CustomLearnedWord[] {
  return existing.filter((w) => w.id !== wordId);
}

const VOCAB_BY_ID = new Map<string, VocabCard>(VOCABULARY_DECK.map((w) => [w.id, w]));

/**
 * Fusionne les mots personnels enregistrés + les mots du catalogue marqués comme appris
 * dans une liste unifiée prête pour l'onglet "Mots appris" et le "Mode Écoute".
 */
export function buildUnifiedLearnedWords(
  masteredCatalogIds: string[],
  customWords: CustomLearnedWord[],
  lang: SpokenLanguage
): UnifiedLearnedWord[] {
  const customEntries: UnifiedLearnedWord[] = customWords.map((cw) => ({
    id: cw.id,
    kind: 'custom',
    darijaLatin: cw.darijaLatin,
    darijaArabic: cw.darijaArabic,
    meaning: cw.meaning,
    domain:
      cw.source === 'sos'
        ? 'SOS Darija'
        : cw.source === 'lesson'
          ? 'Leçon'
          : 'Personnel',
    note: cw.note,
    source: cw.source,
    savedAt: cw.savedAt,
  }));

  // Ordre inversé pour afficher les derniers mots appris en haut
  const catalogEntries: UnifiedLearnedWord[] = [...masteredCatalogIds]
    .reverse()
    .map((id) => VOCAB_BY_ID.get(id))
    .filter((w): w is VocabCard => Boolean(w))
    .map((w) => ({
      id: w.id,
      kind: 'catalog',
      darijaLatin: w.darijaLatin,
      darijaArabic: w.darijaArabic,
      meaning: w.meaning[lang],
      domain: w.domain,
      exampleDarija: w.exampleDarija,
      exampleArabic: w.exampleArabic,
      exampleTranslation: w.exampleTranslation?.[lang],
      source: 'catalog',
    }));

  return [...customEntries, ...catalogEntries];
}
