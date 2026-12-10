import { useEffect, useState } from 'react';

export const SFX_ENABLED_STORAGE_KEY = 'darivox_sfx_enabled_v1';

let sfxAudioCtx: AudioContext | null = null;
const listeners = new Set<(enabled: boolean) => void>();

function readStoredSfxEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SFX_ENABLED_STORAGE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

let sfxEnabledState: boolean = readStoredSfxEnabled();

export function isSoundEffectsEnabled(): boolean {
  return sfxEnabledState;
}

export function setSoundEffectsEnabled(enabled: boolean): void {
  sfxEnabledState = enabled;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SFX_ENABLED_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // Ignore storage quota errors
    }
  }
  for (const listener of listeners) {
    listener(enabled);
  }
}

export function toggleSoundEffects(): boolean {
  const next = !sfxEnabledState;
  setSoundEffectsEnabled(next);
  if (next) {
    playTapSound();
  }
  return next;
}

export function useSoundEffectsEnabled(): [boolean, () => void] {
  const [enabled, setEnabled] = useState<boolean>(() => isSoundEffectsEnabled());

  useEffect(() => {
    const handler = (val: boolean) => setEnabled(val);
    listeners.add(handler);
    setEnabled(isSoundEffectsEnabled());
    return () => {
      listeners.delete(handler);
    };
  }, []);

  return [enabled, () => { toggleSoundEffects(); }];
}

/**
 * Calcule le gain d'XP d'une bonne réponse avec bonus de série (combo).
 */
export function computeComboXpGain(baseXp: number, combo: number): number {
  const safeBase = Math.max(1, Math.round(baseXp));
  const safeCombo = Math.max(1, Math.floor(combo));
  if (safeCombo >= 5) return safeBase + 15;
  if (safeCombo === 4) return safeBase + 10;
  if (safeCombo === 3) return safeBase + 7;
  if (safeCombo === 2) return safeBase + 3;
  return safeBase;
}

function getSfxContext(): AudioContext | null {
  if (typeof window === 'undefined' || !sfxEnabledState) return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  try {
    if (!sfxAudioCtx || sfxAudioCtx.state === 'closed') {
      sfxAudioCtx = new Ctor();
    }
    if (sfxAudioCtx.state === 'suspended') {
      void sfxAudioCtx.resume();
    }
    return sfxAudioCtx;
  } catch {
    return null;
  }
}

function scheduleTone(
  ctx: AudioContext,
  opts: {
    freq: number;
    endFreq?: number;
    type?: OscillatorType;
    startOffset: number;
    duration: number;
    gain: number;
    lowpassHz?: number;
  }
): void {
  const now = ctx.currentTime + opts.startOffset;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(opts.freq, now);
  if (opts.endFreq && opts.endFreq !== opts.freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), now + opts.duration);
  }

  // Enveloppe percussive propre (attaque rapide sans clic, extinction douce)
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(opts.gain, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

  if (opts.lowpassHz) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(opts.lowpassHz, now);
    osc.connect(filter);
    filter.connect(amp);
  } else {
    osc.connect(amp);
  }

  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + opts.duration + 0.02);
}

/**
 * "Ding !" lumineux et chaleureux pour une bonne réponse.
 * La hauteur monte légèrement à chaque bonne réponse d'affilée (combo).
 */
export function playCorrectSound(combo = 1): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  const semitoneShift = Math.min(5, Math.max(0, combo - 1));
  const pitchMul = Math.pow(2, semitoneShift / 12);

  // Accord ascendant type clochette / marimba (C5 -> G5 + harmonique brillante)
  scheduleTone(ctx, {
    freq: 587.33 * pitchMul, // D5
    type: 'sine',
    startOffset: 0,
    duration: 0.16,
    gain: 0.16,
  });
  scheduleTone(ctx, {
    freq: 880 * pitchMul, // A5
    type: 'sine',
    startOffset: 0.065,
    duration: 0.34,
    gain: 0.18,
  });
  // Harmonique cristalline discrète ("éclat")
  scheduleTone(ctx, {
    freq: 1760 * pitchMul, // A6
    type: 'triangle',
    startOffset: 0.075,
    duration: 0.22,
    gain: 0.045,
    lowpassHz: 4200,
  });
}

/**
 * Petit son doux et bienveillant pour une réponse incorrecte (jamais agressif).
 */
