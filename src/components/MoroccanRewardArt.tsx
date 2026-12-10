import React from 'react';
import type { RewardArtId } from '../shared/dirhamsRewards.ts';

/**
 * Pièce de Dirham Marocain (10 DH bicolore doré/argenté avec étoile zellige).
 */
export function MoroccanDirhamCoin({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      {/* Anneau extérieur laiton doré */}
      <circle cx="20" cy="20" r="18.5" fill="#F2A900" stroke="#B07400" strokeWidth="2.2" />
      <circle cx="20" cy="20" r="15.5" stroke="#FFD666" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
      {/* Coeur argenté */}
      <circle cx="20" cy="20" r="12.2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Étoile marocaine subtile en arrière-plan */}
      <path
        d="M20 10.8 L22.2 17 L28.6 17 L23.4 20.8 L25.4 27 L20 23.2 L14.6 27 L16.6 20.8 L11.4 17 L17.8 17 Z"
        fill="#009966"
        opacity="0.16"
      />
      {/* Symbole DH net */}
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fill="#006E49"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="Fredoka, Nunito, sans-serif"
      >
        DH
      </text>
    </svg>
  );
}

/**
 * Illustrations vectorielles créatives et nostalgiques des récompenses marocaines (sans marque).
 */
export function MoroccanRewardIllustration({
  artId,
  className = 'w-16 h-16',
  locked = false,
}: {
  artId: RewardArtId;
  className?: string;
  locked?: boolean;
}) {
  const filterClass = locked ? 'grayscale opacity-55' : '';

  switch (artId) {
    case 'dirham_coin':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Pile de dirhams scintillants */}
          <ellipse cx="40" cy="64" rx="22" ry="6" fill="#C28200" opacity="0.25" />
          <circle cx="30" cy="46" r="17" fill="#E59800" stroke="#9A6700" strokeWidth="2.4" />
          <circle cx="30" cy="46" r="11" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="46" cy="36" r="20" fill="#F2A900" stroke="#B07400" strokeWidth="2.6" />
          <circle cx="46" cy="36" r="13.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
          <text
            x="46"
            y="40.5"
            textAnchor="middle"
            fill="#006E49"
            fontSize="12.5"
            fontWeight="800"
            fontFamily="Fredoka, Nunito, sans-serif"
          >
            10 DH
          </text>
          {/* Éclats dorés */}
          <path d="M18 20 L20 14 L22 20 L28 22 L22 24 L20 30 L18 24 L12 22 Z" fill="#F2A900" />
          <path d="M64 14 L65.5 10 L67 14 L71 15.5 L67 17 L65.5 21 L64 17 L60 15.5 Z" fill="#009966" />
        </svg>
      );

    case 'mint_tea_break':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Plateau marocain ciselé */}
          <ellipse cx="40" cy="66" rx="31" ry="6.5" fill="#F2A900" stroke="#B07400" strokeWidth="2.2" />
          {/* Jet de thé doré versé de haut */}
          <path d="M27 32 C35 32 46 38 51 50" stroke="#E09B14" strokeWidth="3.2" strokeLinecap="round" />
          {/* Théière (Berrad) inclinée à gauche */}
          <g transform="rotate(14 25 32)">
            <circle cx="22" cy="14" r="3" fill="#F2A900" />
            <path d="M15 21 L22 15 L29 21 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.8" />
            <path d="M13 21 H31 L33 34 C33 39 28 42 22 42 C16 42 11 39 11 34 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="2.2" />
            <path d="M12 31 H32" stroke="#F2A900" strokeWidth="2.5" />
            <path d="M32 29 C37 28 39 24 41 21" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <path d="M11 24 C5 24 5 35 12 36" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          {/* Verre Beldi coloré avec mousse + menthe */}
          <path d="M44 45 H62 L60 63 C60 64.5 58.5 65.5 56.5 65.5 H49.5 C47.5 65.5 46 64.5 46 63 Z" fill="#FFF8E1" stroke="#B07400" strokeWidth="2.2" />
          <path d="M46 53 H60 L59 63 H47 Z" fill="#D9820B" opacity="0.88" />
          {/* Bandeau décoré or & émeraude sur le verre */}
          <rect x="45.2" y="48.5" width="15.6" height="4.2" fill="#009966" />
          <circle cx="53" cy="50.6" r="1.5" fill="#F2A900" />
          {/* Mousse & feuilles de ne3na3 */}
          <ellipse cx="53" cy="53" rx="6.5" ry="2" fill="#FEF3C7" />
          <path d="M56 45 C60 39 66 40 65 46 C61 48 57 47 56 45 Z" fill="#009966" stroke="#006E49" strokeWidth="1.4" />
          <path d="M47 45 C43 40 46 35 51 39 C51 43 49 45 47 45 Z" fill="#2DD49F" stroke="#006E49" strokeWidth="1.4" />
        </svg>
      );

    case 'golden_hazelnut_bar':
      // Design créatif inspiré de la cultissime tablette jaune cacao-noisettes du goûter marocain (sans aucune marque)
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          <g transform="rotate(-10 40 40)">
            {/* Carrés de chocolat dévoilés en haut à droite */}
            <rect x="40" y="16" width="24" height="44" rx="4" fill="#5A2D18" stroke="#3B1A0B" strokeWidth="2.2" />
            {/* Grille de carrés de chocolat */}
            <line x1="52" y1="17" x2="52" y2="59" stroke="#3B1A0B" strokeWidth="1.8" />
            <line x1="41" y1="30" x2="63" y2="30" stroke="#3B1A0B" strokeWidth="1.8" />
            <line x1="41" y1="44" x2="63" y2="44" stroke="#3B1A0B" strokeWidth="1.8" />
            {/* Éclats de noisettes dorées incrustés */}
            <circle cx="47" cy="23" r="2.6" fill="#E8B87D" />
            <circle cx="57.5" cy="25" r="2.2" fill="#D99B52" />
            <circle cx="56.5" cy="37" r="2.6" fill="#E8B87D" />
            <circle cx="47" cy="38" r="2" fill="#D99B52" />
            <circle cx="57" cy="51" r="2.4" fill="#E8B87D" />
            {/* Papier d'aluminium brillant replié */}
            <path d="M36 16 L45 16 L41 60 L34 60 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Emballage jaune safran iconique + ruban cacao diagonal */}
            <rect x="13" y="15" width="28" height="47" rx="4.5" fill="#F7C600" stroke="#C28200" strokeWidth="2.4" />
            <path d="M14 44 L40 24 V35 L14 55 Z" fill="#6E351A" />
            <path d="M14 48 L40 28" stroke="#FDE68A" strokeWidth="1.6" />
            {/* Grappe de 2 noisettes dessinées sur l'emballage */}
            <ellipse cx="26" cy="49" rx="4.5" ry="3.8" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
            <ellipse cx="32" cy="51" rx="4" ry="3.4" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
            <path d="M22 46 C24 42 29 42 31 45" stroke="#009966" strokeWidth="2.2" strokeLinecap="round" />
            {/* Petits bords crantés de l'emballage */}
            <path d="M13 15 L10 19 L13 23 L10 27 L13 31" stroke="#C28200" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'tea_biscuit_classic':
      // Design créatif inspiré du mythique biscuit sablé rectangulaire au paquet rouge & or (sans aucune marque)
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Paquet rouge chaud & bandeau doré à l'arrière */}
          <rect x="10" y="23" width="38" height="36" rx="5" fill="#D93829" stroke="#9B1F14" strokeWidth="2.4" />
          <rect x="10" y="34" width="38" height="12" fill="#F2A900" />
          <path d="M16 40 H42" stroke="#FFF8EB" strokeWidth="2" strokeDasharray="3 3" />
          {/* Étoile dorée décorative */}
          <circle cx="28" cy="29" r="3" fill="#FDE68A" />
          {/* Biscuit sablé doré festonné qui dépasse à droite */}
          <g transform="rotate(6 54 44)">
            <rect
              x="36"
              y="22"
              width="34"
              height="42"
              rx="6"
              fill="#E9B467"
              stroke="#B87A2B"
              strokeWidth="2.5"
            />
            <rect
              x="41"
              y="27"
              width="24"
              height="32"
              rx="3"
              fill="#F2C882"
              stroke="#C98A3A"
              strokeWidth="1.6"
              strokeDasharray="2.5 2.5"
            />
            {/* Petits trous de cuisson façon sablé traditionnel */}
            <circle cx="47" cy="34" r="1.5" fill="#A1621A" />
            <circle cx="53" cy="34" r="1.5" fill="#A1621A" />
            <circle cx="59" cy="34" r="1.5" fill="#A1621A" />
            <circle cx="47" cy="43" r="1.5" fill="#A1621A" />
            <circle cx="53" cy="43" r="1.5" fill="#A1621A" />
            <circle cx="59" cy="43" r="1.5" fill="#A1621A" />
            <circle cx="47" cy="52" r="1.5" fill="#A1621A" />
            <circle cx="53" cy="52" r="1.5" fill="#A1621A" />
            <circle cx="59" cy="52" r="1.5" fill="#A1621A" />
          </g>
        </svg>
      );

    case 'crispy_wafer_pack':
      // Design créatif inspiré de la gaufrette bleue & dorée croustillante du goûter marocain (sans marque)
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          <g transform="rotate(-8 40 40)">
            {/* Emballage bleu Majorelle & rayure or */}
            <rect x="10" y="24" width="34" height="32" rx="4.5" fill="#1E60D5" stroke="#134299" strokeWidth="2.4" />
            <path d="M12 36 H42" stroke="#F2A900" strokeWidth="5" />
            <path d="M12 44 H42" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.85" />
            {/* Gaufrette multicouche qui dépasse */}
            <rect x="38" y="26" width="32" height="28" rx="3" fill="#E8B86B" stroke="#A66B1F" strokeWidth="2.2" />
            {/* Couches crème cacao */}
            <rect x="39" y="33" width="30" height="4.5" fill="#5A2D18" />
            <rect x="39" y="42" width="30" height="4.5" fill="#5A2D18" />
            {/* Quadrillage gaufrette sur le dessus */}
            <path d="M44 27 V32 M52 27 V32 M60 27 V32" stroke="#C58833" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'honey_msemen':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Assiette fassie bleue & blanche */}
          <ellipse cx="40" cy="56" rx="30" ry="12" fill="#FFFFFF" stroke="#1E60D5" strokeWidth="2.6" />
          <ellipse cx="40" cy="56" rx="24" ry="8.5" stroke="#1E60D5" strokeWidth="1.4" strokeDasharray="3 3" />
          {/* Msemen carré doré plié */}
          <path d="M18 44 L40 31 L62 44 L40 57 Z" fill="#F0B44C" stroke="#B87616" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M23 41 L40 31 L57 41 L40 51 Z" fill="#F7CB73" stroke="#C98A2B" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Taches dorées de cuisson à la poêle */}
          <ellipse cx="35" cy="40" rx="4" ry="2.2" fill="#C27414" opacity="0.5" />
          <ellipse cx="47" cy="43" rx="3.5" ry="2" fill="#C27414" opacity="0.45" />
          {/* Filet de miel brillant */}
          <path d="M31 37 Q40 43 49 38 Q42 46 33 44" stroke="#E59800" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          {/* Vapeur chaude */}
          <path d="M33 24 C31 20 35 18 33 14" stroke="#F2A900" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M45 23 C43 19 47 17 45 13" stroke="#E05A33" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'citrus_cafe_soda':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Tranche d'orange derrière */}
          <circle cx="56" cy="54" r="12" fill="#F2A900" stroke="#E05A33" strokeWidth="2.4" />
          <circle cx="56" cy="54" r="8.5" fill="#FDE68A" />
          <path d="M56 46 V62 M48 54 H64" stroke="#F2A900" strokeWidth="1.6" />
          {/* Bouteille en verre rétro galbée remplie d'agrumes pétillants */}
          <rect x="33" y="11" width="10" height="5" rx="2" fill="#E05A33" stroke="#9B2C11" strokeWidth="1.8" />
          <path
            d="M34 16 H42 L44 29 C49 34 51 41 49 52 L48 64 C48 66.5 45.5 68 38 68 C30.5 68 28 66.5 28 64 L27 52 C25 41 27 34 32 29 Z"
            fill="#FF8C24"
            stroke="#B84A0C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Étiquette vintage fraîche sans marque */}
          <rect x="27.5" y="42" width="21" height="11" rx="2.5" fill="#FFFDF7" stroke="#009966" strokeWidth="1.6" />
          <circle cx="38" cy="47.5" r="3" fill="#F2A900" />
          {/* Bulles pétillantes */}
          <circle cx="35" cy="34" r="1.8" fill="#FFF8E1" />
          <circle cx="41" cy="37" r="1.4" fill="#FFF8E1" />
          <circle cx="36" cy="59" r="1.6" fill="#FFF8E1" />
        </svg>
      );

    case 'royal_tajine':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Vapeur parfumée */}
          <path d="M35 15 C33 11 37 9 35 6" stroke="#F2A900" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M45 15 C43 11 47 9 45 6" stroke="#009966" strokeWidth="2.2" strokeLinecap="round" />
          {/* Couvercle conique peint */}
          <path d="M35 20 C35 17 45 17 45 20 L63 48 H17 Z" fill="#E05A33" stroke="#9A3412" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Frise zellige verte & safran sur le cône */}
          <path d="M25 36 H55" stroke="#009966" strokeWidth="4.5" />
          <path d="M27 36 H53" stroke="#F2A900" strokeWidth="1.8" strokeDasharray="3 4" />
          {/* Base creuse du tajine */}
          <path d="M13 48 H67 L61 62 C59 65 53 67 40 67 C27 67 21 65 19 62 Z" fill="#C94A26" stroke="#9A3412" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Petite touche d'olives & citron qui dépasse */}
          <circle cx="28" cy="48" r="3.2" fill="#009966" />
          <circle cx="52" cy="48" r="3.2" fill="#F2A900" />
        </svg>
      );

    case 'gazelle_horns':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          {/* Plateau doré */}
          <ellipse cx="40" cy="58" rx="30" ry="11" fill="#F2A900" stroke="#B07400" strokeWidth="2.4" />
          <ellipse cx="40" cy="58" rx="23" ry="7.5" fill="#FFF8EB" opacity="0.65" />
          {/* 3 Cornes de gazelle (Kaab el Ghazal) */}
          <path d="M19 49 C24 35 37 35 42 49 C35 46 26 46 19 49 Z" fill="#F0C784" stroke="#B87A2B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M37 46 C42 31 56 31 61 46 C54 43 44 43 37 46 Z" fill="#F5D396" stroke="#B87A2B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M28 57 C34 44 47 44 53 57 C46 54 35 54 28 57 Z" fill="#EBBF75" stroke="#B87A2B" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Éclats sucre glace */}
          <circle cx="31" cy="41" r="1.4" fill="#FFFFFF" />
          <circle cx="49" cy="38" r="1.4" fill="#FFFFFF" />
          <circle cx="40" cy="50" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'medina_lantern':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          <circle cx="40" cy="42" r="26" fill="#F2A900" opacity="0.18" />
          <circle cx="40" cy="12" r="4" stroke="#C28200" strokeWidth="2.6" />
          <path d="M27 28 C27 18 53 18 53 28 Z" fill="#D99200" stroke="#9A6700" strokeWidth="2.2" />
          <path d="M25 28 H55 L50 60 H30 Z" fill="#FFF3C4" stroke="#B07400" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M33 60 V41 C33 34 47 34 47 41 V60 Z" fill="#F2A900" opacity="0.72" />
          <circle cx="40" cy="45" r="4.5" fill="#FFFFFF" />
          <path d="M27 60 H53 L49 68 H31 Z" fill="#D99200" stroke="#9A6700" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );

    case 'atlas_crown':
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={`${className} ${filterClass}`}>
          <circle cx="40" cy="42" r="28" fill="#009966" opacity="0.14" />
          <path
            d="M14 54 L19 26 L32 39 L40 20 L48 39 L61 26 L66 54 Z"
            fill="#F2A900"
            stroke="#B07400"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect x="14" y="54" width="52" height="9" rx="3" fill="#009966" stroke="#006E49" strokeWidth="2.2" />
          <circle cx="40" cy="20" r="3.6" fill="#E05A33" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="19" cy="26" r="3" fill="#1E60D5" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="61" cy="26" r="3" fill="#1E60D5" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="40" cy="46" r="3.5" fill="#009966" />
          <circle cx="28" cy="47" r="2.5" fill="#E05A33" />
          <circle cx="52" cy="47" r="2.5" fill="#E05A33" />
        </svg>
      );
  }
}
