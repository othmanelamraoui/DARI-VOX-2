import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme.ts';
import type { SpokenLanguage } from '../shared/learningPath.ts';

export const ATLAS_LION_ASSETS = {
  welcome: '/assets/aistudio/Design_sans_titre__3__c1c7ba24.png',
  celebrate: '/assets/aistudio/Design_sans_titre__3__c1c7ba24.png',
  encourage: '/assets/aistudio/Design_sans_titre__3__c1c7ba24.png',
} as const;

export const HDER_LOGO_ASSET = '/assets/aistudio/Design_sans_titre__5__ce1a89b0.png';

export type MascotMood = keyof typeof ATLAS_LION_ASSETS;

export type MoroccanEmblemId =
  | 'teapot'
  | 'babouche'
  | 'djellaba'
  | 'mosque'
  | 'desert'
  | 'atlas'
  | 'lantern';

const THEME_LABELS: Record<SpokenLanguage, { light: string; dark: string; toggleAria: string }> = {
  fr: { light: 'Mode clair', dark: 'Mode sombre', toggleAria: 'Basculer entre mode clair et mode sombre' },
  en: { light: 'Light mode', dark: 'Dark mode', toggleAria: 'Switch between light and dark mode' },
  es: { light: 'Modo claro', dark: 'Modo oscuro', toggleAria: 'Cambiar entre modo claro y oscuro' },
  it: { light: 'Modalità chiara', dark: 'Modalità scura', toggleAria: 'Cambia tra modalità chiara e scura' },
  de: { light: 'Heller Modus', dark: 'Dunkler Modus', toggleAria: 'Zwischen hellem und dunklem Modus wechseln' },
  nl: { light: 'Lichte modus', dark: 'Donkere modus', toggleAria: 'Wissel tussen lichte en donkere modus' },
};

/**
 * Bouton tactile pour basculer entre Mode Clair (Ivoire de Fès) et Mode Sombre (Nuit de Marrakech).
 */
export function ThemeSwitchButton({
  lang = 'fr',
  compact = false,
  className = '',
}: {
  lang?: SpokenLanguage;
  compact?: boolean;
  className?: string;
}) {
  const { isDark, toggleTheme } = useTheme();
  const labels = THEME_LABELS[lang] ?? THEME_LABELS.fr;

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={labels.toggleAria}
        title={isDark ? labels.light : labels.dark}
        className={`min-h-[38px] min-w-[38px] px-2 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#18202A] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2835] text-[#2B2926] dark:text-[#F6C445] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${className}`}
      >
        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#1E60D5]" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={labels.toggleAria}
      className={`w-full min-h-[42px] px-3 py-1.5 rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#18202A] hover:bg-[#F3ECE0] dark:hover:bg-[#1E2835] flex items-center justify-between gap-2 transition-colors cursor-pointer ${className}`}
    >
      <span className="flex items-center gap-2 text-xs font-bold text-[#2B2926] dark:text-[#F3F1EC] whitespace-nowrap">
        {isDark ? (
          <Moon className="w-4 h-4 text-[#F6C445] shrink-0" />
        ) : (
          <Sun className="w-4 h-4 text-[#E05A33] shrink-0" />
        )}
        <span>{isDark ? labels.dark : labels.light}</span>
      </span>
      <span
        aria-hidden="true"
        className={`w-10 h-5.5 rounded-full p-0.5 flex items-center transition-colors shrink-0 ${
          isDark ? 'bg-[#009966] justify-end' : 'bg-[#D8CBB8] justify-start'
        }`}
      >
        <span className="w-4.5 h-4.5 rounded-full bg-white shadow-xs" />
      </span>
    </button>
  );
}

/**
 * Drapeaux vectoriels nets des 6 pays/langues (aucune image externe cassable).
 */
