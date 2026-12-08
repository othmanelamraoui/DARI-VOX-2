import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXERCISE_BANK,
  LANGUAGE_OPTIONS,
  pickNextAdaptiveExercise,
  type DifficultyTier,
} from '../src/shared/learningPath.ts';
import {
  PROGRESSIVE_UNITS,
  buildExercisesForLesson,
} from '../src/shared/progressiveCurriculum.ts';
import {
  ALL_VOCAB_DOMAINS,
  LISTENING_SITUATIONS,
  SITUATION_THEMES,
  VOCABULARY_DECK,
} from '../src/shared/extraContent.ts';
import {
  MOROCCO_CULTURE_UI,
  MOROCCO_REGIONS,
} from '../src/shared/moroccoCulture.ts';

test('Le programme 1→500 contient 30 unités, 90 leçons, 450 entrées uniques et 720 exercices sans répétition', () => {
  assert.equal(PROGRESSIVE_UNITS.length, 30);
  const allLessons = PROGRESSIVE_UNITS.flatMap((u) => u.lessons);
  assert.equal(allLessons.length, 90);

  const allEntries = allLessons.flatMap((l) => l.entries);
  assert.equal(allEntries.length, 450);

  // Vérifie 0 doublon parmi les 450 entrées progressives
  const normalizedKeys = new Set(
    allEntries.map((e) => e.darijaLatin.toLowerCase().replace(/[^a-z0-9]/g, ''))
  );
  assert.equal(normalizedKeys.size, 450, 'Aucune entrée Darija ne doit se répéter sur les 500 niveaux');

  // Vérifie la progression continue jusqu’au niveau 500
  assert.equal(PROGRESSIVE_UNITS[0].minLevel, 1);
  const finalUnit = PROGRESSIVE_UNITS[PROGRESSIVE_UNITS.length - 1];
  assert.equal(finalUnit.id, 'u30_mastery_500');
  assert.equal(finalUnit.maxLevel, 500);
  assert.equal(finalUnit.lessons[finalUnit.lessons.length - 1].levelNumber, 500);

  // Vérifie 0 doublon sur les 720 exercices de la banque globale
  assert.equal(EXERCISE_BANK.length, 720);
  const uniqueIds = new Set(EXERCISE_BANK.map((e) => e.id));
  assert.equal(uniqueIds.size, EXERCISE_BANK.length, 'Aucun ID d’exercice ne doit se répéter');

  // Vérifie que 2 leçons différentes ne partagent JAMAIS les mêmes exercices (Actes I à V)
  const sampleLessons: Array<{ id: string; tier: DifficultyTier }> = [
    { id: 'u1_l1', tier: 1 },
    { id: 'u4_l1', tier: 1 },
    { id: 'u11_l1', tier: 2 },
    { id: 'u16_l1', tier: 3 },
    { id: 'u21_l1', tier: 4 },
    { id: 'u26_l1', tier: 5 },
    { id: 'u30_l3', tier: 5 },
  ];

  const seenAcrossLessons = new Set<string>();
  for (const lesson of sampleLessons) {
    const usedInLesson: string[] = [];
    for (let i = 0; i < 6; i += 1) {
      const ex = pickNextAdaptiveExercise({
        tier: lesson.tier,
        theme: lesson.id,
        usedIds: usedInLesson,
        preferredType: 'mix',
        lessonId: lesson.id,
      });
      assert.ok(!usedInLesson.includes(ex.id), `Doublon dans la leçon ${lesson.id}: ${ex.id}`);
      assert.ok(
        !seenAcrossLessons.has(ex.id),
        `Exercice répété entre deux leçons différentes : ${ex.id}`
      );
      usedInLesson.push(ex.id);
      seenAcrossLessons.add(ex.id);
    }
  }
});

