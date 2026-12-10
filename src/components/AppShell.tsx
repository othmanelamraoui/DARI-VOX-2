import React from 'react';
import {
  BookmarkCheck,
  BookOpen,
  Compass,
  Dumbbell,
  Headphones,
  Map,
  Radio,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import type { LearnerProfile, LearningProgress, SpokenLanguage } from '../shared/learningPath.ts';
import { getRevisionSnapshot } from '../shared/revisionEngine.ts';
import { playNavTickSound } from '../lib/soundEffects.ts';
import { SfxToggleButton } from './FeedbackBurst.tsx';
import {
  CountryFlag,
  HderBrand,
  MoroccanLanternIcon,
  ThemeSwitchButton,
  ZelligeBand,
} from './MoroccanMotifs.tsx';
import { MoroccanDirhamCoin } from './MoroccanRewardArt.tsx';

export type MainTab =
  | 'path'
  | 'progress'
  | 'revision'
  | 'training'
  | 'words'
  | 'learned'
  | 'listen'
  | 'situations'
  | 'culture';

const EXTRA_NAV: Record<
  SpokenLanguage,
  {
    progress: string;
    revision: string;
    revisionShort: string;
    levelPrefix: string;
    learned: string;
    listen: string;
    wordsShort: string;
  }
> = {
  fr: {
    progress: 'Progression & DH',
    revision: 'Révision',
    revisionShort: 'Réviser',
    levelPrefix: 'Niv.',
    learned: 'Mots appris',
    listen: 'Mode Écoute',
    wordsShort: 'Mots',
  },
  en: {
    progress: 'Progress & DH',
    revision: 'Review',
    revisionShort: 'Review',
    levelPrefix: 'Lv.',
    learned: 'Learned Words',
    listen: 'Listen Mode',
    wordsShort: 'Words',
  },
  es: {
    progress: 'Progreso y DH',
    revision: 'Repaso',
    revisionShort: 'Repasar',
    levelPrefix: 'Nv.',
    learned: 'Aprendidas',
    listen: 'Modo Escucha',
    wordsShort: 'Palabras',
  },
  it: {
    progress: 'Progressi e DH',
    revision: 'Ripasso',
    revisionShort: 'Ripassa',
    levelPrefix: 'Lv.',
    learned: 'Imparate',
    listen: 'Ascolto',
    wordsShort: 'Parole',
  },
  de: {
    progress: 'Fortschritt & DH',
    revision: 'Wiederholung',
    revisionShort: 'Üben',
    levelPrefix: 'Lv.',
    learned: 'Gelernt',
    listen: 'Hörmodus',
    wordsShort: 'Wörter',
  },
  nl: {
    progress: 'Voortgang & DH',
    revision: 'Herhaling',
    revisionShort: 'Herhaal',
    levelPrefix: 'Niv.',
    learned: 'Geleerd',
    listen: 'Luistermodus',
    wordsShort: 'Woorden',
  },
};

interface AppShellProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  profile: LearnerProfile;
  progress: LearningProgress;
  learnedWordsCount: number;
  onEditProfile: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  profile,
  progress,
  learnedWordsCount,
  onEditProfile,
  children,
}: AppShellProps) {
  const t = getTranslations(profile.language);
  const extra = EXTRA_NAV[profile.language];
  const revisionSnapshot = getRevisionSnapshot(progress.completedLessonIds);

  function handleNavSelect(tab: MainTab) {
    if (tab !== activeTab) {
      playNavTickSound();
    }
    onSelectTab(tab);
  }

  const desktopNavItems: Array<{
    id: MainTab;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }> = [
    { id: 'path', label: t.nav.path, icon: <Map className="w-5 h-5" /> },
    {
      id: 'progress',
      label: extra.progress,
      icon: <MoroccanDirhamCoin className="w-5 h-5 shrink-0" />,
      badge: `${progress.xp} DH`,
    },
    {
      id: 'revision',
      label: extra.revision,
      icon: <RotateCcw className="w-5 h-5" />,
      badge: revisionSnapshot.hasProgress
        ? `${extra.levelPrefix} ${revisionSnapshot.reachedLevelNumber}`
        : undefined,
    },
    { id: 'training', label: t.nav.training, icon: <Dumbbell className="w-5 h-5" /> },
    { id: 'words', label: t.nav.words, icon: <BookOpen className="w-5 h-5" /> },
    {
      id: 'learned',
      label: extra.learned,
      icon: <BookmarkCheck className="w-5 h-5" />,
      badge: learnedWordsCount > 0 ? String(learnedWordsCount) : undefined,
    },
    { id: 'listen', label: extra.listen, icon: <Radio className="w-5 h-5" /> },
    { id: 'situations', label: t.nav.situations, icon: <Headphones className="w-5 h-5" /> },
    { id: 'culture', label: t.nav.culture, icon: <Compass className="w-5 h-5" /> },
  ];

  const isWordsHub = activeTab === 'words' || activeTab === 'learned' || activeTab === 'listen';

  const mobileNavItems: Array<{
    id: MainTab;
    label: string;
    icon: React.ReactNode;
    active: boolean;
  }> = [
    { id: 'path', label: t.nav.path, icon: <Map className="w-5 h-5" />, active: activeTab === 'path' },
    {
      id: 'training',
      label: t.nav.training,
      icon: <Dumbbell className="w-5 h-5" />,
      active: activeTab === 'training',
    },
    {
      id: 'words',
      label: extra.wordsShort,
      icon: <BookOpen className="w-5 h-5" />,
      active: isWordsHub,
    },
    {
      id: 'situations',
      label: t.nav.situations,
      icon: <Headphones className="w-5 h-5" />,
      active: activeTab === 'situations',
    },
    {
      id: 'culture',
      label: t.nav.culture,
      icon: <Compass className="w-5 h-5" />,
      active: activeTab === 'culture',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col transition-colors duration-200">
      <ZelligeBand />

      {/* En-tête mobile compact (<lg) avec accès Révision, effets sonores et switch Clair/Sombre */}
      <header className="lg:hidden sticky top-0 z-20 bg-[#FDFBF7]/95 dark:bg-[#0F141A]/95 backdrop-blur-md border-b-2 border-[#EAE1D3] dark:border-[#24303F]">
        <div className="px-3.5 h-14 flex items-center justify-between gap-2">
          <HderBrand size="md" onClick={() => handleNavSelect('path')} />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleNavSelect('progress')}
              aria-label={extra.progress}
              className={`min-h-[38px] px-2.5 rounded-xl font-display text-xs font-bold tabular-nums inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'progress'
                  ? 'bg-[#C28200] text-white'
                  : 'bg-[#FFF6DC] dark:bg-[#2F250F] text-[#9A6700] dark:text-[#F6C445] border border-[#E5A000]/50 dark:border-[#8C6514] hover:bg-[#FDECB8] dark:hover:bg-[#3C2F13]'
              }`}
            >
              <MoroccanDirhamCoin className="w-4 h-4 shrink-0" />
              <span>{progress.xp} DH</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavSelect('revision')}
              className={`min-h-[38px] px-2.5 rounded-xl font-display text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                activeTab === 'revision'
                  ? 'bg-[#006E49] text-white'
                  : 'bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] border border-[#B7E6D3] dark:border-[#1E5B45] hover:bg-[#D7F0E4] dark:hover:bg-[#164234]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">{extra.revisionShort}</span>
            </button>

            <SfxToggleButton lang={profile.language} compact />
            <ThemeSwitchButton lang={profile.language} compact />

            <button
              type="button"
              onClick={onEditProfile}
              aria-label={t.nav.profile}
              className="min-h-[38px] px-2 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#18202A] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2835] flex items-center gap-1.5 cursor-pointer"
            >
              <CountryFlag lang={profile.language} className="w-5 h-3.5" />
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#4F4B45] dark:text-[#CBD5E1]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mise en page Desktop (barre latérale gauche façon Duolingo × Maroc + contenu) */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r-2 border-[#EAE1D3] dark:border-[#24303F] bg-[#FDFBF7] dark:bg-[#121922] px-4 py-5 sticky top-3 h-[calc(100vh-12px)] justify-between overflow-y-auto transition-colors">
          <div className="space-y-5">
            <div className="px-2 flex items-center justify-between gap-2">
              <HderBrand size="lg" onClick={() => handleNavSelect('path')} />
              <MoroccanLanternIcon className="w-7 h-7 shrink-0 opacity-90" />
            </div>

            <nav className="space-y-1" aria-label="Main navigation">
              {desktopNavItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavSelect(item.id)}
                    className={`w-full min-h-[44px] px-3.5 py-2 rounded-2xl flex items-center gap-3 font-display text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] border-2 border-[#009966]'
                        : 'text-[#4F4B45] dark:text-[#CBD5E1] border-2 border-transparent hover:bg-[#F3ECE0] dark:hover:bg-[#1D2734]'
                    }`}
                  >
                    <span
                      className={
                        active
                          ? 'text-[#009966] dark:text-[#2DD49F]'
                          : 'text-[#6E6A63] dark:text-[#94A3B8]'
                      }
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto text-[11px] font-extrabold tabular-nums text-[#006E49] dark:text-[#5CE0B2]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 space-y-2 shrink-0">
            <SfxToggleButton lang={profile.language} />
            <ThemeSwitchButton lang={profile.language} />

            <button
              type="button"
              onClick={onEditProfile}
              className="w-full min-h-[48px] px-3.5 py-2 rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#18202A] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2835] flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <CountryFlag lang={profile.language} className="w-7 h-5" />
                <span className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
                  {t.nav.profile}
                </span>
              </span>
              <SlidersHorizontal className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8] shrink-0" />
            </button>
          </div>
        </aside>

        {/* Contenu principal */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {/* Barre de sous-onglets unifiée pour Nouveaux mots · Mots appris · Mode Écoute */}
          {isWordsHub && (
            <div className="max-w-4xl mx-auto mb-5">
              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F3ECE0] dark:bg-[#18202A] p-1.5 border-2 border-[#E5DDD0] dark:border-[#2B3849]">
                <button
                  type="button"
                  onClick={() => handleNavSelect('words')}
                  className={`min-h-[42px] px-2.5 rounded-xl font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === 'words'
                      ? 'bg-white dark:bg-[#24303F] text-[#006E49] dark:text-[#5CE0B2] shadow-xs'
                      : 'text-[#4F4B45] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC]'
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.nav.words}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavSelect('learned')}
                  className={`min-h-[42px] px-2.5 rounded-xl font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === 'learned'
                      ? 'bg-white dark:bg-[#24303F] text-[#006E49] dark:text-[#5CE0B2] shadow-xs'
                      : 'text-[#4F4B45] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC]'
                  }`}
                >
                  <BookmarkCheck className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {extra.learned} ({learnedWordsCount})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavSelect('listen')}
                  className={`min-h-[42px] px-2.5 rounded-xl font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === 'listen'
                      ? 'bg-white dark:bg-[#24303F] text-[#1E60D5] dark:text-[#7EB0FF] shadow-xs'
                      : 'text-[#4F4B45] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC]'
                  }`}
                >
                  <Radio className="w-4 h-4 shrink-0" />
                  <span className="truncate">{extra.listen}</span>
                </button>
              </div>
            </div>
          )}

          {children}
        </main>
      </div>

      {/* Barre d'onglets inférieure mobile (<lg) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#121922]/95 backdrop-blur-md border-t-2 border-[#EAE1D3] dark:border-[#24303F] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16 px-1">
          {mobileNavItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavSelect(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                item.active
                  ? 'text-[#009966] dark:text-[#2DD49F]'
                  : 'text-[#6E6A63] dark:text-[#94A3B8]'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-bold leading-none truncate max-w-[64px]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
