import { getTranslations } from './i18n.ts';
import {
  buildExercisesForLesson,
  buildFullProgressiveExerciseBank,
  buildProgressiveLearningUnits,
} from './progressiveCurriculum.ts';

/**
 * Moteur de profil, parcours personnalisé jusqu'au Niveau 100 Final,
 * exercices diversifiés (choice, build, dialogue, match, speak) et difficulté adaptative.
 */

export type SpokenLanguage = 'fr' | 'en' | 'es' | 'it' | 'de' | 'nl';
export type LearningMotivation = 'connect' | 'culture' | 'travel' | 'daily';
export type SelfAssessedLevel = 'zero' | 'some_words' | 'simple_conv' | 'confident';
export type DailyGoalMinutes = 5 | 10 | 15 | 20;
export type NotificationPreference = 'granted' | 'denied';
/**
 * 5 paliers adaptatifs couvrant les niveaux 1 à 100 :
 * 1: Niv 1–20 | 2: Niv 21–40 | 3: Niv 41–60 | 4: Niv 61–85 | 5: Niv 86–100 (Darija complexe)
 */
export type DifficultyTier = 1 | 2 | 3 | 4 | 5;
export type ExerciseType = 'choice' | 'build' | 'dialogue' | 'match' | 'speak';

export interface LearnerProfile {
  language: SpokenLanguage;
  motivation: LearningMotivation;
  initialLevel: SelfAssessedLevel;
  dailyGoal: DailyGoalMinutes;
  notifications: NotificationPreference;
  createdAt: string;
}

export interface AdaptiveAdjustment {
  direction: 'up' | 'down' | 'consolidate';
  fromTier: DifficultyTier;
  toTier: DifficultyTier;
  title: string;
  message: string;
  timestamp: string;
}

export interface LearningProgress {
  currentTier: DifficultyTier;
  completedLessonIds: string[];
  totalCorrect: number;
  totalWrong: number;
  minutesToday: number;
  xp: number;
  consolidationMode: boolean;
  lastAdjustment: AdaptiveAdjustment | null;
}

export interface LanguageOption {
  id: SpokenLanguage;
  code: string;
  nativeLabel: string;
  labels: Record<SpokenLanguage, string>;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    id: 'fr',
    code: 'FR',
    nativeLabel: 'Français',
    labels: { fr: 'Français', en: 'French', es: 'Francés', it: 'Francese', de: 'Französisch', nl: 'Frans' },
  },
  {
    id: 'en',
    code: 'EN',
    nativeLabel: 'English',
    labels: { fr: 'Anglais', en: 'English', es: 'Inglés', it: 'Inglese', de: 'Englisch', nl: 'Engels' },
  },
  {
    id: 'es',
    code: 'ES',
    nativeLabel: 'Español',
    labels: { fr: 'Espagnol', en: 'Spanish', es: 'Español', it: 'Spagnolo', de: 'Spanisch', nl: 'Spaans' },
  },
  {
    id: 'it',
    code: 'IT',
    nativeLabel: 'Italiano',
    labels: { fr: 'Italien', en: 'Italian', es: 'Italiano', it: 'Italiano', de: 'Italienisch', nl: 'Italiaans' },
  },
  {
    id: 'de',
    code: 'DE',
    nativeLabel: 'Deutsch',
    labels: { fr: 'Allemand', en: 'German', es: 'Alemán', it: 'Tedesco', de: 'Deutsch', nl: 'Duits' },
  },
  {
    id: 'nl',
    code: 'NL',
    nativeLabel: 'Nederlands',
    labels: { fr: 'Hollandais', en: 'Dutch', es: 'Neerlandés', it: 'Olandese', de: 'Niederländisch', nl: 'Nederlands' },
  },
];

export const MOTIVATION_IDS: LearningMotivation[] = ['connect', 'culture', 'travel', 'daily'];

export const LEVEL_CHOICE_OPTIONS: Array<{
  id: SelfAssessedLevel;
  bars: 1 | 2 | 3 | 4;
  startingTier: DifficultyTier;
}> = [
  { id: 'zero', bars: 1, startingTier: 1 },
  { id: 'some_words', bars: 2, startingTier: 2 },
  { id: 'simple_conv', bars: 3, startingTier: 3 },
  { id: 'confident', bars: 4, startingTier: 4 },
];