export function CountryFlag({
  lang,
  className = 'w-10 h-7',
}: {
  lang: SpokenLanguage;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-lg border border-black/10 dark:border-white/15 shadow-xs shrink-0 ${className}`}
      aria-hidden="true"
    >
      {lang === 'fr' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="12" height="24" x="0" fill="#0055A4" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#EF4135" />
        </svg>
      )}
      {lang === 'en' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0 L36 24 M36 0 L0 24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M0 0 L36 24 M36 0 L0 24" stroke="#C8102E" strokeWidth="2.2" />
          <path d="M18 0 V24 M0 12 H36" stroke="#FFFFFF" strokeWidth="6.4" />
          <path d="M18 0 V24 M0 12 H36" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      )}
      {lang === 'es' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="36" height="6" y="0" fill="#AA151B" />
          <rect width="36" height="12" y="6" fill="#F1BF00" />
          <rect width="36" height="6" y="18" fill="#AA151B" />
          <rect x="8.5" y="9" width="4" height="6" rx="1" fill="#AA151B" />
          <circle cx="10.5" cy="12" r="1.1" fill="#F1BF00" />
        </svg>
      )}
      {lang === 'it' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="12" height="24" x="0" fill="#009246" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#CE2B37" />
        </svg>
      )}
      {lang === 'de' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="36" height="8" y="0" fill="#181818" />
          <rect width="36" height="8" y="8" fill="#DD0000" />
          <rect width="36" height="8" y="16" fill="#FFCE00" />
        </svg>
      )}
      {lang === 'nl' && (
        <svg viewBox="0 0 36 24" className="w-full h-full">
          <rect width="36" height="8" y="0" fill="#AE1C28" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#21468B" />
        </svg>
      )}
    </span>
  );
}

/**
 * Étoile géométrique marocaine à 8 branches (Zellige de Fès) — motif signature.
 */
export function ZelligeStar({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="7" y="7" width="18" height="18" rx="2.5" fill="currentColor" />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="2.5"
        transform="rotate(45 16 16)"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="4.2" fill="#FDFBF7" className="dark:fill-[#0F141A]" />
    </svg>
  );
}

/**
 * Frise géométrique zellige de Fès (étoiles à 8 branches & losanges émeraude, safran, majorelle, terracotta).
 */
export function ZelligeBand({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full h-3 overflow-hidden relative bg-[#006E49] ${className}`}
    >
      <svg
        className="w-full h-full block"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="darivox-zellige-strip" width="48" height="12" patternUnits="userSpaceOnUse">
            <rect width="48" height="12" fill="#006E49" />
            <polygon points="0,6 6,0 12,6 6,12" fill="#009966" />
            <polygon points="12,6 18,0 24,6 18,12" fill="#F2A900" />
            <polygon points="24,6 30,0 36,6 30,12" fill="#1E60D5" />
            <polygon points="36,6 42,0 48,6 42,12" fill="#E05A33" />
            <circle cx="6" cy="6" r="1.7" fill="#FDFBF7" />
            <circle cx="18" cy="6" r="1.7" fill="#2B2926" />
            <circle cx="30" cy="6" r="1.7" fill="#FDFBF7" />
            <circle cx="42" cy="6" r="1.7" fill="#FDFBF7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#darivox-zellige-strip)" />
      </svg>
    </div>
  );
}

/**
 * Théière marocaine (Berrad) + feuille de menthe (ne3na3) — style vectoriel Duolingo.
 */
export function MoroccanTeapotIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Vapeur parfumée */}
      <path d="M29 10 C27 7 31 5 29 2" stroke="#F2A900" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <path d="M35 11 C33 8 37 6 35 3" stroke="#00B87A" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      {/* Couvercle conique + pommeau */}
      <circle cx="32" cy="14" r="3" fill="#F2A900" />
      <path d="M23 23 L32 15 L41 23 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round" />
      {/* Bec verseur courbé */}
      <path d="M20 34 C12 33 10 25 8 22 C11 21 15 24 19 28" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Anse sculptée */}
      <path d="M44 26 C53 26 54 41 44 43" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Corps ciselé du berrad */}
      <path d="M21 24 H43 L46 39 C46 46 40 50 32 50 C24 50 18 46 18 39 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Bandeau gravé or & émeraude */}
      <path d="M20 35 H44" stroke="#F2A900" strokeWidth="3" />
      <circle cx="32" cy="35" r="3" fill="#009966" />
      {/* Pied */}
      <path d="M24 50 L21 56 H43 L40 50 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" strokeLinejoin="round" />
      {/* Feuille de menthe */}
      <path d="M48 48 C54 44 59 47 58 53 C53 55 48 53 48 48 Z" fill="#009966" stroke="#006E49" strokeWidth="1.6" />
      <path d="M49 52 L56 48" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Babouches marocaines jaunes safran (Belgha de Fès).
 */
