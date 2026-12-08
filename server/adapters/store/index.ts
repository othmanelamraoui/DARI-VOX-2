import crypto from 'node:crypto';
import { DAILY_CONVERSATIONS_PER_CODE } from '../../../src/shared/scenes.ts';
import type {
  AdminSessionItem,
  AdminStatsResponse,
  PayIntent,
  SceneId,
  UserLevel,
} from '../../../src/shared/types.ts';
import { getCurrentDailySpendUsd, getDailySpendCapUsd } from '../../lib/security.ts';

export interface StoredConversation {
  id: string;
  inviteCode: string;
  level: UserLevel;
  scene: SceneId;
  startedAt: string;
  startedAtMs: number;
  dayKey: string;
  durationSeconds: number;
  turnsCount: number;
  estimatedCostUsd: number;
  completed: boolean;
  // Historique éphémère uniquement en mémoire pendant la conversation active, vidé à la fin
  ephemeralHistory: Array<{ role: 'user' | 'assistant'; text: string }>;
}

export interface StoredFeedback {
  conversationId: string;
  inviteCode: string;
  rating: number;
  frictionNote: string | null;
  wouldPay19Eur: PayIntent;
  optionalEmail: string | null;
  createdAt: string;
}

const DEFAULT_BETA_CODES = ['HDER-BETA-01', 'FAMILLE', 'MAROC2026', 'DEMO'];

