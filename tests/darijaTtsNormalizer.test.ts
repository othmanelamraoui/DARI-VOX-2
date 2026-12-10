import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasArabicScript,
  prepareDarijaForEdgeTts,
  prepareDarijaForFasihTts,
  prepareDarijaForTts,
} from '../server/lib/darijaTtsNormalizer.ts';

test('prepareDarijaForTts removes exclamation marks and converts ASCII ? to Arabic ؟', () => {
  const out = prepareDarijaForTts('السلام! لاباس عليك؟ شنو بغيتي?');
  assert.ok(!out.includes('!'), 'must not retain ASCII exclamation marks');
  assert.ok(!out.includes('?'), 'must convert ASCII ? to Arabic ؟');
  assert.ok(out.includes('؟'), 'must contain Arabic question mark');
});

test('prepareDarijaForTts converts slashes, dashes, emojis and MSA traps with authentic Moroccan sukun & chedda', () => {
  const out = prepareDarijaForTts('تيران / ستاد 😄 — شحال هذا؟ شكراً بزاف!');
  assert.ok(!out.includes('/'), 'must replace slash with Arabic comma');
  assert.ok(!out.includes('—'), 'must replace em-dash');
  assert.ok(!out.includes('😄'), 'must strip emojis');
  assert.ok(!out.includes('هذا'), 'must replace MSA هذا with Moroccan هادا');
  assert.ok(out.includes('هَادَا'), 'must output Moroccan phonetic هَادَا');
  assert.ok(out.includes('بْزَّافْ'), 'must apply Moroccan sukun + chedda on بزاف');
  assert.ok(out.includes('شْحَالْ'), 'must apply Moroccan sukun cluster on شحال');
  assert.ok(!/[\u064B-\u064D]/.test(out), 'must strip MSA tanwin');
});

test('hasArabicScript rejects Latin SMS and punctuation-only inputs', () => {
  assert.equal(hasArabicScript('Labas 3lik!'), false);
  assert.equal(hasArabicScript('!!! ???'), false);
  assert.equal(hasArabicScript('السلام، لاباس عليك؟'), true);
});

test('prepareDarijaForFasihTts vocalizes true Moroccan Darija with sukun, chedda & contractions (e.g. msemmen bl3sel)', () => {
  const msemmen = prepareDarijaForFasihTts('مسمن بالعسل');
  assert.equal(msemmen, 'مْسَمَّنْ بْلْعْسَلْ', 'مسمن بالعسل must be vocalized مْسَمَّنْ بْلْعْسَلْ');

  const out = prepareDarijaForFasihTts('مرحبا بيك. عافاك بغيت كاس د أتاي بالنعناع، بسلامة!');
  assert.ok(out.includes('مَرْحْبَا'), 'مرحبا must be pronounced marhba, never marhaban');
  assert.ok(out.includes('بْغِيتْ'), 'بغيت must have true Moroccan initial sukun cluster');
  assert.ok(out.includes('دْيَالْ'), 'isolated د must become Moroccan دْيَالْ');
  assert.ok(out.includes('بْنَّعْنَاعْ'), 'بالنعناع must contract to بْنَّعْنَاعْ with chedda');
  assert.ok(out.includes('بْسْلَامَا'), 'بسلامة must have sukun onset and open Moroccan -a ending');
  assert.ok(!out.includes('گ'), 'must NOT inject Persian گ');

  // Verify Edge fallback removes word-initial sukun safely while keeping FasihTTS Sami authentic
  const edgeSafe = prepareDarijaForEdgeTts('مسمن بالعسل وبغيت بزاف');
  for (const w of edgeSafe.split(/\s+/)) {
    assert.ok(
      !/^[\u0621-\u064A\u0671-\u06D3]\u0652/.test(w),
      `Edge-safe word "${w}" must not start with initial sukun`
    );
  }

  // Verify MSA -> Darija conversions
  const msa = prepareDarijaForTts('أريد الآن لماذا ليس كثيراً');
  assert.ok(msa.includes('بْغِيتْ'), 'must convert أريد to بْغِيتْ');
  assert.ok(msa.includes('دَابَا'), 'must convert الآن to دَابَا');
  assert.ok(msa.includes('عْلَاشْ'), 'must convert لماذا to عْلَاشْ');
  assert.ok(msa.includes('مَاشِي'), 'must convert ليس to مَاشِي');
  assert.ok(msa.includes('بْزَّافْ'), 'must convert كثيراً to بْزَّافْ');

  // Verify full Darija corpus vocalization + morphological vocalization on dynamic words
  const corpusAndDynamic = prepareDarijaForTts('طوموبيل كبيرة بورتابل');
  assert.ok(corpusAndDynamic.includes('طُومُوبِيلْ'), 'corpus word طوموبيل gets full Moroccan vocalization');
  assert.ok(corpusAndDynamic.includes('كْبِيرَا'), 'ta marbuta word gets open Moroccan -a ending and sukun onset');
  assert.ok(corpusAndDynamic.endsWith('لْ'), 'dynamic consonant-ending word gets final sukun to block Fusha');
});
