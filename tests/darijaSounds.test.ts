import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DARIJA_SOUNDS,
  DARIJA_SOUNDS_UI,
  detectDarijaSoundsInText,
  pickContextualSoundSpotlight,
} from '../src/shared/darijaSounds.ts';
import type { SpokenLanguage } from '../src/shared/learningPath.ts';

test('DARIJA_SOUNDS covers all requested Moroccan Darija sounds (3, 7, 9, 2, KH, HA, GH) in all 6 languages', () => {
  const ids = DARIJA_SOUNDS.map((s) => s.id);
  for (const expected of ['3', '7', '9', '2', 'kh', 'ha', 'gh'] as const) {
    assert.ok(ids.includes(expected), `Missing sound guide for ${expected}`);
  }

  const langs: SpokenLanguage[] = ['fr', 'en', 'es', 'it', 'de', 'nl'];
  for (const lang of langs) {
    assert.ok(DARIJA_SOUNDS_UI[lang].whyNumbersTitle.length > 5);
    for (const s of DARIJA_SOUNDS) {
      assert.ok(s.howToPronounce[lang].length > 10, `Missing howToPronounce for ${s.id}/${lang}`);
      assert.ok(s.examples.length >= 2, `Missing examples for ${s.id}`);
    }
  }
});

test('detectDarijaSoundsInText detects digit codes and throat consonants accurately without false positives on ch/sh', () => {
  assert.deepEqual(detectDarijaSoundsInText('3afak bghit atay b ne3na3'), ['3', 'gh']);
  assert.deepEqual(detectDarijaSoundsInText('Mar7ba bik a khouya!'), ['7', 'kh']);
  assert.deepEqual(detectDarijaSoundsInText('9ahwa d9i9a'), ['9', 'ha']);
  assert.deepEqual(detectDarijaSoundsInText('Su2al'), ['2']);
  assert.deepEqual(detectDarijaSoundsInText('Hder m3aya hna'), ['3', 'ha']);
  // "choukran" contains "ch" which must NOT trigger "ha"
  assert.deepEqual(detectDarijaSoundsInText('Choukran bzzaf'), []);
});

test('pickContextualSoundSpotlight surfaces new sounds occasionally with proper spacing', () => {
  // First exercise with unseen '3' -> opens automatically
  const first = pickContextualSoundSpotlight({
    darijaLatin: '3afak atay',
    seenSoundIds: [],
    exerciseIndex: 0,
    lastAutoShownAtIndex: -99,
  });
  assert.equal(first.autoSpotlightSound, '3');

  // Next exercise immediately after (index 1) -> does NOT auto-open (spaced out!)
  const tooSoon = pickContextualSoundSpotlight({
    darijaLatin: 'Mar7ba bik',
    seenSoundIds: ['3'],
    exerciseIndex: 1,
    lastAutoShownAtIndex: 0,
  });
  assert.deepEqual(tooSoon.detectedSounds, ['7']);
  assert.equal(tooSoon.autoSpotlightSound, null);

  // Two exercises later (index 2) -> opens automatically for unseen '7'
  const spaced = pickContextualSoundSpotlight({
    darijaLatin: 'Mar7ba bik',
    seenSoundIds: ['3'],
    exerciseIndex: 2,
    lastAutoShownAtIndex: 0,
  });
  assert.equal(spaced.autoSpotlightSound, '7');
});