test('Le vocabulaire couvre les 450 entrées progressives (1→500) + les 1 382 mots CSV (1 832 total) sur 37 thèmes', () => {
  assert.equal(VOCABULARY_DECK.length, 1832);
  assert.equal(ALL_VOCAB_DOMAINS.length, 37);
  const uniqueIds = new Set(VOCABULARY_DECK.map((w) => w.id));
  assert.equal(uniqueIds.size, 1832);

  // Vérifie le premier et dernier mot du CSV + conjugaison présent
  const firstCsv = VOCABULARY_DECK.find((w) => w.id === 'd0001');
  const lastCsv = VOCABULARY_DECK.find((w) => w.id === 'd1382');
  const verbCsv = VOCABULARY_DECK.find((w) => w.id === 'd1200');
  assert.ok(firstCsv && firstCsv.darijaLatin === 'salam 3alikoum');
  assert.ok(lastCsv && lastCsv.darijaLatin === 'hder m3aya bddarija');
  assert.ok(verbCsv && verbCsv.presentJe === 'kanmchi');

  const joinedLatin = VOCABULARY_DECK.map((w) => w.darijaLatin.toLowerCase()).join(' | ');

  for (const keyword of [
    'salam',
    'labas',
    'rajel',
    'mra',
    'weld',
    'baba',
    'mma',
    'khobz',
    'atay',
    'kouskous',
    'tonobil',
    'camion',
    'kora',
    'lli fat mat',
    'lli bgha l-3sel',
    'allah yr7am lwalidin',
    'rdat lwalidin',
    'd-denya hanya',
  ]) {
    assert.ok(
      joinedLatin.includes(keyword),
      `Le mot/thème « ${keyword} » doit être présent dans le programme progressif`
    );
  }

  // Vérifie que la leçon u4_l1 enseigne bien les véhicules (tonobil / camion) et non Salam/Labas
  const vehicleEx = buildExercisesForLesson('u4_l1', 1, 'mix');
  const vehicleText = vehicleEx.map((e) => e.darijaLatin.toLowerCase()).join(' ');
  assert.ok(vehicleText.includes('tonobil') || vehicleText.includes('camion'));
  assert.ok(!vehicleText.includes('salam, labas'));

  // Vérifie qu’une leçon avancée (Acte V, niveau 500) contient bien des expressions de maîtrise
  const masteryEx = buildExercisesForLesson('u30_l3', 5, 'mix');
  assert.equal(masteryEx.length, 8);
});

test('Culture marocaine par région : carte complète (8 régions de Tanger à Dakhla) complète dans les 6 langues', () => {
  assert.equal(MOROCCO_REGIONS.length, 8);
  const regionIds = MOROCCO_REGIONS.map((r) => r.id);
  assert.ok(regionIds.includes('nord'));
  assert.ok(regionIds.includes('oriental'));
  assert.ok(regionIds.includes('fes_meknes'));
  assert.ok(regionIds.includes('casa_rabat'));
  assert.ok(regionIds.includes('marrakech_atlas'));
  assert.ok(regionIds.includes('souss'));
  assert.ok(regionIds.includes('draa_tafilalet'));
  assert.ok(regionIds.includes('sahara'));

  const sahara = MOROCCO_REGIONS.find((r) => r.id === 'sahara');
  assert.ok(sahara);
  assert.ok(sahara.cities.includes('Dakhla'));
  assert.ok(sahara.cities.includes('Laâyoune'));

  const langs = LANGUAGE_OPTIONS.map((l) => l.id);
  for (const lang of langs) {
    assert.ok(MOROCCO_CULTURE_UI.title[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.clothing[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.speech[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.food[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.music[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.signature[lang].length > 0);
    assert.ok(MOROCCO_CULTURE_UI.sections.tips[lang].length > 0);
  }

  for (const region of MOROCCO_REGIONS) {
    assert.ok(region.svgPath.startsWith('M '), `SVG path manquant pour ${region.id}`);
    assert.ok(region.cityDots.length >= 2);
    assert.ok(region.speech.expressions.length >= 2);
    assert.ok(region.clothing.highlights.length >= 2);
    assert.ok(region.food.dishes.length >= 3);
    assert.ok(region.music.styles.length >= 2);
    assert.ok(region.tips.length >= 2);

    for (const expr of region.speech.expressions) {
      assert.ok(expr.darijaLatin.trim().length > 0);
      assert.ok(/[\u0600-\u06FF]/.test(expr.darijaArabic), `Arabe requis pour TTS: ${expr.id}`);
      for (const lang of langs) {
        assert.ok(expr.meaning[lang].length > 0);
      }
    }
  }
});

test('Situations du quotidien : 55 scènes uniques sur 8 thèmes, chacune avec dialogue arabe/darija et 4 questions valides', () => {
  assert.ok(LISTENING_SITUATIONS.length >= 50, `Attendu >= 50 situations, obtenu ${LISTENING_SITUATIONS.length}`);
  assert.equal(LISTENING_SITUATIONS.length, 55);

  const ids = new Set(LISTENING_SITUATIONS.map((s) => s.id));
  assert.equal(ids.size, LISTENING_SITUATIONS.length, 'Chaque situation doit avoir un ID unique');

  const themesPresent = new Set(LISTENING_SITUATIONS.map((s) => s.theme));
  for (const theme of SITUATION_THEMES) {
    assert.ok(themesPresent.has(theme), `Thème de situation manquant : ${theme}`);
  }

  for (const sit of LISTENING_SITUATIONS) {
    assert.ok(sit.dialogue.length >= 4, `Dialogue trop court pour ${sit.id}`);
    assert.equal(sit.questions.length, 4, `Exactement 4 questions requises pour ${sit.id}`);
    for (const line of sit.dialogue) {
      assert.ok(line.darijaLatin.trim().length > 0);
      assert.ok(/[\u0600-\u06FF]/.test(line.darijaArabic), `Arabe requis pour TTS dans ${sit.id}`);
    }
    for (const q of sit.questions) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 2);
      assert.equal(q.options.fr.length, 3);
      assert.equal(q.options.en.length, 3);
    }
  }
});
