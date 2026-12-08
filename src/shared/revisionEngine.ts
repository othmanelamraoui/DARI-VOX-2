import {
  buildExercisesForLesson,
  PROGRESSIVE_UNITS,
  type CurriculumEntry,
} from './progressiveCurriculum.ts';
import type {
  DifficultyTier,
  ExerciseItem,
  ExerciseType,
  SpokenLanguage,
} from './learningPath.ts';

export interface RevisionLessonSummary {
  lessonId: string;
  lessonStep: number; // 1..90
  levelNumber: number; // 1..500
  unitId: string;
  unitOrder: number;
  unitTitle: Record<SpokenLanguage, string>;
  lessonTitle: Record<SpokenLanguage, string>;
  lessonSubtitle: Record<SpokenLanguage, string>;
  targetTier: DifficultyTier;
  entryCount: number;
}

export interface RevisionItem {
  id: string;
  lessonId: string;
  lessonStep: number;
  levelNumber: number;
  unitId: string;
  unitOrder: number;
  unitTitle: Record<SpokenLanguage, string>;
  lessonTitle: Record<SpokenLanguage, string>;
  targetTier: DifficultyTier;
  darijaLatin: string;
  darijaArabic: string;
  tr: Record<SpokenLanguage, string>;
  sentenceLatin: string;
  sentenceArabic: string;
  sentenceTr: Record<SpokenLanguage, string>;
  tip: Record<SpokenLanguage, string>;
}

export interface RevisionSnapshot {
  hasProgress: boolean;
  completedLessonsCount: number;
  reachedStepNumber: number; // ex. 3 si arrivé à la 3e étape
  reachedLevelNumber: number; // ex. 10 si niveau 10 atteint
  nextLessonLevelNumber: number;
  highestTier: DifficultyTier;
  reachedLessons: RevisionLessonSummary[];
  items: RevisionItem[];
  starterPreviewItems: RevisionItem[];
}

export type RevisionScope = 'all_reached' | 'recent' | 'lesson';

function entryToRevisionItem(
  entry: CurriculumEntry,
  meta: {
    lessonId: string;
    lessonStep: number;
    levelNumber: number;
    unitId: string;
    unitOrder: number;
    unitTitle: Record<SpokenLanguage, string>;
    lessonTitle: Record<SpokenLanguage, string>;
    targetTier: DifficultyTier;
  }
): RevisionItem {
  return {
    id: entry.id,
    lessonId: meta.lessonId,
    lessonStep: meta.lessonStep,
    levelNumber: meta.levelNumber,
    unitId: meta.unitId,
    unitOrder: meta.unitOrder,
    unitTitle: meta.unitTitle,
    lessonTitle: meta.lessonTitle,
    targetTier: meta.targetTier,
    darijaLatin: entry.darijaLatin,
    darijaArabic: entry.darijaArabic,
    tr: entry.tr,
    sentenceLatin: entry.sentenceLatin,
    sentenceArabic: entry.sentenceArabic,
    sentenceTr: entry.sentenceTr,
    tip: entry.tip,
  };
}

/**
 * Calcule dynamiquement tous les mots et phrases à réviser en fonction
 * exacte de l'avancement de l'utilisateur (du Niveau 1 jusqu'au dernier niveau atteint).
 */