export function MoroccanBaboucheIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Babouche arrière */}
      <path
        d="M12 31 C16 23 26 21 36 24 L53 21 C54 27 48 33 38 35 L15 36 C11 36 10 33 12 31 Z"
        fill="#E59800"
        stroke="#9A6700"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Babouche avant principale */}
      <path
        d="M8 43 C13 33 25 32 37 35 L56 31 C58 38 51 46 39 48 L12 49 C8 49 6 46 8 43 Z"
        fill="#F2A900"
        stroke="#B07400"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Ouverture cuir & broderie zellige */}
      <ellipse cx="22" cy="40" rx="8" ry="3.8" fill="#C28200" />
      <path d="M34 40 L44 38" stroke="#FDFBF7" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
      <circle cx="38" cy="43" r="2" fill="#009966" />
      <circle cx="44" cy="42" r="1.8" fill="#E05A33" />
    </svg>
  );
}

/**
 * Djellaba marocaine traditionnelle à capuche (Qob) et broderie sfifa.
 */
export function MoroccanDjellabaIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Capuche (qob) */}
      <path d="M24 14 C24 7 40 7 40 14 L38 20 H26 Z" fill="#009966" stroke="#006E49" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Corps et manches */}
      <path
        d="M22 18 L10 31 L16 37 L22 30 L19 56 H45 L42 30 L48 37 L54 31 L42 18 Z"
        fill="#FDF5E6"
        stroke="#C28200"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sfifa centrale brodée émeraude & or */}
      <path d="M32 18 V55" stroke="#009966" strokeWidth="4" />
      <path d="M32 19 V54" stroke="#F2A900" strokeWidth="1.5" strokeDasharray="3 3" />
      {/* Galons sur les poignets */}
      <path d="M11.5 29.5 L17.5 35.5" stroke="#009966" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M52.5 29.5 L46.5 35.5" stroke="#009966" strokeWidth="2.8" strokeLinecap="round" />
      {/* Encolure */}
      <path d="M26 18 L32 25 L38 18" fill="#006E49" />
    </svg>
  );
}

/**
 * Minaret de mosquée marocaine (inspiration Koutoubia Marrakech & Hassan II).
 */
export function MoroccanMosqueIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Jamour (3 boules dorées au sommet) */}
      <line x1="32" y1="6" x2="32" y2="15" stroke="#F2A900" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="8" r="1.6" fill="#F2A900" />
      <circle cx="32" cy="11.5" r="2.2" fill="#F2A900" />
      {/* Dôme du lanternon */}
      <path d="M26 20 C26 15 38 15 38 20 Z" fill="#009966" stroke="#006E49" strokeWidth="1.8" />
      {/* Lanternon supérieur */}
      <rect x="25" y="20" width="14" height="9" rx="1" fill="#E87A54" stroke="#B03D1C" strokeWidth="2" />
      {/* Tour carrée principale de la Koutoubia */}
      <rect x="19" y="29" width="26" height="28" rx="1.5" fill="#E05A33" stroke="#B03D1C" strokeWidth="2.2" />
      {/* Frise zellige verte */}
      <rect x="19" y="31" width="26" height="4.5" fill="#009966" />
      {/* Fenêtres en arc outrepassé */}
      <path d="M25 43 C25 39 29.5 39 29.5 43 V47 H25 Z" fill="#FDFBF7" />
      <path d="M34.5 43 C34.5 39 39 39 39 43 V47 H34.5 Z" fill="#FDFBF7" />
      {/* Grande arche d'entrée */}
      <path d="M28 57 V52 C28 49.5 36 49.5 36 52 V57 Z" fill="#2B2926" />
      {/* Dômes latéraux */}
      <path d="M9 57 V48 C9 43 19 43 19 48 V57 Z" fill="#F3ECE0" stroke="#B03D1C" strokeWidth="2" />
      <path d="M45 57 V48 C45 43 55 43 55 48 V57 Z" fill="#F3ECE0" stroke="#B03D1C" strokeWidth="2" />
    </svg>
  );
}

