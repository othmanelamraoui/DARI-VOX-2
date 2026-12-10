import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Headphones,
  Loader2,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  DARIJA_SOUNDS,
  DARIJA_SOUNDS_BY_ID,
  getDarijaSoundsUi,
  type DarijaSoundGuide,
  type DarijaSoundId,
} from '../shared/darijaSounds.ts';
import type { LearnerProfile } from '../shared/learningPath.ts';
import { playDarijaTts, stopDarijaTts, useDarijaTtsState } from '../lib/darijaTts.ts';
import {
  computeComboXpGain,
  playComboSound,
  playCorrectSound,
  playTapSound,
  playVictorySound,
  playWordMasteredSound,
  playWrongSound,
} from '../lib/soundEffects.ts';
import {
  CelebrationConfetti,
  ComboIndicator,
  CorrectBurstOverlay,
} from './FeedbackBurst.tsx';
import { HderMascot } from './MoroccanMotifs.tsx';

interface DarijaSoundsViewProps {
  profile: LearnerProfile;
  onBack?: () => void;
  onQuizCompleted?: (score: number, total: number) => void;
}

type SoundFilter = 'all' | 'digits' | 'consonants';

const ACCENT_HEADER: Record<DarijaSoundGuide['accent'], string> = {
  emerald: 'bg-[#009966] border-b-[4px] border-[#006E49] text-white',
  majorelle: 'bg-[#1E60D5] border-b-[4px] border-[#134299] text-white',
  terracotta: 'bg-[#E05A33] border-b-[4px] border-[#B03D1C] text-white',
  saffron: 'bg-[#F2A900] border-b-[4px] border-[#C28200] text-[#2B2926]',
};

interface EarQuizRound {
  soundId: DarijaSoundId;
  darijaLatin: string;
  darijaArabic: string;
  options: DarijaSoundId[];
}

function buildEarQuizRounds(): EarQuizRound[] {
  const pool: Array<{ soundId: DarijaSoundId; exampleIdx: number }> = [
    { soundId: '3', exampleIdx: 0 },
    { soundId: '7', exampleIdx: 1 },
    { soundId: '9', exampleIdx: 0 },
    { soundId: 'kh', exampleIdx: 0 },
    { soundId: 'ha', exampleIdx: 0 },
  ];

  const allIds: DarijaSoundId[] = ['3', '7', '9', '2', 'kh', 'ha', 'gh'];
  return pool.map((entry, idx) => {
    const sound = DARIJA_SOUNDS_BY_ID[entry.soundId];
    const ex = sound.examples[entry.exampleIdx] ?? sound.examples[0];
    const others = allIds.filter((id) => id !== entry.soundId);
    // Choix déterministe de 3 distracteurs crédibles
    const distractors = [
      others[(idx * 2) % others.length],
      others[(idx * 2 + 2) % others.length],
      others[(idx * 2 + 4) % others.length],
    ];
    const options = [entry.soundId, ...distractors].sort((a, b) => a.localeCompare(b));
    return {
      soundId: entry.soundId,
      darijaLatin: ex.darijaLatin,
      darijaArabic: ex.darijaArabic,
      options,
    };
  });
}

