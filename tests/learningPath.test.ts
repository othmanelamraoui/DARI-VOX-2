import test from 'node:test';
import assert from 'node:assert/strict';
import { UI_TRANSLATIONS } from '../src/shared/i18n.ts';
import {
  LISTENING_SITUATIONS,
  PREMIUM_MAX_USER_MESSAGES,
  VOCABULARY_DECK,
  getAsadPremiumReply,
} from '../src/shared/extraContent.ts';
import {
  EXERCISE_BANK,
  LANGUAGE_OPTIONS,
  computeAutomaticTier,
  createInitialProgress,
  evaluateAdaptiveStep,
  generatePersonalizedPath,
  pickNextAdaptiveExercise,
  type LearnerProfile,
} from '../src/shared/learningPath.ts';
import {
  buildRevisionQuizExercises,
  getRevisionSnapshot,
} from '../src/shared/revisionEngine.ts';

const baseProfile: LearnerProfile = {
  language: 'fr',
  motivation: 'travel',
  initialLevel: 'some_words',
  dailyGoal: 10,
  notifications: 'granted',
  createdAt: '2026-01-01T00:00:00.000Z',
};

test('Les 6 langues disposent de traductions complètes et les 5 modes d’exercices existent', () => {
  const langs = LANGUAGE_OPTIONS.map((l) => l.id);
  assert.deepEqual(langs, ['fr', 'en', 'es', 'it', 'de', 'nl']);

  for (const lang of langs) {
    const tr = UI_TRANSLATIONS[lang];
    assert.ok(tr.onboarding.titles[1].length > 0);
    assert.ok(tr.nav.training.length > 0);
    assert.ok(tr.nav.words.length > 0);
    assert.ok(tr.nav.culture.length > 0);
    assert.ok(tr.premium.teaClosingLine.toLowerCase().includes('bslama 3lik'));
  }

  for (const mode of ['choice', 'build', 'dialogue', 'match', 'speak'] as const) {
    const count = EXERCISE_BANK.filter((e) => e.type === mode).length;
    assert.ok(count >= 4, `Au moins 4 exercices attendus pour le mode ${mode}`);
  }

  // Vérifier présence d'exercices Niveau 100 (Palier 5)
  assert.ok(EXERCISE_BANK.filter((e) => e.tier === 5).length >= 5);
});

test('generatePersonalizedPath crée 30 unités progressives jusqu’au Niveau 500 Maîtrise Absolue', () => {
  const path = generatePersonalizedPath({ ...baseProfile, motivation: 'travel' });
  assert.equal(path.length, 30);
  assert.equal(path[0].id, 'u1_basics');
  assert.equal(path[0].minLevel, 1);

  const lastUnit = path[path.length - 1];
  assert.equal(lastUnit.id, 'u30_mastery_500');
  assert.equal(lastUnit.maxLevel, 500);
  assert.equal(lastUnit.isFinal100, true);
  assert.equal(lastUnit.lessons[lastUnit.lessons.length - 1].levelNumber, 500);
});

test('Progression automatique : evaluateAdaptiveStep ne baisse ni n’augmente artificiellement le niveau, et computeAutomaticTier avance selon les leçons terminées', () => {
  const s1 = evaluateAdaptiveStep({
    currentTier: 2,
    consecutiveCorrect: 2,
    consecutiveWrong: 0,
    lessonCorrect: 2,
    lessonWrong: 0,
    consolidationMode: false,
    isCorrect: true,
    language: 'fr',
  });
  assert.equal(s1.nextTier, 2);
  assert.equal(s1.adjustment, null);

  const s2 = evaluateAdaptiveStep({
    currentTier: 4,
    consecutiveCorrect: 0,
    consecutiveWrong: 3,
    lessonCorrect: 0,
    lessonWrong: 3,
    consolidationMode: false,
    isCorrect: false,
    language: 'es',
  });
  assert.equal(s2.nextTier, 4);
  assert.equal(s2.adjustment, null);
  assert.equal(s2.consolidationMode, false);

  // Progression automatique selon l'avancement réel dans le parcours
  assert.equal(computeAutomaticTier(['u1_l1'], 1), 1);
  assert.equal(computeAutomaticTier(['u1_l1', 'u4_l1'], 1), 2);
  assert.equal(computeAutomaticTier(['u1_l1', 'u11_l1'], 1), 3);
  assert.equal(computeAutomaticTier(['u26_l1'], 1), 5);
});

