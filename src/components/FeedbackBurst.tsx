import React, { useEffect, useState } from 'react';
import { Flame, Volume2, VolumeX } from 'lucide-react';
import type { SpokenLanguage } from '../shared/learningPath.ts';
import { useSoundEffectsEnabled } from '../lib/soundEffects.ts';

interface CorrectBurstOverlayProps {
  /** Incrémenter à chaque bonne réponse pour rejouer l'éclat lumineux. */
  burstKey: number;
  xpGained?: number;
  combo?: number;
  lang?: SpokenLanguage;
}

const SPARK_VECTORS: Array<{ dx: number; dy: number; color: string; delayMs: number; size: number }> = [
  { dx: 0, dy: -82, color: '#F2A900', delayMs: 0, size: 10 },
  { dx: 58, dy: -58, color: '#009966', delayMs: 25, size: 9 },
  { dx: 84, dy: 0, color: '#F2A900', delayMs: 40, size: 10 },
  { dx: 56, dy: 56, color: '#1E60D5', delayMs: 30, size: 8 },
  { dx: 0, dy: 74, color: '#009966', delayMs: 50, size: 9 },
  { dx: -56, dy: 56, color: '#E05A33', delayMs: 30, size: 8 },
  { dx: -84, dy: 0, color: '#F2A900', delayMs: 40, size: 10 },
  { dx: -58, dy: -58, color: '#009966', delayMs: 25, size: 9 },
  { dx: 30, dy: -76, color: '#4AE0A8', delayMs: 55, size: 7 },
  { dx: -30, dy: -76, color: '#FFD25A', delayMs: 55, size: 7 },
];

const COMBO_WORD: Record<SpokenLanguage, string> = {
  fr: 'Série',
  en: 'Streak',
  es: 'Racha',
  it: 'Serie',
  de: 'Serie',
  nl: 'Reeks',
};

/**
 * Éclat lumineux zellige + particules + gain d'XP flottant lorsqu'une réponse est correcte.
 */
