import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import {
  checkAndReserveDailySpend,
  checkRateLimit,
  claimInitialLabPassword,
  claimInitialPassword,
  getCurrentDailySpendUsd,
  getDailySpendCapUsd,
  getLabPasswordMode,
  getPasswordMode,
  getValidatedPaymentUrl,
  inspectWavBuffer,
  issueSessionToken,
  recordActualSpend,
  requireAdminAuth,
  requireLabAuth,
  verifyLabPassword,
  verifyScopePassword,
  verifySessionToken,
} from './server/lib/security.ts';
import {
  estimateSttCostUsd,
  getSttAdapter,
  listSttAvailability,
} from './server/adapters/stt/index.ts';
import {
  estimateTtsCostUsd,
  fetchFasihUsage,
  getFasihStatus,
  getLastElevenLabsError,
  getLastGeminiTtsError,
  getOfficialElevenLabsVoiceId,
  getOthmaneVoiceStatus,
  getStaticSamiLibraryStats,
  getTtsAdapter,
  hasStaticSamiAudio,
  listTtsAvailability,
  resolveBestRealTtsProvider,
  synthesizeCachedMoroccanTts,
} from './server/adapters/tts/index.ts';
import { claudeLlmAdapter } from './server/adapters/llm/index.ts';
import {
  createConversationRecord,
  deleteDataByInviteCode,
  getAdminStats,
  getCodeDailyUsage,
  getConversationRecord,
  isValidInviteCode,
  saveFeedbackRecord,
  updateConversationProgress,
} from './server/adapters/store/index.ts';
import {
  generateConversationSummary,
  generateOpeningTurn,
  generateReplyTurn,
} from './server/services/conversationEngine.ts';
import { translateSosToDarija } from './server/services/sosDarija.ts';
import { generateAsadProReply } from './server/services/asadChat.ts';
import { MAX_UTTERANCE_SECONDS } from './src/shared/labPhrases.ts';
import {
  getSceneMeta,
  MAX_CONVERSATION_SECONDS,
  MAX_CONVERSATION_TURNS,
} from './src/shared/scenes.ts';
import type {
  MoroccanVoiceId,
  SttProviderId,
  TtsLanguage,
  TtsProviderId,
  TtsResult,
} from './src/shared/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(express.json({ limit: '8mb' }));

// ============================================================================
// Validation schemas (Zod)
// ============================================================================

const PasswordSchema = z.object({
  password: z.string().min(1).max(128),
});

const TranscribeRequestSchema = z.object({
  audioBase64: z.string().min(60).max(5_000_000),
  provider: z.enum(['azure', 'gemini', 'openai', 'demo']),
  allowDemoFallback: z.boolean().optional().default(true),
  expectedHint: z.string().max(400).optional(),
});

const MOROCCAN_VOICE_ENUM = z.enum([
  'fasihtts-sami',
  'othmane-official',
  'ar-MA-JamalNeural',
  'ar-MA-MounaNeural',
  'gemini-asad',
  'gemini-salma',
  'elevenlabs-rachel',
]);

const SynthesizeRequestSchema = z.object({
  textArabic: z.string().trim().min(1).max(400),
  voiceId: MOROCCAN_VOICE_ENUM,
  provider: z.enum(['fasihtts', 'othmane', 'gemini', 'edge', 'azure', 'elevenlabs', 'demo']).default('fasihtts'),
  slow: z.boolean().optional().default(false),
  allowDemoFallback: z.boolean().optional().default(true),
});

const BetaVerifySchema = z.object({
  code: z.string().trim().min(2).max(40),
});

const StartConversationSchema = z.object({
  code: z.string().trim().min(2).max(40),
  level: z.enum(['debutant', 'comprend_ne_parle_pas', 'debrouille']),
  scene: z.enum(['grand_mere', 'souk', 'belle_mere']),
  isAdult18Plus: z.literal(true),
  voiceConsent: z.literal(true),
});

const TurnRequestSchema = z.object({
  audioBase64: z.string().min(60).max(5_000_000).optional(),
  demoText: z.string().trim().min(1).max(280).optional(),
});

const ConversationTtsSchema = z.object({
  textArabic: z.string().trim().min(1).max(400),
  voiceId: MOROCCAN_VOICE_ENUM,
  slow: z.boolean().optional().default(false),
});