export const DAILY_GOAL_OPTIONS: Array<{
  minutes: DailyGoalMinutes;
  exercisesPerLesson: number;
}> = [
  { minutes: 5, exercisesPerLesson: 5 },
  { minutes: 10, exercisesPerLesson: 6 },
  { minutes: 15, exercisesPerLesson: 7 },
  { minutes: 20, exercisesPerLesson: 8 },
];

export const TIER_COLORS: Record<DifficultyTier, { color: string; bg: string }> = {
  1: { color: '#006E49', bg: '#EBF8F2' },
  2: { color: '#134299', bg: '#EDF3FE' },
  3: { color: '#9A6700', bg: '#FFF6DF' },
  4: { color: '#B03D1C', bg: '#FDF0EB' },
  5: { color: '#6E2B15', bg: '#F9E8DF' },
};

export interface MatchPair {
  id: string;
  darijaLatin: string;
  darijaArabic: string;
  translations: Record<SpokenLanguage, string>;
}

export interface ExerciseItem {
  id: string;
  tier: DifficultyTier;
  theme: string;
  type: ExerciseType;
  darijaLatin: string;
  darijaArabic: string;
  translations: Record<SpokenLanguage, string>;
  speakerLine?: {
    darijaLatin: string;
    darijaArabic: string;
    translations: Record<SpokenLanguage, string>;
  };
  distractors?: {
    choice?: Record<SpokenLanguage, string[]>;
    dialogue?: string[];
  };
  buildTokens?: {
    correct: string[];
    extras: string[];
  };
  /** Pour 'match' : 4 paires définition (gauche) ↔ darija (droite) */
  matchPairs?: MatchPair[];
  /** Pour 'speak' : mots clés acceptés pour validation orale souple */
  speakKeywords?: string[];
  tip: Record<SpokenLanguage, string>;
}

/**
 * Banque progressive complète de 240 exercices uniques (Unités 1 à 10 · Niveaux 1 → 100 Final)
 * couvrant les 5 mécaniques (choice, build, dialogue, match, speak) et tous les thèmes
 * de 0 mots (Salam/Labas) jusqu'aux proverbes marocains du Niveau 100.
 */
export const EXERCISE_BANK: ExerciseItem[] = buildFullProgressiveExerciseBank();

export interface LessonNode {
  id: string;
  unitId: string;
  unitTheme: string;
  indexInUnit: number;
  levelNumber: number; // 1 à 100 !
  targetTier: DifficultyTier;
  title: Record<SpokenLanguage, string>;
  subtitle: Record<SpokenLanguage, string>;
}

export interface LearningUnit {
  id: string;
  order: number;
  levelRange: string;
  minLevel: number;
  maxLevel: number;
  targetTier: DifficultyTier;
  isFinal100?: boolean;
  title: Record<SpokenLanguage, string>;
  subtitle: Record<SpokenLanguage, string>;
  accent: 'emerald' | 'majorelle' | 'terracotta' | 'saffron';
  lessons: LessonNode[];
}

export function mapInitialLevelToTier(level: SelfAssessedLevel): DifficultyTier {
  const found = LEVEL_CHOICE_OPTIONS.find((item) => item.id === level);
  return found ? found.startingTier : 1;
}

export function getExercisesCountForGoal(goal: DailyGoalMinutes): number {
  const found = DAILY_GOAL_OPTIONS.find((item) => item.minutes === goal);
  return found ? found.exercisesPerLesson : 6;
}

/**
 * Génère le parcours progressif complet de 10 unités (30 leçons uniques, 0 répétition)
 * allant du Niveau 1 (0 mot : Salam, Labas) jusqu'au Niveau 100 Final (Proverbes & Dictons).
 */
export function generatePersonalizedPath(_profile: LearnerProfile): LearningUnit[] {
  return buildProgressiveLearningUnits();
}

export function createInitialProgress(profile: LearnerProfile): LearningProgress {
  return {
    currentTier: mapInitialLevelToTier(profile.initialLevel),
    completedLessonIds: [],
    totalCorrect: 0,
    totalWrong: 0,
    minutesToday: 0,
    xp: 0,
    consolidationMode: false,
    lastAdjustment: null,
  };
}

/**
 * Sélectionne un exercice unique :
 * - Dans une leçon du parcours (lessonId fourni hors drill_*), sert STRICTEMENT les exercices
 *   propres à cette leçon (zéro répétition entre les niveaux 1 et 100 !).
 * - Dans le menu Entraînement (drill_*), pioche dans toute la banque progressive de 240 exercices
 *   en évitant les IDs déjà joués et en variant les mécaniques.
 */
