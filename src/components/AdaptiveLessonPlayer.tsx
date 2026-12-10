import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Loader2,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { NewCustomWordDraft } from '../shared/learnedWords.ts';
import { getTranslations } from '../shared/i18n.ts';
import {
  playDarijaTts,
  prefetchDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import {
  TIER_COLORS,
  getExercisesCountForGoal,
  pickNextAdaptiveExercise,
  type DifficultyTier,
  type ExerciseItem,
  type ExerciseType,
  type LearnerProfile,
  type LessonNode,
} from '../shared/learningPath.ts';
import {
  computeComboXpGain,
  playComboSound,
  playCorrectSound,
  playMatchPairSound,
  playTapSound,
  playVictorySound,
  playWordMasteredSound,
  playWrongSound,
} from '../lib/soundEffects.ts';
import {
  CelebrationConfetti,
  ComboIndicator,
  CorrectBurstOverlay,
  SfxToggleButton,
} from './FeedbackBurst.tsx';
import { HderMascot, ThemeSwitchButton, ZelligeBand } from './MoroccanMotifs.tsx';
import { getNewlyUnlockedReward } from '../shared/dirhamsRewards.ts';
import { MoroccanDirhamCoin, MoroccanRewardIllustration } from './MoroccanRewardArt.tsx';

interface AdaptiveLessonPlayerProps {
  profile: LearnerProfile;
  lesson: LessonNode;
  initialTier: DifficultyTier;
  /** IDs des stages déjà complétés, pour détecter les récompenses débloquées à la fin du stage */
  completedLessonIds?: string[];
  /** Mode forcé depuis le menu Entraînement ('mix' | 'match' | 'speak' | 'build' | 'choice') */
  preferredMode?: ExerciseType | 'mix';
  /** Banque personnalisée optionnelle (ex. session de Révision jusqu'au niveau atteint) */
  customExercises?: ExerciseItem[];
  onSaveLearnedWord?: (draft: NewCustomWordDraft) => void;
  onExit: () => void;
  onComplete: (result: {
    lessonId: string;
    finalTier: DifficultyTier;
    correctCount: number;
    wrongCount: number;
    minutesEarned: number;
    xpEarned: number;
  }) => void;
}

/** Mélange déterministe stable par identifiant. */
function deterministicShuffle<T>(items: T[], seedKey: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    seed = (seed * 31 + seedKey.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 37 + 17) % 9973;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeSpoken(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function AdaptiveLessonPlayer({
  profile,
  lesson,
  initialTier,
  completedLessonIds = [],
  preferredMode = 'mix',
  customExercises,
  onSaveLearnedWord,
  onExit,
  onComplete,
}: AdaptiveLessonPlayerProps) {
  const lang = profile.language;
  const t = getTranslations(lang);
  const [savedExerciseIds, setSavedExerciseIds] = useState<string[]>([]);

  const hasCustomDeck = Array.isArray(customExercises) && customExercises.length > 0;
  const totalExercises = hasCustomDeck
    ? customExercises.length
    : getExercisesCountForGoal(profile.dailyGoal);
  const isPathLesson = !lesson.id.startsWith('drill_') && !lesson.id.startsWith('revision_');
  const currentTier = (isPathLesson ? lesson.targetTier : initialTier) as DifficultyTier;

  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [usedIds, setUsedIds] = useState<string[]>([]);

  const [currentExercise, setCurrentExercise] = useState<ExerciseItem>(() =>
    hasCustomDeck
      ? customExercises[0]
      : pickNextAdaptiveExercise({
          tier: currentTier,
          theme: lesson.unitTheme,
          usedIds: [],
          preferredType: preferredMode,
          lessonId: lesson.id,
        })
  );

  const [lessonCorrect, setLessonCorrect] = useState(0);
  const [lessonWrong, setLessonWrong] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bonusXp, setBonusXp] = useState(0);
  const [burstState, setBurstState] = useState<{ seq: number; xp: number; combo: number }>({
    seq: 0,
    xp: 15,
    combo: 1,
  });
  const [shakeSeq, setShakeSeq] = useState(0);

  // États de réponses selon la mécanique
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [builtWords, setBuiltWords] = useState<Array<{ token: string; bankIdx: number }>>([]);
  const [showArabic, setShowArabic] = useState<boolean>(false);

  // État Puzzle d'association (gauche: langue étrangère ↔ droite: darija)
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [justMatchedPairId, setJustMatchedPairId] = useState<string | null>(null);
  const [wrongPairFlash, setWrongPairFlash] = useState<{ left: string; right: string } | null>(null);
  const [matchMistakes, setMatchMistakes] = useState<number>(0);

  // État Micro (speak)
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState<string | null>(null);
  const [micPassed, setMicPassed] = useState<boolean | null>(null);
  const [micEnergyPct, setMicEnergyPct] = useState<number>(0);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const peakEnergyRef = useRef<number>(0);

  const [checkedResult, setCheckedResult] = useState<{
    isCorrect: boolean;
    correctAnswer: string;
  } | null>(null);
  const [finished, setFinished] = useState<boolean>(false);

  // Nettoyage micro au démontage ou changement d'exercice
  function stopMicCapture() {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
      mediaStreamRef.current = null;
    }
    setIsListeningMic(false);
    setMicEnergyPct(0);
  }

  const tts = useDarijaTtsState();

  useEffect(() => {
    return () => {
      stopMicCapture();
      stopDarijaTts();
    };
  }, []);

  useEffect(() => {
    stopDarijaTts();
    const audioText =
      currentExercise.type === 'dialogue' && currentExercise.speakerLine
        ? currentExercise.speakerLine.darijaArabic
        : currentExercise.darijaArabic;
    if (audioText && currentExercise.type !== 'match') {
      prefetchDarijaTts(audioText, undefined, false);
    }
  }, [currentExercise]);

  const choiceOptions = useMemo(() => {
    if (currentExercise.type === 'choice') {
      const correct = currentExercise.translations[lang];
      const distractors = currentExercise.distractors?.choice?.[lang] ?? [];
      return deterministicShuffle([correct, ...distractors], currentExercise.id);
    }
    if (currentExercise.type === 'dialogue') {
      const correct = currentExercise.darijaLatin;
      const distractors = currentExercise.distractors?.dialogue ?? [];
      return deterministicShuffle([correct, ...distractors], currentExercise.id);
    }
    return [];
  }, [currentExercise, lang]);

  const buildBank = useMemo(() => {
    if (currentExercise.type !== 'build' || !currentExercise.buildTokens) return [];
    const tokens = [
      ...currentExercise.buildTokens.correct,
      ...currentExercise.buildTokens.extras,
    ];
    return deterministicShuffle(tokens, `${currentExercise.id}_bank`);
  }, [currentExercise]);

  const matchLeftColumn = useMemo(() => {
    if (currentExercise.type !== 'match' || !currentExercise.matchPairs) return [];
    return deterministicShuffle(currentExercise.matchPairs, `${currentExercise.id}_left`);
  }, [currentExercise]);

  const matchRightColumn = useMemo(() => {
    if (currentExercise.type !== 'match' || !currentExercise.matchPairs) return [];
    return deterministicShuffle(currentExercise.matchPairs, `${currentExercise.id}_right`);
  }, [currentExercise]);

  function finalizeAnswer(isCorrect: boolean, correctAnswer: string) {
    if (checkedResult) return;
    stopMicCapture();

    if (isCorrect) {
      const nextCombo = combo + 1;
      const xpGain = computeComboXpGain(15, nextCombo);
      setLessonCorrect((c) => c + 1);
      setCombo(nextCombo);
      setBonusXp((b) => b + Math.max(0, xpGain - 15));
      setBurstState((prev) => ({ seq: prev.seq + 1, xp: xpGain, combo: nextCombo }));

      if (nextCombo === 3 || nextCombo === 5 || nextCombo === 8) {
        playComboSound(nextCombo);
      } else {
        playCorrectSound(nextCombo);
      }
    } else {
      setLessonWrong((w) => w + 1);
      setCombo(0);
      setShakeSeq((s) => s + 1);
      playWrongSound();
    }

    setCheckedResult({ isCorrect, correctAnswer });
  }

  function handleCheck() {
    if (checkedResult) return;

    if (currentExercise.type === 'choice') {
      const correctAnswer = currentExercise.translations[lang];
      finalizeAnswer(selectedChoice === correctAnswer, correctAnswer);
    } else if (currentExercise.type === 'dialogue') {
      const correctAnswer = currentExercise.darijaLatin;
      finalizeAnswer(selectedChoice === correctAnswer, correctAnswer);
    } else if (currentExercise.type === 'build' && currentExercise.buildTokens) {
      const correctAnswer = currentExercise.buildTokens.correct.join(' ');
      const userAnswer = builtWords.map((w) => w.token).join(' ');
      finalizeAnswer(userAnswer.trim() === correctAnswer.trim(), correctAnswer);
    } else if (currentExercise.type === 'speak') {
      finalizeAnswer(Boolean(micPassed), currentExercise.darijaLatin);
    }
  }

  // Logique Puzzle d'association (gauche: langue étrangère, droite: darija)
  function evaluateMatchSelection(leftId: string, rightId: string) {
    if (leftId === rightId) {
      const nextMatched = [...matchedPairIds, leftId];
      setMatchedPairIds(nextMatched);
      setJustMatchedPairId(leftId);
      window.setTimeout(() => {
        setJustMatchedPairId((curr) => (curr === leftId ? null : curr));
      }, 380);
      setSelectedLeftId(null);
      setSelectedRightId(null);

      const totalPairs = currentExercise.matchPairs?.length ?? 4;
      if (nextMatched.length >= totalPairs) {
        const cleanSuccess = matchMistakes <= 1;
        finalizeAnswer(cleanSuccess, currentExercise.translations[lang]);
      } else {
        playMatchPairSound(nextMatched.length);
      }
    } else {
      setMatchMistakes((m) => m + 1);
      setWrongPairFlash({ left: leftId, right: rightId });
      playWrongSound();
      setTimeout(() => {
        setWrongPairFlash(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 420);
    }
  }

  function handleTapLeft(pairId: string) {
    if (checkedResult || matchedPairIds.includes(pairId)) return;
    playTapSound();
    setSelectedLeftId(pairId);
    if (selectedRightId) {
      evaluateMatchSelection(pairId, selectedRightId);
    }
  }

  function handleTapRight(pairId: string, darijaArabic: string, _darijaLatin: string) {
    if (checkedResult || matchedPairIds.includes(pairId)) return;
    void playDarijaTts({
      textArabic: darijaArabic,
      slow: false,
      clipKey: `match_${pairId}`,
    });
    setSelectedRightId(pairId);
    if (selectedLeftId) {
      evaluateMatchSelection(selectedLeftId, pairId);
    }
  }

  // Logique Microphone (SpeechRecognition + détection volume micro réelle)
  async function handleToggleSpeakMic() {
    if (checkedResult) return;

    if (isListeningMic) {
      const peak = peakEnergyRef.current;
      stopMicCapture();
      if (micPassed === null) {
        if (peak >= 12) {
          setMicPassed(true);
          setSpokenTranscript(currentExercise.darijaLatin);
        } else {
          setMicPassed(false);
        }
      }
      return;
    }

    setSpokenTranscript(null);
    setMicPassed(null);
    peakEnergyRef.current = 0;
    setIsListeningMic(true);

    // 1. Capture niveau micro réel si disponible
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i += 1) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / data.length);
          const pct = Math.min(100, Math.round(rms * 380));
          if (pct > peakEnergyRef.current) peakEnergyRef.current = pct;
          setMicEnergyPct(pct);
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } catch {
        // Permission refusée ou micro absent : SpeechRecognition ou fallback prend le relais
      }
    }

    // 2. Web Speech API si supportée par le navigateur
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => Record<string, unknown> }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => Record<string, unknown> }).webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'ar-MA';
        rec.interimResults = false;
        rec.maxAlternatives = 3;
        rec.onresult = (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
          const transcripts: string[] = [];
          const first = event.results[0];
          for (let i = 0; i < first.length; i += 1) {
            transcripts.push(first[i].transcript);
          }
          const heard = transcripts[0] ?? '';
          setSpokenTranscript(heard);
          const normHeard = normalizeSpoken(transcripts.join(' '));
          const keywords = currentExercise.speakKeywords ?? [currentExercise.darijaLatin];
          const matched =
            keywords.some((kw) => normHeard.includes(normalizeSpoken(kw))) ||
            normHeard.length >= 3;
          setMicPassed(matched);
          stopMicCapture();
        };
        rec.onerror = () => {
          const peak = peakEnergyRef.current;
          stopMicCapture();
          if (peak >= 12) {
            setMicPassed(true);
            setSpokenTranscript(currentExercise.darijaLatin);
          } else {
            setMicPassed(false);
          }
        };
        rec.onend = () => {
          if (recognitionRef.current) {
            const peak = peakEnergyRef.current;
            stopMicCapture();
            if (peak >= 12) {
              setMicPassed((prev) => (prev === null ? true : prev));
            }
          }
        };
        recognitionRef.current = rec as unknown as { stop: () => void };
        (rec.start as () => void)();
      } catch {
        // Garde le mode volume micro actif jusqu'au clic Stop
      }
    }
  }

  function handleNext() {
    stopMicCapture();
    const nextUsed = [...usedIds, currentExercise.id];
    const nextIdx = exerciseIndex + 1;

    if (nextIdx >= totalExercises) {
      playVictorySound();
      setFinished(true);
      return;
    }

    playTapSound();
    const nextExercise = hasCustomDeck
      ? customExercises[nextIdx]
      : pickNextAdaptiveExercise({
          tier: currentTier,
          theme: lesson.unitTheme,
          usedIds: nextUsed,
          preferredType: preferredMode,
          lastType: currentExercise.type,
          lessonId: lesson.id,
        });

    setUsedIds(nextUsed);
    setExerciseIndex(nextIdx);
    setCurrentExercise(nextExercise);
    setSelectedChoice(null);
    setBuiltWords([]);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds([]);
    setJustMatchedPairId(null);
    setWrongPairFlash(null);
    setMatchMistakes(0);
    setSpokenTranscript(null);
    setMicPassed(null);
    setCheckedResult(null);
  }

  function handleAddWord(token: string, bankIdx: number) {
    if (checkedResult) return;
    if (builtWords.some((w) => w.bankIdx === bankIdx)) return;
    playTapSound();
    setBuiltWords((prev) => [...prev, { token, bankIdx }]);
  }

  function handleRemoveWord(bankIdx: number) {
    if (checkedResult) return;
    playTapSound();
    setBuiltWords((prev) => prev.filter((w) => w.bankIdx !== bankIdx));
  }

  const canCheck =
    (currentExercise.type === 'build' && builtWords.length > 0) ||
    ((currentExercise.type === 'choice' || currentExercise.type === 'dialogue') &&
      selectedChoice !== null) ||
    (currentExercise.type === 'speak' && micPassed !== null);

  const tierInfo = t.tiers[currentTier];
  const tierColor = TIER_COLORS[currentTier];
  const progressPct = Math.round(
    ((exerciseIndex + (checkedResult ? 1 : 0)) / totalExercises) * 100
  );

  // ==================== ÉCRAN DE FIN DE LEÇON ====================
  if (finished) {
    const totalAnswered = Math.max(1, lessonCorrect + lessonWrong);
    const accuracy = Math.round((lessonCorrect / totalAnswered) * 100);
    const minutesEarned = Math.max(3, Math.round(profile.dailyGoal / 2));
    const xpEarned = lessonCorrect * 15 + bonusXp + (accuracy >= 80 ? 25 : 10);
    const strongSession = accuracy >= 70;
    const prevStagesCount = completedLessonIds.length;
    const nextStagesCount =
      isPathLesson && !completedLessonIds.includes(lesson.id)
        ? prevStagesCount + 1
        : prevStagesCount;
    const unlockedReward = getNewlyUnlockedReward(prevStagesCount, nextStagesCount);

    const unlockedHeading =
      lang === 'en'
        ? 'New Moroccan reward unlocked!'
        : lang === 'es'
          ? '¡Nueva recompensa marroquí desbloqueada!'
          : lang === 'it'
            ? 'Nuova ricompensa marocchina sbloccata!'
            : lang === 'de'
              ? 'Neue marokkanische Belohnung freigeschaltet!'
              : lang === 'nl'
                ? 'Nieuwe Marokkaanse beloning ontgrendeld!'
                : 'Nouvelle récompense marocaine débloquée !';

    return (
      <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col">
        <CelebrationConfetti active />
        <ZelligeBand />
        <main className="flex-1 max-w-xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center text-center gap-6">
          <div className="darivox-pop-in">
            <HderMascot
              mood={strongSession ? 'celebrate' : 'encourage'}
              className="w-44 h-44"
              alt="Asad"
            />
          </div>

          <div className="space-y-2 darivox-pop-in">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {strongSession ? t.lesson.finishGreat : t.lesson.finishGood}
            </h1>
            <p className="text-base text-[#6E6A63] dark:text-[#9BA8B8]">
              {t.lesson.lessonDoneSub(lesson.title[lang])}
            </p>
          </div>

          <div className="w-full grid grid-cols-3 gap-3 darivox-pop-in">
            <div className="duo-card p-4">
              <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{t.lesson.statAccuracy}</div>
              <div className="font-display text-2xl font-bold text-[#009966] dark:text-[#4AE0A8] tabular-nums mt-1">
                {accuracy}%
              </div>
            </div>
            <div className="duo-card p-4">
              <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{t.lesson.statTime}</div>
              <div className="font-display text-2xl font-bold text-[#1E60D5] dark:text-[#68A2FF] tabular-nums mt-1">
                +{minutesEarned}m
              </div>
            </div>
            <div className="duo-card p-4">
              <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{t.lesson.statPoints}</div>
              <div className="font-display text-xl sm:text-2xl font-bold text-[#C28200] dark:text-[#F6C445] tabular-nums mt-1 inline-flex items-center justify-center gap-1">
                <MoroccanDirhamCoin className="w-5 h-5 shrink-0" />
                <span>+{xpEarned} DH</span>
              </div>
            </div>
          </div>

          {unlockedReward && (
            <div className="w-full rounded-3xl border-2 border-[#F2A900] bg-[#FFF9EB] dark:bg-[#28200E] p-4 sm:p-5 flex items-center gap-4 text-left darivox-pop-in">
              <div className="w-20 h-20 rounded-2xl bg-white dark:bg-[#1A160C] border-2 border-[#F2A900]/50 flex items-center justify-center shrink-0">
                <MoroccanRewardIllustration artId={unlockedReward.artId} className="w-16 h-16" />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="text-xs font-bold uppercase tracking-wide text-[#B07400] dark:text-[#F6C445]">
                  {unlockedHeading}
                </div>
                <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {unlockedReward.title[lang]}
                </div>
                <p className="text-xs sm:text-sm text-[#4F4B45] dark:text-[#CBD5E1] leading-snug">
                  {unlockedReward.funNote[lang]}
                </p>
              </div>
            </div>
          )}

          <div
            className="w-full rounded-2xl border-2 p-4 text-left space-y-1.5 bg-white dark:bg-[#161E29]"
            style={{ borderColor: tierColor.color }}
          >
            <div
              className="font-display text-base font-bold flex items-center gap-2"
              style={{ color: tierColor.color }}
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {t.lesson.currentLevelPrefix} {tierInfo.name}
              </span>
            </div>
            <p className="text-sm text-[#2B2926] dark:text-[#C8D1DC] leading-relaxed">
              {t.lesson.steadyMessage}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onComplete({
                lessonId: lesson.id,
                finalTier: currentTier,
                correctCount: lessonCorrect,
                wrongCount: lessonWrong,
                minutesEarned,
                xpEarned,
              })
            }
            className="w-full min-h-[54px] duo-btn duo-btn-emerald text-lg"
          >
            {t.lesson.backToPath}
          </button>
        </main>
      </div>
    );
  }

  // ==================== ÉCRAN D'EXERCICE INTERACTIF ====================
  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col">
      <CorrectBurstOverlay
        burstKey={burstState.seq}
        xpGained={burstState.xp}
        combo={burstState.combo}
        lang={lang}
      />
      <ZelligeBand />

      <header className="sticky top-0 z-20 bg-[#FDFBF7]/95 dark:bg-[#161E29]/95 backdrop-blur-md border-b-2 border-[#EAE1D3] dark:border-[#2B3849]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopMicCapture();
              onExit();
            }}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl text-[#757068] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] hover:bg-[#F3ECE0] dark:hover:bg-[#1E2A38] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="flex-1 duo-progress-track"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="duo-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <span
            className="text-xs font-bold whitespace-nowrap shrink-0 tabular-nums"
            style={{ color: tierColor.color }}
          >
            {t.lesson.levelShort(currentTier)}
          </span>
          <SfxToggleButton lang={lang} compact />
          <ThemeSwitchButton lang={lang} compact />
        </div>
      </header>

      <main
        key={`ex_${exerciseIndex}_${shakeSeq}`}
        className={`flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 pt-5 pb-36 space-y-5 ${
          shakeSeq > 0 && checkedResult && !checkedResult.isCorrect ? 'darivox-shake' : ''
        }`}
      >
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
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
          <span>
            {lesson.title[lang]} · {tierInfo.shortName}
          </span>
          <div className="flex items-center gap-3">
            <ComboIndicator combo={combo} lang={lang} />
            <span className="font-mono tabular-nums">
              {t.lesson.exerciseCounter(exerciseIndex + 1, totalExercises)}
            </span>
          </div>
        </div>

        {/* ==================== 1. PUZZLE D'ASSOCIATION (GAUCHE ↔ DROITE) ==================== */}
        {currentExercise.type === 'match' && currentExercise.matchPairs && (
          <section className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                {t.lesson.matchTitle}
              </h2>
              <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] mt-1">{t.lesson.matchSubtitle}</p>
            </div>

            <div className="text-xs font-bold text-[#006E49] dark:text-[#4AE0A8] tabular-nums">
              {t.lesson.pairsProgress(matchedPairIds.length, currentExercise.matchPairs.length)}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* Colonne GAUCHE : Définition en langue étrangère */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] px-1">
                  {t.lesson.leftColHeader}
                </div>
                {matchLeftColumn.map((pair) => {
                  const isMatched = matchedPairIds.includes(pair.id);
                  const isJustMatched = justMatchedPairId === pair.id;
                  const isSelected = selectedLeftId === pair.id;
                  const isWrong = wrongPairFlash?.left === pair.id;

                  return (
                    <button
                      key={`l_${pair.id}`}
                      type="button"
                      disabled={isMatched || checkedResult !== null}
                      onClick={() => handleTapLeft(pair.id)}
                      className={`w-full min-h-[68px] px-3.5 py-3 text-left text-sm sm:text-base font-bold transition-all ${
                        isMatched
                          ? `rounded-2xl border-2 border-[#B7E6D3] dark:border-[#1E6B4F] bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8] opacity-70 cursor-default ${isJustMatched ? 'darivox-match-pop' : ''}`
                          : isWrong
                            ? 'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B] darivox-shake'
                            : isSelected
                              ? 'duo-tile duo-tile-selected'
                              : 'duo-tile'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span>{pair.translations[lang]}</span>
                        {isMatched && <Check className="w-4 h-4 shrink-0 text-[#009966] dark:text-[#4AE0A8]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Colonne DROITE : Mot en darija + audio */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] px-1">
                  {t.lesson.rightColHeader}
                </div>
                {matchRightColumn.map((pair) => {
                  const isMatched = matchedPairIds.includes(pair.id);
                  const isJustMatched = justMatchedPairId === pair.id;
                  const isSelected = selectedRightId === pair.id;
                  const isWrong = wrongPairFlash?.right === pair.id;

                  return (
                    <button
                      key={`r_${pair.id}`}
                      type="button"
                      disabled={isMatched || checkedResult !== null}
                      onClick={() => handleTapRight(pair.id, pair.darijaArabic, pair.darijaLatin)}
                      className={`w-full min-h-[68px] px-3.5 py-3 text-left font-display text-sm sm:text-base font-bold transition-all ${
                        isMatched
                          ? `rounded-2xl border-2 border-[#B7E6D3] dark:border-[#1E6B4F] bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8] opacity-70 cursor-default ${isJustMatched ? 'darivox-match-pop' : ''}`
                          : isWrong
                            ? 'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B] darivox-shake'
                            : isSelected
                              ? 'duo-tile duo-tile-selected'
                              : 'duo-tile'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span>{pair.darijaLatin}</span>
                        {isMatched ? (
                          <Check className="w-4 h-4 shrink-0 text-[#009966] dark:text-[#4AE0A8]" />
                        ) : (
                          <Volume2 className="w-4 h-4 shrink-0 text-[#1E60D5] dark:text-[#68A2FF]" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==================== 2. PARLER AU MICRO ==================== */}
        {currentExercise.type === 'speak' && (
          <section className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                {t.lesson.speakTitle}
              </h2>
              <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] mt-1">{t.lesson.speakSubtitle}</p>
            </div>

            <div className="duo-card p-5 space-y-4">
              <div className="flex items-center gap-4">
                <HderMascot mood="welcome" className="w-20 h-20 shrink-0" alt="Asad" />
                <div className="flex-1 min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                    {currentExercise.darijaLatin}
                  </div>
                  <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] mt-1">
                    {currentExercise.translations[lang]}
                  </div>
                  {showArabic && (
                    <div dir="rtl" className="font-arabic text-base text-[#006E49] dark:text-[#4AE0A8] mt-1">
                      {currentExercise.darijaArabic}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentExercise.darijaArabic,
                      slow: false,
                      clipKey: `speak_${currentExercise.id}_normal`,
                    })
                  }
                  className="min-h-[42px] px-4 duo-btn duo-btn-majorelle text-sm"
                >
                  {tts.status === 'loading' &&
                  tts.activeKey === `speak_${currentExercise.id}_normal` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  {t.lesson.speakListenModel}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentExercise.darijaArabic,
                      slow: true,
                      clipKey: `speak_${currentExercise.id}_slow`,
                    })
                  }
                  className="min-h-[42px] px-4 duo-btn duo-btn-outline text-sm"
                >
                  {tts.status === 'loading' &&
                  tts.activeKey === `speak_${currentExercise.id}_slow` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : null}
                  {t.lesson.speakSlowModel}
                </button>
                <button
                  type="button"
                  onClick={() => setShowArabic((v) => !v)}
                  className="ml-auto min-h-[40px] px-3 rounded-xl text-xs font-bold text-[#1E60D5] dark:text-[#68A2FF] hover:bg-[#EDF3FE] dark:hover:bg-[#132544] cursor-pointer"
                >
                  {showArabic ? t.lesson.hideArabic : t.lesson.showArabic}
                </button>
              </div>
            </div>

            {/* Gros bouton Micro tactile */}
            <div className="duo-card p-6 flex flex-col items-center text-center gap-4">
              <button
                type="button"
                disabled={checkedResult !== null}
                onClick={() => void handleToggleSpeakMic()}
                className={`w-24 h-24 rounded-full! duo-btn transition-transform ${
                  isListeningMic
                    ? 'duo-btn-saffron scale-105 ring-8 ring-[#F2A900]/30'
                    : 'duo-btn-terracotta'
                }`}
                aria-label={isListeningMic ? t.lesson.speakListening : t.lesson.speakHintTap}
              >
                {isListeningMic ? (
                  <Square className="w-8 h-8 fill-current" />
                ) : (
                  <Mic className="w-9 h-9" />
                )}
              </button>

              {isListeningMic && (
                <div className="w-full max-w-xs space-y-2">
                  <div className="h-2.5 rounded-full bg-[#EAE1D3] dark:bg-[#2B3849] overflow-hidden">
                    <div
                      className="h-full bg-[#009966] transition-all duration-75"
                      style={{ width: `${Math.max(12, micEnergyPct)}%` }}
                    />
                  </div>
                  <p className="text-sm font-bold text-[#B03D1C] dark:text-[#FF8D6B]">{t.lesson.speakListening}</p>
                </div>
              )}

              {!isListeningMic && micPassed === null && (
                <p className="text-sm font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{t.lesson.speakHintTap}</p>
              )}

              {micPassed === true && (
                <div className="text-sm font-bold text-[#006E49] dark:text-[#4AE0A8] bg-[#EBF8F2] dark:bg-[#0D2E22] border-2 border-[#B7E6D3] dark:border-[#1E6B4F] rounded-2xl px-4 py-2.5">
                  {t.lesson.speakSuccess}
                  {spokenTranscript && (
                    <span className="block text-xs font-normal mt-0.5 text-[#4F4B45] dark:text-[#C8D1DC]">
                      {t.lesson.speakHeard} « {spokenTranscript} »
                    </span>
                  )}
                </div>
              )}

              {micPassed === false && (
                <div className="text-sm font-bold text-[#B03D1C] dark:text-[#FF8D6B] bg-[#FDF0EB] dark:bg-[#361A12] border-2 border-[#F2C3B3] dark:border-[#E05A33] rounded-2xl px-4 py-2.5">
                  {t.lesson.speakRetry}
                </div>
              )}

              {!checkedResult && (
                <button
                  type="button"
                  onClick={() => finalizeAnswer(true, currentExercise.darijaLatin)}
                  className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] underline cursor-pointer pt-1"
                >
                  {t.lesson.speakSkipBtn}
                </button>
              )}
            </div>
          </section>
        )}

        {/* ==================== 3. QCM TRADUCTION ==================== */}
        {currentExercise.type === 'choice' && (
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.lesson.choiceTitle}
            </h2>

            <div className="duo-card p-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  void playDarijaTts({
                    textArabic: currentExercise.darijaArabic,
                    slow: false,
                    clipKey: `choice_${currentExercise.id}`,
                  })
                }
                aria-label={t.lesson.listenPronunciation}
                className="w-13 h-13 rounded-2xl duo-btn duo-btn-majorelle shrink-0"
              >
                {tts.status === 'loading' && tts.activeKey === `choice_${currentExercise.id}` ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <Volume2 className="w-6 h-6" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {currentExercise.darijaLatin}
                </div>
                {showArabic && (
                  <div dir="rtl" className="font-arabic text-lg text-[#006E49] dark:text-[#4AE0A8] mt-1">
                    {currentExercise.darijaArabic}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowArabic((v) => !v)}
                className="min-h-[40px] px-3 rounded-xl text-xs font-bold text-[#1E60D5] dark:text-[#68A2FF] hover:bg-[#EDF3FE] dark:hover:bg-[#132544] cursor-pointer shrink-0"
              >
                {showArabic ? t.lesson.hideArabic : t.lesson.showArabic}
              </button>
            </div>

            <div className="space-y-3">
              {choiceOptions.map((option) => {
                const selected = selectedChoice === option;
                const isRightOption = checkedResult && option === checkedResult.correctAnswer;
                const isWrongSelected = checkedResult && selected && !checkedResult.isCorrect;

                let tileStyle = selected ? 'duo-tile duo-tile-selected' : 'duo-tile';
                if (isRightOption) {
                  tileStyle = 'rounded-2xl border-2 border-[#009966] border-b-4 bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]';
                } else if (isWrongSelected) {
                  tileStyle = 'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B]';
                }

                return (
                    <button
                      key={option}
                      type="button"
                      disabled={checkedResult !== null}
                      onClick={() => {
                        playTapSound();
                        setSelectedChoice(option);
                      }}
                      className={`w-full min-h-[60px] px-5 py-3.5 text-left font-bold text-base flex items-center justify-between gap-3 ${tileStyle} ${
                        isRightOption && checkedResult.isCorrect ? 'darivox-match-pop' : ''
                      }`}
                    >
                      <span>{option}</span>
                      {isRightOption && <Check className="w-5 h-5 text-[#009966] dark:text-[#4AE0A8] shrink-0" />}
                    </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== 4. CONSTRUIRE LA PHRASE ==================== */}
        {currentExercise.type === 'build' && (
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.lesson.buildTitle}
            </h2>

            <div className="flex items-center gap-4">
              <HderMascot mood="welcome" className="w-20 h-20 shrink-0" alt="Asad" />
              <div className="flex-1 bg-white dark:bg-[#161E29] border-2 border-[#E5DDD0] dark:border-[#2B3849] border-b-4 rounded-2xl px-4 py-3.5">
                <div className="font-display text-lg sm:text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  « {currentExercise.translations[lang]} »
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentExercise.darijaArabic,
                      slow: false,
                      clipKey: `build_${currentExercise.id}`,
                    })
                  }
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#1E60D5] dark:text-[#68A2FF] hover:underline cursor-pointer"
                >
                  {tts.status === 'loading' && tts.activeKey === `build_${currentExercise.id}` ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  {t.lesson.listenPronunciation}
                </button>
              </div>
            </div>

            <div className="min-h-[84px] rounded-2xl border-2 border-dashed border-[#D3C6B2] dark:border-[#3A4A5E] bg-white dark:bg-[#161E29] p-3.5 flex flex-wrap items-center gap-2">
              {builtWords.length === 0 ? (
                <span className="text-sm text-[#8B857C] dark:text-[#7E8C9C]">{t.lesson.buildPlaceholder}</span>
              ) : (
                builtWords.map((item) => (
                  <button
                    key={item.bankIdx}
                    type="button"
                    disabled={checkedResult !== null}
                    onClick={() => handleRemoveWord(item.bankIdx)}
                    className="min-h-[44px] px-4 py-2 duo-btn duo-btn-outline font-bold text-base"
                  >
                    {item.token}
                  </button>
                ))
              )}

              {builtWords.length > 0 && !checkedResult && (
                <button
                  type="button"
                  onClick={() => setBuiltWords([])}
                  aria-label="Reset"
                  className="ml-auto min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#6E6A63] dark:text-[#9BA8B8] hover:bg-[#F3ECE0] dark:hover:bg-[#1E2A38] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {buildBank.map((token, idx) => {
                const used = builtWords.some((w) => w.bankIdx === idx);
                return (
                  <button
                    key={`${token}_${idx}`}
                    type="button"
                    disabled={used || checkedResult !== null}
                    onClick={() => handleAddWord(token, idx)}
                    className={`min-h-[46px] px-4 py-2 rounded-2xl font-display font-semibold text-base transition-all ${
                      used
                        ? 'bg-[#EAE1D3] dark:bg-[#232F3E] text-transparent border-2 border-[#EAE1D3] dark:border-[#232F3E] cursor-default select-none'
                        : 'duo-btn duo-btn-outline'
                    }`}
                  >
                    {token}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== 5. DIALOGUE ==================== */}
        {currentExercise.type === 'dialogue' && currentExercise.speakerLine && (
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.lesson.dialogueTitle}
            </h2>

            <div className="duo-card p-5 space-y-3">
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    void playDarijaTts({
                      textArabic: currentExercise.speakerLine!.darijaArabic,
                      slow: false,
                      clipKey: `dialogue_${currentExercise.id}`,
                    })
                  }
                  aria-label={t.lesson.listenPronunciation}
                  className="w-12 h-12 rounded-2xl duo-btn duo-btn-majorelle shrink-0"
                >
                  {tts.status === 'loading' && tts.activeKey === `dialogue_${currentExercise.id}` ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-lg sm:text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                    {currentExercise.speakerLine.darijaLatin}
                  </div>
                  <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] mt-1">
                    {currentExercise.speakerLine.translations[lang]}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {choiceOptions.map((option) => {
                const selected = selectedChoice === option;
                const isRightOption = checkedResult && option === checkedResult.correctAnswer;
                const isWrongSelected = checkedResult && selected && !checkedResult.isCorrect;

                let tileStyle = selected ? 'duo-tile duo-tile-selected' : 'duo-tile';
                if (isRightOption) {
                  tileStyle = 'rounded-2xl border-2 border-[#009966] border-b-4 bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]';
                } else if (isWrongSelected) {
                  tileStyle = 'rounded-2xl border-2 border-[#E05A33] border-b-4 bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B]';
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={checkedResult !== null}
                    onClick={() => {
                      playTapSound();
                      setSelectedChoice(option);
                    }}
                    className={`w-full min-h-[60px] px-5 py-3.5 text-left font-display font-bold text-base flex items-center justify-between gap-3 ${tileStyle} ${
                      isRightOption && checkedResult.isCorrect ? 'darivox-match-pop' : ''
                    }`}
                  >
                    <span>{option}</span>
                    {isRightOption && <Check className="w-5 h-5 text-[#009966] dark:text-[#4AE0A8] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Barre inférieure Vérifier / Feedback */}
      <footer
        className={`fixed bottom-0 left-0 right-0 z-20 border-t-2 pb-safe transition-colors ${
          checkedResult === null
            ? 'bg-[#FDFBF7]/95 dark:bg-[#161E29]/95 backdrop-blur-md border-[#EAE1D3] dark:border-[#2B3849]'
            : checkedResult.isCorrect
              ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] border-[#009966]'
              : 'bg-[#FDF0EB] dark:bg-[#361A12] border-[#E05A33]'
        }`}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3.5 space-y-3">
          {checkedResult && (
            <div className="flex items-start justify-between gap-3 darivox-pop-in">
              <div className="space-y-1 min-w-0">
                <div
                  className={`font-display text-lg font-bold flex items-center gap-2 ${
                    checkedResult.isCorrect ? 'text-[#006E49] dark:text-[#4AE0A8]' : 'text-[#B03D1C] dark:text-[#FF8D6B]'
                  }`}
                >
                  {checkedResult.isCorrect ? (
                    <Check className="w-5 h-5 stroke-[3] shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0" />
                  )}
                  <span>
                    {checkedResult.isCorrect
                      ? t.lesson.correctTitle
                      : `${t.lesson.wrongPrefix} ${checkedResult.correctAnswer}`}
                  </span>
                </div>
                <p className="text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-snug">
                  {currentExercise.tip[lang]}
                </p>
              </div>
              {onSaveLearnedWord && currentExercise.type !== 'match' && (
                <button
                  type="button"
                  onClick={() => {
                    playWordMasteredSound();
                    onSaveLearnedWord({
                      darijaLatin: currentExercise.darijaLatin,
                      darijaArabic: currentExercise.darijaArabic,
                      meaning: currentExercise.translations[lang],
                      source: 'lesson',
                    });
                    setSavedExerciseIds((prev) =>
                      prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
                    );
                  }}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer border-2 transition-colors ${
                    savedExerciseIds.includes(currentExercise.id)
                      ? 'bg-[#009966] text-white border-[#006E49]'
                      : 'bg-white dark:bg-[#161E29] text-[#006E49] dark:text-[#4AE0A8] border-[#B7E6D3] dark:border-[#1E6B4F] hover:bg-[#EBF8F2] dark:hover:bg-[#0D2E22]'
                  }`}
                >
                  {savedExerciseIds.includes(currentExercise.id) ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Saved' : 'Enregistré'}</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Save word' : 'Enregistrer'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {checkedResult === null ? (
            currentExercise.type !== 'match' && (
              <button
                type="button"
                disabled={!canCheck}
                onClick={handleCheck}
                className="w-full min-h-[52px] duo-btn duo-btn-emerald text-base sm:text-lg"
              >
                {t.lesson.checkBtn}
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`w-full min-h-[52px] duo-btn text-base sm:text-lg ${
                checkedResult.isCorrect ? 'duo-btn-emerald' : 'duo-btn-terracotta'
              }`}
            >
              {exerciseIndex + 1 >= totalExercises ? t.lesson.summaryBtn : t.lesson.continueBtn}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