const FeedbackSchema = z.object({
  rating: z.number().int().min(1).max(5),
  frictionNote: z.string().max(600).optional().default(''),
  wouldPay19Eur: z.enum(['oui', 'non', 'peut_etre']),
  optionalEmail: z.string().trim().email().max(160).optional().or(z.literal('')),
});

const DeletePrivacySchema = z.object({
  code: z.string().trim().min(2).max(40),
});

const AppTtsSchema = z.object({
  textArabic: z.string().trim().min(1).max(500),
  voiceId: MOROCCAN_VOICE_ENUM.optional().default('fasihtts-sami'),
  slow: z.boolean().optional().default(false),
  language: z.enum(['ar-MA', 'fr', 'en', 'es', 'it', 'de', 'nl']).optional().default('ar-MA'),
});

const SosTranslateSchema = z.object({
  text: z.string().trim().max(400).optional(),
  audioBase64: z.string().min(60).max(5_000_000).optional(),
  uiLanguage: z.enum(['fr', 'en', 'es', 'it', 'de', 'nl']).optional().default('fr'),
  includeAudio: z.boolean().optional().default(true),
});

const AsadProChatSchema = z.object({
  userText: z.string().trim().min(1).max(320),
  userMessageNumber: z.number().int().min(1).max(5),
  language: z.enum(['fr', 'en', 'es', 'it', 'de', 'nl']).optional().default('fr'),
  tier: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]).optional().default(1),
  history: z
    .array(
      z.object({
        sender: z.enum(['user', 'asad']),
        text: z.string().max(400),
      })
    )
    .max(12)
    .optional()
    .default([]),
});

// ============================================================================
// Helper TTS réel (Azure ar-MA -> Edge Neural ar-MA natif -> Gemini -> Google secours)
// ============================================================================

async function synthesizeRealMoroccanDarija(
  textArabic: string,
  voiceId: MoroccanVoiceId,
  slow = false,
  language: TtsLanguage = 'ar-MA'
): Promise<TtsResult> {
  const isStaticHit =
    language === 'ar-MA' && voiceId === 'fasihtts-sami' && hasStaticSamiAudio(textArabic);
  const provider = resolveBestRealTtsProvider();
  if (!isStaticHit) {
    const est = estimateTtsCostUsd(provider, textArabic.length);
    const spendCheck = checkAndReserveDailySpend(est);
    if (!spendCheck.allowed) {
      throw new Error(
        `Plafond de dépense vocal journalier atteint (${spendCheck.spentUsd.toFixed(2)} $ / ${spendCheck.capUsd.toFixed(2)} $).`
      );
    }
  }
  const result = await synthesizeCachedMoroccanTts(provider, {
    textArabic,
    voiceId,
    slow,
    language,
  });
  if (!result.cached && result.estimatedCostUsd > 0) {
    recordActualSpend(result.estimatedCostUsd);
  }
  return result;
}

async function synthesizeForConversation(
  textArabic: string,
  voiceId: MoroccanVoiceId,
  slow = false
): Promise<TtsResult> {
  return synthesizeRealMoroccanDarija(textArabic, voiceId, slow, 'ar-MA');
}

function isConversationDemoMode(): boolean {
  return !claudeLlmAdapter.isConfigured() || !getSttAdapter('azure').isConfigured();
}

// ============================================================================
// Routes vocales TTS + SOS Darija + Asad Pro
// ============================================================================

app.get('/api/tts/status', async (req, res) => {
  const activeProvider = resolveBestRealTtsProvider();
  const activeAdapter = getTtsAdapter(activeProvider);
  const includeUsage = req.query.usage === '1';
  const fasihUsage = includeUsage ? await fetchFasihUsage() : undefined;
  res.json({
    ready: true,
    activeProvider,
    providerLabel: activeAdapter?.label ?? null,
    model: activeAdapter?.modelOrLocale ?? null,
    samiLibrary: getStaticSamiLibraryStats(),
    fasihVoice: getFasihStatus(),
    ...(includeUsage ? { fasihUsage } : {}),
    othmaneVoice: getOthmaneVoiceStatus(),
    officialElevenLabsVoiceId: getOfficialElevenLabsVoiceId(),
    lastElevenLabsError: getLastElevenLabsError(),
    lastGeminiError: getLastGeminiTtsError(),
    providers: listTtsAvailability(),
  });
});