export function pickNextAdaptiveExercise(params: {
  tier: DifficultyTier;
  theme: string;
  usedIds: string[];
  preferredType?: ExerciseType | 'mix';
  lastType?: ExerciseType | null;
  lessonId?: string;
}): ExerciseItem {
  const { tier, theme, usedIds, preferredType = 'mix', lastType = null, lessonId } = params;

  // 1. Leçon du parcours progressif : strictement les exercices uniques de cette leçon
  if (lessonId && !lessonId.startsWith('drill_')) {
    const lessonPool = buildExercisesForLesson(lessonId, tier, preferredType);
    const unusedInLesson = lessonPool.filter((ex) => !usedIds.includes(ex.id));
    if (unusedInLesson.length > 0) {
      if (preferredType === 'mix' && lastType) {
        const diffType = unusedInLesson.find((ex) => ex.type !== lastType);
        if (diffType) return diffType;
      }
      return unusedInLesson[0];
    }
  }

  // 2. Entraînement libre (drill_*) ou débordement : pioche variée dans les 240 exercices
  const byType =
    preferredType !== 'mix'
      ? EXERCISE_BANK.filter((ex) => ex.type === preferredType)
      : EXERCISE_BANK;

  const unused = byType.filter((ex) => !usedIds.includes(ex.id));
  const pool = unused.length > 0 ? unused : byType;

  const variedPool =
    preferredType === 'mix' && lastType
      ? pool.filter((ex) => ex.type !== lastType)
      : pool;
  const activePool = variedPool.length > 0 ? variedPool : pool;

  const sorted = [...activePool].sort((a, b) => {
    const scoreA = Math.abs(a.tier - tier) * 4 + (a.theme === theme ? 0 : 1);
    const scoreB = Math.abs(b.tier - tier) * 4 + (b.theme === theme ? 0 : 1);
    return scoreA - scoreB;
  });

  return sorted[0];
}

export interface AdaptiveTurnInput {
  currentTier: DifficultyTier;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  lessonCorrect: number;
  lessonWrong: number;
  consolidationMode: boolean;
  isCorrect: boolean;
  language?: SpokenLanguage;
}

export interface AdaptiveTurnResult {
  nextTier: DifficultyTier;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  lessonCorrect: number;
  lessonWrong: number;
  consolidationMode: boolean;
  adjustment: AdaptiveAdjustment | null;
}

/**
 * Calcule automatiquement le palier (1 à 5) selon l'avancement réel dans le parcours
 * (sans jamais baisser ou augmenter artificiellement le niveau selon les erreurs).
 */
export function computeAutomaticTier(
  completedLessonIds: string[],
  fallbackTier: DifficultyTier = 1
): DifficultyTier {
  if (completedLessonIds.length === 0) return fallbackTier;
  const units = buildProgressiveLearningUnits();
  const allLessons = units.flatMap((u) => u.lessons);
  let highestIdx = -1;
  for (let i = 0; i < allLessons.length; i += 1) {
    if (completedLessonIds.includes(allLessons[i].id)) {
      highestIdx = Math.max(highestIdx, i);
    }
  }
  if (highestIdx < 0) return fallbackTier;
  const nextIdx = Math.min(allLessons.length - 1, highestIdx + 1);
  return allLessons[nextIdx].targetTier;
}

/**
 * Enregistre la réponse dans la leçon en cours sans augmenter ni baisser artificiellement le niveau :
 * le niveau progresse automatiquement au fil des leçons terminées.
 */
export function evaluateAdaptiveStep(input: AdaptiveTurnInput): AdaptiveTurnResult {
  const lessonCorrect = input.lessonCorrect + (input.isCorrect ? 1 : 0);
  const lessonWrong = input.lessonWrong + (input.isCorrect ? 0 : 1);
  const consecutiveCorrect = input.isCorrect ? input.consecutiveCorrect + 1 : 0;
  const consecutiveWrong = input.isCorrect ? 0 : input.consecutiveWrong + 1;

  return {
    nextTier: input.currentTier,
    consecutiveCorrect,
    consecutiveWrong,
    lessonCorrect,
    lessonWrong,
    consolidationMode: false,
    adjustment: null,
  };
}
