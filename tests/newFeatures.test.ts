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
  buildGeminiDarijaStyleInstruction,
  prepareDarijaForElevenLabs,
  prepareDarijaForGeminiTts,
} from '../server/lib/darijaTtsNormalizer.ts';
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

  it('sets Othmane official recorded & cloned voice as primary Darivox voice with 12 studio clips', () => {
    const providers = listTtsAvailability();
    assert.equal(providers[0].id, 'othmane');
    assert.equal(providers[0].configured, true);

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
