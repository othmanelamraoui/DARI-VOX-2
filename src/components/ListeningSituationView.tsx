import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  Play,
  Search,
  Shuffle,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import {
  LISTENING_SITUATIONS,
  SITUATION_THEMES,
  SITUATION_THEME_LABELS,
  type ListeningSituation,
  type SituationTheme,
} from '../shared/extraContent.ts';
import {
  playDarijaTts,
  playTtsAndWait,
  prefetchDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import type { MoroccanVoiceId } from '../shared/types.ts';
import type { LearnerProfile, SpokenLanguage } from '../shared/learningPath.ts';
import {
  computeComboXpGain,
  playComboSound,
  playCorrectSound,
  playTapSound,
  playVictorySound,
  playWrongSound,
} from '../lib/soundEffects.ts';
import {
  CelebrationConfetti,
  ComboIndicator,
  CorrectBurstOverlay,
} from './FeedbackBurst.tsx';
import { HderMascot } from './MoroccanMotifs.tsx';

function voiceForDialogueSpeaker(_speaker: string, _lineIndex: number): MoroccanVoiceId {
  // Toutes les 221 répliques des 55 situations sont pré-enregistrées avec la voix Sami
  // dans les packs statiques (0 appel API, 0 crédit consommé).
  return 'fasihtts-sami';
}

const FILTER_UI: Record<
  SpokenLanguage,
  {
    allThemes: string;
    searchPlaceholder: string;
    randomBtn: string;
    countLabel: (n: number) => string;
    emptyText: string;
    resetBtn: string;
  }
> = {
  fr: {
    allThemes: 'Toutes',
    searchPlaceholder: 'Chercher une situation (café, taxi, médecin, souk, mariage…)',
    randomBtn: 'Scène aléatoire',
    countLabel: (n) => `${n} situations disponibles`,
    emptyText: 'Aucune situation trouvée pour cette recherche.',
    resetBtn: 'Tout afficher',
  },
  en: {
    allThemes: 'All',
    searchPlaceholder: 'Search a situation (café, taxi, doctor, souk, wedding…)',
    randomBtn: 'Random scene',
    countLabel: (n) => `${n} situations available`,
    emptyText: 'No situations found for this search.',
    resetBtn: 'Show all',
  },
  es: {
    allThemes: 'Todas',
    searchPlaceholder: 'Buscar una situación (café, taxi, médico, zoco…)',
    randomBtn: 'Escena aleatoria',
    countLabel: (n) => `${n} situaciones disponibles`,
    emptyText: 'No se encontraron situaciones.',
    resetBtn: 'Ver todas',
  },
  it: {
    allThemes: 'Tutte',
    searchPlaceholder: 'Cerca una situazione (bar, taxi, medico, souk…)',
    randomBtn: 'Scena casuale',
    countLabel: (n) => `${n} situazioni disponibili`,
    emptyText: 'Nessuna situazione trovata.',
    resetBtn: 'Mostra tutte',
  },
  de: {
    allThemes: 'Alle',
    searchPlaceholder: 'Situation suchen (Café, Taxi, Arzt, Souk…)',
    randomBtn: 'Zufallsszene',
    countLabel: (n) => `${n} Situationen verfügbar`,
    emptyText: 'Keine Situationen gefunden.',
    resetBtn: 'Alle anzeigen',
  },
  nl: {
    allThemes: 'Alle',
    searchPlaceholder: 'Zoek een situatie (café, taxi, dokter, soek…)',
    randomBtn: 'Willekeurige scène',
    countLabel: (n) => `${n} situaties beschikbaar`,
    emptyText: 'Geen situaties gevonden.',
    resetBtn: 'Alles tonen',
  },
};

interface ListeningSituationViewProps {
  profile: LearnerProfile;
  onSessionCompleted: (score: number, total: number) => void;
}

const ACCENT_BG: Record<ListeningSituation['accent'], string> = {
  emerald: 'bg-[#009966] border-b-[5px] border-[#006E49] text-white',
  majorelle: 'bg-[#1E60D5] border-b-[5px] border-[#134299] text-white',
  terracotta: 'bg-[#E05A33] border-b-[5px] border-[#B03D1C] text-white',
  saffron: 'bg-[#F2A900] border-b-[5px] border-[#C28200] text-[#2B2926]',
};

export function ListeningSituationView({
  profile,
  onSessionCompleted,
}: ListeningSituationViewProps) {
  const lang = profile.language;
  const t = getTranslations(lang);
  const fUi = FILTER_UI[lang];

  const [selectedTheme, setSelectedTheme] = useState<SituationTheme | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeSituation, setActiveSituation] = useState<ListeningSituation | null>(null);
  const [phase, setPhase] = useState<'listen' | 'quiz' | 'done'>('listen');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const [slowMode, setSlowMode] = useState(false);
  const [showScript, setShowScript] = useState(false);

  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [burstState, setBurstState] = useState<{ seq: number; xp: number; combo: number }>({
    seq: 0,
    xp: 20,
    combo: 1,
  });
  const [shakeSeq, setShakeSeq] = useState(0);

  const tts = useDarijaTtsState();
  const cancelledRef = useRef(false);

  const themeCounts = useMemo(() => {
    const map = new Map<SituationTheme, number>();
    for (const s of LISTENING_SITUATIONS) {
      map.set(s.theme, (map.get(s.theme) ?? 0) + 1);
    }
    return map;
  }, []);

  const filteredSituations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LISTENING_SITUATIONS.filter((sit) => {
      if (selectedTheme !== 'all' && sit.theme !== selectedTheme) return false;
      if (!q) return true;
      return (
        sit.title[lang].toLowerCase().includes(q) ||
        sit.title.fr.toLowerCase().includes(q) ||
        sit.setting[lang].toLowerCase().includes(q) ||
        sit.setting.fr.toLowerCase().includes(q) ||
        SITUATION_THEME_LABELS[sit.theme][lang].toLowerCase().includes(q)
      );
    });
  }, [selectedTheme, searchQuery, lang]);

  function stopPlayback() {
    cancelledRef.current = true;
    stopDarijaTts();
    setIsPlaying(false);
    setPlayingLineIdx(null);
  }

  useEffect(() => {
    return () => stopPlayback();
  }, []);

  async function playConversationFrom(situation: ListeningSituation, startIndex = 0) {
    stopPlayback();
    cancelledRef.current = false;
    setIsPlaying(true);

    for (let idx = startIndex; idx < situation.dialogue.length; idx += 1) {
      if (cancelledRef.current) break;

      setPlayingLineIdx(idx);
      const line = situation.dialogue[idx];
      const voiceId = voiceForDialogueSpeaker(line.speaker, idx);

      // Précharge uniquement la réplique suivante pendant la lecture de la réplique courante
      const nextLine = situation.dialogue[idx + 1];
      if (nextLine) {
        prefetchDarijaTts(
          nextLine.darijaArabic,
          voiceForDialogueSpeaker(nextLine.speaker, idx + 1),
          slowMode
        );
      }

      const outcome = await playTtsAndWait({
        textArabic: line.darijaArabic,
        voiceId,
        slow: slowMode,
        clipKey: `sit_${situation.id}_line_${idx}`,
      });

      if (cancelledRef.current || outcome !== 'completed') {
        break;
      }

      // Petite pause naturelle entre deux répliques
      if (idx + 1 < situation.dialogue.length) {
        await new Promise((r) => setTimeout(r, 260));
      }
    }

    if (!cancelledRef.current) {
      setIsPlaying(false);
      setPlayingLineIdx(null);
    }
  }

  function openSituation(sit: ListeningSituation) {
    stopPlayback();
    playTapSound();
    setActiveSituation(sit);
    setPhase('listen');
    setShowScript(false);
    setQuestionIdx(0);
    setSelectedOption(null);
    setAnswered(false);
    setScore(0);
    setCombo(0);
    setShakeSeq(0);
    // Précharge la première réplique pour démarrer sans attente
    const first = sit.dialogue[0];
    if (first) {
      prefetchDarijaTts(first.darijaArabic, voiceForDialogueSpeaker(first.speaker, 0), false);
    }
  }

  function openRandomSituation() {
    const pool = filteredSituations.length > 0 ? filteredSituations : LISTENING_SITUATIONS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) openSituation(picked);
  }

  function handleCheckQuestion() {
    if (!activeSituation || selectedOption === null || answered) return;
    const q = activeSituation.questions[questionIdx];
    const isRight = selectedOption === q.correctIndex;
    if (isRight) {
      const nextCombo = combo + 1;
      const xpGain = computeComboXpGain(20, nextCombo);
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setBurstState((prev) => ({ seq: prev.seq + 1, xp: xpGain, combo: nextCombo }));
      if (nextCombo >= 3) {
        playComboSound(nextCombo);
      } else {
        playCorrectSound(nextCombo);
      }
    } else {
      setCombo(0);
      setShakeSeq((s) => s + 1);
      playWrongSound();
    }
    setAnswered(true);
  }

  function handleNextQuestion() {
    if (!activeSituation) return;
    if (questionIdx + 1 >= activeSituation.questions.length) {
      playVictorySound();
      setPhase('done');
      onSessionCompleted(score, activeSituation.questions.length);
      return;
    }
    playTapSound();
    setQuestionIdx((i) => i + 1);
    setSelectedOption(null);
    setAnswered(false);
  }

  // ==================== LISTE DES SITUATIONS ====================
  if (!activeSituation) {
    return (
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
          <HderMascot mood="welcome" className="w-24 h-24 shrink-0" alt="Asad" />
          <div className="flex-1 text-center sm:text-left space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.situations.title}
            </h1>
            <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
              {t.situations.subtitle}
            </p>
            <div className="text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8] tabular-nums">
              {fUi.countLabel(LISTENING_SITUATIONS.length)}
            </div>
          </div>
          <button
            type="button"
            onClick={openRandomSituation}
            className="min-h-[46px] px-4 duo-btn duo-btn-majorelle text-sm whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            {fUi.randomBtn}
          </button>
        </div>

        {/* Barre de recherche + filtres thématiques */}
        <div className="duo-card p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={fUi.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] text-sm font-medium text-[#2B2926] dark:text-[#F3F1EC] placeholder:text-[#8A837A] dark:placeholder:text-[#7E8C9C] focus:outline-none focus:border-[#009966] focus:bg-white dark:focus:bg-[#161E29]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTheme('all')}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                selectedTheme === 'all'
                  ? 'bg-[#009966] text-white'
                  : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
              }`}
            >
              {fUi.allThemes} ({LISTENING_SITUATIONS.length})
            </button>
            {SITUATION_THEMES.map((theme) => {
              const active = selectedTheme === theme;
              return (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setSelectedTheme(theme)}
                  className={`min-h-[38px] px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#009966] text-white'
                      : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
                  }`}
                >
                  {SITUATION_THEME_LABELS[theme][lang]} ({themeCounts.get(theme) ?? 0})
                </button>
              );
            })}
          </div>
        </div>

        {filteredSituations.length === 0 ? (
          <div className="duo-card p-8 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">{fUi.emptyText}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedTheme('all');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-5 duo-btn duo-btn-outline text-sm"
            >
              {fUi.resetBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSituations.map((sit) => (
              <article
                key={sit.id}
                className="duo-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`p-4 sm:p-5 ${ACCENT_BG[sit.accent]}`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold opacity-90">
                      <span>{SITUATION_THEME_LABELS[sit.theme][lang]}</span>
                      <span className="tabular-nums">
                        {t.path.levelLabel} {sit.levelTag} · {t.situations.questionsCountTag}
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold mt-1.5 leading-snug">
                      {sit.title[lang]}
                    </h2>
                  </div>
                  <p className="p-4 sm:p-5 text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
                    {sit.setting[lang]}
                  </p>
                </div>

                <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                  <button
                    type="button"
                    onClick={() => openSituation(sit)}
                    className="w-full min-h-[46px] duo-btn duo-btn-emerald text-sm"
                  >
                    <Headphones className="w-4 h-4" />
                    {t.situations.playFull}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ==================== BILAN DES 4 QUESTIONS ====================
  if (phase === 'done') {
    const total = activeSituation.questions.length;
    return (
      <div className="max-w-xl mx-auto py-6 text-center space-y-6">
        <CelebrationConfetti active />
        <div className="darivox-pop-in">
          <HderMascot
            mood={score >= 3 ? 'celebrate' : 'encourage'}
            className="w-40 h-40 mx-auto"
            alt="Asad"
          />
        </div>
        <div className="space-y-2 darivox-pop-in">
          <h1 className="font-display text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {t.situations.sessionCompleteTitle}
          </h1>
          <p className="text-base font-bold text-[#006E49] dark:text-[#4AE0A8] tabular-nums">
            {t.situations.scoreLabel(score, total)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => openSituation(activeSituation)}
            className="flex-1 min-h-[50px] duo-btn duo-btn-outline text-sm"
          >
            {t.situations.replaySituation}
          </button>
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setActiveSituation(null);
            }}
            className="flex-1 min-h-[50px] duo-btn duo-btn-emerald text-sm"
          >
            {t.situations.chooseAnother}
          </button>
        </div>
      </div>
    );
  }

  // ==================== ÉCOUTE + 4 QUESTIONS ====================
  const currentQ = activeSituation.questions[questionIdx];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <CorrectBurstOverlay
        burstKey={burstState.seq}
        xpGained={burstState.xp}
        combo={burstState.combo}
        lang={lang}
      />
      {/* En-tête de la scène */}
      <div className={`rounded-3xl p-5 sm:p-6 moroccan-zellige-bg ${ACCENT_BG[activeSituation.accent]}`}>
        <div className="flex items-center justify-between gap-2 text-xs font-bold opacity-90">
          <span>
            {SITUATION_THEME_LABELS[activeSituation.theme][lang]} · {t.path.levelLabel}{' '}
            {activeSituation.levelTag} · {t.situations.questionsCountTag}
          </span>
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setActiveSituation(null);
            }}
            className="underline cursor-pointer"
          >
            {t.situations.chooseAnother}
          </button>
        </div>
        <h1 className="font-display text-2xl font-bold mt-1">
          {activeSituation.title[lang]}
        </h1>
        <p className="text-sm opacity-90 mt-1">{activeSituation.setting[lang]}</p>
      </div>

      {/* Lecteur audio de la conversation */}
      <div className="duo-card p-5 space-y-4">
        {tts.error && (
          <div
            role="alert"
            className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] dark:bg-[#361A12] px-4 py-3 text-sm font-bold text-[#B03D1C] dark:text-[#FF8D6B] flex items-center justify-between gap-3"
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

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              isPlaying ? stopPlayback() : playConversationFrom(activeSituation, 0)
            }
            className={`min-h-[48px] px-5 duo-btn text-sm ${
              isPlaying ? 'duo-btn-terracotta' : 'duo-btn-majorelle'
            }`}
          >
            {isPlaying && tts.status === 'loading' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            {isPlaying ? t.situations.stopAudio : t.situations.playFull}
          </button>

          <button
            type="button"
            onClick={() => setSlowMode((s) => !s)}
            className={`min-h-[46px] px-3.5 rounded-xl border-2 text-xs font-bold cursor-pointer transition-colors ${
              slowMode
                ? 'bg-[#FFF6DF] dark:bg-[#33270A] border-[#F2A900] text-[#9A6700] dark:text-[#F2A900]'
                : 'bg-white dark:bg-[#1E2A38] border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
            }`}
          >
            {t.situations.slowToggle}
          </button>

          <button
            type="button"
            onClick={() => setShowScript((v) => !v)}
            className="ml-auto min-h-[44px] px-3 rounded-xl text-xs font-bold text-[#1E60D5] dark:text-[#68A2FF] hover:bg-[#EDF3FE] dark:hover:bg-[#132544] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {showScript ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showScript ? t.situations.hideScript : t.situations.showScript}
          </button>
        </div>

        {/* Script interactif ligne par ligne (masquable) */}
        {showScript && (
          <div className="space-y-2.5 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
            {activeSituation.dialogue.map((line, idx) => {
              const lineKey = `sit_${activeSituation.id}_line_${idx}`;
              const activeLine = playingLineIdx === idx || tts.activeKey === lineKey;
              const isLineLoading = tts.status === 'loading' && tts.activeKey === lineKey;
              return (
                <button
                  key={`${line.speaker}_${idx}`}
                  type="button"
                  onClick={() => {
                    cancelledRef.current = true;
                    setIsPlaying(false);
                    setPlayingLineIdx(idx);
                    void playDarijaTts({
                      textArabic: line.darijaArabic,
                      voiceId: voiceForDialogueSpeaker(line.speaker, idx),
                      slow: slowMode,
                      clipKey: lineKey,
                      onEnd: () => setPlayingLineIdx(null),
                    });
                  }}
                  className={`w-full text-left rounded-2xl p-3.5 border-2 transition-colors cursor-pointer ${
                    activeLine
                      ? 'bg-[#EDF3FE] dark:bg-[#132544] border-[#1E60D5]'
                      : 'bg-[#FAF6EE] dark:bg-[#1E2A38] border-[#EAE1D3] dark:border-[#2B3849] hover:bg-white dark:hover:bg-[#253344]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                    <span>{line.speaker}</span>
                    {isLineLoading ? (
                      <Loader2 className="w-4 h-4 text-[#1E60D5] dark:text-[#68A2FF] animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#1E60D5] dark:text-[#68A2FF]" />
                    )}
                  </div>
                  <div className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC] mt-0.5">
                    {line.darijaLatin}
                  </div>
                  <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] mt-0.5">{line.translations[lang]}</div>
                </button>
              );
            })}
          </div>
        )}

        {phase === 'listen' && (
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setPhase('quiz');
            }}
            className="w-full min-h-[50px] duo-btn duo-btn-emerald text-base"
          >
            {t.situations.startQuestionsBtn}
          </button>
        )}
      </div>

      {/* Bloc des 4 questions de compréhension */}
      {phase === 'quiz' && currentQ && (
        <section
          key={`sitq_${questionIdx}_${shakeSeq}`}
          className={`duo-card p-5 sm:p-6 space-y-5 ${
            shakeSeq > 0 && answered && selectedOption !== currentQ.correctIndex
              ? 'darivox-shake'
              : ''
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold tabular-nums text-[#006E49] dark:text-[#4AE0A8]">
                {t.situations.questionProgress(questionIdx + 1, activeSituation.questions.length)}
              </span>
              <ComboIndicator combo={combo} lang={lang} />
            </div>
            <div className="flex-1 max-w-[180px] duo-progress-track">
              <div
                className="duo-progress-fill"
                style={{
                  width: `${Math.round(
                    ((questionIdx + (answered ? 1 : 0)) / activeSituation.questions.length) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          <h2 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {currentQ.question[lang]}
          </h2>

          <div className="space-y-3">
            {currentQ.options[lang].map((optText, idx) => {
              const selected = selectedOption === idx;
              const isCorrectOpt = answered && idx === currentQ.correctIndex;
              const isWrongSelected = answered && selected && idx !== currentQ.correctIndex;

              let style = selected ? 'duo-tile duo-tile-selected' : 'duo-tile';
              if (isCorrectOpt) {
                style = 'rounded-2xl border-2 border-[#009966] border-b-4 bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]';
              } else if (isWrongSelected) {
                style = 'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B]';
              }

              return (
                <button
                  key={optText}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    playTapSound();
                    setSelectedOption(idx);
                  }}
                  className={`w-full min-h-[56px] px-4 py-3 text-left font-bold text-sm sm:text-base flex items-center justify-between gap-3 ${style} ${
                    isCorrectOpt && selected ? 'darivox-match-pop' : ''
                  }`}
                >
                  <span>{optText}</span>
                  {isCorrectOpt && <Check className="w-5 h-5 text-[#009966] dark:text-[#4AE0A8] shrink-0" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <p className="darivox-pop-in text-sm text-[#4F4B45] dark:text-[#C8D1DC] bg-[#FAF6EE] dark:bg-[#1E2A38] border-2 border-[#EAE1D3] dark:border-[#2B3849] rounded-2xl px-4 py-3">
              {currentQ.explanation[lang]}
            </p>
          )}

          {!answered ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheckQuestion}
              className="w-full min-h-[50px] duo-btn duo-btn-emerald text-base"
            >
              {t.lesson.checkBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="w-full min-h-[50px] duo-btn duo-btn-majorelle text-base"
            >
              {questionIdx + 1 >= activeSituation.questions.length
                ? t.lesson.summaryBtn
                : t.lesson.continueBtn}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
