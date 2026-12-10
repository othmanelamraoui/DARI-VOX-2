import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, Filter, Loader2, Puzzle, Search, Volume2, X } from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import {
  ALL_VOCAB_DOMAINS,
  VOCABULARY_DECK,
  type VocabCategory,
} from '../shared/extraContent.ts';
import {
  playDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import type { LearnerProfile, SpokenLanguage } from '../shared/learningPath.ts';
import { playTapSound, playWordMasteredSound } from '../lib/soundEffects.ts';
import { HderMascot } from './MoroccanMotifs.tsx';

interface NewWordsViewProps {
  profile: LearnerProfile;
  masteredWordIds: string[];
  onToggleMastered: (wordId: string) => void;
  onLaunchMatchReview: () => void;
}

const CATEGORIES: Array<VocabCategory | 'all'> = [
  'all',
  'essentials',
  'travel',
  'family',
  'daily',
  'level100',
];

const PAGE_SIZE = 40;

const EXTRA_UI: Record<
  SpokenLanguage,
  {
    searchPlaceholder: string;
    allDomains: string;
    presentLabel: string;
    showingCount: (shown: number, total: number) => string;
    loadMore: (remaining: number) => string;
    emptyTitle: string;
    resetFilters: string;
  }
> = {
  fr: {
    searchPlaceholder: 'Rechercher un mot en français, darija ou arabe…',
    allDomains: 'Tous les thèmes (37)',
    presentLabel: 'Présent (je)',
    showingCount: (s, t) => `${s} / ${t} mots affichés`,
    loadMore: (r) => `Afficher plus (${r} restants)`,
    emptyTitle: 'Aucun mot ne correspond à ta recherche.',
    resetFilters: 'Réinitialiser les filtres',
  },
  en: {
    searchPlaceholder: 'Search a word in Darija, French or Arabic…',
    allDomains: 'All topics (37)',
    presentLabel: 'Present (I)',
    showingCount: (s, t) => `Showing ${s} of ${t} words`,
    loadMore: (r) => `Load more (${r} left)`,
    emptyTitle: 'No words match your search.',
    resetFilters: 'Reset filters',
  },
  es: {
    searchPlaceholder: 'Buscar una palabra en dariya, francés o árabe…',
    allDomains: 'Todos los temas (37)',
    presentLabel: 'Presente (yo)',
    showingCount: (s, t) => `Mostrando ${s} de ${t} palabras`,
    loadMore: (r) => `Mostrar más (${r} restantes)`,
    emptyTitle: 'Ninguna palabra coincide con tu búsqueda.',
    resetFilters: 'Restablecer filtros',
  },
  it: {
    searchPlaceholder: 'Cerca una parola in darija, francese o arabo…',
    allDomains: 'Tutti i temi (37)',
    presentLabel: 'Presente (io)',
    showingCount: (s, t) => `${s} / ${t} parole mostrate`,
    loadMore: (r) => `Mostra altre (${r} rimaste)`,
    emptyTitle: 'Nessuna parola trovata.',
    resetFilters: 'Azzera filtri',
  },
  de: {
    searchPlaceholder: 'Wort auf Darija, Französisch oder Arabisch suchen…',
    allDomains: 'Alle Themen (37)',
    presentLabel: 'Präsens (ich)',
    showingCount: (s, t) => `${s} von ${t} Wörtern angezeigt`,
    loadMore: (r) => `Mehr laden (${r} übrig)`,
    emptyTitle: 'Keine Wörter gefunden.',
    resetFilters: 'Filter zurücksetzen',
  },
  nl: {
    searchPlaceholder: 'Zoek een woord in Darija, Frans of Arabisch…',
    allDomains: 'Alle thema’s (37)',
    presentLabel: 'Tegenwoordige tijd (ik)',
    showingCount: (s, t) => `${s} van ${t} woorden getoond`,
    loadMore: (r) => `Meer laden (${r} over)`,
    emptyTitle: 'Geen woorden gevonden.',
    resetFilters: 'Filters resetten',
  },
};

export function NewWordsView({
  profile,
  masteredWordIds,
  onToggleMastered,
  onLaunchMatchReview,
}: NewWordsViewProps) {
  const lang = profile.language;
  const t = getTranslations(lang);
  const ui = EXTRA_UI[lang];

  const [selectedCategory, setSelectedCategory] = useState<VocabCategory | 'all'>('all');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [justMasteredId, setJustMasteredId] = useState<string | null>(null);
  const tts = useDarijaTtsState();

  useEffect(() => {
    return () => stopDarijaTts();
  }, []);

  // Remet la pagination au début quand les filtres changent
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, selectedDomain, query]);

  const domainCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of VOCABULARY_DECK) {
      map.set(w.domain, (map.get(w.domain) ?? 0) + 1);
    }
    return map;
  }, []);

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCABULARY_DECK.filter((w) => {
      if (selectedCategory !== 'all' && w.category !== selectedCategory) return false;
      if (selectedDomain !== 'all' && w.domain !== selectedDomain) return false;
      if (!q) return true;
      return (
        w.darijaLatin.toLowerCase().includes(q) ||
        w.darijaArabic.includes(q) ||
        w.meaning[lang].toLowerCase().includes(q) ||
        w.meaning.fr.toLowerCase().includes(q) ||
        w.domain.toLowerCase().includes(q) ||
        (w.presentJe?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [selectedCategory, selectedDomain, query, lang]);

  const visibleWords = useMemo(
    () => filteredWords.slice(0, visibleCount),
    [filteredWords, visibleCount]
  );

  const masteredSet = useMemo(() => new Set(masteredWordIds), [masteredWordIds]);
  const masteryPct = Math.round((masteredWordIds.length / VOCABULARY_DECK.length) * 100);
  const remaining = Math.max(0, filteredWords.length - visibleWords.length);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {tts.error && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] px-4 py-3 text-sm font-bold text-[#B03D1C] flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {tts.error}
          </span>
          <button
            type="button"
            onClick={tts.clearError}
            className="text-xs underline shrink-0 cursor-pointer"
          >
            OK
          </button>
        </div>
      )}

      {/* En-tête Vocabulaire */}
      <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="encourage" className="w-24 h-24 shrink-0" alt="Asad" />
        <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {t.words.title}
          </h1>
          <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8]">{t.words.subtitle}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <div className="flex-1 duo-progress-track">
              <div className="duo-progress-fill" style={{ width: `${masteryPct}%` }} />
            </div>
            <span className="text-xs font-bold tabular-nums text-[#006E49] dark:text-[#4AE0A8] whitespace-nowrap">
              {t.words.masteredCount(masteredWordIds.length, VOCABULARY_DECK.length)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onLaunchMatchReview}
          className="min-h-[46px] px-4 duo-btn duo-btn-majorelle text-sm whitespace-nowrap shrink-0"
        >
          <Puzzle className="w-4 h-4" />
          {t.words.practiceWeakBtn}
        </button>
      </div>

      {/* Recherche + Sélecteur de domaine (37 thèmes) */}
      <div className="duo-card p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] text-sm font-medium text-[#2B2926] dark:text-[#F3F1EC] placeholder:text-[#8A837A] dark:placeholder:text-[#7E8C9C] focus:outline-none focus:border-[#009966] focus:bg-white dark:focus:bg-[#161E29]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="relative">
            <Filter className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966] focus:bg-white dark:focus:bg-[#161E29] cursor-pointer"
            >
              <option value="all">
                {ui.allDomains} · {VOCABULARY_DECK.length}
              </option>
              {ALL_VOCAB_DOMAINS.map((dom) => (
                <option key={dom} value={dom}>
                  {dom} ({domainCounts.get(dom) ?? 0})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filtres de grandes catégories */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const label =
              cat === 'all' ? t.words.allCategories : t.words.categories[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playTapSound();
                  setSelectedCategory(cat);
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#009966] text-white'
                    : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
                }`}
              >
                {label}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-bold tabular-nums text-[#6E6A63] dark:text-[#9BA8B8]">
            {ui.showingCount(visibleWords.length, filteredWords.length)}
          </span>
        </div>
      </div>

      {/* Cartes de mots interactives */}
      {visibleWords.length === 0 ? (
        <div className="duo-card p-8 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">{ui.emptyTitle}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setSelectedDomain('all');
            }}
            className="min-h-[44px] px-5 duo-btn duo-btn-outline text-sm"
          >
            {ui.resetFilters}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleWords.map((word) => {
              const mastered = masteredSet.has(word.id);
              const isJustMastered = justMasteredId === word.id;
              return (
                <article
                  key={word.id}
                  className={`duo-card p-5 flex flex-col justify-between gap-4 transition-colors ${
                    mastered ? 'bg-[#F6FCF9] dark:bg-[#0D2E22]/50 border-[#B7E6D3] dark:border-[#1E6B4F]' : ''
                  } ${isJustMastered ? 'darivox-match-pop' : ''}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] truncate">
                          {word.domain} · {t.path.levelLabel} {word.levelHint}
                        </div>
                        <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC] mt-0.5 break-words">
                          {word.darijaLatin}
                        </h2>
                        <div dir="rtl" className="font-arabic text-base text-[#006E49] dark:text-[#4AE0A8]">
                          {word.darijaArabic}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            void playDarijaTts({
                              textArabic: word.darijaArabic,
                              slow: false,
                              clipKey: `word_${word.id}_normal`,
                            })
                          }
                          aria-label={t.words.listenBtn}
                          className="w-11 h-11 rounded-xl duo-btn duo-btn-majorelle"
                        >
                          {tts.status === 'loading' &&
                          tts.activeKey === `word_${word.id}_normal` ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <Volume2 className="w-5 h-5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void playDarijaTts({
                              textArabic: word.darijaArabic,
                              slow: true,
                              clipKey: `word_${word.id}_slow`,
                            })
                          }
                          className="min-h-[44px] px-2.5 rounded-xl duo-btn duo-btn-outline text-xs"
                        >
                          {tts.status === 'loading' &&
                          tts.activeKey === `word_${word.id}_slow` ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            t.words.slowBtn
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="text-base font-extrabold text-[#1E60D5] dark:text-[#68A2FF]">
                      {word.meaning[lang]}
                    </div>

                    {word.presentJe && (
                      <div className="rounded-xl bg-[#EBF8F2] dark:bg-[#0D2E22] border border-[#B7E6D3] dark:border-[#1E6B4F] px-3 py-2 text-xs font-bold text-[#006E49] dark:text-[#4AE0A8]">
                        {ui.presentLabel} :{' '}
                        <span className="font-display text-sm text-[#2B2926] dark:text-[#F3F1EC]">
                          {word.presentJe}
                        </span>
                      </div>
                    )}

                    {word.exampleDarija && word.exampleArabic && word.exampleTranslation && (
                      <div className="pt-2.5 border-t border-[#EAE1D3] dark:border-[#2B3849] space-y-1">
                        <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                          {t.words.exampleLabel}
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                            {word.exampleDarija}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              void playDarijaTts({
                                textArabic: word.exampleArabic!,
                                slow: false,
                                clipKey: `word_ex_${word.id}`,
                              })
                            }
                            aria-label={t.words.listenBtn}
                            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#1E60D5] dark:text-[#68A2FF] hover:bg-[#EDF3FE] dark:hover:bg-[#132544] cursor-pointer shrink-0"
                          >
                            {tts.status === 'loading' &&
                            tts.activeKey === `word_ex_${word.id}` ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">
                          {word.exampleTranslation[lang]}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!mastered) {
                        playWordMasteredSound();
                        setJustMasteredId(word.id);
                        window.setTimeout(() => {
                          setJustMasteredId((curr) => (curr === word.id ? null : curr));
                        }, 380);
                      } else {
                        playTapSound();
                      }
                      onToggleMastered(word.id);
                    }}
                    className={`w-full min-h-[44px] duo-btn text-sm ${
                      mastered ? 'duo-btn-emerald' : 'duo-btn-outline'
                    }`}
                  >
                    {mastered && <Check className="w-4 h-4 stroke-[3]" />}
                    {mastered ? t.words.markedKnown : t.words.markKnown}
                  </button>
                </article>
              );
            })}
          </div>

          {remaining > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="min-h-[48px] px-6 duo-btn duo-btn-outline text-sm"
              >
                {ui.loadMore(remaining)}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