app.post('/api/tts', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`app_tts:${ip}`, 180, 60_000)) {
    res.status(429).json({ error: 'Trop de demandes audio. Patiente quelques secondes.' });
    return;
  }

  const parsed = AppTtsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Texte ou voix invalide.' });
    return;
  }

  try {
    const result = await synthesizeRealMoroccanDarija(
      parsed.data.textArabic,
      parsed.data.voiceId,
      parsed.data.slow,
      parsed.data.language
    );
    res.json({ result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Impossible de générer la voix.';
    console.error('[App TTS error]', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/sos/translate', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`sos_translate:${ip}`, 40, 60_000)) {
    res.status(429).json({ error: 'Trop de requêtes SOS rapprochées. Patiente quelques secondes.' });
    return;
  }

  const parsed = SosTranslateSchema.safeParse(req.body);
  if (!parsed.success || (!parsed.data.text && !parsed.data.audioBase64)) {
    res.status(400).json({ error: 'Écris une phrase ou enregistre ta voix pour traduire en darija.' });
    return;
  }

  if (parsed.data.audioBase64) {
    const wavBuffer = Buffer.from(parsed.data.audioBase64, 'base64');
    const inspection = inspectWavBuffer(wavBuffer, 20);
    if (!inspection.valid) {
      res.status(400).json({ error: inspection.error || 'Enregistrement audio invalide.' });
      return;
    }
  }

  try {
    const translation = await translateSosToDarija({
      text: parsed.data.text,
      audioBase64: parsed.data.audioBase64,
      uiLanguage: parsed.data.uiLanguage,
    });

    let audio: TtsResult | null = null;
    if (parsed.data.includeAudio && translation.darijaArabic) {
      try {
        audio = await synthesizeRealMoroccanDarija(
          translation.darijaArabic,
          'fasihtts-sami',
          false,
          'ar-MA'
        );
      } catch (ttsErr) {
        console.warn('[SOS TTS warning]', ttsErr instanceof Error ? ttsErr.message : ttsErr);
      }
    }

    res.json({ translation, audio });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la traduction SOS.';
    console.error('[SOS error]', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/asad/chat', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`asad_pro:${ip}`, 60, 60_000)) {
    res.status(429).json({ error: 'Patiente quelques secondes avant le message suivant.' });
    return;
  }

  const parsed = AsadProChatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Message invalide pour Asad.' });
    return;
  }

  try {
    const reply = await generateAsadProReply(parsed.data);
    res.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Asad ne peut pas répondre pour le moment.';
    console.error('[Asad Pro error]', message);
    res.status(502).json({ error: message });
  }
});

// ============================================================================
// ÉTAPE 2 : Routes du parcours bêta & conversations vocales
// ============================================================================

app.post('/api/beta/verify', (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`beta:${ip}`, 30, 60_000)) {
    res.status(429).json({ error: 'Trop de tentatives. Patiente une minute.' });
    return;
  }
  const parsed = BetaVerifySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Saisis ton code d’invitation bêta.' });
    return;
  }
  if (!isValidInviteCode(parsed.data.code)) {
    res.status(404).json({
      error: 'Code d’invitation inconnu. Vérifie l’orthographe (en mode démo : HDER-BETA-01).',
    });
    return;
  }
  const usage = getCodeDailyUsage(parsed.data.code);
  res.json({
    valid: true,
    ...usage,
    demoMode: isConversationDemoMode(),
  });
});

