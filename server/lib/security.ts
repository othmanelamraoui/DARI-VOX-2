import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 heures

type ProtectedScope = 'lab' | 'admin';

const claimedHashes: Record<ProtectedScope, { salt: string; derivedKeyHex: string } | null> = {
  lab: null,
  admin: null,
};

function getEnvPassword(scope: ProtectedScope): string | undefined {
  const val = scope === 'lab' ? process.env.LAB_PASSWORD : process.env.ADMIN_PASSWORD;
  return val?.trim() || undefined;
}

function hashPassword(password: string, salt: string): Buffer {
  return crypto.scryptSync(password, salt, 64);
}

export function getPasswordMode(scope: ProtectedScope): 'env' | 'claimed' | 'needs_setup' {
  if (getEnvPassword(scope)) return 'env';
  if (claimedHashes[scope]) return 'claimed';
  return 'needs_setup';
}

export function getLabPasswordMode(): 'env' | 'claimed' | 'needs_setup' {
  return getPasswordMode('lab');
}

export function claimInitialPassword(
  scope: ProtectedScope,
  password: string
): { ok: true } | { ok: false; error: string } {
  if (getPasswordMode(scope) !== 'needs_setup') {
    return { ok: false, error: 'Le mot de passe est déjà configuré.' };
  }
  const trimmed = password.trim();
  if (trimmed.length < 6 || trimmed.length > 128) {
    return { ok: false, error: 'Choisis un mot de passe entre 6 et 128 caractères.' };
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = hashPassword(trimmed, salt);
  claimedHashes[scope] = { salt, derivedKeyHex: derivedKey.toString('hex') };
  return { ok: true };
}

export function claimInitialLabPassword(password: string) {
  return claimInitialPassword('lab', password);
}

export function verifyScopePassword(scope: ProtectedScope, candidate: string): boolean {
  const envPass = getEnvPassword(scope);
  if (envPass) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const saved = claimedHashes[scope];
  if (!saved) return false;
  const expected = Buffer.from(saved.derivedKeyHex, 'hex');
  const actual = hashPassword(candidate, saved.salt);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function verifyLabPassword(candidate: string): boolean {
  return verifyScopePassword('lab', candidate);
}

export function issueSessionToken(scope: ProtectedScope): string {
  const payload = Buffer.from(
    JSON.stringify({
      scope,
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string, expectedScope: ProtectedScope): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      scope?: string;
      exp?: number;
    };
    if (decoded.scope !== expectedScope) return false;
    if (typeof decoded.exp !== 'number' || decoded.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

function createScopeAuthMiddleware(scope: ProtectedScope) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      res.status(401).json({
        error:
          scope === 'lab'
            ? 'Accès protégé. Connecte-toi avec le mot de passe du laboratoire.'
            : 'Accès protégé. Connecte-toi avec le mot de passe administrateur.',
      });
      return;
    }
    const token = auth.slice('Bearer '.length).trim();
    if (!verifySessionToken(token, scope)) {
      res.status(401).json({ error: 'Session expirée ou invalide. Reconnecte-toi.' });
      return;
    }
    next();
  };
}

export const requireLabAuth = createScopeAuthMiddleware('lab');
export const requireAdminAuth = createScopeAuthMiddleware('admin');

// ============================================================================
// Validation sûre de PAYMENT_URL (HTTPS uniquement)
// ============================================================================

export function getValidatedPaymentUrl(): string | null {
  const raw = process.env.PAYMENT_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

// ============================================================================
// Protection contre les abus : plafond de dépense journalier global & rate limit
// ============================================================================

interface DailySpendTracker {
  dateKey: string;
  spentUsd: number;
}

let dailySpend: DailySpendTracker = {
  dateKey: new Date().toISOString().slice(0, 10),
  spentUsd: 0,
};

export function getDailySpendCapUsd(): number {
  const parsed = Number(process.env.DAILY_SPEND_CAP_USD);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 5.0;
}

function rolloverDailySpendIfNeeded(): void {
  const today = new Date().toISOString().slice(0, 10);
  if (dailySpend.dateKey !== today) {
    dailySpend = { dateKey: today, spentUsd: 0 };
  }
}

export function getCurrentDailySpendUsd(): number {
  rolloverDailySpendIfNeeded();
  return Number(dailySpend.spentUsd.toFixed(6));
}

export function checkAndReserveDailySpend(estimatedCostUsd: number): {
  allowed: boolean;
  spentUsd: number;
  capUsd: number;
} {
  rolloverDailySpendIfNeeded();
  const capUsd = getDailySpendCapUsd();
  if (dailySpend.spentUsd + estimatedCostUsd > capUsd) {
    return { allowed: false, spentUsd: dailySpend.spentUsd, capUsd };
  }
  return { allowed: true, spentUsd: dailySpend.spentUsd, capUsd };
}

export function recordActualSpend(costUsd: number): void {
  rolloverDailySpendIfNeeded();
  if (Number.isFinite(costUsd) && costUsd > 0) {
    dailySpend.spentUsd += costUsd;
  }
}

const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(key) ?? [];
  const active = prev.filter((ts) => now - ts < windowMs);
  if (active.length >= maxRequests) {
    rateBuckets.set(key, active);
    return false;
  }
  active.push(now);
  rateBuckets.set(key, active);
  return true;
}

// ============================================================================
// Validation WAV 16 kHz mono & échappement SSML sécurisé
// ============================================================================

export function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface WavInspection {
  valid: boolean;
  sampleRate?: number;
  channels?: number;
  bitsPerSample?: number;
  durationSec?: number;
  error?: string;
}

export function inspectWavBuffer(buf: Buffer, maxSeconds = 20): WavInspection {
  if (buf.length < 44) {
    return { valid: false, error: 'Fichier audio WAV trop court ou corrompu.' };
  }
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    return { valid: false, error: 'Format audio invalide : WAV PCM requis.' };
  }
  const channels = buf.readUInt16LE(22);
  const sampleRate = buf.readUInt32LE(24);
  const byteRate = buf.readUInt32LE(28);
  const bitsPerSample = buf.readUInt16LE(34);
  if (byteRate <= 0 || channels <= 0 || sampleRate <= 0) {
    return { valid: false, error: 'En-tête WAV invalide.' };
  }
  const dataSize = Math.max(0, buf.length - 44);
  const durationSec = dataSize / byteRate;
  if (durationSec < 0.15) {
    return { valid: false, error: 'Enregistrement trop court. Parle au moins une seconde.' };
  }
  if (durationSec > maxSeconds + 1.5) {
    return {
      valid: false,
      error: `Prise de parole trop longue (${durationSec.toFixed(1)} s). La limite est de ${maxSeconds} secondes.`,
    };
  }
  return {
    valid: true,
    sampleRate,
    channels,
    bitsPerSample,
    durationSec: Number(durationSec.toFixed(2)),
  };
}
