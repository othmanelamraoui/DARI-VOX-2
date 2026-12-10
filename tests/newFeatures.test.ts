import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ELEVENLABS_RACHEL_PROFILE,
  elevenLabsTtsAdapter,
  GEMINI_DARIJA_TTS_CONFIG,
  geminiTtsAdapter,
  getOfficialElevenLabsVoiceId,
  getOthmaneVoiceStatus,
  listTtsAvailability,
  matchOthmaneStudioClip,
  OFFICIAL_ELEVENLABS_VOICE_ID,
  OTHMANE_STUDIO_CLIPS,
  prepareTextForLanguageTts,
  validateAudioBuffer,
} from '../server/adapters/tts/index.ts';
import {
  buildFasihDarijaStyleInstruction,
  buildGeminiDarijaStyleInstruction,
  prepareDarijaForElevenLabs,
  prepareDarijaForFasihTts,
  prepareDarijaForGeminiTts,
} from '../server/lib/darijaTtsNormalizer.ts';
import {
  computeSamiAudioFilename,
  lookupStaticSamiAudio,
} from '../server/adapters/tts/samiLibrary.ts';
import {
  normalizeSamiAudioKey,
  SAFE_SAMI_FILENAME_RE,
} from '../src/shared/samiAudioKey.ts';
import {
  addCustomLearnedWord,
  buildUnifiedLearnedWords,
  removeCustomLearnedWord,
} from '../src/shared/learnedWords.ts';
import {
  ASAD_REQUIRED_LEVELS,
  getAsadUnlockStatus,
} from '../src/components/PremiumAsadChatView.tsx';
import { generateAsadProReply } from '../server/services/asadChat.ts';
import { VOCABULARY_DECK } from '../src/shared/extraContent.ts';

describe('Audio reliability & TTS validation', () => {
  it('rejects empty or tiny buffers and invalid WAV headers', () => {
    assert.equal(validateAudioBuffer(Buffer.alloc(100), 'audio/mpeg'), false);
    assert.equal(validateAudioBuffer(Buffer.alloc(600), 'audio/wav'), false);

    const validWav = Buffer.alloc(600);
    validWav.write('RIFF', 0, 'ascii');
    assert.equal(validateAudioBuffer(validWav, 'audio/wav'), true);
    assert.equal(validateAudioBuffer(Buffer.alloc(600), 'audio/mpeg'), true);
  });

  it('strips emojis and exclamation spam for clean Darija & French speech', () => {
    const ar = prepareTextForLanguageTts('سلام!!! 🎉 لاباس عليك؟', 'ar-MA');
    assert.ok(!ar.includes('!'));
    assert.ok(!ar.includes('🎉'));
    assert.ok(ar.includes('سَلَامْ'));
    assert.ok(ar.includes('لَابَاسْ'));

    const fr = prepareTextForLanguageTts('Bonjour !! 👋 Comment ça va ?', 'fr');
    assert.ok(!fr.includes('!'));
    assert.ok(!fr.includes('👋'));
    assert.ok(fr.includes('Bonjour'));
  });

  it('sets FasihTTS Sami (Moroccan Darija) as primary voice with Othmane studio & cloned voice ready as fallback', () => {
    const providers = listTtsAvailability();
    assert.equal(providers[0].id, 'fasihtts');
    assert.ok(providers[0].label.includes('Sami'));
    assert.equal(providers[1].id, 'othmane');
    assert.equal(providers[1].configured, true);

    const status = getOthmaneVoiceStatus();
    assert.equal(status.sampleReady, true);
    assert.equal(status.studioClipsCount, 12);
    assert.equal(OTHMANE_STUDIO_CLIPS.length, 12);

    const salamClip = matchOthmaneStudioClip('السلام!', false);
    assert.ok(salamClip);
    assert.equal(salamClip.providerId, 'othmane');
    assert.equal(salamClip.voiceId, 'othmane-official');
    assert.equal(salamClip.isDemo, false);
    assert.ok((salamClip.audioBase64?.length ?? 0) > 1000);

    const slowClip = matchOthmaneStudioClip('كي داير؟', true);
    assert.ok(slowClip);
    assert.ok(slowClip.model?.includes('kidayr-slow'));

    // Secondary adapters remain intact
    assert.equal(GEMINI_DARIJA_TTS_CONFIG.primaryModel, 'gemini-3.8-flash-lite-tts');
    assert.equal(geminiTtsAdapter.id, 'gemini');
    assert.ok(buildGeminiDarijaStyleInstruction({ gender: 'male', slow: false }).includes('Moroccan Darija'));
    assert.ok(prepareDarijaForGeminiTts('كيف حالك؟').includes('كيداير'));
    assert.equal(OFFICIAL_ELEVENLABS_VOICE_ID, '21m00Tcm4TlvDq8ikWAM');
    assert.equal(getOfficialElevenLabsVoiceId(), '21m00Tcm4TlvDq8ikWAM');
    assert.equal(elevenLabsTtsAdapter.id, 'elevenlabs');
    assert.equal(ELEVENLABS_RACHEL_PROFILE.primary_model, 'eleven_multilingual_v2');
    assert.ok(prepareDarijaForElevenLabs('شكراً جزيلاً').includes('شكران بزاف'));
  });

  it('vocalizes 100% of Darivox Darija words with authentic Moroccan sukun & chedda for FasihTTS Sami', () => {
    assert.equal(prepareDarijaForFasihTts('مسمن بالعسل'), 'مْسَمَّنْ بْلْعْسَلْ');

    const sample = prepareDarijaForFasihTts('السلام، بغيت كاس ديال أتاي بالنعناع والخبز، شحال هادا؟');
    assert.ok(sample.includes('السَّلَامْ'));
    assert.ok(sample.includes('بْغِيتْ'));
    assert.ok(sample.includes('أَتَايْ'));
    assert.ok(sample.includes('بْنَّعْنَاعْ'));
    assert.ok(sample.includes('وْلْخُبْزْ'));
    assert.ok(sample.includes('شْحَالْ'));
    assert.ok(buildFasihDarijaStyleInstruction({ slow: false }).includes('Sami'));

    // Every single entry in the 1,832-word vocabulary deck must receive Darija harakat and zero Fusha tanwin
    let checked = 0;
    for (const item of VOCABULARY_DECK) {
      if (!item.darijaArabic || !/[\u0621-\u064A]/.test(item.darijaArabic)) continue;
      const voc = prepareDarijaForFasihTts(item.darijaArabic);
      assert.ok(/[\u064E-\u0652]/.test(voc), `Missing harakat on "${item.darijaArabic}" -> "${voc}"`);
      assert.ok(!/[\u064B-\u064D]/.test(voc), `Fusha tanwin found on "${item.darijaArabic}" -> "${voc}"`);
      checked++;
    }
    assert.ok(checked >= 1800, `Expected >= 1800 vocalized words, got ${checked}`);
  });
});