/**
 * Dunes du Sahara marocain (Merzouga) + palmier + soleil/lune.
 */
export function MoroccanDesertIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Soleil (jour) / croissant chaud */}
      <circle cx="46" cy="18" r="8" fill="#F2A900" />
      <circle cx="46" cy="18" r="11" fill="#F2A900" opacity="0.22" />
      {/* Dune arrière */}
      <path d="M4 44 Q22 24 40 39 T60 36 V56 H4 Z" fill="#E89B3C" />
      {/* Dune avant ocre/terracotta */}
      <path d="M4 50 Q20 36 36 46 T60 44 V56 H4 Z" fill="#E05A33" />
      {/* Palmier d'oasis */}
      <path d="M18 48 C19 40 20 33 17 26" stroke="#7C4A21" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 26 C11 23 8 25 6 28" stroke="#009966" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17 26 C14 20 19 17 23 20" stroke="#009966" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17 26 C22 23 26 25 27 29" stroke="#009966" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Montagnes du Haut Atlas (Toubkal enneigé + contreforts ocre + cèdres).
 */
export function MoroccanAtlasIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Pic secondaire gauche */}
      <path d="M6 52 L22 24 L38 52 Z" fill="#1E60D5" stroke="#134299" strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 33 L22 24 L27 33 L24 31 L22 34 L20 31 Z" fill="#FFFFFF" />
      {/* Grand pic Toubkal */}
      <path d="M22 54 L40 16 L58 54 Z" fill="#C9643B" stroke="#9A3F1D" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M33.5 29.5 L40 16 L46.5 29.5 L43 27 L40 31 L37 27 Z" fill="#FFFFFF" />
      {/* Cèdres de l'Atlas */}
      <path d="M15 54 L19 43 L23 54 Z" fill="#009966" />
      <path d="M47 54 L51 45 L55 54 Z" fill="#006E49" />
    </svg>
  );
}

/**
 * Lanterne marocaine en laiton ajouré (Fanoos).
 */
export function MoroccanLanternIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {/* Anneau de suspension */}
      <circle cx="32" cy="9" r="3.5" stroke="#F2A900" strokeWidth="2.5" />
      {/* Coupole ajourée */}
      <path d="M22 23 C22 15 42 15 42 23 Z" fill="#D99200" stroke="#9A6700" strokeWidth="2" />
      {/* Corps vitré lumineux */}
      <path d="M21 23 H43 L40 48 H24 Z" fill="#FFF3C4" stroke="#B07400" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Arche interne lumineuse */}
      <path d="M27 48 V33 C27 28 37 28 37 33 V48 Z" fill="#F2A900" opacity="0.65" />
      <circle cx="32" cy="36" r="3.5" fill="#FFFFFF" />
      {/* Socle */}
      <path d="M22 48 H42 L39 54 H25 Z" fill="#D99200" stroke="#9A6700" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

const UNIT_EMBLEM_ROTATION: MoroccanEmblemId[] = [
  'teapot',
  'babouche',
  'djellaba',
  'mosque',
  'desert',
  'atlas',
  'lantern',
];

/**
 * Sélectionne une illustration marocaine variée pour chaque unité du parcours 1→500.
 */
export function MoroccanUnitEmblem({
  index,
  emblem,
  className = 'w-11 h-11',
}: {
  index?: number;
  emblem?: MoroccanEmblemId;
  className?: string;
}) {
  const id = emblem ?? UNIT_EMBLEM_ROTATION[(index ?? 0) % UNIT_EMBLEM_ROTATION.length];
  switch (id) {
    case 'teapot':
      return <MoroccanTeapotIcon className={className} />;
    case 'babouche':
      return <MoroccanBaboucheIcon className={className} />;
    case 'djellaba':
      return <MoroccanDjellabaIcon className={className} />;
    case 'mosque':
      return <MoroccanMosqueIcon className={className} />;
    case 'desert':
      return <MoroccanDesertIcon className={className} />;
    case 'atlas':
      return <MoroccanAtlasIcon className={className} />;
    case 'lantern':
      return <MoroccanLanternIcon className={className} />;
  }
}