app.post('/api/conversations/start', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`conv_start:${ip}`, 20, 60_000)) {
    res.status(429).json({ error: 'Trop de démarrages rapprochés. Attends quelques secondes.' });
    return;
  }

  const parsed = StartConversationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Vérifie ton code bêta, la confirmation 18+ et le consentement vocal.',
    });
    return;
  }

  const { code, level, scene } = parsed.data;
  if (!isValidInviteCode(code)) {
    res.status(403).json({ error: 'Code d’invitation invalide.' });
    return;
  }

  const usage = getCodeDailyUsage(code);
  if (usage.remainingToday <= 0) {
    res.status(429).json({
      error: `Tu as déjà fait tes ${usage.dailyLimit} conversations aujourd’hui avec ce code. Reviens demain !`,
    });
    return;
  }

  const spendCheck = checkAndReserveDailySpend(0.01);
  if (!spendCheck.allowed) {
    res.status(429).json({
      error: 'Le plafond journalier de la bêta est atteint pour aujourd’hui. Reviens demain !',
    });
    return;
  }

  try {
    const conv = createConversationRecord({ inviteCode: code, level, scene });
    const sceneMeta = getSceneMeta(scene);
    const opening = await generateOpeningTurn({ scene, level });
    const openingAudio = await synthesizeForConversation(
      opening.turn.darija_arabe,
      sceneMeta.voiceId,
      false
    );

    conv.ephemeralHistory.push({ role: 'assistant', text: opening.turn.darija_latin });
    recordActualSpend(opening.costUsd);
    updateConversationProgress(conv.id, {
      turnsCount: 1,
      addCostUsd: opening.costUsd + openingAudio.estimatedCostUsd,
    });

    const updatedUsage = getCodeDailyUsage(code);
    res.json({
      conversationId: conv.id,
      scene,
      level,
      voiceId: sceneMeta.voiceId,
      openingTurn: opening.turn,
      openingAudio,
      maxTurns: MAX_CONVERSATION_TURNS,
      maxSeconds: MAX_CONVERSATION_SECONDS,
      isDemo: opening.isDemo || openingAudio.isDemo,
      remainingToday: updatedUsage.remainingToday,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur au démarrage de la conversation.';
    console.error('[conv start error]', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/conversations/:id/turn', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`conv_turn:${ip}`, 60, 60_000)) {
    res.status(429).json({ error: 'Trop de messages envoyés rapidement. Patiente un instant.' });
    return;
  }

  const conv = getConversationRecord(req.params.id);
  if (!conv) {
    res.status(404).json({ error: 'Conversation introuvable ou expirée.' });
    return;
  }
  if (conv.completed) {
    res.status(409).json({ error: 'Cette conversation est déjà terminée.' });
    return;
  }

  const parsed = TurnRequestSchema.safeParse(req.body);
  if (!parsed.success || (!parsed.data.audioBase64 && !parsed.data.demoText)) {
    res.status(400).json({ error: 'Enregistre ta voix (ou utilise un raccourci démo) pour répondre.' });
    return;
  }

  const startMs = performance.now();
  const elapsedSeconds = Math.max(0, Math.round((Date.now() - conv.startedAtMs) / 1000));
  const sceneMeta = getSceneMeta(conv.scene);

  try {
    let userTranscript = '';
    let sttCostUsd = 0;
    let usedDemoStt = false;

    if (parsed.data.audioBase64) {
      const wavBuffer = Buffer.from(parsed.data.audioBase64, 'base64');
      const inspection = inspectWavBuffer(wavBuffer, MAX_UTTERANCE_SECONDS);
      if (!inspection.valid || !inspection.durationSec) {
        res.status(400).json({ error: inspection.error || 'Audio WAV invalide.' });
        return;
      }

      const sttProvider: SttProviderId = getSttAdapter('azure').isConfigured() ? 'azure' : 'demo';
      const preEst = estimateSttCostUsd(sttProvider, inspection.durationSec);
      const spendCheck = checkAndReserveDailySpend(preEst);
      if (!spendCheck.allowed) {
        res.status(429).json({ error: 'Plafond de dépense journalier atteint.' });
        return;
      }

      const sttRes = await getSttAdapter(sttProvider).transcribe({
        wavBuffer,
        durationSec: inspection.durationSec,
        expectedHint: parsed.data.demoText || 'Réponse orale enregistrée (mode démo)',
      });
      userTranscript = sttRes.text;
      sttCostUsd = sttRes.estimatedCostUsd;
      usedDemoStt = sttRes.isDemo;
      recordActualSpend(sttCostUsd);
    } else {
      userTranscript = parsed.data.demoText ?? '';
      usedDemoStt = true;
    }

    const reachedTimeLimit = elapsedSeconds >= MAX_CONVERSATION_SECONDS;
    const nextTurnNumber = reachedTimeLimit ? MAX_CONVERSATION_TURNS : conv.turnsCount + 1;

    const reply = await generateReplyTurn({
      scene: conv.scene,
      level: conv.level,
      history: conv.ephemeralHistory,
      userTranscript,
      nextTurnNumber,
    });

    const aiAudio = await synthesizeForConversation(
      reply.turn.darija_arabe,
      sceneMeta.voiceId,
      false
    );

    recordActualSpend(reply.costUsd);

    const effectiveTurns = reply.askedRepeat ? conv.turnsCount : nextTurnNumber;
    const endedByLimit = reply.turn.fin || effectiveTurns >= MAX_CONVERSATION_TURNS || reachedTimeLimit;

    if (!reply.askedRepeat) {
      conv.ephemeralHistory.push({ role: 'user', text: userTranscript });
      conv.ephemeralHistory.push({ role: 'assistant', text: reply.turn.darija_latin });
    }

    updateConversationProgress(conv.id, {
      turnsCount: effectiveTurns,
      addCostUsd: sttCostUsd + reply.costUsd + aiAudio.estimatedCostUsd,
    });

    res.json({
      userTranscript,
      aiTurn: endedByLimit ? { ...reply.turn, fin: true } : reply.turn,
      aiAudio,
      turnsCount: effectiveTurns,
      maxTurns: MAX_CONVERSATION_TURNS,
      elapsedSeconds: Math.max(0, Math.round((Date.now() - conv.startedAtMs) / 1000)),
      endedByLimit,
      isDemo: usedDemoStt || reply.isDemo || aiAudio.isDemo,
      latencyMs: Math.round(performance.now() - startMs),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de l’échange vocal.';
    console.error('[conv turn error]', message);
    res.status(502).json({ error: message });
  }
});

app.post('/api/conversations/:id/tts', async (req, res) => {
  const conv = getConversationRecord(req.params.id);
  if (!conv) {
    res.status(404).json({ error: 'Conversation introuvable.' });
    return;
  }
  const parsed = ConversationTtsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Paramètres audio invalides.' });
    return;
  }
  try {
    const result = await synthesizeForConversation(
      parsed.data.textArabic,
      parsed.data.voiceId,
      parsed.data.slow
    );
    updateConversationProgress(conv.id, { addCostUsd: result.estimatedCostUsd });
    res.json({ result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Impossible de générer la voix.';
    res.status(502).json({ error: message });
  }
});

app.post('/api/conversations/:id/finish', async (req, res) => {
  const conv = getConversationRecord(req.params.id);
  if (!conv) {
    res.status(404).json({ error: 'Conversation introuvable.' });
    return;
  }
  const sceneMeta = getSceneMeta(conv.scene);
  const { summary, isDemo } = await generateConversationSummary({
    scene: conv.scene,
    level: conv.level,
    turnsCount: conv.turnsCount,
    history: conv.ephemeralHistory,
  });

  const updated = updateConversationProgress(conv.id, {
    completed: true,
    clearHistory: true,
  });

  res.json({
    conversationId: conv.id,
    durationSeconds: updated?.durationSeconds ?? conv.durationSeconds,
    turnsCount: updated?.turnsCount ?? conv.turnsCount,
    summary,
    voiceId: sceneMeta.voiceId,
    isDemo,
  });
});

app.post('/api/conversations/:id/feedback', (req, res) => {
  const parsed = FeedbackSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Vérifie ta note (1 à 5) et ton adresse email si renseignée.' });
    return;
  }
  const saved = saveFeedbackRecord({
    conversationId: req.params.id,
    rating: parsed.data.rating,
    frictionNote: parsed.data.frictionNote,
    wouldPay19Eur: parsed.data.wouldPay19Eur,
    optionalEmail: parsed.data.optionalEmail || undefined,
  });
  if (!saved) {
    res.status(404).json({ error: 'Conversation introuvable.' });
    return;
  }
  const paymentUrl = getValidatedPaymentUrl();
  res.json({
    saved: true,
    paymentUrl,
    waitlistOnly: !paymentUrl,
  });
});

app.delete('/api/privacy/data', (req, res) => {
  const parsed = DeletePrivacySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Indique ton code bêta pour effacer les données associées.' });
    return;
  }
  const result = deleteDataByInviteCode(parsed.data.code);
  res.json({ deleted: true, ...result });
});

// ============================================================================
// Routes protégées /admin
// ============================================================================

app.get('/api/admin/auth/status', (req, res) => {
  const auth = req.headers.authorization;
  const token = auth?.startsWith('Bearer ') ? auth.slice('Bearer '.length).trim() : '';
  const authenticated = token ? verifySessionToken(token, 'admin') : false;
  res.json({
    authenticated,
    passwordMode: getPasswordMode('admin'),
  });
});

app.post('/api/admin/auth/bootstrap', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`admin_bootstrap:${clientIp}`, 10, 60_000)) {
    res.status(429).json({ error: 'Trop de tentatives. Réessaie dans une minute.' });
    return;
  }
  const parsed = PasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Mot de passe requis.' });
    return;
  }
  const result = claimInitialPassword('admin', parsed.data.password);
  if (!result.ok) {
    res.status(409).json({ error: result.error });
    return;
  }
  const token = issueSessionToken('admin');
  res.json({ token, passwordMode: getPasswordMode('admin') });
});