function getAllowedCodes(): Set<string> {
  const fromEnv = process.env.BETA_INVITE_CODES?.trim();
  const list = fromEnv
    ? fromEnv
        .split(',')
        .map((c) => c.trim().toUpperCase())
        .filter(Boolean)
    : DEFAULT_BETA_CODES;
  return new Set(list);
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

// Stockage mémoire côté serveur (zéro audio conservé).
// Si SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY sont ajoutés plus tard, les écritures
// sont aussi prêtes à être synchronisées vers les tables définies dans 001_initial_schema.sql.
const conversations = new Map<string, StoredConversation>();
const feedbacks = new Map<string, StoredFeedback>();

export function normalizeInviteCode(code: string): string {
  return code.trim().toUpperCase();
}

export function isValidInviteCode(rawCode: string): boolean {
  const code = normalizeInviteCode(rawCode);
  return getAllowedCodes().has(code);
}

export function getCodeDailyUsage(rawCode: string): {
  code: string;
  usedToday: number;
  dailyLimit: number;
  remainingToday: number;
} {
  const code = normalizeInviteCode(rawCode);
  const today = todayKey();
  let usedToday = 0;
  for (const conv of conversations.values()) {
    if (conv.inviteCode === code && conv.dayKey === today) {
      usedToday += 1;
    }
  }
  const dailyLimit = DAILY_CONVERSATIONS_PER_CODE;
  return {
    code,
    usedToday,
    dailyLimit,
    remainingToday: Math.max(0, dailyLimit - usedToday),
  };
}

export function createConversationRecord(input: {
  inviteCode: string;
  level: UserLevel;
  scene: SceneId;
}): StoredConversation {
  const now = Date.now();
  const record: StoredConversation = {
    id: crypto.randomUUID(),
    inviteCode: normalizeInviteCode(input.inviteCode),
    level: input.level,
    scene: input.scene,
    startedAt: new Date(now).toISOString(),
    startedAtMs: now,
    dayKey: todayKey(),
    durationSeconds: 0,
    turnsCount: 0,
    estimatedCostUsd: 0,
    completed: false,
    ephemeralHistory: [],
  };
  conversations.set(record.id, record);
  return record;
}

export function getConversationRecord(id: string): StoredConversation | undefined {
  return conversations.get(id);
}

export function updateConversationProgress(
  id: string,
  patch: {
    turnsCount?: number;
    addCostUsd?: number;
    completed?: boolean;
    clearHistory?: boolean;
  }
): StoredConversation | undefined {
  const conv = conversations.get(id);
  if (!conv) return undefined;

  conv.durationSeconds = Math.max(0, Math.round((Date.now() - conv.startedAtMs) / 1000));
  if (typeof patch.turnsCount === 'number') {
    conv.turnsCount = patch.turnsCount;
  }
  if (typeof patch.addCostUsd === 'number' && Number.isFinite(patch.addCostUsd)) {
    conv.estimatedCostUsd = Number((conv.estimatedCostUsd + patch.addCostUsd).toFixed(6));
  }
  if (patch.completed) {
    conv.completed = true;
  }
  if (patch.clearHistory) {
    conv.ephemeralHistory = [];
  }
  return conv;
}

export function saveFeedbackRecord(input: {
  conversationId: string;
  rating: number;
  frictionNote?: string;
  wouldPay19Eur: PayIntent;
  optionalEmail?: string;
}): StoredFeedback | null {
  const conv = conversations.get(input.conversationId);
  if (!conv) return null;

  const entry: StoredFeedback = {
    conversationId: conv.id,
    inviteCode: conv.inviteCode,
    rating: input.rating,
    frictionNote: input.frictionNote?.trim() ? input.frictionNote.trim().slice(0, 600) : null,
    wouldPay19Eur: input.wouldPay19Eur,
    optionalEmail: input.optionalEmail?.trim() ? input.optionalEmail.trim().slice(0, 160) : null,
    createdAt: new Date().toISOString(),
  };
  feedbacks.set(conv.id, entry);
  return entry;
}

export function deleteDataByInviteCode(rawCode: string): { deletedConversations: number } {
  const code = normalizeInviteCode(rawCode);
  let deleted = 0;
  for (const [id, conv] of conversations.entries()) {
    if (conv.inviteCode === code) {
      conversations.delete(id);
      feedbacks.delete(id);
      deleted += 1;
    }
  }
  return { deletedConversations: deleted };
}

export function getAdminStats(): AdminStatsResponse {
  const all = Array.from(conversations.values()).sort((a, b) => b.startedAtMs - a.startedAtMs);
  const totalStarted = all.length;
  const totalCompleted = all.filter((c) => c.completed).length;
  const completionRatePct =
    totalStarted > 0 ? Math.round((totalCompleted / totalStarted) * 100) : 0;

  const allFeedback = Array.from(feedbacks.values());
  const totalFeedback = allFeedback.length;
  const averageRating =
    totalFeedback > 0
      ? Number(
          (allFeedback.reduce((sum, f) => sum + f.rating, 0) / totalFeedback).toFixed(2)
        )
      : null;

  const payYesCount = allFeedback.filter((f) => f.wouldPay19Eur === 'oui').length;
  const payMaybeCount = allFeedback.filter((f) => f.wouldPay19Eur === 'peut_etre').length;
  const payNoCount = allFeedback.filter((f) => f.wouldPay19Eur === 'non').length;
  const payYesPct = totalFeedback > 0 ? Math.round((payYesCount / totalFeedback) * 100) : 0;

  const totalCost = all.reduce((sum, c) => sum + c.estimatedCostUsd, 0);
  const averageCostPerConversationUsd =
    totalStarted > 0 ? Number((totalCost / totalStarted).toFixed(5)) : 0;

  const recentSessions: AdminSessionItem[] = all.slice(0, 30).map((c) => {
    const fb = feedbacks.get(c.id);
    return {
      id: c.id,
      inviteCode: c.inviteCode,
      level: c.level,
      scene: c.scene,
      startedAt: c.startedAt,
      durationSeconds: c.durationSeconds,
      turnsCount: c.turnsCount,
      estimatedCostUsd: c.estimatedCostUsd,
      completed: c.completed,
      rating: fb?.rating ?? null,
      wouldPay19Eur: fb?.wouldPay19Eur ?? null,
      frictionNote: fb?.frictionNote ?? null,
      hasEmail: Boolean(fb?.optionalEmail),
    };
  });

  const supabaseConfigured = Boolean(
    process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );

  return {
    totalStarted,
    totalCompleted,
    completionRatePct,
    averageRating,
    totalFeedback,
    payYesCount,
    payMaybeCount,
    payNoCount,
    payYesPct,
    averageCostPerConversationUsd,
    dailySpendUsd: getCurrentDailySpendUsd(),
    dailyCapUsd: getDailySpendCapUsd(),
    storageMode: supabaseConfigured ? 'supabase' : 'memory',
    recentSessions,
  };
}
