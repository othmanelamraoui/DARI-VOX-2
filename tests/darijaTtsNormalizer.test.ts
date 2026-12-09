import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasArabicScript,
  prepareDarijaForTts,
} from '../server/lib/darijaTtsNormalizer.ts';

test('prepareDarijaForTts removes exclamation marks and converts ASCII ? to Arabic ؟', () => {
  const out = prepareDarijaForTts('السلام! لاباس عليك؟ شنو بغيتي?');
  assert.ok(!out.includes('!'), 'must not retain ASCII exclamation marks');
  assert.ok(!out.includes('?'), 'must convert ASCII ? to Arabic ؟');
  assert.ok(out.includes('؟'), 'must contain Arabic question mark');
});

test('prepareDarijaForTts converts slashes, dashes, emojis and MSA traps with anti-Fusha Moroccan phonetics', () => {
  const out = prepareDarijaForTts('تيران / ستاد 😄 — شحال هذا؟ شكراً بزاف!');
  assert.ok(!out.includes('/'), 'must replace slash with Arabic comma');
  assert.ok(!out.includes('—'), 'must replace em-dash');
  assert.ok(!out.includes('😄'), 'must strip emojis');
  assert.ok(!out.includes('هذا'), 'must replace MSA هذا with Moroccan هادا');
  assert.ok(out.includes('هَادَا'), 'must output Moroccan phonetic هَادَا');
  assert.ok(out.includes('بِزَّافْ'), 'must apply anti-Fusha Darija vocalization on بزاف (no initial sukun)');
  assert.ok(out.includes('شِحَالْ'), 'must apply anti-Fusha Darija vocalization on شحال (no initial sukun)');
  assert.ok(!/[\u064B-\u064D]/.test(out), 'must strip MSA tanwin');
});

test('hasArabicScript rejects Latin SMS and punctuation-only inputs', () => {
  assert.equal(hasArabicScript('Labas 3lik!'), false);
  assert.equal(hasArabicScript('!!! ???'), false);
  assert.equal(hasArabicScript('السلام، لاباس عليك؟'), true);
});

test('prepareDarijaForTts eliminates initial sukuns and blocks Classical Arabic endings across vocabulary', () => {
  const out = prepareDarijaForTts('مرحبا بيك. عافاك بغيت كاس د أتاي بالنعناع، بسلامة!');
  assert.ok(out.includes('مَرْحْبَا'), 'مرحبا must be pronounced marhba, never marhaban');
  assert.ok(out.includes('بِغِيتْ'), 'بغيت must have light onset and final stop, never dropped ب or baghaytu');
  assert.ok(out.includes('دِيَالْ'), 'isolated د must become Moroccan دِيَالْ');
  assert.ok(out.includes('بِسْلَامَا'), 'بسلامة must have open Moroccan -a ending');
  assert.ok(!out.includes('گ'), 'must NOT inject Persian گ');

  // Verify zero word-initial sukuns anywhere in output
  const words = out.split(/\s+/);
  for (const w of words) {
    assert.ok(
      !/^[\u0621-\u064A\u0671-\u06D3]\u0652/.test(w),
      `word "${w}" must not start with illegal initial sukun`
    );
  }

  // Verify MSA -> Darija conversions
  const msa = prepareDarijaForTts('أريد الآن لماذا ليس كثيراً');
  assert.ok(msa.includes('بِغِيتْ'), 'must convert أريد to بِغِيتْ');
  assert.ok(msa.includes('دَابَا'), 'must convert الآن to دَابَا');
  assert.ok(msa.includes('عِلَاشْ'), 'must convert لماذا to عِلَاشْ');
  assert.ok(msa.includes('مَاشِي'), 'must convert ليس to مَاشِي');
  assert.ok(msa.includes('بِزَّافْ'), 'must convert كثيراً to بِزَّافْ');

  // Verify automatic anti-Fusha consonant stop & open ta-marbuta on unmapped words
  const unmapped = prepareDarijaForTts('طوموبيل كبيرة');
  assert.ok(unmapped.includes('طوموبيلْ'), 'unmapped consonant-ending word gets final sukun to block Fusha');
  assert.ok(unmapped.includes('كِبِيرَا'), 'ta marbuta word gets open Moroccan -a ending');
});
