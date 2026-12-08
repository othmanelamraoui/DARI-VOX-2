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

test('prepareDarijaForTts converts slashes, dashes, emojis and MSA traps with v2 surgical Darija vocalization', () => {
  const out = prepareDarijaForTts('تيران / ستاد 😄 — شحال هذا؟ شكراً بزاف!');
  assert.ok(!out.includes('/'), 'must replace slash with Arabic comma');
  assert.ok(!out.includes('—'), 'must replace em-dash');
  assert.ok(!out.includes('😄'), 'must strip emojis');
  assert.ok(!out.includes('هذا'), 'must replace MSA هذا with Moroccan هادا');
  assert.ok(out.includes('هادا'), 'must contain Moroccan هادا');
  assert.ok(out.includes('بْزّافْ'), 'must apply v2 vocalization on بزاف');
  assert.ok(out.includes('شْحالْ'), 'must apply v2 vocalization on شحال');
  assert.ok(!/[\u064B-\u064D]/.test(out), 'must strip MSA tanwin');
});

test('hasArabicScript rejects Latin SMS and punctuation-only inputs', () => {
  assert.equal(hasArabicScript('Labas 3lik!'), false);
  assert.equal(hasArabicScript('!!! ???'), false);
  assert.equal(hasArabicScript('السلام، لاباس عليك؟'), true);
});

test('prepareDarijaForTts matches exact tts-v2 balance (surgical accents on key words, natural rest, no Persian gaf)', () => {
  const out = prepareDarijaForTts('مرحبا بيك. قول ليا، شنو كيعجبك بزاف فالمغرب؟');
  assert.equal(out, 'مَرْحْبا بيك. قول ليّا، شْنو كيعجبك بْزّافْ فالمغرب؟');
  assert.ok(!out.includes('گ'), 'must NOT inject Persian گ');

  const greeting = prepareDarijaForTts('السلام، لاباس عليك؟ بغيت نشرب، سمح ليا، شكرا');
  assert.equal(greeting, 'السلام، لاباسْ عْليكْ؟ بْغيتْ نشرب، سْمَحْ ليّا، شُكْرانْ');

  const natural = prepareDarijaForTts('الكورة، ڭارصون، الحمد لله، كلشي بخير، كيسلمو عليك.');
  assert.equal(natural, 'الكورة، ڭارصون، الحمد لله، كُلْشي بخير، كيسلمو عْليكْ.');

  const msa = prepareDarijaForTts('أريد الآن لماذا ليس كثيراً');
  assert.ok(msa.includes('بْغيتْ'), 'must convert أريد to بْغيتْ');
  assert.ok(msa.includes('دابا'), 'must convert الآن to دابا');
  assert.ok(msa.includes('عْلاشْ'), 'must convert لماذا to عْلاشْ');
  assert.ok(msa.includes('ماشي'), 'must convert ليس to ماشي');
  assert.ok(msa.includes('بْزّافْ'), 'must convert كثيراً to بْزّافْ');
});