export function DarijaSoundsView({
  profile,
  onBack,
  onQuizCompleted,
}: DarijaSoundsViewProps) {
  const lang = profile.language;
  const ui = getDarijaSoundsUi(lang);
  const tts = useDarijaTtsState();

  const [filter, setFilter] = useState<SoundFilter>('all');

  // Mini-entraînement au micro sur la carte active
  const [micCardId, setMicCardId] = useState<DarijaSoundId | null>(null);
  const [micEnergy, setMicEnergy] = useState(0);
  const [micFeedbackByCard, setMicFeedbackByCard] = useState<
    Partial<Record<DarijaSoundId, 'ok' | 'retry' | 'unavailable'>>
  >({});

  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const peakRef = useRef(0);

  // Défi d'oreille (5 sons)
  const quizRounds = useMemo(() => buildEarQuizRounds(), []);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<DarijaSoundId | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCombo, setQuizCombo] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [burstState, setBurstState] = useState<{ seq: number; xp: number; combo: number }>({
    seq: 0,
    xp: 15,
    combo: 1,
  });
  const [shakeSeq, setShakeSeq] = useState(0);

  function stopMic() {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setMicCardId(null);
    setMicEnergy(0);
  }

  useEffect(() => {
    return () => {
      stopMic();
      stopDarijaTts();
    };
  }, []);

  async function handleToggleCardMic(soundId: DarijaSoundId) {
    if (micCardId === soundId) {
      const peak = peakRef.current;
      stopMic();
      if (peak >= 10) {
        playWordMasteredSound();
      } else {
        playWrongSound();
      }
      setMicFeedbackByCard((prev) => ({
        ...prev,
        [soundId]: peak >= 10 ? 'ok' : 'retry',
      }));
      return;
    }

    stopMic();
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicFeedbackByCard((prev) => ({ ...prev, [soundId]: 'unavailable' }));
      return;
    }

    peakRef.current = 0;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicCardId(soundId);

      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        const pct = Math.min(100, Math.round(Math.sqrt(sum / data.length) * 320));
        if (pct > peakRef.current) peakRef.current = pct;
        setMicEnergy(pct);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      stopMic();
      setMicFeedbackByCard((prev) => ({ ...prev, [soundId]: 'unavailable' }));
    }
  }

  const digitSounds = DARIJA_SOUNDS.filter((s) => s.isDigitCode);
  const visibleSounds =
    filter === 'all'
      ? DARIJA_SOUNDS
      : filter === 'digits'
        ? digitSounds
        : DARIJA_SOUNDS.filter((s) => !s.isDigitCode);

  function startEarQuiz() {
    stopMic();
    playTapSound();
    setQuizActive(true);
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizScore(0);
    setQuizCombo(0);
    setShakeSeq(0);
    setQuizDone(false);
    const first = quizRounds[0];
    if (first) {
      void playDarijaTts({
        textArabic: first.darijaArabic,
        slow: false,
        clipKey: `ear_quiz_0`,
      });
    }
  }

  function handlePickQuizSound(choiceId: DarijaSoundId) {
    if (quizPicked) return;
    const round = quizRounds[quizIdx];
    const isRight = choiceId === round.soundId;
    setQuizPicked(choiceId);
    if (isRight) {
      const nextCombo = quizCombo + 1;
      const xpGain = computeComboXpGain(15, nextCombo);
      setQuizScore((s) => s + 1);
      setQuizCombo(nextCombo);
      setBurstState((prev) => ({ seq: prev.seq + 1, xp: xpGain, combo: nextCombo }));
      if (nextCombo >= 3) {
        playComboSound(nextCombo);
      } else {
        playCorrectSound(nextCombo);
      }
    } else {
      setQuizCombo(0);
      setShakeSeq((s) => s + 1);
      playWrongSound();
    }
  }

  function handleNextQuizRound() {
    if (quizIdx + 1 >= quizRounds.length) {
      playVictorySound();
      setQuizDone(true);
      onQuizCompleted?.(quizScore, quizRounds.length);
      return;
    }
    playTapSound();
    const nextIdx = quizIdx + 1;
    setQuizIdx(nextIdx);
    setQuizPicked(null);
    const nextRound = quizRounds[nextIdx];
    if (nextRound) {
      void playDarijaTts({
        textArabic: nextRound.darijaArabic,
        slow: false,
        clipKey: `ear_quiz_${nextIdx}`,
      });
    }
  }

  const currentRound = quizRounds[quizIdx];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <CorrectBurstOverlay
        burstKey={burstState.seq}
        xpGained={burstState.xp}
        combo={burstState.combo}
        lang={lang}
      />
      <CelebrationConfetti active={quizDone} />
      {onBack && (
        <button
          type="button"
          onClick={() => {
            stopMic();
            stopDarijaTts();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#4F4B45] dark:text-[#C8D1DC] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {ui.backBtn}
        </button>
      )}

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

      {/* En-tête + Explication "Pourquoi des chiffres au lieu des lettres ?" */}
      <section className="duo-card overflow-hidden">
        <div className="bg-[#009966] border-b-[5px] border-[#006E49] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
          <HderMascot mood="welcome" className="w-24 h-24 shrink-0" alt="Asad" />
          <div className="flex-1 text-center sm:text-left space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {ui.sectionTitle}
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {ui.sectionSubtitle}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4 bg-[#FFFDF7] dark:bg-[#161E29]">
          <div className="space-y-1.5">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C28200] dark:text-[#F2A900] shrink-0" />
              {ui.whyNumbersTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {ui.whyNumbersBody}
            </p>
          </div>

          {/* Miroir visuel interactif des 4 chiffres : 2, 3, 7, 9 */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-[#6E6A63] dark:text-[#9BA8B8]">
              {ui.whyNumbersVisualHint}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {digitSounds.map((item) => {
                const ex = item.examples[0];
                const clipKey = `mirror_${item.id}`;
                const isLoading = tts.status === 'loading' && tts.activeKey === clipKey;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      void playDarijaTts({
                        textArabic: ex.darijaArabic,
                        slow: true,
                        clipKey,
                      })
                    }
                    className="duo-tile p-3.5 text-center space-y-1.5 hover:border-[#009966]"
                  >
                    <div className="flex items-center justify-center gap-2.5">
                      <span className="font-display text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                        {item.symbol}
                      </span>
                      <span className="text-xs font-bold text-[#8B857C] dark:text-[#9BA8B8]">↔</span>
                      <span dir="rtl" className="font-arabic text-3xl font-bold text-[#006E49] dark:text-[#4AE0A8]">
                        {item.arabicLetter}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-[#1E60D5] dark:text-[#68A2FF] flex items-center justify-center gap-1">
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{ex.darijaLatin}</span>
                    </div>
                    <div className="text-[11px] text-[#6E6A63] dark:text-[#9BA8B8] truncate">
                      {ex.translations[lang]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mini Défi d'oreille interactif */}
      <section className="duo-card p-5 sm:p-6 space-y-4">
        {!quizActive ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <span className="w-12 h-12 rounded-2xl bg-[#FFF6DF] dark:bg-[#33270A] text-[#9A6700] dark:text-[#F2A900] flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {ui.quizTitle}
                </h2>
                <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8]">{ui.quizSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={startEarQuiz}
              className="min-h-[46px] px-5 duo-btn duo-btn-saffron text-sm whitespace-nowrap shrink-0"
            >
              {ui.quizStartBtn}
            </button>
          </div>
        ) : quizDone ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <HderMascot mood="celebrate" className="w-20 h-20 shrink-0" alt="Asad" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {ui.quizFinishedTitle}
                </h2>
                <p className="text-sm font-bold text-[#006E49] dark:text-[#4AE0A8] tabular-nums">
                  {ui.quizScore(quizScore, quizRounds.length)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={startEarQuiz}
              className="min-h-[46px] px-5 duo-btn duo-btn-emerald text-sm whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              {ui.quizReplayBtn}
            </button>
          </div>
        ) : (
          currentRound && (
            <div
              key={`ear_${quizIdx}_${shakeSeq}`}
              className={`space-y-4 ${
                shakeSeq > 0 && quizPicked && quizPicked !== currentRound.soundId
                  ? 'darivox-shake'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#006E49] dark:text-[#4AE0A8] tabular-nums">
                    {quizIdx + 1} / {quizRounds.length}
                  </span>
                  <ComboIndicator combo={quizCombo} lang={lang} />
                </div>
                <div className="flex-1 max-w-[200px] duo-progress-track">
                  <div
                    className="duo-progress-fill"
                    style={{
                      width: `${Math.round(((quizIdx + (quizPicked ? 1 : 0)) / quizRounds.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold text-[#4F4B45] dark:text-[#C8D1DC]">{ui.quizListenPrompt}</span>
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentRound.darijaArabic,
                      slow: false,
                      clipKey: `ear_quiz_${quizIdx}`,
                    })
                  }
                  className="min-h-[44px] px-4 duo-btn duo-btn-majorelle text-sm"
                >
                  {tts.status === 'loading' && tts.activeKey === `ear_quiz_${quizIdx}` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  {ui.listenBtn}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentRound.darijaArabic,
                      slow: true,
                      clipKey: `ear_quiz_${quizIdx}_slow`,
                    })
                  }
                  className="min-h-[44px] px-3.5 duo-btn duo-btn-outline text-xs"
                >
                  {ui.slowBtn}
                </button>
              </div>

              <div className="text-sm font-extrabold text-[#2B2926] dark:text-[#F3F1EC]">{ui.quizWhichSound}</div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentRound.options.map((optId) => {
                  const opt = DARIJA_SOUNDS_BY_ID[optId];
                  const isCorrect = quizPicked !== null && optId === currentRound.soundId;
                  const isWrong =
                    quizPicked === optId && optId !== currentRound.soundId;

                  let style = 'duo-tile';
                  if (isCorrect) {
                    style =
                      'rounded-2xl border-2 border-[#009966] border-b-4 bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]';
                  } else if (isWrong) {
                    style =
                      'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B]';
                  }

                  return (
                    <button
                      key={optId}
                      type="button"
                      disabled={quizPicked !== null}
                      onClick={() => handlePickQuizSound(optId)}
                      className={`min-h-[64px] p-3 flex items-center justify-center gap-2 font-display text-xl font-bold ${style} ${
                        isCorrect && quizPicked === optId ? 'darivox-match-pop' : ''
                      }`}
                    >
                      <span>{opt.symbol}</span>
                      <span dir="rtl" className="font-arabic text-xl opacity-80">
                        ({opt.arabicLetter})
                      </span>
                      {isCorrect && <Check className="w-4 h-4 text-[#009966] dark:text-[#4AE0A8]" />}
                    </button>
                  );
                })}
              </div>

              {quizPicked && (
                <div className="darivox-pop-in flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
                  <div className="text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                    {quizPicked === currentRound.soundId ? (
                      <span className="text-[#006E49] dark:text-[#4AE0A8]">{ui.quizCorrect}</span>
                    ) : (
                      <span className="text-[#B03D1C] dark:text-[#FF8D6B]">
                        {ui.quizWrongPrefix}{' '}
                        <strong>
                          {DARIJA_SOUNDS_BY_ID[currentRound.soundId].symbol} (
                          {DARIJA_SOUNDS_BY_ID[currentRound.soundId].arabicLetter})
                        </strong>
                      </span>
                    )}{' '}
                    <span className="text-[#6E6A63] dark:text-[#9BA8B8]">
                      — {currentRound.darijaLatin} ({currentRound.darijaArabic})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuizRound}
                    className="min-h-[44px] px-5 duo-btn duo-btn-emerald text-sm whitespace-nowrap"
                  >
                    {ui.quizNextBtn}
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </section>

      {/* Filtres */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: ui.filterAll },
            { id: 'digits', label: ui.filterDigits },
            { id: 'consonants', label: ui.filterConsonants },
          ] as Array<{ id: SoundFilter; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[40px] px-4 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-[#009966] text-white'
                : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Cartes détaillées de chaque son marocain */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleSounds.map((sound) => {
          const isMicActive = micCardId === sound.id;
          const cardMicFeedback = micFeedbackByCard[sound.id];

          return (
            <article key={sound.id} className="duo-card overflow-hidden flex flex-col">
              {/* Bandeau du son */}
              <div className={`p-4 sm:p-5 flex items-center justify-between gap-4 ${ACCENT_HEADER[sound.accent]}`}>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold opacity-85">{sound.arabicName}</div>
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug mt-0.5">
                    {sound.shortLabel[lang]}
                  </h3>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/20 px-3.5 py-2 flex items-center gap-2">
                  <span className="font-display text-2xl font-bold leading-none">
                    {sound.symbol}
                  </span>
                  <span dir="rtl" className="font-arabic text-2xl font-bold leading-none">
                    {sound.arabicLetter}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3.5">
                  <p className="text-sm font-semibold text-[#3F3C37] dark:text-[#C8D1DC] bg-[#FAF6EE] dark:bg-[#1E2A38] border border-[#EAE1D3] dark:border-[#2B3849] rounded-2xl px-3.5 py-2.5 leading-snug">
                    {sound.whySymbol[lang]}
                  </p>

                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8]">{ui.howToTitle}</div>
                    <p className="text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
                      {sound.howToPronounce[lang]}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-[#1E60D5] dark:text-[#68A2FF]">{ui.analogyTitle}</div>
                    <p className="text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
                      {sound.everydayAnalogy[lang]}
                    </p>
                  </div>

                  {sound.contrastTip && (
                    <div className="rounded-xl bg-[#FFF6DF] dark:bg-[#33270A] border border-[#F2A900] px-3.5 py-2 text-xs font-bold text-[#8A5A00] dark:text-[#F2A900]">
                      {sound.contrastTip[lang]}
                    </div>
                  )}

                  {/* Exemples audio */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-extrabold text-[#6E6A63] dark:text-[#9BA8B8]">
                      {ui.examplesTitle}
                    </div>
                    <div className="space-y-2">
                      {sound.examples.map((ex) => {
                        const normalKey = `sound_${sound.id}_${ex.darijaLatin}_n`;
                        const slowKey = `sound_${sound.id}_${ex.darijaLatin}_s`;
                        const loadingNormal =
                          tts.status === 'loading' && tts.activeKey === normalKey;
                        const loadingSlow =
                          tts.status === 'loading' && tts.activeKey === slowKey;

                        return (
                          <div
                            key={ex.darijaLatin}
                            className="flex items-center justify-between gap-2 rounded-2xl border border-[#EAE1D3] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] px-3.5 py-2"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                                  {ex.darijaLatin}
                                </span>
                                <span dir="rtl" className="font-arabic text-sm text-[#006E49] dark:text-[#4AE0A8]">
                                  {ex.darijaArabic}
                                </span>
                              </div>
                              <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">
                                {ex.translations[lang]}
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  void playDarijaTts({
                                    textArabic: ex.darijaArabic,
                                    slow: false,
                                    clipKey: normalKey,
                                  })
                                }
                                aria-label={ui.listenBtn}
                                className="w-9 h-9 rounded-xl duo-btn duo-btn-majorelle"
                              >
                                {loadingNormal ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Volume2 className="w-4 h-4" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void playDarijaTts({
                                    textArabic: ex.darijaArabic,
                                    slow: true,
                                    clipKey: slowKey,
                                  })
                                }
                                className="min-h-[36px] px-2.5 rounded-xl duo-btn duo-btn-outline text-[11px]"
                              >
                                {loadingSlow ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  ui.slowBtn
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bouton Entraînement micro sur la carte */}
                <div className="pt-3 border-t border-[#EAE1D3] dark:border-[#2B3849] space-y-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void handleToggleCardMic(sound.id)}
                      className={`min-h-[42px] px-4 duo-btn text-xs ${
                        isMicActive ? 'duo-btn-saffron' : 'duo-btn-terracotta'
                      }`}
                    >
                      {isMicActive ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Mic className="w-3.5 h-3.5" />
                      )}
                      {isMicActive ? ui.stopMicBtn : ui.tryMicBtn}
                    </button>

                    {isMicActive && (
                      <div className="flex-1 h-2.5 rounded-full bg-[#EAE1D3] dark:bg-[#2B3849] overflow-hidden">
                        <div
                          className="h-full bg-[#009966] transition-all duration-75"
                          style={{ width: `${Math.max(12, micEnergy)}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {cardMicFeedback === 'ok' && (
                    <p className="text-xs font-bold text-[#006E49] dark:text-[#4AE0A8]">{ui.micGreatFeedback}</p>
                  )}
                  {cardMicFeedback === 'retry' && (
                    <p className="text-xs font-bold text-[#B03D1C] dark:text-[#FF8D6B]">{ui.micRetryFeedback}</p>
                  )}
                  {cardMicFeedback === 'unavailable' && (
                    <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">{ui.micUnavailable}</p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