app.post('/api/admin/auth/login', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`admin_login:${clientIp}`, 15, 60_000)) {
    res.status(429).json({ error: 'Trop de tentatives. Patiente une minute.' });
    return;
  }
  const parsed = PasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Saisis le mot de passe administrateur.' });
    return;
  }
  if (getPasswordMode('admin') === 'needs_setup') {
    res.status(409).json({ error: 'Définis d’abord le mot de passe initial administrateur.' });
    return;
  }
  if (!verifyScopePassword('admin', parsed.data.password)) {
    res.status(401).json({ error: 'Mot de passe incorrect.' });
    return;
  }
  const token = issueSessionToken('admin');
  res.json({ token, passwordMode: getPasswordMode('admin') });
});

app.get('/api/admin/stats', requireAdminAuth, (_req, res) => {
  res.json(getAdminStats());
});

// ============================================================================
// ÉTAPE 1 : Auth & Routes protégées du laboratoire /lab
// ============================================================================

app.get('/api/lab/auth/status', (req, res) => {
  const auth = req.headers.authorization;
  const token = auth?.startsWith('Bearer ') ? auth.slice('Bearer '.length).trim() : '';
  const authenticated = token ? verifySessionToken(token, 'lab') : false;
  res.json({
    authenticated,
    passwordMode: getLabPasswordMode(),
  });
});

