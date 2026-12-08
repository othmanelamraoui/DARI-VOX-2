import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  Headphones,
  Loader2,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import {
  loadPreferredVoice,
  playTtsAndWait,
  prefetchDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import { ALL_VOCAB_DOMAINS, VOCABULARY_DECK } from '../shared/extraContent.ts';
import {
  buildUnifiedLearnedWords,
  type CustomLearnedWord,
} from '../shared/learnedWords.ts';
import type { LearnerProfile, SpokenLanguage } from '../shared/learningPath.ts';
import type { MoroccanVoiceId } from '../shared/types.ts';
import { CountryFlag, HderMascot, MoroccanLanternIcon } from './MoroccanMotifs.tsx';

interface ListenModeViewProps {
  profile: LearnerProfile;
  masteredWordIds: string[];
  customLearnedWords: CustomLearnedWord[];
  initialSource?: 'all' | 'learned' | 'essentials';
  onToggleCatalogMastered: (wordId: string) => void;
}

interface ListenItem {
  id: string;
  catalogId?: string;
  darijaLatin: string;
  darijaArabic: string;
  translation: string;
  domain: string;
}

const LISTEN_UI: Record<
  SpokenLanguage,
  {
    title: string;
    subtitle: string;
    sourceLabel: string;
    sourceLearned: (n: number) => string;
    sourceEssentials: string;
    sourceAll: string;
    orderDarijaFirst: string;
    orderTranslationFirst: string;
    speedNormal: string;
    speedSlow: string;
    pauseLabel: string;
    speakingDarija: string;
    speakingTranslation: string;
    readyToPlay: string;
    playBtn: string;
    pauseBtn: string;
    shuffleLabel: string;
    loopLabel: string;
    markLearned: string;
    markedLearned: string;
    upNext: string;
    emptyLearned: string;
    langName: string;
  }
> = {
  fr: {
    title: 'Mode Écoute',
    subtitle:
      'Écoute les mots en darija suivis automatiquement de leur traduction en français — idéal dans les transports ou en marchant.',
    sourceLabel: 'Playlist de mots',
    sourceLearned: (n) => `Mes mots appris (${n})`,
    sourceEssentials: 'Essentiels & Parcours (150)',
    sourceAll: 'Tout le dictionnaire (1 532)',
    orderDarijaFirst: 'Darija → Français',
    orderTranslationFirst: 'Français → Darija',
    speedNormal: 'Normal',
    speedSlow: 'Lent',
    pauseLabel: 'Pause',
    speakingDarija: 'Prononciation en darija…',
    speakingTranslation: 'Traduction en français…',
    readyToPlay: 'Appuie sur Lecture pour lancer l’écoute continue',
    playBtn: 'Lancer l’écoute',
    pauseBtn: 'Pause',
    shuffleLabel: 'Aléatoire',
    loopLabel: 'Boucle',
    markLearned: 'Enregistrer dans Mots appris',
    markedLearned: 'Dans Mots appris',
    upNext: 'À suivre',
    emptyLearned: 'Aucun mot appris pour le moment — bascule sur Essentiels ou ajoute des mots !',
    langName: 'Français',
  },
  en: {
    title: 'Listen Mode',
    subtitle:
      'Hands-free audio playlist: hear each word in Moroccan Darija followed by its English translation automatically.',
    sourceLabel: 'Word playlist',
    sourceLearned: (n) => `My learned words (${n})`,
    sourceEssentials: 'Essentials & Path (150)',
    sourceAll: 'Full dictionary (1,532)',
    orderDarijaFirst: 'Darija → English',
    orderTranslationFirst: 'English → Darija',
    speedNormal: 'Normal',
    speedSlow: 'Slow',
    pauseLabel: 'Gap',
    speakingDarija: 'Speaking Darija…',
    speakingTranslation: 'Speaking English…',
    readyToPlay: 'Tap Play to start continuous audio learning',
    playBtn: 'Start listening',
    pauseBtn: 'Pause',
    shuffleLabel: 'Shuffle',
    loopLabel: 'Loop',
    markLearned: 'Save to Learned Words',
    markedLearned: 'In Learned Words',
    upNext: 'Up next',
    emptyLearned: 'No learned words yet — switch to Essentials or save a few words first!',
    langName: 'English',
  },
  es: {
    title: 'Modo Escucha',
    subtitle:
      'Escucha cada palabra en dariya seguida automáticamente de su traducción en español.',
    sourceLabel: 'Lista de palabras',
    sourceLearned: (n) => `Mis palabras aprendidas (${n})`,
    sourceEssentials: 'Esenciales (150)',
    sourceAll: 'Todo el diccionario (1.532)',
    orderDarijaFirst: 'Dariya → Español',
    orderTranslationFirst: 'Español → Dariya',
    speedNormal: 'Normal',
    speedSlow: 'Lento',
    pauseLabel: 'Pausa',
    speakingDarija: 'Pronunciando dariya…',
    speakingTranslation: 'Traducción en español…',
    readyToPlay: 'Pulsa Reproducir para empezar',
    playBtn: 'Iniciar escucha',
    pauseBtn: 'Pausa',
    shuffleLabel: 'Aleatorio',
    loopLabel: 'Bucle',
    markLearned: 'Guardar en aprendidas',
    markedLearned: 'En aprendidas',
    upNext: 'Siguiente',
    emptyLearned: 'Aún no hay palabras aprendidas.',
    langName: 'Español',
  },
  it: {
    title: 'Modalità Ascolto',
    subtitle:
      'Ascolta ogni parola in darija seguita automaticamente dalla traduzione in italiano.',
    sourceLabel: 'Playlist parole',
    sourceLearned: (n) => `Parole imparate (${n})`,
    sourceEssentials: 'Essenziali (150)',
    sourceAll: 'Tutto il dizionario (1.532)',
    orderDarijaFirst: 'Darija → Italiano',
    orderTranslationFirst: 'Italiano → Darija',
    speedNormal: 'Normale',
    speedSlow: 'Lento',
    pauseLabel: 'Pausa',
    speakingDarija: 'Pronuncia in darija…',
    speakingTranslation: 'Traduzione in italiano…',
    readyToPlay: 'Premi Play per iniziare l’ascolto',
    playBtn: 'Avvia ascolto',
    pauseBtn: 'Pausa',
    shuffleLabel: 'Casuale',
    loopLabel: 'Ripeti',
    markLearned: 'Salva in imparate',
    markedLearned: 'Salvata',
    upNext: 'Prossime',
    emptyLearned: 'Nessuna parola salvata al momento.',
    langName: 'Italiano',
  },
  de: {
    title: 'Hörmodus',
    subtitle:
      'Höre jedes Wort auf Darija und direkt danach die deutsche Übersetzung automatisch hintereinander.',
    sourceLabel: 'Wortliste',
    sourceLearned: (n) => `Gelernte Wörter (${n})`,
    sourceEssentials: 'Grundwortschatz (150)',
    sourceAll: 'Gesamtes Wörterbuch (1.532)',
    orderDarijaFirst: 'Darija → Deutsch',
    orderTranslationFirst: 'Deutsch → Darija',
    speedNormal: 'Normal',
    speedSlow: 'Langsam',
    pauseLabel: 'Pause',
    speakingDarija: 'Spricht Darija…',
    speakingTranslation: 'Deutsche Übersetzung…',
    readyToPlay: 'Tippe auf Start für kontinuierliches Zuhören',
    playBtn: 'Hören starten',
    pauseBtn: 'Pause',
    shuffleLabel: 'Zufall',
    loopLabel: 'Schleife',
    markLearned: 'In Gelernte speichern',
    markedLearned: 'Gespeichert',
    upNext: 'Als Nächstes',
    emptyLearned: 'Noch keine gelernten Wörter.',
    langName: 'Deutsch',
  },
  nl: {
    title: 'Luistermodus',
    subtitle:
      'Luister automatisch naar elk woord in Darija gevolgd door de Nederlandse vertaling.',
    sourceLabel: 'Afspeellijst',
    sourceLearned: (n) => `Geleerde woorden (${n})`,
    sourceEssentials: 'Essentieel (150)',
    sourceAll: 'Volledig woordenboek (1.532)',
    orderDarijaFirst: 'Darija → Nederlands',
    orderTranslationFirst: 'Nederlands → Darija',
    speedNormal: 'Normaal',
    speedSlow: 'Langzaam',
    pauseLabel: 'Pauze',
    speakingDarija: 'Spreekt Darija…',
    speakingTranslation: 'Nederlandse vertaling…',
    readyToPlay: 'Tik op Afspelen om te beginnen',
    playBtn: 'Start luisteren',
    pauseBtn: 'Pauze',
    shuffleLabel: 'Shuffle',
    loopLabel: 'Herhaal',
    markLearned: 'Opslaan in geleerd',
    markedLearned: 'Opgeslagen',
    upNext: 'Hierna',
    emptyLearned: 'Nog geen geleerde woorden.',
    langName: 'Nederlands',
  },
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function ListenModeView({
  profile,
  masteredWordIds,
  customLearnedWords,
  initialSource = 'essentials',
  onToggleCatalogMastered,
}: ListenModeViewProps) {
  const lang = profile.language;
  const ui = LISTEN_UI[lang];

  const learnedList = useMemo(
    () => buildUnifiedLearnedWords(masteredWordIds, customLearnedWords, lang),
    [masteredWordIds, customLearnedWords, lang]
  );

  const [source, setSource] = useState<string>(() =>
    initialSource === 'learned' && learnedList.length > 0 ? 'learned' : initialSource === 'all' ? 'all' : 'essentials'
  );
  const [direction, setDirection] = useState<'darija_first' | 'translation_first'>('darija_first');
  const [slowMode, setSlowMode] = useState(false);
  const [gapSeconds, setGapSeconds] = useState<1 | 2 | 3>(1);
  const [shuffle, setShuffle] = useState(false);
  const [loop, setLoop] = useState(true);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [speakingPhase, setSpeakingPhase] = useState<'idle' | 'darija' | 'translation'>('idle');

  const runIdRef = useRef(0);
  const masteredSet = useMemo(() => new Set(masteredWordIds), [masteredWordIds]);
  const tts = useDarijaTtsState();

  const baseItems: ListenItem[] = useMemo(() => {
    if (source === 'learned') {
      return learnedList.map((w) => ({
        id: `${w.kind}_${w.id}`,
        catalogId: w.kind === 'catalog' ? w.id : undefined,
        darijaLatin: w.darijaLatin,
        darijaArabic: w.darijaArabic || w.darijaLatin,
        translation: w.meaning,
        domain: w.domain,
      }));
    }
    if (source === 'essentials') {
      return VOCABULARY_DECK.slice(0, 150).map((w) => ({
        id: w.id,
        catalogId: w.id,
        darijaLatin: w.darijaLatin,
        darijaArabic: w.darijaArabic,
        translation: w.meaning[lang],
        domain: w.domain,
      }));
    }
    if (source === 'all') {
      return VOCABULARY_DECK.map((w) => ({
        id: w.id,
        catalogId: w.id,
        darijaLatin: w.darijaLatin,
        darijaArabic: w.darijaArabic,
        translation: w.meaning[lang],
        domain: w.domain,
      }));
    }
    return VOCABULARY_DECK.filter((w) => w.domain === source).map((w) => ({
      id: w.id,
      catalogId: w.id,
      darijaLatin: w.darijaLatin,
      darijaArabic: w.darijaArabic,
      translation: w.meaning[lang],
      domain: w.domain,
    }));
  }, [source, learnedList, lang]);

  const playlist = useMemo(() => {
    if (!shuffle) return baseItems;
    const copy = [...baseItems];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [baseItems, shuffle]);

  const safeIdx = playlist.length > 0 ? Math.min(currentIdx, playlist.length - 1) : 0;
  const currentItem = playlist[safeIdx] ?? null;

  function stopPlaylist() {
    runIdRef.current += 1;
    stopDarijaTts();
    setIsPlaying(false);
    setSpeakingPhase('idle');
  }

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      stopDarijaTts();
    };
  }, []);

  // Réinitialise la lecture si on change la source ou l'ordre aléatoire
  useEffect(() => {
    stopPlaylist();
    setCurrentIdx(0);
  }, [source, shuffle]);

  async function runLoopFrom(startIndex: number) {
    if (playlist.length === 0) return;
    const myRunId = runIdRef.current + 1;
    runIdRef.current = myRunId;
    setIsPlaying(true);

    let idx = startIndex;

    while (runIdRef.current === myRunId) {
      if (idx >= playlist.length) {
        if (loop) {
          idx = 0;
        } else {
          break;
        }
      }

      const item = playlist[idx];
      if (!item) break;
      setCurrentIdx(idx);

      const preferredDarijaVoice = loadPreferredVoice();

      // Précharge discrètement le mot suivant pendant la lecture du mot courant
      const nextItem = playlist[(idx + 1) % playlist.length];
      if (nextItem && nextItem.id !== item.id) {
        prefetchDarijaTts(nextItem.darijaArabic, preferredDarijaVoice, slowMode, 'ar-MA');
        prefetchDarijaTts(nextItem.translation, 'ar-MA-MounaNeural', slowMode, lang);
      }

      const steps: Array<{ phase: 'darija' | 'translation'; text: string; language: 'ar-MA' | SpokenLanguage; voice: MoroccanVoiceId }> =
        direction === 'darija_first'
          ? [
              { phase: 'darija', text: item.darijaArabic, language: 'ar-MA', voice: preferredDarijaVoice },
              { phase: 'translation', text: item.translation, language: lang, voice: 'ar-MA-MounaNeural' },
            ]
          : [
              { phase: 'translation', text: item.translation, language: lang, voice: 'ar-MA-MounaNeural' },
              { phase: 'darija', text: item.darijaArabic, language: 'ar-MA', voice: preferredDarijaVoice },
            ];

      for (let s = 0; s < steps.length; s += 1) {
        if (runIdRef.current !== myRunId) return;
        const step = steps[s];
        setSpeakingPhase(step.phase);

        const outcome = await playTtsAndWait({
          textArabic: step.text,
          voiceId: step.voice,
          slow: slowMode,
          language: step.language,
          clipKey: `listen_${item.id}_${step.phase}`,
        });

        if (runIdRef.current !== myRunId || outcome === 'aborted') return;
        // Courte respiration entre le mot darija et sa traduction
        if (s === 0) {
          await sleep(550);
        }
      }

      if (runIdRef.current !== myRunId) return;
      setSpeakingPhase('idle');
      await sleep(gapSeconds * 1000);
      idx += 1;
    }

    if (runIdRef.current === myRunId) {
      setIsPlaying(false);
      setSpeakingPhase('idle');
    }
  }

  function handleTogglePlay() {
    if (isPlaying) {
      stopPlaylist();
    } else {
      void runLoopFrom(safeIdx);
    }
  }

  function handleJump(delta: number) {
    if (playlist.length === 0) return;
    const next = (safeIdx + delta + playlist.length) % playlist.length;
    setCurrentIdx(next);
    if (isPlaying) {
      void runLoopFrom(next);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* En-tête Mode Écoute */}
      <div className="rounded-3xl bg-[#1E60D5] border-b-[5px] border-[#134299] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="welcome" className="w-24 h-24 shrink-0" alt="Asad écoute" />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-white/90">
            <MoroccanLanternIcon className="w-4 h-4" />
            <Headphones className="w-4 h-4" />
            <span>DARIJA + {ui.langName.toUpperCase()}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{ui.title}</h1>
          <p className="text-sm text-white/90 leading-relaxed">{ui.subtitle}</p>
        </div>
      </div>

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

      {/* Réglages de la playlist */}
      <div className="duo-card p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="space-y-1 block">
            <span className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{ui.sourceLabel}</span>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#1E60D5] cursor-pointer"
            >
              <option value="essentials">{ui.sourceEssentials}</option>
              <option value="learned">{ui.sourceLearned(learnedList.length)}</option>
              <option value="all">{ui.sourceAll}</option>
              <optgroup label="Thèmes (37)">
                {ALL_VOCAB_DOMAINS.map((dom) => (
                  <option key={dom} value={dom}>
                    {dom}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <div className="space-y-1">
            <span className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">Ordre audio</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  stopPlaylist();
                  setDirection('darija_first');
                }}
                className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  direction === 'darija_first'
                    ? 'bg-[#1E60D5] text-white'
                    : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
                }`}
              >
                {ui.orderDarijaFirst}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopPlaylist();
                  setDirection('translation_first');
                }}
                className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  direction === 'translation_first'
                    ? 'bg-[#1E60D5] text-white'
                    : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
                }`}
              >
                {ui.orderTranslationFirst}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#EAE1D3] dark:border-[#2B3849]">
          <button
            type="button"
            onClick={() => {
              stopPlaylist();
              setSlowMode((v) => !v);
            }}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
              slowMode
                ? 'bg-[#FFF6DF] dark:bg-[#33270A] border-2 border-[#F2A900] text-[#9A6700] dark:text-[#F2A900]'
                : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
            }`}
          >
            {slowMode ? ui.speedSlow : ui.speedNormal}
          </button>

          <div className="inline-flex items-center gap-1 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] px-2 py-1">
            <span className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] px-1">{ui.pauseLabel}:</span>
            {([1, 2, 3] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setGapSeconds(sec)}
                className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  gapSeconds === sec ? 'bg-[#009966] text-white' : 'text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShuffle((v) => !v)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              shuffle
                ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] border-2 border-[#009966] text-[#006E49] dark:text-[#4AE0A8]'
                : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            {ui.shuffleLabel}
          </button>

          <button
            type="button"
            onClick={() => setLoop((v) => !v)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              loop
                ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] border-2 border-[#009966] text-[#006E49] dark:text-[#4AE0A8]'
                : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC]'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            {ui.loopLabel}
          </button>
        </div>
      </div>

      {/* Lecteur carte géante */}
      {!currentItem ? (
        <div className="duo-card p-8 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">{ui.emptyLearned}</p>
          <button
            type="button"
            onClick={() => setSource('essentials')}
            className="min-h-[44px] px-5 duo-btn duo-btn-emerald text-sm"
          >
            {ui.sourceEssentials}
          </button>
        </div>
      ) : (
        <div className="duo-card p-6 sm:p-8 space-y-6 text-center">
          <div className="flex items-center justify-between text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <span>{currentItem.domain}</span>
            <span className="font-mono tabular-nums">
              {safeIdx + 1} / {playlist.length}
            </span>
          </div>

          {/* Mot Darija */}
          <div
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all ${
              speakingPhase === 'darija'
                ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] border-[#009966] scale-[1.01]'
                : 'bg-[#FAF6EE] dark:bg-[#1E2A38] border-[#EAE1D3] dark:border-[#2B3849]'
            }`}
          >
            <div className="flex items-center justify-center gap-2 text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8] mb-2">
              {speakingPhase === 'darija' &&
                (tts.status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Volume2 className="w-4 h-4 animate-pulse" />
                ))}
              <span>{speakingPhase === 'darija' ? ui.speakingDarija : 'DARIJA (MAROC)'}</span>
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {currentItem.darijaLatin}
            </div>
            <div dir="rtl" className="font-arabic text-2xl text-[#006E49] dark:text-[#4AE0A8] mt-2">
              {currentItem.darijaArabic}
            </div>
          </div>

          {/* Traduction dans la langue choisie */}
          <div
            className={`rounded-3xl p-5 border-2 transition-all ${
              speakingPhase === 'translation'
                ? 'bg-[#EDF3FE] dark:bg-[#132544] border-[#1E60D5] scale-[1.01]'
                : 'bg-white dark:bg-[#161E29] border-[#EAE1D3] dark:border-[#2B3849]'
            }`}
          >
            <div className="flex items-center justify-center gap-2 text-xs font-extrabold text-[#1E60D5] dark:text-[#68A2FF] mb-1.5">
              <CountryFlag lang={lang} className="w-5 h-3.5" />
              <span>
                {speakingPhase === 'translation' ? ui.speakingTranslation : ui.langName}
              </span>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#1E60D5] dark:text-[#68A2FF]">
              {currentItem.translation}
            </div>
          </div>

          {/* Contrôles lecture */}
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => handleJump(-1)}
              aria-label="Previous"
              className="w-13 h-13 rounded-2xl duo-btn duo-btn-outline"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className={`min-h-[60px] px-8 rounded-2xl duo-btn text-base sm:text-lg ${
                isPlaying ? 'duo-btn-saffron' : 'duo-btn-emerald'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>{ui.pauseBtn}</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>{ui.playBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleJump(1)}
              aria-label="Next"
              className="w-13 h-13 rounded-2xl duo-btn duo-btn-outline"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {!isPlaying && (
            <p className="text-xs font-semibold text-[#6E6A63] dark:text-[#9BA8B8]">{ui.readyToPlay}</p>
          )}

          {/* Action rapide : enregistrer ce mot dans Mots appris */}
          {currentItem.catalogId && (
            <div className="pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849] flex justify-center">
              <button
                type="button"
                onClick={() => onToggleCatalogMastered(currentItem.catalogId!)}
                className={`min-h-[42px] px-4 duo-btn text-xs sm:text-sm ${
                  masteredSet.has(currentItem.catalogId) ? 'duo-btn-emerald' : 'duo-btn-outline'
                }`}
              >
                {masteredSet.has(currentItem.catalogId) ? (
                  <>
                    <BookmarkCheck className="w-4 h-4" />
                    <span>{ui.markedLearned}</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-4 h-4" />
                    <span>{ui.markLearned}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Aperçu des prochains mots */}
      {playlist.length > 1 && (
        <div className="duo-card p-4 space-y-2.5">
          <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{ui.upNext}</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[1, 2, 3].map((offset) => {
              const targetIdx = (safeIdx + offset) % playlist.length;
              const next = playlist[targetIdx];
              if (!next) return null;
              return (
                <button
                  key={`${next.id}_${offset}`}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(targetIdx);
                    if (isPlaying) void runLoopFrom(targetIdx);
                  }}
                  className="rounded-xl border-2 border-[#EAE1D3] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] hover:bg-white dark:hover:bg-[#253344] p-3 text-left transition-colors cursor-pointer"
                >
                  <div className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
                    {next.darijaLatin}
                  </div>
                  <div className="text-xs font-semibold text-[#1E60D5] dark:text-[#68A2FF] truncate">
                    {next.translation}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