export function playWrongSound(): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  scheduleTone(ctx, {
    freq: 311.13, // Eb4
    endFreq: 293.66,
    type: 'triangle',
    startOffset: 0,
    duration: 0.14,
    gain: 0.14,
    lowpassHz: 750,
  });
  scheduleTone(ctx, {
    freq: 246.94, // B3
    endFreq: 220,
    type: 'triangle',
    startOffset: 0.11,
    duration: 0.22,
    gain: 0.13,
    lowpassHz: 680,
  });
}

/**
 * Clic tactile léger (bois / zellige) au choix d'une option ou d'une tuile.
 */
export function playTapSound(): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  scheduleTone(ctx, {
    freq: 520,
    endFreq: 740,
    type: 'sine',
    startOffset: 0,
    duration: 0.045,
    gain: 0.07,
  });
}

/**
 * Étincelle musicale ascendante quand deux tuiles s'associent dans un puzzle Match.
 */
export function playMatchPairSound(pairsCompleted = 1): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  const step = Math.min(4, Math.max(0, pairsCompleted - 1));
  const base = 523.25 * Math.pow(2, (step * 2) / 12); // Monte par tons entiers
  scheduleTone(ctx, {
    freq: base,
    type: 'sine',
    startOffset: 0,
    duration: 0.12,
    gain: 0.13,
  });
  scheduleTone(ctx, {
    freq: base * 1.5, // Quinte juste
    type: 'triangle',
    startOffset: 0.055,
    duration: 0.22,
    gain: 0.12,
    lowpassHz: 3600,
  });
}

/**
 * Arpège doré déclenché sur une série de 3, 5 ou 8 bonnes réponses d'affilée.
 */
export function playComboSound(combo: number): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  const boost = combo >= 5 ? 1.122 : 1; // +2 demi-tons à 5+
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((f, idx) => {
    scheduleTone(ctx, {
      freq: f * boost,
      type: idx === notes.length - 1 ? 'triangle' : 'sine',
      startOffset: idx * 0.06,
      duration: idx === notes.length - 1 ? 0.36 : 0.16,
      gain: idx === notes.length - 1 ? 0.15 : 0.11,
      lowpassHz: 4200,
    });
  });
}

/**
 * Fanfare joyeuse de fin de leçon ou de quiz réussi.
 */
export function playVictorySound(): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  // Mélodie festive ascendante + accord final chaleureux
  const melody: Array<{ freq: number; offset: number; dur: number; gain: number }> = [
    { freq: 523.25, offset: 0.0, dur: 0.14, gain: 0.13 }, // C5
    { freq: 659.25, offset: 0.09, dur: 0.14, gain: 0.14 }, // E5
    { freq: 783.99, offset: 0.18, dur: 0.16, gain: 0.15 }, // G5
    { freq: 1046.5, offset: 0.28, dur: 0.48, gain: 0.18 }, // C6
    { freq: 659.25, offset: 0.29, dur: 0.44, gain: 0.09 }, // E5 (harmonie)
    { freq: 783.99, offset: 0.30, dur: 0.44, gain: 0.09 }, // G5 (harmonie)
    { freq: 1567.98, offset: 0.33, dur: 0.32, gain: 0.05 }, // G6 (scintillement)
  ];

  for (const n of melody) {
    scheduleTone(ctx, {
      freq: n.freq,
      type: n.freq > 1200 ? 'triangle' : 'sine',
      startOffset: n.offset,
      duration: n.dur,
      gain: n.gain,
      lowpassHz: 4400,
    });
  }
}

/**
 * Scintillement bref lorsqu'un mot est enregistré ou marqué comme maîtrisé.
 */
export function playWordMasteredSound(): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  scheduleTone(ctx, {
    freq: 783.99, // G5
    type: 'sine',
    startOffset: 0,
    duration: 0.12,
    gain: 0.12,
  });
  scheduleTone(ctx, {
    freq: 1174.66, // D6
    type: 'triangle',
    startOffset: 0.055,
    duration: 0.24,
    gain: 0.11,
    lowpassHz: 3800,
  });
}

/**
 * Clic discret de navigation entre onglets.
 */
export function playNavTickSound(): void {
  const ctx = getSfxContext();
  if (!ctx) return;

  scheduleTone(ctx, {
    freq: 440,
    endFreq: 520,
    type: 'sine',
    startOffset: 0,
    duration: 0.028,
    gain: 0.035,
  });
}