describe('Learned words auto-save & unification', () => {
  it('adds, deduplicates, merges with catalog words, and removes custom learned words', () => {
    let custom = addCustomLearnedWord([], {
      darijaLatin: 'Sma7 liya',
      darijaArabic: 'سمح ليا',
      meaning: 'Excuse-moi',
      source: 'manual',
    });
    assert.equal(custom.length, 1);

    // Dedup case-insensitive sur darijaLatin
    custom = addCustomLearnedWord(custom, {
      darijaLatin: 'sma7 liya',
      darijaArabic: 'سمح ليا',
      meaning: 'Excuse-moi / Pardon',
      source: 'sos',
    });
    assert.equal(custom.length, 1);
    assert.equal(custom[0].meaning, 'Excuse-moi / Pardon');

    const firstCatalogId = VOCABULARY_DECK[0].id;
    const unified = buildUnifiedLearnedWords([firstCatalogId], custom, 'fr');
    assert.equal(unified.length, 2);
    assert.equal(unified[0].kind, 'custom');
    assert.equal(unified[1].kind, 'catalog');

    custom = removeCustomLearnedWord(custom, custom[0].id);
    assert.equal(custom.length, 0);
  });
});

describe('Asad Pro 3-level unlock & 5-message tea closing', () => {
  it('requires BOTH Premium subscription AND at least 3 completed levels', () => {
    assert.equal(ASAD_REQUIRED_LEVELS, 3);
    assert.equal(getAsadUnlockStatus(0, true).unlocked, false);
    assert.equal(getAsadUnlockStatus(2, true).unlocked, false);
    assert.equal(getAsadUnlockStatus(2, true).remainingLevels, 1);
    assert.equal(getAsadUnlockStatus(3, false).unlocked, false);
    assert.equal(getAsadUnlockStatus(3, false).hasEnoughLevels, true);
    assert.equal(getAsadUnlockStatus(3, true).unlocked, true);
    assert.equal(getAsadUnlockStatus(7, true).unlocked, true);
  });

  it('closes on the 5th user message with mint tea (ne3na3) and bslama 3lik', async () => {
    const res = await generateAsadProReply({
      userText: 'Choukran bezzaf Asad!',
      userMessageNumber: 5,
      language: 'fr',
      tier: 2,
      history: [],
    });
    assert.equal(res.ended, true);
    assert.equal(res.isClosingTea, true);
    assert.ok(res.darijaLatin.toLowerCase().includes('ne3na3'));
    assert.ok(res.darijaLatin.toLowerCase().includes('bslama 3lik'));
  });
});

describe('Static Sami MP3 zero-credit audio library', () => {
  it('normalizes vocalized and punctuated Darija to the exact same canonical key', () => {
    const k1 = normalizeSamiAudioKey('مسمن بالعسل');
    const k2 = normalizeSamiAudioKey('مْسَمَّنْ بْلْعْسَلْ!');
    const k3 = normalizeSamiAudioKey('  مسمن بالعسل؟  ');
    assert.equal(k1, 'مسمن بالعسل');
    assert.equal(k1, k3);
    assert.notEqual(k2, '');
    assert.equal(normalizeSamiAudioKey('السَّلامُ عَلَيْكُمْ!'), normalizeSamiAudioKey('السلام عليكم'));
  });

  it('produces strictly safe 16-hex .mp3 filenames', () => {
    const fn = computeSamiAudioFilename(normalizeSamiAudioKey('مسمن بالعسل'));
    assert.ok(SAFE_SAMI_FILENAME_RE.test(fn), `Expected safe filename, got ${fn}`);
    assert.equal(SAFE_SAMI_FILENAME_RE.test('../evil.mp3'), false);
    assert.equal(SAFE_SAMI_FILENAME_RE.test('foo/bar.mp3'), false);
  });

  it('reads packed Sami MP3 audio slices with zero cost from public/assets/audio/sami', () => {
    const res = lookupStaticSamiAudio('مسمن بالعسل');
    assert.ok(res, 'Expected static Sami hit for مسمن بالعسل');
    assert.equal(res.providerId, 'fasihtts');
    assert.equal(res.cached, true);
    assert.equal(res.estimatedCostUsd, 0);
    assert.ok(typeof res.audioBase64 === 'string' && res.audioBase64.length > 1000);
  });
});