export function getRevisionSnapshot(completedLessonIds: string[]): RevisionSnapshot {
  const flatLessons: Array<{
    step: number;
    unitId: string;
    unitOrder: number;
    unitTitle: Record<SpokenLanguage, string>;
    targetTier: DifficultyTier;
    lesson: (typeof PROGRESSIVE_UNITS)[number]['lessons'][number];
  }> = [];

  let stepCounter = 0;
  for (const unit of PROGRESSIVE_UNITS) {
    for (const lesson of unit.lessons) {
      stepCounter += 1;
      flatLessons.push({
        step: stepCounter,
        unitId: unit.id,
        unitOrder: unit.order,
        unitTitle: unit.title,
        targetTier: unit.targetTier,
        lesson,
      });
    }
  }

  const completedSet = new Set(completedLessonIds);
  let highestCompletedIdx = -1;
  let completedLessonsCount = 0;

  for (let i = 0; i < flatLessons.length; i += 1) {
    if (completedSet.has(flatLessons[i].lesson.id)) {
      completedLessonsCount += 1;
      highestCompletedIdx = i;
    }
  }

  const starterLesson = flatLessons[0];
  const starterPreviewItems: RevisionItem[] = starterLesson
    ? starterLesson.lesson.entries.map((entry) =>
        entryToRevisionItem(entry, {
          lessonId: starterLesson.lesson.id,
          lessonStep: starterLesson.step,
          levelNumber: starterLesson.lesson.levelNumber,
          unitId: starterLesson.unitId,
          unitOrder: starterLesson.unitOrder,
          unitTitle: starterLesson.unitTitle,
          lessonTitle: starterLesson.lesson.title,
          targetTier: starterLesson.targetTier,
        })
      )
    : [];

  if (highestCompletedIdx < 0) {
    return {
      hasProgress: false,
      completedLessonsCount: 0,
      reachedStepNumber: 0,
      reachedLevelNumber: 0,
      nextLessonLevelNumber: starterLesson?.lesson.levelNumber ?? 1,
      highestTier: 1,
      reachedLessons: [],
      items: [],
      starterPreviewItems,
    };
  }

  const slice = flatLessons.slice(0, highestCompletedIdx + 1);
  const reachedLessons: RevisionLessonSummary[] = [];
  const items: RevisionItem[] = [];

  for (const row of slice) {
    reachedLessons.push({
      lessonId: row.lesson.id,
      lessonStep: row.step,
      levelNumber: row.lesson.levelNumber,
      unitId: row.unitId,
      unitOrder: row.unitOrder,
      unitTitle: row.unitTitle,
      lessonTitle: row.lesson.title,
      lessonSubtitle: row.lesson.subtitle,
      targetTier: row.targetTier,
      entryCount: row.lesson.entries.length,
    });

    for (const entry of row.lesson.entries) {
      items.push(
        entryToRevisionItem(entry, {
          lessonId: row.lesson.id,
          lessonStep: row.step,
          levelNumber: row.lesson.levelNumber,
          unitId: row.unitId,
          unitOrder: row.unitOrder,
          unitTitle: row.unitTitle,
          lessonTitle: row.lesson.title,
          targetTier: row.targetTier,
        })
      );
    }
  }

  const highestRow = flatLessons[highestCompletedIdx];
  const nextRow = flatLessons[Math.min(flatLessons.length - 1, highestCompletedIdx + 1)];

  return {
    hasProgress: true,
    completedLessonsCount,
    reachedStepNumber: highestRow.step,
    reachedLevelNumber: highestRow.lesson.levelNumber,
    nextLessonLevelNumber: nextRow.lesson.levelNumber,
    highestTier: highestRow.targetTier,
    reachedLessons,
    items,
    starterPreviewItems,
  };
}

function seededShuffle<T>(arr: T[], seedInput: number): T[] {
  const copy = [...arr];
  let seed = Math.abs(Math.floor(seedInput)) % 2147483647 || 1337;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Construit un quiz de révision personnalisé contenant UNIQUEMENT les exercices
 * issus des niveaux déjà atteints par l'utilisateur (jamais de niveaux futurs non appris).
 */
export function buildRevisionQuizExercises(params: {
  completedLessonIds: string[];
  scope?: RevisionScope;
  focusLessonId?: string;
  preferredMode?: ExerciseType | 'mix';
  maxExercises?: number;
  seed?: number;
}): ExerciseItem[] {
  const {
    completedLessonIds,
    scope = 'all_reached',
    focusLessonId,
    preferredMode = 'mix',
    maxExercises = 8,
    seed = Date.now(),
  } = params;

  const snapshot = getRevisionSnapshot(completedLessonIds);
  if (!snapshot.hasProgress) {
    // Si aucun niveau terminé, on propose les bases de la toute première leçon
    const starterPool = buildExercisesForLesson('u1_l1', 1, preferredMode);
    return starterPool.slice(0, Math.min(maxExercises, starterPool.length));
  }

  let targetLessons = snapshot.reachedLessons;
  if (scope === 'recent') {
    targetLessons = snapshot.reachedLessons.slice(-3);
  } else if (scope === 'lesson' && focusLessonId) {
    const matched = snapshot.reachedLessons.filter((l) => l.lessonId === focusLessonId);
    if (matched.length > 0) targetLessons = matched;
  }

  const rawPool: ExerciseItem[] = [];
  for (const lesson of targetLessons) {
    const lessonEx = buildExercisesForLesson(lesson.lessonId, lesson.targetTier, preferredMode);
    rawPool.push(...lessonEx);
  }

  const filteredByMode =
    preferredMode !== 'mix'
      ? rawPool.filter((ex) => ex.type === preferredMode)
      : rawPool;
  const effectivePool = filteredByMode.length > 0 ? filteredByMode : rawPool;

  const shuffled = seededShuffle(effectivePool, seed);

  // Varier les mécaniques consécutives autant que possible en mode 'mix'
  const selected: ExerciseItem[] = [];
  const remaining = [...shuffled];
  while (selected.length < maxExercises && remaining.length > 0) {
    const lastType = selected[selected.length - 1]?.type;
    const diffIdx =
      preferredMode === 'mix' && lastType
        ? remaining.findIndex((ex) => ex.type !== lastType)
        : 0;
    const pickIdx = diffIdx >= 0 ? diffIdx : 0;
    const [picked] = remaining.splice(pickIdx, 1);
    if (picked) {
      selected.push(picked);
    }
  }

  return selected;
}