/**
 * Panorama illustré Maroc × Duolingo (Atlas, Koutoubia, Dunes du Sahara, Oasis, Zellige).
 * S'adapte automatiquement entre Soleil de l'Atlas (mode clair) et Nuit étoilée du Sahara (mode sombre).
 */
export function MoroccanPanoramaBanner({
  title,
  subtitle,
  rightSlot,
}: {
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-[#E5DDD0] dark:border-[#2B3849] border-b-4 border-b-[#D8CBB8] dark:border-b-[#0B1016] bg-gradient-to-br from-[#FFF8EB] via-[#FDFBF7] to-[#EBF8F2] dark:from-[#132030] dark:via-[#182230] dark:to-[#112A24] p-5 sm:p-6">
      {/* Décor panoramique vectoriel Atlas → Mosquée → Dunes du Sahara */}
      <svg
        viewBox="0 0 800 180"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-85 dark:opacity-70"
      >
        {/* Étoiles nocturnes visibles en mode sombre */}
        <g className="hidden dark:inline" fill="#FDE68A" opacity="0.75">
          <circle cx="95" cy="30" r="2" />
          <circle cx="185" cy="22" r="1.5" />
          <circle cx="290" cy="36" r="2.2" />
          <circle cx="430" cy="24" r="1.8" />
          <circle cx="545" cy="34" r="2" />
          <circle cx="670" cy="20" r="1.6" />
          <circle cx="745" cy="38" r="2.2" />
        </g>

        {/* Soleil doré en mode clair / Croissant de lune en mode sombre */}
        <g className="dark:hidden">
          <circle cx="690" cy="46" r="24" fill="#F2A900" opacity="0.28" />
          <circle cx="690" cy="46" r="15" fill="#F2A900" opacity="0.65" />
        </g>
        <g className="hidden dark:inline">
          <path
            d="M695 28 A18 18 0 1 0 712 52 A14 14 0 1 1 695 28 Z"
            fill="#F6C445"
            opacity="0.9"
          />
        </g>

        {/* Montagnes du Haut Atlas à gauche */}
        <path
          d="M-10 180 L95 76 L195 180 Z"
          className="fill-[#1E60D5]/18 dark:fill-[#1E60D5]/30"
        />
        <path
          d="M78 94 L95 76 L112 94 L103 89 L95 96 L87 89 Z"
          className="fill-white/75 dark:fill-white/45"
        />
        <path
          d="M110 180 L215 92 L320 180 Z"
          className="fill-[#009966]/16 dark:fill-[#009966]/28"
        />
        <path
          d="M198 107 L215 92 L232 107 L223 103 L215 109 L207 103 Z"
          className="fill-white/65 dark:fill-white/35"
        />

        {/* Silhouette Minaret Koutoubia & coupoles au centre-droit */}
        <g className="fill-[#E05A33]/25 dark:fill-[#E05A33]/35">
          <rect x="492" y="88" width="26" height="92" rx="2" />
          <rect x="498" y="75" width="14" height="14" rx="1" />
          <circle cx="505" cy="70" r="2.2" fill="#F2A900" />
          <circle cx="505" cy="65" r="1.6" fill="#F2A900" />
          <path d="M466 180 V142 C466 128 492 128 492 142 V180 Z" />
          <path d="M518 180 V145 C518 132 544 132 544 145 V180 Z" />
        </g>

        {/* Dunes dorées du Sahara */}
        <path
          d="M0 156 Q160 120 340 150 T700 132 L810 144 V182 H0 Z"
          className="fill-[#F2A900]/22 dark:fill-[#F2A900]/16"
        />
        <path
          d="M0 168 Q220 142 440 164 T810 152 V182 H0 Z"
          className="fill-[#E05A33]/18 dark:fill-[#E05A33]/20"
        />

        {/* Palmier d'oasis */}
        <g transform="translate(615 110)" opacity="0.5">
          <path d="M10 60 C12 42 13 28 9 14" stroke="#8A5629" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M9 14 C0 10 -6 14 -9 20" stroke="#009966" strokeWidth="3" strokeLinecap="round" />
          <path d="M9 14 C6 4 14 0 20 5" stroke="#009966" strokeWidth="3" strokeLinecap="round" />
          <path d="M9 14 C18 9 25 13 28 20" stroke="#009966" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>

      {/* Contenu au premier plan */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <MoroccanTeapotIcon className="w-7 h-7 shrink-0" />
            <MoroccanBaboucheIcon className="w-7 h-7 shrink-0" />
            <MoroccanMosqueIcon className="w-7 h-7 shrink-0" />
            <MoroccanAtlasIcon className="w-7 h-7 shrink-0" />
            <MoroccanDesertIcon className="w-7 h-7 shrink-0" />
            <MoroccanDjellabaIcon className="w-7 h-7 shrink-0" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC] leading-tight">
            {title}
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#4F4B45] dark:text-[#CBD5E1] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}

/**
 * Logo Darivox officiel — 1 seule ligne propre.
 */
export function HderBrand({
  onClick,
  size = 'md',
}: {
  onClick?: () => void;
  size?: 'md' | 'lg';
}) {
  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <img
        src={HDER_LOGO_ASSET}
        alt="Logo Darivox"
        className={
          size === 'lg'
            ? 'w-10 h-10 rounded-xl object-cover shadow-xs ring-1 ring-black/10 dark:ring-white/15 shrink-0 select-none'
            : 'w-8 h-8 rounded-lg object-cover shadow-xs ring-1 ring-black/10 dark:ring-white/15 shrink-0 select-none'
        }
      />
      <span
        className={`font-display font-bold tracking-tight text-[#009966] dark:text-[#2DD49F] ${
          size === 'lg' ? 'text-2xl' : 'text-xl'
        }`}
      >
        darivox
      </span>
    </span>
  );

  if (!onClick) return content;

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009966] rounded-lg"
    >
      {content}
    </button>
  );
}

