import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Compass,
  Lightbulb,
  Loader2,
  MapPin,
  MessageCircle,
  Music,
  Shirt,
  Sparkles,
  Utensils,
  Volume2,
} from 'lucide-react';
import {
  MOROCCO_CULTURE_UI,
  MOROCCO_REGIONS,
  type MoroccoRegionId,
} from '../shared/moroccoCulture.ts';
import type { LearnerProfile } from '../shared/learningPath.ts';
import {
  playDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import { playTapSound } from '../lib/soundEffects.ts';
import {
  HderMascot,
  MoroccanAtlasIcon,
  MoroccanDesertIcon,
  MoroccanDjellabaIcon,
  MoroccanMosqueIcon,
  MoroccanTeapotIcon,
} from './MoroccanMotifs.tsx';

interface MoroccoCultureViewProps {
  profile: LearnerProfile;
}

export function MoroccoCultureView({ profile }: MoroccoCultureViewProps) {
  const lang = profile.language;
  const [selectedId, setSelectedId] = useState<MoroccoRegionId>('fes_meknes');
  const [hoveredId, setHoveredId] = useState<MoroccoRegionId | null>(null);
  const tts = useDarijaTtsState();

  useEffect(() => {
    return () => stopDarijaTts();
  }, []);

  const activeRegion =
    MOROCCO_REGIONS.find((r) => r.id === selectedId) ?? MOROCCO_REGIONS[0];

  function handleSelectRegion(id: MoroccoRegionId) {
    if (id !== selectedId) {
      playTapSound();
    }
    setSelectedId(id);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {tts.error && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] px-4 py-3 text-sm font-bold text-[#B03D1C] flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {tts.error}
          </span>
          <button
            type="button"
            onClick={tts.clearError}
            className="text-xs underline shrink-0 cursor-pointer"
          >
            OK
          </button>
        </div>
      )}

      {/* En-tête Culture Marocaine */}
      <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="welcome" className="w-24 h-24 shrink-0" alt="Asad" />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#006E49] dark:text-[#4AE0A8]">
            <Compass className="w-4 h-4" />
            <span>{MOROCCO_CULTURE_UI.mapHint[lang]}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {MOROCCO_CULTURE_UI.title[lang]}
          </h1>
          <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8] max-w-2xl">
            {MOROCCO_CULTURE_UI.subtitle[lang]}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <MoroccanMosqueIcon className="w-8 h-8" />
          <MoroccanAtlasIcon className="w-8 h-8" />
          <MoroccanDesertIcon className="w-8 h-8" />
        </div>
      </div>

      {/* Sélecteur rapide des 8 régions (pratique à une main sur mobile) */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={MOROCCO_CULTURE_UI.title[lang]}>
        {MOROCCO_REGIONS.map((region) => {
          const isSelected = region.id === activeRegion.id;
          return (
            <button
              key={region.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectRegion(region.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 border-2 ${
                isSelected
                  ? 'text-white shadow-sm'
                  : 'bg-white dark:bg-[#161E29] border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2A38]'
              }`}
              style={
                isSelected
                  ? { backgroundColor: region.color, borderColor: region.color }
                  : undefined
              }
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : region.color }}
              />
              <span>{region.name[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Grille principale : Carte complète du Maroc (gauche) + Dossier culturel détaillé (droite) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* CARTE COMPLETE DU MAROC INTERACTIVE */}
        <section className="lg:col-span-5 duo-card p-4 sm:p-5 lg:sticky lg:top-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D44D27]" />
              <span>{activeRegion.name[lang]}</span>
            </h2>
            <span className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
              Tanger → Dakhla
            </span>
          </div>

          <div className="relative rounded-2xl overflow-hidden border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-gradient-to-b from-[#EAF4FA] via-[#F2F8FC] to-[#F7F1E5] dark:from-[#0E1E2E] dark:via-[#122638] dark:to-[#1C252E]">
            <svg
              viewBox="0 0 420 560"
              className="w-full h-auto block select-none"
              role="img"
              aria-label={MOROCCO_CULTURE_UI.mapHint[lang]}
            >
              {/* Fond maritime subtil */}
              <rect x="0" y="0" width="420" height="560" fill="transparent" />

              {/* Mentions géographiques discrètes */}
              <text
                x="355"
                y="26"
                textAnchor="middle"
                className="fill-[#5E88A6] text-[9px] font-bold tracking-widest uppercase"
              >
                Méditerranée
              </text>
              <text
                x="86"
                y="186"
                textAnchor="middle"
                transform="rotate(-48 86 186)"
                className="fill-[#5E88A6] text-[10px] font-bold tracking-widest uppercase"
              >
                Océan Atlantique
              </text>

              {/* Rose des vents discrète */}
              <g transform="translate(52, 62)" opacity="0.55">
                <circle cx="0" cy="0" r="18" fill="none" stroke="#89A8BE" strokeWidth="1" />
                <path d="M 0 -14 L 3.5 -3.5 L 14 0 L 3.5 3.5 L 0 14 L -3.5 3.5 L -14 0 L -3.5 -3.5 Z" fill="#5E88A6" />
                <text x="0" y="-21" textAnchor="middle" className="fill-[#5E88A6] text-[9px] font-extrabold">
                  N
                </text>
              </g>

              {/* Ombre douce sous la silhouette complète du Maroc */}
              <g transform="translate(3, 5)" opacity="0.14">
                {MOROCCO_REGIONS.map((region) => (
                  <path key={`shadow_${region.id}`} d={region.svgPath} fill="#2B2926" />
                ))}
              </g>

              {/* Les 8 régions culturelles du Maroc complet */}
              {MOROCCO_REGIONS.map((region) => {
                const isSelected = region.id === activeRegion.id;
                const isHovered = region.id === hoveredId;
                return (
                  <g
                    key={region.id}
                    onClick={() => handleSelectRegion(region.id)}
                    onMouseEnter={() => setHoveredId(region.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    role="button"
                    tabIndex={0}
                    aria-label={region.name[lang]}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectRegion(region.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <path
                      d={region.svgPath}
                      fill={isSelected ? region.color : isHovered ? region.hoverColor : region.color}
                      fillOpacity={isSelected ? 1 : isHovered ? 0.85 : 0.62}
                      stroke={isSelected ? '#2B2926' : '#FDFBF7'}
                      strokeWidth={isSelected ? 2.5 : 1.75}
                      strokeLinejoin="round"
                      className="transition-all duration-150"
                    />
                  </g>
                );
              })}

              {/* Marqueurs des villes clés */}
              {MOROCCO_REGIONS.map((region) => {
                const isSelected = region.id === activeRegion.id;
                return region.cityDots.map((city) => (
                  <g
                    key={`${region.id}_${city.name}`}
                    onClick={() => handleSelectRegion(region.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={isSelected ? 4.2 : 2.8}
                      fill={isSelected ? '#FFFFFF' : '#2B2926'}
                      stroke={isSelected ? '#2B2926' : '#FFFFFF'}
                      strokeWidth={isSelected ? 1.8 : 1.2}
                    />
                    <text
                      x={city.x + (city.labelDx ?? 6)}
                      y={city.y + (city.labelDy ?? 4)}
                      className={`text-[9.5px] font-bold pointer-events-none ${
                        isSelected ? 'fill-[#2B2926]' : 'fill-[#3D3A35]'
                      }`}
                      style={{
                        paintOrder: 'stroke',
                        stroke: '#FDFBF7',
                        strokeWidth: '3px',
                        strokeLinejoin: 'round',
                      }}
                    >
                      {city.name}
                    </text>
                  </g>
                ));
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E6A63] dark:text-[#9BA8B8]">
            <span className="font-bold text-[#2B2926] dark:text-[#F3F1EC]">{MOROCCO_CULTURE_UI.mainCities[lang]}</span>
            <span>{activeRegion.cities.join(' · ')}</span>
          </div>
        </section>

        {/* FICHE CULTURELLE COMPLÈTE DE LA RÉGION SÉLECTIONNÉE */}
        <article key={activeRegion.id} className="lg:col-span-7 space-y-4 darivox-pop-in">
          {/* En-tête de la région */}
          <div
            className="rounded-3xl border-2 p-5 sm:p-6 space-y-2 bg-white dark:bg-[#161E29]"
            style={{
              borderColor: activeRegion.color,
            }}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: activeRegion.color }}>
              <MapPin className="w-4 h-4" />
              <span>{activeRegion.cities.join(' · ')}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {activeRegion.name[lang]}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.tagline[lang]}
            </p>
          </div>

          {/* 1. Comment ils parlent + expressions régionales avec AUDIO RÉEL */}
          <section className="duo-card p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EDF3FE] dark:bg-[#132544] text-[#1E60D5] dark:text-[#68A2FF] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <span>{MOROCCO_CULTURE_UI.sections.speech[lang]}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.speech.summary[lang]}
            </p>

            <div className="space-y-3 pt-1">
              {activeRegion.speech.expressions.map((expr) => {
                const normalKey = `culture_${expr.id}_normal`;
                const slowKey = `culture_${expr.id}_slow`;
                return (
                  <div
                    key={expr.id}
                    className="rounded-2xl border-2 border-[#EAE1D3] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                          {expr.darijaLatin}
                        </div>
                        <div dir="rtl" className="font-arabic text-base text-[#006E49] dark:text-[#4AE0A8]">
                          {expr.darijaArabic}
                        </div>
                        <div className="text-sm font-bold text-[#1E60D5] dark:text-[#68A2FF] mt-1">
                          {expr.meaning[lang]}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            void playDarijaTts({
                              textArabic: expr.darijaArabic,
                              slow: false,
                              clipKey: normalKey,
                            })
                          }
                          className="min-h-[40px] px-3 rounded-xl duo-btn duo-btn-majorelle text-xs"
                        >
                          {tts.status === 'loading' && tts.activeKey === normalKey ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                          <span>{MOROCCO_CULTURE_UI.listenExpr[lang]}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void playDarijaTts({
                              textArabic: expr.darijaArabic,
                              slow: true,
                              clipKey: slowKey,
                            })
                          }
                          className="min-h-[40px] px-2.5 rounded-xl duo-btn duo-btn-outline text-xs"
                        >
                          {tts.status === 'loading' && tts.activeKey === slowKey ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            MOROCCO_CULTURE_UI.slowExpr[lang]
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
                      {expr.note[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Comment ils s'habillent */}
          <section className="duo-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#FDF0EB] dark:bg-[#361A12] flex items-center justify-center shrink-0">
                <MoroccanDjellabaIcon className="w-6 h-6" />
              </span>
              <span>{MOROCCO_CULTURE_UI.sections.clothing[lang]}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.clothing.summary[lang]}
            </p>
            <ul className="space-y-1.5 pt-1">
              {activeRegion.clothing.highlights.map((item, idx) => (
                <li key={idx} className="text-sm text-[#2B2926] dark:text-[#F3F1EC] font-semibold flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#D44D27] shrink-0" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Leur bouffe & spécialités */}
          <section className="duo-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#FFF6DF] dark:bg-[#33270A] flex items-center justify-center shrink-0">
                <MoroccanTeapotIcon className="w-6 h-6" />
              </span>
              <span>{MOROCCO_CULTURE_UI.sections.food[lang]}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.food.summary[lang]}
            </p>
            <ul className="space-y-1.5 pt-1">
              {activeRegion.food.dishes.map((dish, idx) => (
                <li key={idx} className="text-sm text-[#2B2926] dark:text-[#F3F1EC] font-semibold flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#C28200] shrink-0" />
                  <span>{dish[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. Leur musique & rythmes */}
          <section className="duo-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966] dark:text-[#4AE0A8] flex items-center justify-center shrink-0">
                <Music className="w-5 h-5" />
              </span>
              <span>{MOROCCO_CULTURE_UI.sections.music[lang]}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.music.summary[lang]}
            </p>
            <ul className="space-y-1.5 pt-1">
              {activeRegion.music.styles.map((style, idx) => (
                <li key={idx} className="text-sm text-[#2B2926] dark:text-[#F3F1EC] font-semibold flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#009966] shrink-0" />
                  <span>{style[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Ce qui les caractérise */}
          <section className="duo-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#EDF3FE] dark:bg-[#132544] text-[#1E60D5] dark:text-[#68A2FF] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </span>
              <span>{MOROCCO_CULTURE_UI.sections.signature[lang]}</span>
            </h3>
            <p className="text-sm sm:text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {activeRegion.signature.summary[lang]}
            </p>
            <ul className="space-y-1.5 pt-1">
              {activeRegion.signature.traits.map((trait, idx) => (
                <li key={idx} className="text-sm text-[#2B2926] dark:text-[#F3F1EC] font-semibold flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1E60D5] shrink-0" />
                  <span>{trait[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Infos utiles pour découvrir */}
          <section className="rounded-3xl border-2 border-[#B7E6D3] dark:border-[#1E6B4F] bg-[#EBF8F2] dark:bg-[#0D2E22] p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[#006E49] dark:text-[#4AE0A8] flex items-center gap-2.5">
              <Lightbulb className="w-5 h-5 shrink-0" />
              <span>{MOROCCO_CULTURE_UI.sections.tips[lang]}</span>
            </h3>
            <ul className="space-y-2">
              {activeRegion.tips.map((tip, idx) => (
                <li key={idx} className="text-sm text-[#2B2926] dark:text-[#F3F1EC] font-medium leading-relaxed flex items-start gap-2">
                  <span className="font-display font-bold text-[#009966] dark:text-[#4AE0A8] shrink-0">{idx + 1}.</span>
                  <span>{tip[lang]}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