app.post('/api/lab/auth/bootstrap', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`bootstrap:${clientIp}`, 10, 60_000)) {
    res.status(429).json({ error: 'Trop de tentatives. Réessaie dans une minute.' });
    return;
  }
  const parsed = PasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Mot de passe requis.' });
    return;
  }
  const result = claimInitialLabPassword(parsed.data.password);
  if (!result.ok) {
    res.status(409).json({ error: result.error });
    return;
  }
  const token = issueSessionToken('lab');
  res.json({ token, passwordMode: getLabPasswordMode() });
});

app.post('/api/lab/auth/login', (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`login:${clientIp}`, 15, 60_000)) {
    res.status(429).json({ error: 'Trop de tentatives. Patiente une minute.' });
    return;
  }
  const parsed = PasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Saisis le mot de passe du laboratoire.' });
    return;
  }
  if (getLabPasswordMode() === 'needs_setup') {
    res.status(409).json({ error: 'Définis d’abord le mot de passe initial du laboratoire.' });
    return;
  }
  if (!verifyLabPassword(parsed.data.password)) {
    res.status(401).json({ error: 'Mot de passe incorrect.' });
    return;
  }
  const token = issueSessionToken('lab');
  res.json({ token, passwordMode: getLabPasswordMode() });
});

app.get('/api/lab/config', requireLabAuth, (_req, res) => {
  const sttProviders = listSttAvailability();
  const ttsProviders = listTtsAvailability();
  const azureReady = sttProviders.some((p) => p.id === 'azure' && p.configured);
  const anyRealStt = sttProviders.some((p) => p.id !== 'demo' && p.configured);
  const anyRealTts = ttsProviders.some((p) => p.id !== 'demo' && p.configured);

  res.json({
    sttProviders,
    ttsProviders,
    llmConfigured: claudeLlmAdapter.isConfigured(),
    dailySpendUsd: getCurrentDailySpendUsd(),
    dailyCapUsd: getDailySpendCapUsd(),
    maxUtteranceSec: MAX_UTTERANCE_SECONDS,
    demoModeActive: !azureReady && (!anyRealStt || !anyRealTts),
  });
});

