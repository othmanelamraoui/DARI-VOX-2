import test from 'node:test';
import assert from 'node:assert/strict';
import { encodePcmToWav16kMono, computeRmsEnergy, TARGET_SAMPLE_RATE } from '../src/lib/audio.ts';
import {
  escapeXml,
  inspectWavBuffer,
  issueSessionToken,
  verifySessionToken,
} from '../server/lib/security.ts';
import { estimateSttCostUsd } from '../server/adapters/stt/index.ts';
import { estimateTtsCostUsd } from '../server/adapters/tts/index.ts';
import { DEFAULT_LAB_PHRASES, LAB_TOTAL_PHRASES } from '../src/shared/labPhrases.ts';
import { AiTurnResponseSchema } from '../src/shared/types.ts';

test('DEFAULT_LAB_PHRASES contient 20 phrases uniques du simple au mélange darija-français', () => {
  assert.equal(DEFAULT_LAB_PHRASES.length, LAB_TOTAL_PHRASES);
  const ids = new Set(DEFAULT_LAB_PHRASES.map((p) => p.id));
  assert.equal(ids.size, 20);
  const tiers = new Set(DEFAULT_LAB_PHRASES.map((p) => p.tier));
  assert.equal(tiers.has('Simple'), true);
  assert.equal(tiers.has('Darija + français'), true);
  for (const phrase of DEFAULT_LAB_PHRASES) {
    assert.ok(phrase.darijaLatin.trim().length > 3);
    assert.ok(phrase.darijaArabic.trim().length > 3);
    assert.ok(phrase.francais.trim().length > 3);
  }
});

test('encodePcmToWav16kMono convertit 48 kHz vers WAV PCM 16 kHz mono valide', () => {
  // 1 seconde de sinusoïde à 48 kHz
  const sourceRate = 48000;
  const samples = new Float32Array(sourceRate);
  for (let i = 0; i < sourceRate; i += 1) {
    samples[i] = Math.sin((2 * Math.PI * 440 * i) / sourceRate) * 0.5;
  }

  const wav = encodePcmToWav16kMono(samples, sourceRate);
  const buf = Buffer.from(wav);
  const inspection = inspectWavBuffer(buf, 20);

  assert.equal(inspection.valid, true);
  assert.equal(inspection.sampleRate, TARGET_SAMPLE_RATE);
  assert.equal(inspection.channels, 1);
  assert.equal(inspection.bitsPerSample, 16);
  assert.ok(inspection.durationSec && Math.abs(inspection.durationSec - 1.0) < 0.05);
});

test('inspectWavBuffer rejette un audio de plus de 20 secondes', () => {
  // 23 secondes à 16 kHz
  const samples = new Float32Array(16000 * 23);
  samples.fill(0.1);
  const wav = encodePcmToWav16kMono(samples, 16000);
  const inspection = inspectWavBuffer(Buffer.from(wav), 20);
  assert.equal(inspection.valid, false);
  assert.match(inspection.error ?? '', /20 secondes/);
});

test('computeRmsEnergy distingue le silence de la parole', () => {
  const silence = new Float32Array(1024);
  const speech = new Float32Array(1024).fill(0.2);
  assert.equal(computeRmsEnergy(silence), 0);
  assert.ok(computeRmsEnergy(speech) > 0.15);
});

test('escapeXml protège les appels SSML Azure contre toute injection', () => {
  const escaped = escapeXml(`Salam <break time="5s"/> & "test"`);
  assert.equal(escaped, 'Salam &lt;break time=&quot;5s&quot;/&gt; &amp; &quot;test&quot;');
});

test('issueSessionToken et verifySessionToken isolent les scopes et rejettent toute altération', () => {
  const token = issueSessionToken('lab');
  assert.equal(verifySessionToken(token, 'lab'), true);
  assert.equal(verifySessionToken(token, 'admin'), false);
  assert.equal(verifySessionToken(`${token}x`, 'lab'), false);
});

test('AiTurnResponseSchema valide strictement le contrat JSON de l IA', () => {
  const valid = AiTurnResponseSchema.safeParse({
    darija_arabe: 'أهلاً ولدي، لاباس عليك؟',
    darija_latin: 'Ahlan weldi, labas 3lik?',
    francais: 'Coucou mon fils, comment vas-tu ?',
    aides: [
      { darija_latin: 'Labas lhamdoullah a jadda.', francais: 'Ça va Dieu merci grand-mère.' },
      { darija_latin: 'Bikhir, twahachtek bezzaf.', francais: 'Bien, tu m’as beaucoup manqué.' },
    ],
    fin: false,
  });
  assert.equal(valid.success, true);

  const invalid = AiTurnResponseSchema.safeParse({
    darija_arabe: '',
    darija_latin: 'Salam',
  });
  assert.equal(invalid.success, false);
});

test('estimateSttCostUsd et estimateTtsCostUsd retournent des estimations cohérentes', () => {
  assert.equal(estimateSttCostUsd('demo', 10), 0);
  assert.ok(estimateSttCostUsd('azure', 10) > 0);
  assert.ok(estimateTtsCostUsd('azure', 100) > 0);
  assert.equal(estimateTtsCostUsd('demo', 100), 0);
});
