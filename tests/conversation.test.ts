import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateConversationSummary,
  generateOpeningTurn,
  generateReplyTurn,
} from '../server/services/conversationEngine.ts';
import {
  createConversationRecord,
  deleteDataByInviteCode,
  getAdminStats,
  getCodeDailyUsage,
  isValidInviteCode,
  saveFeedbackRecord,
  updateConversationProgress,
} from '../server/adapters/store/index.ts';
import { SCENES, MAX_CONVERSATION_TURNS } from '../src/shared/scenes.ts';
import { getValidatedPaymentUrl } from '../server/lib/security.ts';

test('Les 3 scènes ouvrent la conversation en darija valide avec 2 aides', async () => {
  for (const scene of SCENES) {
    const opening = await generateOpeningTurn({
      scene: scene.id,
      level: 'comprend_ne_parle_pas',
    });
    assert.ok(opening.turn.darija_latin.length > 5);
    assert.ok(opening.turn.darija_arabe.length > 5);
    assert.ok(opening.turn.francais.length > 5);
    assert.equal(opening.turn.aides.length, 2);
    assert.equal(opening.turn.fin, false);
  }
});

test('Une transcription vide ou incohérente fait répéter gentiment sans inventer', async () => {
  const reply = await generateReplyTurn({
    scene: 'grand_mere',
    level: 'debutant',
    history: [],
    userTranscript: '   ',
    nextTurnNumber: 2,
  });
  assert.equal(reply.askedRepeat, true);
  assert.equal(reply.turn.fin, false);
  assert.ok(reply.turn.darija_latin.length > 5);
});

test('Le 8e échange conclut la scène (fin: true) et génère un bilan conforme', async () => {
  const closing = await generateReplyTurn({
    scene: 'souk',
    level: 'debrouille',
    history: [{ role: 'user', text: 'Chokran Si Brahim' }],
    userTranscript: 'Ha houwa sarf, chokran',
    nextTurnNumber: MAX_CONVERSATION_TURNS,
  });
  assert.equal(closing.turn.fin, true);

  const { summary } = await generateConversationSummary({
    scene: 'souk',
    level: 'debrouille',
    turnsCount: 8,
    history: [
      { role: 'user', text: 'Bch7al l-kilo?' },
      { role: 'user', text: 'N9ess liya chwiya' },
      { role: 'user', text: 'Chokran bezzaf' },
    ],
  });
  assert.ok(summary.point_reussi.length > 10);
  assert.ok(summary.corrections.length <= 2);
  assert.equal(summary.phrases_a_retenir.length, 3);
});

test('Le store applique la limite de 3 conversations/jour, enregistre l avis et efface sur demande', () => {
  assert.equal(isValidInviteCode('HDER-BETA-01'), true);
  assert.equal(isValidInviteCode('CODE-INCONNU-999'), false);

  const testCode = 'DEMO';
  deleteDataByInviteCode(testCode);

  const c1 = createConversationRecord({ inviteCode: testCode, level: 'debutant', scene: 'grand_mere' });
  createConversationRecord({ inviteCode: testCode, level: 'debutant', scene: 'souk' });
  createConversationRecord({ inviteCode: testCode, level: 'debrouille', scene: 'belle_mere' });

  const usage = getCodeDailyUsage(testCode);
  assert.equal(usage.usedToday, 3);
  assert.equal(usage.remainingToday, 0);

  updateConversationProgress(c1.id, { turnsCount: 8, completed: true, addCostUsd: 0.025 });
  saveFeedbackRecord({
    conversationId: c1.id,
    rating: 5,
    frictionNote: 'Rien, très fluide',
    wouldPay19Eur: 'oui',
    optionalEmail: 'test@example.com',
  });

  const stats = getAdminStats();
  assert.ok(stats.totalStarted >= 3);
  assert.ok(stats.totalCompleted >= 1);
  assert.equal(stats.payYesCount >= 1, true);

  const del = deleteDataByInviteCode(testCode);
  assert.equal(del.deletedConversations, 3);
  assert.equal(getCodeDailyUsage(testCode).remainingToday, 3);
});

test('getValidatedPaymentUrl rejette les URL non-HTTPS', () => {
  const prev = process.env.PAYMENT_URL;
  process.env.PAYMENT_URL = 'javascript:alert(1)';
  assert.equal(getValidatedPaymentUrl(), null);
  process.env.PAYMENT_URL = 'https://buy.stripe.com/test_hder';
  assert.equal(getValidatedPaymentUrl(), 'https://buy.stripe.com/test_hder');
  if (prev === undefined) {
    delete process.env.PAYMENT_URL;
  } else {
    process.env.PAYMENT_URL = prev;
  }
});