app.post('/api/lab/transcribe', requireLabAuth, async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`stt:${clientIp}`, 60, 60_000)) {
    res.status(429).json({ error: 'Limite de requêtes atteinte. Attends quelques secondes.' });
    return;
  }

  const parsed = TranscribeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Données audio ou fournisseur invalides.' });
    return;
  }

  const { audioBase64, provider, allowDemoFallback, expectedHint } = parsed.data;
  const wavBuffer = Buffer.from(audioBase64, 'base64');
  const inspection = inspectWavBuffer(wavBuffer, MAX_UTTERANCE_SECONDS);
  if (!inspection.valid || !inspection.durationSec) {
    res.status(400).json({ error: inspection.error || 'Fichier WAV invalide.' });
    return;
  }

  let targetProvider: SttProviderId = provider;
  const requestedAdapter = getSttAdapter(provider);

  if (!requestedAdapter.isConfigured()) {
    if (allowDemoFallback) {
      targetProvider = 'demo';
    } else {
      res.status(503).json({
        error: `Clé API manquante côté serveur pour ${requestedAdapter.label}.`,
      });
      return;
    }
  }

  const preEstimate = estimateSttCostUsd(targetProvider, inspection.durationSec);
  const spendCheck = checkAndReserveDailySpend(preEstimate);
  if (!spendCheck.allowed) {
    res.status(429).json({
      error: `Plafond de dépense journalier atteint (${spendCheck.spentUsd.toFixed(2)} $ / ${spendCheck.capUsd.toFixed(2)} $).`,
    });
    return;
  }

  try {
    const adapter = getSttAdapter(targetProvider);
    const result = await adapter.transcribe({
      wavBuffer,
      durationSec: inspection.durationSec,
      expectedHint: targetProvider === 'demo' ? expectedHint : undefined,
    });
    recordActualSpend(result.estimatedCostUsd);
    res.json({
      result,
      dailySpendUsd: getCurrentDailySpendUsd(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la transcription.';
    console.error('[STT error]', targetProvider, message);
    res.status(502).json({
      error: `Échec de la transcription (${targetProvider}) : ${message}`,
    });
  }
});

app.post('/api/lab/synthesize', requireLabAuth, async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`tts:${clientIp}`, 80, 60_000)) {
    res.status(429).json({ error: 'Limite de synthèse vocale atteinte. Attends quelques secondes.' });
    return;
  }

  const parsed = SynthesizeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Texte ou voix marocaine invalide.' });
    return;
  }

  const { textArabic, voiceId, provider, slow } = parsed.data;
  let targetProvider: TtsProviderId =
    provider === 'elevenlabs' || provider === 'azure' || provider === 'edge' || provider === 'gemini'
      ? provider
      : resolveBestRealTtsProvider();

  if (!getTtsAdapter(targetProvider).isConfigured()) {
    targetProvider = resolveBestRealTtsProvider();
  }

  const preEstimate = estimateTtsCostUsd(targetProvider, textArabic.length);
  const spendCheck = checkAndReserveDailySpend(preEstimate);
  if (!spendCheck.allowed) {
    res.status(429).json({
      error: `Plafond de dépense journalier atteint (${spendCheck.spentUsd.toFixed(2)} $ / ${spendCheck.capUsd.toFixed(2)} $).`,
    });
    return;
  }

  try {
    const result = await synthesizeCachedMoroccanTts(targetProvider, {
      textArabic,
      voiceId,
      slow,
    });
    if (!result.cached) {
      recordActualSpend(result.estimatedCostUsd);
    }
    res.json({
      result,
      dailySpendUsd: getCurrentDailySpendUsd(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Erreur lors de la synthèse vocale.';
    console.error('[TTS error]', targetProvider, message);
    res.status(502).json({
      error: `Échec de la voix (${targetProvider}) : ${message}`,
    });
  }
});

// ============================================================================
// Frontend Vite (dev) / Static dist (prod) + SPA fallback
// ============================================================================

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hder server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Hder server:', err);
  process.exit(1);
});
