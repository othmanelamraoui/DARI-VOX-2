import React, { useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  Crown,
  Lock,
  Play,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import {
  LANGUAGE_OPTIONS,
  TIER_COLORS,
  generatePersonalizedPath,
  type DifficultyTier,
  type LearnerProfile,
  type LearningProgress,
  type LessonNode,
  type SpokenLanguage,
} from '../shared/learningPath.ts';
import { getRevisionSnapshot } from '../shared/revisionEngine.ts';
import {
  CountryFlag,
  HderMascot,
  MoroccanBaboucheIcon,
  MoroccanPanoramaBanner,
  MoroccanTeapotIcon,
  MoroccanUnitEmblem,
} from './MoroccanMotifs.tsx';

import { ASAD_REQUIRED_LEVELS } from './PremiumAsadChatView.tsx';

interface LearningPathViewProps {
  profile: LearnerProfile;
  progress: LearningProgress;
  isPremium: boolean;
  showWelcomeRevisionPrompt: boolean;
  onStartLesson: (lesson: LessonNode) => void;
  onLaunchWelcomeRevision: () => void;
  onOpenRevision: () => void;
  onDismissWelcomeRevision: () => void;
  onToggleNotifications: () => void;
  onOpenAsadPro: () => void;
}

const WELCOME_REV_COPY: Record<
  SpokenLanguage,
  {
    title: (level: number) => string;
    desc: (count: number, level: number) => string;
    startBtn: (level: number) => string;
    cardsBtn: string;
    sidebarBtn: (level: number) => string;
  }
> = {
  fr: {
    title: (lvl) => `Merhba bik ! Révision prête jusqu’au Niveau ${lvl}`,
    desc: (count, lvl) =>
      `Avant de continuer, révise les ${count} mots et phrases que tu as déjà appris du Niveau 1 au Niveau ${lvl}.`,
    startBtn: (lvl) => `Réviser jusqu’au Niveau ${lvl}`,
    cardsBtn: 'Voir mes fiches',
    sidebarBtn: (lvl) => `Réviser (Niv. 1 → ${lvl})`,
  },
  en: {
    title: (lvl) => `Welcome back! Review ready up to Level ${lvl}`,
    desc: (count, lvl) =>
      `Before moving on, review the ${count} words & phrases you already learned from Level 1 to Level ${lvl}.`,
    startBtn: (lvl) => `Review up to Level ${lvl}`,
    cardsBtn: 'Open flashcards',
    sidebarBtn: (lvl) => `Review (Lv. 1 → ${lvl})`,
  },
  es: {
    title: (lvl) => `¡Bienvenido de nuevo! Repaso listo hasta el Nivel ${lvl}`,
    desc: (count, lvl) =>
      `Antes de continuar, repasa las ${count} palabras y frases aprendidas del Nivel 1 al Nivel ${lvl}.`,
    startBtn: (lvl) => `Repasar hasta el Nivel ${lvl}`,
    cardsBtn: 'Ver fichas',
    sidebarBtn: (lvl) => `Repasar (Nv. 1 → ${lvl})`,
  },
  it: {
    title: (lvl) => `Bentornato! Ripasso pronto fino al Livello ${lvl}`,
    desc: (count, lvl) =>
      `Prima di proseguire, ripassa le ${count} parole e frasi imparate dal Livello 1 al Livello ${lvl}.`,
    startBtn: (lvl) => `Ripassa fino al Livello ${lvl}`,
    cardsBtn: 'Vedi schede',
    sidebarBtn: (lvl) => `Ripassa (Lv. 1 → ${lvl})`,
  },
  de: {
    title: (lvl) => `Willkommen zurück! Wiederholung bis Level ${lvl} bereit`,
    desc: (count, lvl) =>
      `Bevor es weitergeht, wiederhole die ${count} Wörter & Sätze, die du von Level 1 bis Level ${lvl} gelernt hast.`,
    startBtn: (lvl) => `Bis Level ${lvl} wiederholen`,
    cardsBtn: 'Karten öffnen',
    sidebarBtn: (lvl) => `Wiederholen (Lv. 1 → ${lvl})`,
  },
  nl: {
    title: (lvl) => `Welkom terug! Herhaling klaar t/m Niveau ${lvl}`,
    desc: (count, lvl) =>
      `Herhaal eerst de ${count} woorden en zinnen die je van Niveau 1 t/m Niveau ${lvl} hebt geleerd.`,
    startBtn: (lvl) => `Herhaal t/m Niveau ${lvl}`,
    cardsBtn: 'Bekijk kaarten',
    sidebarBtn: (lvl) => `Herhalen (Niv. 1 → ${lvl})`,
  },
};

const UNIT_BANNER_STYLES: Record<
  'emerald' | 'majorelle' | 'terracotta' | 'saffron',
  { bg: string; lip: string; text: string; sub: string; nodeClass: string }
> = {
  emerald: {
    bg: 'bg-[#009966]',
    lip: 'border-b-[5px] border-[#006E49]',
    text: 'text-white',
    sub: 'text-white/85',
    nodeClass: 'duo-btn-emerald',
  },
  majorelle: {
    bg: 'bg-[#1E60D5]',
    lip: 'border-b-[5px] border-[#134299]',
    text: 'text-white',
    sub: 'text-white/85',
    nodeClass: 'duo-btn-majorelle',
  },
  terracotta: {
    bg: 'bg-[#E05A33]',
    lip: 'border-b-[5px] border-[#B03D1C]',
    text: 'text-white',
    sub: 'text-white/85',
    nodeClass: 'duo-btn-terracotta',
  },
  saffron: {
    bg: 'bg-[#F2A900]',
    lip: 'border-b-[5px] border-[#C28200]',
    text: 'text-[#2B2926]',
    sub: 'text-[#2B2926]/80',
    nodeClass: 'duo-btn-saffron',
  },
};

const WINDING_OFFSETS = ['translate-x-0', 'translate-x-10 sm:translate-x-14', '-translate-x-10 sm:-translate-x-14'];

type ActFilter = 'all' | 'act1' | 'act2' | 'act3' | 'act4' | 'act5';

const ACT_TABS: Array<{
  id: ActFilter;
  min: number;
  max: number;
  label: Record<SpokenLanguage, string>;
  range: string;
}> = [
  {
    id: 'all',
    min: 1,
    max: 500,
    range: '1–500',
    label: { fr: 'Tout', en: 'All', es: 'Todo', it: 'Tutto', de: 'Alle', nl: 'Alles' },
  },
  {
    id: 'act1',
    min: 1,
    max: 100,
    range: '1–100',
    label: { fr: 'Acte I · Bases', en: 'Act I · Basics', es: 'Acto I · Bases', it: 'Atto I · Basi', de: 'Akt I · Basis', nl: 'Acte I · Basis' },
  },
  {
    id: 'act2',
    min: 101,
    max: 200,
    range: '101–200',
    label: { fr: 'Acte II · Mécanique', en: 'Act II · Grammar', es: 'Acto II · Gramática', it: 'Atto II · Grammatica', de: 'Akt II · Grammatik', nl: 'Acte II · Grammatica' },
  },
  {
    id: 'act3',
    min: 201,
    max: 300,
    range: '201–300',
    label: { fr: 'Acte III · Vie & Codes', en: 'Act III · Real Life', es: 'Acto III · Vida real', it: 'Atto III · Vita reale', de: 'Akt III · Alltag', nl: 'Acte III · Dagelijks' },
  },
  {
    id: 'act4',
    min: 301,
    max: 400,
    range: '301–400',
    label: { fr: 'Acte IV · Subtilités', en: 'Act IV · Nuance', es: 'Acto IV · Matices', it: 'Atto IV · Sfumature', de: 'Akt IV · Feinheiten', nl: 'Acte IV · Nuances' },
  },
  {
    id: 'act5',
    min: 401,
    max: 500,
    range: '401–500',
    label: { fr: 'Acte V · Maître 500', en: 'Act V · Master 500', es: 'Acto V · Maestro 500', it: 'Atto V · Maestro 500', de: 'Akt V · Meister 500', nl: 'Acte V · Meester 500' },
  },
];

export function LearningPathView({
  profile,
  progress,
  isPremium,
  showWelcomeRevisionPrompt,
  onStartLesson,
  onLaunchWelcomeRevision,
  onOpenRevision,
  onDismissWelcomeRevision,
  onToggleNotifications,
  onOpenAsadPro,
}: LearningPathViewProps) {
  const lang = profile.language;
  const t = getTranslations(lang);
  const welcomeCopy = WELCOME_REV_COPY[lang];
  const [selectedAct, setSelectedAct] = useState<ActFilter>('all');

  const units = generatePersonalizedPath(profile);
  const allLessons = units.flatMap((u) => u.lessons);
  const revisionSnapshot = getRevisionSnapshot(progress.completedLessonIds);

  const activeActSpec = ACT_TABS.find((a) => a.id === selectedAct) ?? ACT_TABS[0];
  const visibleUnits =
    selectedAct === 'all'
      ? units
      : units.filter((u) => u.minLevel >= activeActSpec.min && u.maxLevel <= activeActSpec.max);

  const firstUnfinished = allLessons.findIndex(
    (l) => !progress.completedLessonIds.includes(l.id)
  );
  const activeLessonIndex =
    firstUnfinished === -1 ? allLessons.length - 1 : firstUnfinished;
  const activeLessonId = allLessons[activeLessonIndex]?.id;

  const tierMeta = t.tiers[progress.currentTier];
  const tierColor = TIER_COLORS[progress.currentTier];
  const langObj = LANGUAGE_OPTIONS.find((l) => l.id === lang);
  const dailyPct = Math.min(100, Math.round((progress.minutesToday / profile.dailyGoal) * 100));
  const totalAnswered = progress.totalCorrect + progress.totalWrong;
  const accuracy =
    totalAnswered > 0 ? Math.round((progress.totalCorrect / totalAnswered) * 100) : null;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 items-start">
        {/* COLONNE PRINCIPALE : PANORAMA MAROCAIN + 30 UNITÉS DU NIVEAU 1 AU NIVEAU 500 MAÎTRISE */}
        <div className="space-y-7">
          {/* Panorama illustré Maroc × Duolingo (Atlas, Koutoubia, Dunes du Sahara, Oasis, Zellige) */}
          <MoroccanPanoramaBanner
            title={
              lang === 'en'
                ? 'Welcome to Darivox — From Casablanca to the Sahara'
                : lang === 'es'
                  ? 'Bienvenido a Darivox — De Casablanca al Sáhara'
                  : lang === 'it'
                    ? 'Benvenuto su Darivox — Da Casablanca al Sahara'
                    : lang === 'de'
                      ? 'Willkommen bei Darivox — Von Casablanca bis zur Sahara'
                      : lang === 'nl'
                        ? 'Welkom bij Darivox — Van Casablanca tot de Sahara'
                        : 'Merhba bik f Darivox — De l’Atlas aux dunes du Sahara'
            }
            subtitle={
              lang === 'en'
                ? `${progress.completedLessonIds.length} / ${allLessons.length} lessons completed · ${progress.xp} XP`
                : `${progress.completedLessonIds.length} / ${allLessons.length} leçons terminées · ${progress.xp} ${t.path.pointsLabel}`
            }
          />

          {/* Proposition automatique de révision à la reconnexion selon l'avancement */}
          {showWelcomeRevisionPrompt && revisionSnapshot.hasProgress && (
            <div
              role="region"
              aria-label="Revision proposal"
              className="rounded-3xl border-2 border-[#009966] bg-[#EBF8F2] dark:bg-[#113429] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-xs"
            >
              <HderMascot
                mood="welcome"
                className="w-20 h-20 shrink-0"
                alt="Asad"
              />
              <div className="flex-1 min-w-0 text-center sm:text-left space-y-1.5">
                <div className="flex items-center justify-center sm:justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-[#006E49] dark:text-[#5CE0B2]">
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>{welcomeCopy.title(revisionSnapshot.reachedLevelNumber)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onDismissWelcomeRevision}
                    aria-label="Close"
                    className="hidden sm:flex min-w-[36px] min-h-[36px] items-center justify-center rounded-xl text-[#006E49] dark:text-[#5CE0B2] hover:bg-white/60 dark:hover:bg-white/10 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-[#2B2926] dark:text-[#E2E8F0] leading-relaxed">
                  {welcomeCopy.desc(
                    revisionSnapshot.items.length,
                    revisionSnapshot.reachedLevelNumber
                  )}
                </p>
                <div className="pt-1.5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <button
                    type="button"
                    onClick={onLaunchWelcomeRevision}
                    className="min-h-[42px] px-4 duo-btn duo-btn-emerald text-xs sm:text-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{welcomeCopy.startBtn(revisionSnapshot.reachedLevelNumber)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenRevision}
                    className="min-h-[42px] px-4 duo-btn duo-btn-outline text-xs sm:text-sm"
                  >
                    {welcomeCopy.cardsBtn}
                  </button>
                  <button
                    type="button"
                    onClick={onDismissWelcomeRevision}
                    className="sm:hidden text-xs font-bold text-[#006E49] dark:text-[#5CE0B2] underline px-2 py-1 cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Carte mobile/tablette compacte du niveau & objectif */}
          <div className="xl:hidden duo-card p-4 flex items-center gap-4">
            <HderMascot
              mood="welcome"
              className="w-16 h-16 shrink-0"
              alt="Asad"
            />
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-display text-sm font-bold truncate"
                  style={{ color: tierColor.color }}
                >
                  {tierMeta.name}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-[#6E6A63]">
                  {progress.xp} {t.path.pointsLabel}
                </span>
              </div>
              <div className="duo-progress-track">
                <div className="duo-progress-fill" style={{ width: `${dailyPct}%` }} />
              </div>
              <div className="text-xs text-[#6E6A63] tabular-nums flex items-center gap-2">
                <CountryFlag lang={lang} className="w-5 h-3.5" />
                <span>
                  {t.path.dailyGoalTitle} : {progress.minutesToday} / {profile.dailyGoal} min
                </span>
              </div>
            </div>
          </div>

          {/* Carte déblocage Discussion avec Asad dès 3 niveaux terminés + théière marocaine */}
          <div
            className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row items-center justify-between gap-3.5 ${
              progress.completedLessonIds.length >= ASAD_REQUIRED_LEVELS
                ? 'bg-[#FFF6DF] dark:bg-[#33270D] border-[#F2A900]'
                : 'bg-white dark:bg-[#18202A] border-[#EAE1D3] dark:border-[#2B3849]'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  progress.completedLessonIds.length >= ASAD_REQUIRED_LEVELS
                    ? 'bg-[#F2A900]/25 dark:bg-[#F2A900]/20'
                    : 'bg-[#FAF6EE] dark:bg-[#1E2835]'
                }`}
              >
                <MoroccanTeapotIcon className="w-10 h-10" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm sm:text-base font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {progress.completedLessonIds.length >= ASAD_REQUIRED_LEVELS
                    ? lang === 'en'
                      ? 'Asad Chat Unlocked (3+ levels)!'
                      : 'Discussion avec Asad débloquée (3+ niveaux) !'
                    : lang === 'en'
                      ? `Pass ${ASAD_REQUIRED_LEVELS} levels to chat with Asad (${progress.completedLessonIds.length}/${ASAD_REQUIRED_LEVELS})`
                      : `Passe ${ASAD_REQUIRED_LEVELS} niveaux pour discuter avec Asad (${progress.completedLessonIds.length}/${ASAD_REQUIRED_LEVELS})`}
                </div>
                <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">
                  {progress.completedLessonIds.length >= ASAD_REQUIRED_LEVELS
                    ? isPremium
                      ? lang === 'en'
                        ? 'You start the conversation — Asad is waiting!'
                        : 'C’est toi qui lances la discussion — Asad t’attend !'
                      : lang === 'en'
                        ? 'Available for Darivox Pro subscribers.'
                        : 'Disponible pour les abonnés Darivox Pro.'
                    : lang === 'en'
                      ? 'Once 3 levels are done, Pro subscribers can start a chat with Asad.'
                      : 'Dès 3 niveaux réussis, les abonnés Pro peuvent lancer un échange avec Asad.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAsadPro}
              className={`min-h-[42px] px-4 duo-btn text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                progress.completedLessonIds.length >= ASAD_REQUIRED_LEVELS
                  ? 'duo-btn-saffron'
                  : 'duo-btn-outline'
              }`}
            >
              {t.nav.premium}
            </button>
          </div>

          {/* Navigation rapide des 5 Actes (Niveaux 1 → 500 · 30 Unités · 90 Leçons) */}
          <div className="duo-card p-3.5 sm:p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] inline-flex items-center gap-2">
                <MoroccanBaboucheIcon className="w-6 h-6 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Mastery Path · Levels 1 → 500'
                    : lang === 'es'
                      ? 'Camino de Maestría · Niveles 1 → 500'
                      : lang === 'it'
                        ? 'Percorso Maestria · Livelli 1 → 500'
                        : lang === 'de'
                          ? 'Meisterpfad · Level 1 → 500'
                          : lang === 'nl'
                            ? 'Meesterpad · Niveaus 1 → 500'
                            : 'Parcours Maîtrise · Niveaux 1 → 500'}
                </span>
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-[#006E49] dark:text-[#5CE0B2]">
                {progress.completedLessonIds.length} / {allLessons.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ACT_TABS.map((act) => {
                const isSelected = selectedAct === act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setSelectedAct(act.id)}
                    className={`min-h-[36px] px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#009966] text-white'
                        : 'bg-[#FAF6EE] dark:bg-[#1E2835] text-[#4F4B45] dark:text-[#CBD5E1] border border-[#E5DDD0] dark:border-[#2B3849] hover:bg-[#F3ECE0] dark:hover:bg-[#263344]'
                    }`}
                  >
                    {act.label[lang]} ({act.range})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Les 30 Unités progressives du Niveau 1 jusqu'au Niveau 500 Maître Absolu */}
          {visibleUnits.map((unit, unitIdx) => {
            const banner = UNIT_BANNER_STYLES[unit.accent];
            const firstUnitLesson = unit.lessons[0];
            const firstUnitGlobalIdx = allLessons.findIndex((l) => l.id === firstUnitLesson.id);
            const unitLocked = firstUnitGlobalIdx > activeLessonIndex;

            return (
              <section key={unit.id} className="space-y-6">
                <div
                  className={`relative overflow-hidden rounded-3xl p-5 sm:p-6 ${banner.bg} ${banner.lip} ${banner.text} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                >
                  <div
                    aria-hidden="true"
                    className="moroccan-zellige-bg absolute inset-0 opacity-35 pointer-events-none"
                  />
                  <div className="relative z-10 min-w-0">
                    <div className={`text-xs font-bold tracking-wide flex items-center gap-2 ${banner.sub}`}>
                      <span>
                        {t.path.unitPrefix} {unit.order} · {t.path.levelLabel} {unit.levelRange}
                      </span>
                      {unit.isFinal100 && (
                        <span className="inline-flex items-center gap-1 font-extrabold">
                          · <Crown className="w-3.5 h-3.5" /> {t.path.finalBadge}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                      {unit.title[lang]}
                    </h2>
                    <p className={`text-sm mt-1 ${banner.sub}`}>{unit.subtitle[lang]}</p>
                  </div>

                  <div className="relative z-10 flex items-center gap-3 shrink-0">
                    {unitLocked && (
                      <button
                        type="button"
                        onClick={() => onStartLesson(firstUnitLesson)}
                        className="min-h-[42px] px-3.5 rounded-xl bg-white/20 hover:bg-white/30 text-current text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                      >
                        {t.path.jumpHere}
                      </button>
                    )}
                    <div className="w-13 h-13 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                      <MoroccanUnitEmblem index={unit.order - 1 + unitIdx * 0} className="w-10 h-10" />
                    </div>
                  </div>
                </div>

                {/* Nœuds circulaires 3D sinueux */}
                <div className="flex flex-col items-center gap-7 py-2">
                  {unit.lessons.map((lesson, idx) => {
                    const globalIdx = allLessons.findIndex((l) => l.id === lesson.id);
                    const isCompleted = progress.completedLessonIds.includes(lesson.id);
                    const isActive = lesson.id === activeLessonId;
                    const isFinalMasteryNode = lesson.levelNumber === 500;
                    const isCenturyCap = lesson.levelNumber % 100 === 0;
                    const isUnlocked =
                      isCompleted || isActive || globalIdx <= activeLessonIndex || isCenturyCap;
                    const offsetClass = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];

                    return (
                      <div
                        key={lesson.id}
                        className={`relative flex items-center justify-center ${offsetClass}`}
                      >
                        {isActive && (
                          <div className="hidden sm:block absolute -left-36 top-1/2 -translate-y-1/2 pointer-events-none">
                            <HderMascot
                              mood="welcome"
                              className="w-28 h-28"
                              alt="Asad"
                            />
                          </div>
                        )}

                        {isFinalMasteryNode && !isActive && (
                          <div className="hidden sm:block absolute -right-36 top-1/2 -translate-y-1/2 pointer-events-none">
                            <HderMascot
                              mood="celebrate"
                              className="w-28 h-28"
                              alt="Asad Niveau 500"
                            />
                          </div>
                        )}

                        <div className="flex flex-col items-center gap-2">
                          {isActive && (
                            <span className="font-display text-xs font-bold text-[#006E49] dark:text-[#5CE0B2] bg-white dark:bg-[#18202A] border-2 border-[#009966] rounded-xl px-3 py-1 shadow-xs">
                              {t.path.startLabel}
                            </span>
                          )}

                          <button
                            type="button"
                            disabled={!isUnlocked}
                            onClick={() => onStartLesson(lesson)}
                            aria-label={`${lesson.title[lang]} (${t.path.levelLabel} ${lesson.levelNumber})`}
                            className={`w-20 h-20 rounded-full flex items-center justify-center transition-transform ${
                              isCompleted
                                ? 'duo-btn duo-btn-saffron rounded-full!'
                                : isFinalMasteryNode
                                  ? 'duo-btn duo-btn-terracotta rounded-full! ring-6 ring-[#F2A900]/40'
                                  : isCenturyCap
                                    ? 'duo-btn duo-btn-saffron rounded-full! ring-4 ring-[#F2A900]/30'
                                    : isActive
                                      ? `duo-btn ${banner.nodeClass} rounded-full! ring-6 ring-[#009966]/20`
                                      : 'bg-[#EAE1D3] dark:bg-[#222D3B] text-[#9B948A] dark:text-[#64748B] border-2 border-[#DDD3C3] dark:border-[#2E3C4E] border-b-[5px] cursor-not-allowed'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-8 h-8 stroke-[3]" />
                            ) : isFinalMasteryNode || isCenturyCap ? (
                              <Crown className="w-8 h-8" />
                            ) : isActive ? (
                              <Play className="w-8 h-8 fill-current ml-0.5" />
                            ) : (
                              <Lock className="w-6 h-6" />
                            )}
                          </button>

                          <div className="text-center max-w-[210px]">
                            <div className="font-mono text-[11px] font-bold text-[#6E6A63] dark:text-[#9BA8B8] tabular-nums">
                              {t.path.levelLabel} {lesson.levelNumber}
                            </div>
                            <div className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                              {lesson.title[lang]}
                            </div>
                            <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-snug">
                              {lesson.subtitle[lang]}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* COLONNE LATÉRALE DROITE DESKTOP : COACH ASAD & PROGRESSION AUTOMATIQUE */}
        <aside className="hidden xl:block sticky top-6 space-y-5">
          <div className="duo-card p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <HderMascot
                mood="welcome"
                className="w-20 h-20 shrink-0"
                alt="Asad"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                  {t.path.adaptiveCardTitle}
                </div>
                <div
                  className="font-display text-lg font-bold leading-tight mt-0.5"
                  style={{ color: tierColor.color }}
                >
                  {tierMeta.shortName}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6E6A63] dark:text-[#9BA8B8] mt-1">
                  <CountryFlag lang={lang} className="w-5 h-3.5" />
                  <span>{langObj?.nativeLabel}</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="grid grid-cols-5 gap-1.5">
                {([1, 2, 3, 4, 5] as DifficultyTier[]).map((tierNum) => (
                  <div
                    key={tierNum}
                    className={`h-2.5 rounded-full transition-colors ${
                      tierNum <= progress.currentTier ? 'bg-[#009966]' : 'bg-[#EAE1D3] dark:bg-[#2B3849]'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">{tierMeta.description}</p>
            </div>

            <div className="pt-3 border-t border-[#EAE1D3] dark:border-[#2B3849] space-y-3">
              <p className="text-xs text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
                {t.path.adaptiveCardDesc}
              </p>
              {revisionSnapshot.hasProgress && (
                <button
                  type="button"
                  onClick={onOpenRevision}
                  className="w-full min-h-[42px] px-3 duo-btn duo-btn-emerald text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{welcomeCopy.sidebarBtn(revisionSnapshot.reachedLevelNumber)}</span>
                </button>
              )}
            </div>
          </div>

          <div className="duo-card p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                {t.path.dailyGoalTitle}
              </h3>
              <span className="font-mono text-sm font-bold tabular-nums text-[#006E49] dark:text-[#4AE0A8]">
                {progress.minutesToday} / {profile.dailyGoal} min
              </span>
            </div>

            <div className="duo-progress-track">
              <div className="duo-progress-fill" style={{ width: `${dailyPct}%` }} />
            </div>

            <div className="flex items-center justify-between text-xs font-semibold text-[#6E6A63] dark:text-[#9BA8B8] pt-1">
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#F2A900] fill-current" />
                {progress.xp} {t.path.pointsLabel}
              </span>
              <span className="tabular-nums">
                {accuracy !== null
                  ? `${t.path.accuracyLabel} : ${accuracy}%`
                  : t.path.readyToStart}
              </span>
            </div>
          </div>

          <div className="duo-card p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  profile.notifications === 'granted'
                    ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966] dark:text-[#4AE0A8]'
                    : 'bg-[#F3ECE0] dark:bg-[#1E2A38] text-[#6E6A63] dark:text-[#9BA8B8]'
                }`}
              >
                {profile.notifications === 'granted' ? (
                  <Bell className="w-5 h-5" />
                ) : (
                  <BellOff className="w-5 h-5" />
                )}
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {t.path.remindersTitle}
                </div>
                <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">
                  {profile.notifications === 'granted'
                    ? t.path.remindersOn
                    : t.path.remindersOff}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleNotifications}
              className="min-h-[40px] px-3 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] hover:bg-[#FAF6EE] dark:hover:bg-[#253344] text-xs font-bold text-[#2B2926] dark:text-[#F3F1EC] cursor-pointer shrink-0"
            >
              {profile.notifications === 'granted' ? t.path.turnOff : t.path.turnOn}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