/**
 * Mascotte Darivox : Lion de l'Atlas en tenue fassie (tarbouche rouge, djellaba brodée, babouches jaunes).
 */
export function HderMascot({
  mood = 'welcome',
  className = 'w-40 h-40',
  alt = "Mascotte Lion de l'Atlas en tenue fassie",
}: {
  mood?: MascotMood;
  className?: string;
  alt?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = ATLAS_LION_ASSETS[mood];

  if (failedSrc === src) {
    return (
      <div
        className={`${className} rounded-3xl bg-[#F3ECE0] dark:bg-[#1E2835] border-2 border-[#009966] flex flex-col items-center justify-center gap-1 p-3`}
      >
        <ZelligeStar className="w-12 h-12 text-[#009966]" />
        <span className="font-display text-xs font-bold text-[#006E49] dark:text-[#2DD49F]">Asad</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={`${className} object-contain select-none`}
    />
  );
}

/**
 * Indicateur visuel de niveau (1 à 4 barres arrondies style Duolingo).
 */
export function LevelSignalBars({
  count,
  max = 4,
  active,
}: {
  count: 1 | 2 | 3 | 4;
  max?: 3 | 4;
  active: boolean;
}) {
  const bars = max === 3 ? [1, 2, 3] : [1, 2, 3, 4];
  return (
    <div className="flex items-end gap-1 h-7 shrink-0" aria-hidden="true">
      {bars.map((bar) => {
        const filled = bar <= count;
        const hClass =
          bar === 1
            ? 'h-2.5'
            : bar === 2
              ? 'h-4'
              : bar === 3
                ? 'h-5.5'
                : 'h-7';
        return (
          <span
            key={bar}
            className={`w-2 rounded-full transition-colors ${hClass} ${
              filled
                ? active
                  ? 'bg-[#009966]'
                  : 'bg-[#1E60D5]'
                : 'bg-[#E5DDD0] dark:bg-[#2B3849]'
            }`}
          />
        );
      })}
    </div>
  );
}