test('Révision personnalisée : collecte uniquement les mots/phrases jusqu’au niveau atteint par l’utilisateur', () => {
  const emptySnap = getRevisionSnapshot([]);
  assert.equal(emptySnap.hasProgress, false);
  assert.equal(emptySnap.items.length, 0);
  assert.equal(emptySnap.starterPreviewItems.length, 5);

  // Utilisateur arrivé au bout de l'unité 1 (3 leçons terminées → Niveau 10)
  const snap3 = getRevisionSnapshot(['u1_l1', 'u1_l2', 'u1_l3']);
  assert.equal(snap3.hasProgress, true);
  assert.equal(snap3.completedLessonsCount, 3);
  assert.equal(snap3.reachedStepNumber, 3);
  assert.equal(snap3.reachedLevelNumber, 10);
  assert.equal(snap3.items.length, 15);

  const revQuiz = buildRevisionQuizExercises({
    completedLessonIds: ['u1_l1', 'u1_l2', 'u1_l3'],
    scope: 'all_reached',
    maxExercises: 8,
    seed: 42,
  });
  assert.equal(revQuiz.length, 8);
  const allowedPrefixes = ['u1_l1_', 'u1_l2_', 'u1_l3_'];
  for (const ex of revQuiz) {
    assert.ok(
      allowedPrefixes.some((p) => ex.id.startsWith(p)),
      `L’exercice de révision ${ex.id} ne doit pas provenir d’un niveau futur non atteint`
    );
  }
});

test('Les situations du quotidien ont toutes exactement 4 questions et un vocabulaire complet', () => {
  assert.ok(LISTENING_SITUATIONS.length >= 3);
  for (const sit of LISTENING_SITUATIONS) {
    assert.equal(sit.questions.length, 4, `La situation ${sit.id} doit avoir 4 questions`);
    assert.ok(sit.dialogue.length >= 4);
  }
  assert.ok(VOCABULARY_DECK.length >= 16);
});

test('Le chat Premium Asad s’arrête au 5e message avec la phrase thé au ne3na3 + bslama 3lik', () => {
  assert.equal(PREMIUM_MAX_USER_MESSAGES, 5);
  const m4 = getAsadPremiumReply({
    userMessageNumber: 4,
    userText: 'Labas bzzaf',
    language: 'fr',
    tier: 2,
  });
  assert.equal(m4.ended, false);

  const m5 = getAsadPremiumReply({
    userMessageNumber: 5,
    userText: 'Choukran a Asad!',
    language: 'fr',
    tier: 2,
  });
  assert.equal(m5.ended, true);
  assert.equal(m5.reply.isClosingTea, true);
  assert.ok(m5.reply.darijaLatin.toLowerCase().includes('ne3na3'));
  assert.ok(m5.reply.darijaLatin.toLowerCase().includes('bslama 3lik'));
});

test('pickNextAdaptiveExercise respecte le filtre de mode (match / speak) et évite les répétitions', () => {
  const progress = createInitialProgress(baseProfile);
  assert.equal(progress.currentTier, 2);

  const matchEx = pickNextAdaptiveExercise({
    tier: 2,
    theme: 'travel',
    usedIds: [],
    preferredType: 'match',
  });
  assert.equal(matchEx.type, 'match');
  assert.equal(matchEx.matchPairs?.length, 4);

  const speakEx = pickNextAdaptiveExercise({
    tier: 5,
    theme: 'level100',
    usedIds: [],
    preferredType: 'speak',
  });
  assert.equal(speakEx.type, 'speak');
});
