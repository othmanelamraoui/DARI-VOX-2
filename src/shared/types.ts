import { z } from 'zod';

export type SttProviderId = 'azure' | 'gemini' | 'openai' | 'demo';
export type TtsProviderId = 'fasihtts' | 'othmane' | 'elevenlabs' | 'azure' | 'edge' | 'gemini' | 'google' | 'demo';
export type MoroccanVoiceId =
  | 'fasihtts-sami'
  | 'othmane-official'
  | 'ar-MA-JamalNeural'
  | 'ar-MA-MounaNeural'
  | 'gemini-asad'
  | 'gemini-salma'
  | 'elevenlabs-rachel';
export type TtsLanguage = 'ar-MA' | 'fr' | 'en' | 'es' | 'it' | 'de' | 'nl';
export type PhraseTier = 'Simple' | 'Quotidien' | 'Souk & famille' | 'Darija + français';
export type VerdictValue = 'compris' | 'rate' | null;

export type UserLevel = 'debutant' | 'comprend_ne_parle_pas' | 'debrouille';
export type SceneId = 'grand_mere' | 'souk' | 'belle_mere';
export type PayIntent = 'oui' | 'non' | 'peut_etre';

export interface LabPhrase {
  id: number;
  tier: PhraseTier;
  darijaLatin: string;
  darijaArabic: string;
  francais: string;
}

export interface SttResult {
  providerId: SttProviderId;
  providerLabel: string;
  text: string;
  confidence?: number;
  latencyMs: number;
  audioDurationSec: number;
  estimatedCostUsd: number;
  isDemo: boolean;
  note?: string;
}

export interface TtsResult {
  providerId: TtsProviderId;
  providerLabel: string;
  model?: string;
  voiceId: MoroccanVoiceId;
  voiceLabel: string;
  sentText?: string;
  audioBase64: string | null;
  mimeType: string;
  latencyMs: number;
  characterCount: number;
  estimatedCostUsd: number;
  isDemo: boolean;
  cached?: boolean;
  note?: string;
}

export interface ProviderAvailability {
  id: string;
  label: string;
  configured: boolean;
  modelOrLocale: string;
}

export interface LabConfigResponse {
  sttProviders: ProviderAvailability[];
  ttsProviders: ProviderAvailability[];
  llmConfigured: boolean;
  dailySpendUsd: number;
  dailyCapUsd: number;
  maxUtteranceSec: number;
  demoModeActive: boolean;
}

export interface LabAuthStatus {
  authenticated: boolean;
  passwordMode: 'env' | 'claimed' | 'needs_setup';
}

export const AiHelpOptionSchema = z.object({
  darija_latin: z.string().min(1).max(240),
  francais: z.string().min(1).max(240),
});

export const AiTurnResponseSchema = z.object({
  darija_arabe: z.string().min(1).max(600),
  darija_latin: z.string().min(1).max(600),
  francais: z.string().min(1).max(600),
  aides: z.array(AiHelpOptionSchema).min(0).max(3),
  fin: z.boolean(),
});

export type AiTurnResponse = z.infer<typeof AiTurnResponseSchema>;

export const SummaryCorrectionSchema = z.object({
  dit: z.string().max(240).optional(),
  mieux_latin: z.string().min(1).max(240),
  mieux_francais: z.string().min(1).max(240),
  explication: z.string().min(1).max(320),
});

export const SummaryTakeawaySchema = z.object({
  darija_arabe: z.string().min(1).max(240),
  darija_latin: z.string().min(1).max(240),
  francais: z.string().min(1).max(240),
});

export const ConversationSummarySchema = z.object({
  point_reussi: z.string().min(1).max(360),
  corrections: z.array(SummaryCorrectionSchema).max(2),
  phrases_a_retenir: z.array(SummaryTakeawaySchema).length(3),
});

export type ConversationSummary = z.infer<typeof ConversationSummarySchema>;

export interface BetaVerifyResponse {
  valid: boolean;
  code: string;
  usedToday: number;
  dailyLimit: number;
  remainingToday: number;
  demoMode: boolean;
}

export interface StartConversationResponse {
  conversationId: string;
  scene: SceneId;
  level: UserLevel;
  voiceId: MoroccanVoiceId;
  openingTurn: AiTurnResponse;
  openingAudio: TtsResult | null;
  maxTurns: number;
  maxSeconds: number;
  isDemo: boolean;
  remainingToday: number;
}

export interface ConversationTurnResponse {
  userTranscript: string;
  aiTurn: AiTurnResponse;
  aiAudio: TtsResult | null;
  turnsCount: number;
  maxTurns: number;
  elapsedSeconds: number;
  endedByLimit: boolean;
  isDemo: boolean;
  latencyMs: number;
}

export interface FinishConversationResponse {
  conversationId: string;
  durationSeconds: number;
  turnsCount: number;
  summary: ConversationSummary;
  voiceId: MoroccanVoiceId;
  isDemo: boolean;
}

export interface FeedbackSubmitResponse {
  saved: boolean;
  paymentUrl: string | null;
  waitlistOnly: boolean;
}

export interface AdminSessionItem {
  id: string;
  inviteCode: string;
  level: UserLevel;
  scene: SceneId;
  startedAt: string;
  durationSeconds: number;
  turnsCount: number;
  estimatedCostUsd: number;
  completed: boolean;
  rating: number | null;
  wouldPay19Eur: PayIntent | null;
  frictionNote: string | null;
  hasEmail: boolean;
}

export interface AdminStatsResponse {
  totalStarted: number;
  totalCompleted: number;
  completionRatePct: number;
  averageRating: number | null;
  totalFeedback: number;
  payYesCount: number;
  payMaybeCount: number;
  payNoCount: number;
  payYesPct: number;
  averageCostPerConversationUsd: number;
  dailySpendUsd: number;
  dailyCapUsd: number;
  storageMode: 'supabase' | 'memory';
  recentSessions: AdminSessionItem[];
}