export function CorrectBurstOverlay({
  burstKey,
  xpGained = 15,
  combo = 1,
  lang = 'fr',
}: CorrectBurstOverlayProps) {
  const [visibleKey, setVisibleKey] = useState<number>(0);

  useEffect(() => {
    if (burstKey <= 0) return;
    setVisibleKey(burstKey);
    const timer = window.setTimeout(() => {
      setVisibleKey((curr) => (curr === burstKey ? 0 : curr));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  if (visibleKey === 0) return null;

  return (
    <div
      key={visibleKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[24%] z-40 flex items-center justify-center overflow-visible"
    >
      <div className="relative flex items-center justify-center">
        {/* Halo radial émeraude & safran */}
        <span className="darivox-burst-ring absolute w-28 h-28 rounded-full border-4 border-[#009966]/70" />
        <span
          className="darivox-burst-ring absolute w-20 h-20 rounded-full border-4 border-[#F2A900]/80"
          style={{ animationDelay: '60ms' }}
        />

        {/* Étoile zellige marocaine à 8 pointes au centre */}
        <svg
          viewBox="0 0 80 80"
          className="darivox-burst-star w-24 h-24 drop-shadow-sm"
        >
          <polygon
            points="40,4 48,24 68,12 56,32 76,40 56,48 68,68 48,56 40,76 32,56 12,68 24,48 4,40 24,32 12,12 32,24"
            fill="#F2A900"
            fillOpacity="0.28"
            stroke="#009966"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Éclats géométriques rayonnants */}
        {SPARK_VECTORS.map((spark, idx) => (
          <span
            key={idx}
            className="darivox-spark absolute rounded-[3px]"
            style={
              {
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                backgroundColor: spark.color,
                animationDelay: `${spark.delayMs}ms`,
                '--spark-dx': `${spark.dx}px`,
                '--spark-dy': `${spark.dy}px`,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Gain de Dirhams + combo flottant vers le haut */}
        <div className="darivox-xp-float absolute flex flex-col items-center gap-0.5 whitespace-nowrap select-none">
          <span className="font-display text-2xl sm:text-3xl font-bold text-[#006E49] dark:text-[#4AE0A8] drop-shadow-[0_2px_6px_rgba(255,255,255,0.92)] dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] tabular-nums">
            +{xpGained} DH
          </span>
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 font-display text-sm font-bold text-[#C28200] dark:text-[#F6C445] drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)] dark:drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              <Flame className="w-4 h-4 fill-current text-[#E05A33]" />
              {COMBO_WORD[lang]} ×{combo}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

interface CelebrationConfettiProps {
  active: boolean;
}

const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => {
  const palette = ['#009966', '#F2A900', '#1E60D5', '#E05A33', '#4AE0A8', '#F6C445'];
  const leftPct = 4 + ((i * 37) % 92);
  const driftPx = ((i % 7) - 3) * 28;
  const delayMs = (i % 9) * 95;
  const durationMs = 1750 + (i % 5) * 240;
  const size = 8 + (i % 4) * 3;
  const isDiamond = i % 2 === 0;
  return {
    id: i,
    color: palette[i % palette.length],
    leftPct,
    driftPx,
    delayMs,
    durationMs,
    size,
    isDiamond,
  };
});

/**
 * Pluie festive légère de confettis aux couleurs du zellige marocain pour la fin d'une leçon / quiz.
 */
export function CelebrationConfetti({ active }: CelebrationConfettiProps) {
  const [shown, setShown] = useState(active);

  useEffect(() => {
    if (!active) {
      setShown(false);
      return;
    }
    setShown(true);
    const timer = window.setTimeout(() => setShown(false), 3100);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!shown) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {CONFETTI_PIECES.map((piece) => (
        <span
          key={piece.id}
          className="darivox-confetti absolute top-[-18px]"
          style={
            {
              left: `${piece.leftPct}%`,
              width: `${piece.size}px`,
              height: `${piece.isDiamond ? piece.size : Math.round(piece.size * 0.55)}px`,
              backgroundColor: piece.color,
              borderRadius: piece.isDiamond ? '2px' : '3px',
              animationDelay: `${piece.delayMs}ms`,
              animationDuration: `${piece.durationMs}ms`,
              '--confetti-drift': `${piece.driftPx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

interface ComboIndicatorProps {
  combo: number;
  lang: SpokenLanguage;
}

/**
 * Indicateur de série de bonnes réponses (sans pilule statique, typographie vibrante + flamme).
 */
export function ComboIndicator({ combo, lang }: ComboIndicatorProps) {
  if (combo < 2) return null;

  return (
    <span
      key={combo}
      className="darivox-combo-pop inline-flex items-center gap-1 font-display text-xs sm:text-sm font-bold text-[#C28200] dark:text-[#F6C445] tabular-nums whitespace-nowrap"
    >
      <Flame className="w-4 h-4 text-[#E05A33] fill-current shrink-0" />
      <span>
        ×{combo} {COMBO_WORD[lang]}
      </span>
    </span>
  );
}

const SFX_LABELS: Record<SpokenLanguage, { on: string; off: string; aria: string }> = {
  fr: { on: 'Effets sonores', off: 'Effets coupés', aria: 'Activer ou couper les effets sonores' },
  en: { on: 'Sound FX on', off: 'Sound FX off', aria: 'Toggle sound effects' },
  es: { on: 'Sonidos act.', off: 'Sonidos off', aria: 'Activar o desactivar efectos de sonido' },
  it: { on: 'Effetti audio', off: 'Effetti off', aria: 'Attiva o disattiva effetti sonori' },
  de: { on: 'Soundeffekte', off: 'Effekte aus', aria: 'Soundeffekte ein- oder ausschalten' },
  nl: { on: 'Geluidseffecten', off: 'Effecten uit', aria: 'Geluidseffecten aan of uit zetten' },
};

interface SfxToggleButtonProps {
  lang: SpokenLanguage;
  compact?: boolean;
}

/**
 * Bouton fonctionnel permettant d'activer / couper les sons d'interaction (ding, confettis, clics).
 */
export function SfxToggleButton({ lang, compact = false }: SfxToggleButtonProps) {
  const [enabled, toggle] = useSoundEffectsEnabled();
  const labels = SFX_LABELS[lang];

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={labels.aria}
        aria-pressed={enabled}
        title={enabled ? labels.on : labels.off}
        className={`min-w-[38px] min-h-[38px] px-2 rounded-xl border-2 flex items-center justify-center transition-colors cursor-pointer ${
          enabled
            ? 'border-[#B7E6D3] dark:border-[#1E5B45] bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] hover:bg-[#D7F0E4] dark:hover:bg-[#164234]'
            : 'border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#18202A] text-[#6E6A63] dark:text-[#94A3B8] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2835]'
        }`}
      >
        {enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={labels.aria}
      aria-pressed={enabled}
      className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#18202A] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2835] flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
    >
      <span className="flex items-center gap-2.5 min-w-0">
        {enabled ? (
          <Volume2 className="w-4 h-4 text-[#009966] dark:text-[#4AE0A8] shrink-0" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#6E6A63] dark:text-[#94A3B8] shrink-0" />
        )}
        <span className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
          {enabled ? labels.on : labels.off}
        </span>
      </span>
      <span
        className={`text-xs font-extrabold tabular-nums ${
          enabled ? 'text-[#006E49] dark:text-[#4AE0A8]' : 'text-[#6E6A63] dark:text-[#94A3B8]'
        }`}
      >
        {enabled ? 'ON' : 'OFF'}
      </span>
    </button>
  );
}
