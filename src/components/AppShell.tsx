import React from 'react';
import {
  BookmarkCheck,
  BookOpen,
  Clock,
  Compass,
  Crown,
  Dumbbell,
  Headphones,
  LifeBuoy,
  Map,
  Radio,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
} from 'lucide-react';
import { playDarijaTts, usePreferredMoroccanVoice } from '../lib/darijaTts.ts';
import { getTranslations } from '../shared/i18n.ts';
import type { LearnerProfile, LearningProgress, SpokenLanguage } from '../shared/learningPath.ts';
import { getRevisionSnapshot } from '../shared/revisionEngine.ts';
import { ASAD_REQUIRED_LEVELS } from './PremiumAsadChatView.tsx';
import {
  CountryFlag,
  HderBrand,
  MoroccanLanternIcon,
  ThemeSwitchButton,
  ZelligeBand,
} from './MoroccanMotifs.tsx';

export type MainTab =
  | 'path'
  | 'revision'
  | 'training'
  | 'words'
  | 'learned'
  | 'listen'
  | 'sos'
  | 'situations'
  | 'culture'
  | 'premium';

const EXTRA_NAV: Record<
  SpokenLanguage,
  {
    revision: string;
    revisionShort: string;
    levelPrefix: string;
    learned: string;
    listen: string;
    sos: string;
    sosShort: string;
    wordsShort: string;
  }
> = {
  fr: {
    revision: 'Révision',
    revisionShort: 'Réviser',
    levelPrefix: 'Niv.',
    learned: 'Mots appris',
    listen: 'Mode Écoute',
    sos: 'SOS Darija',
    sosShort: 'SOS',
    wordsShort: 'Mots',
  },
  en: {
    revision: 'Review',
    revisionShort: 'Review',
    levelPrefix: 'Lv.',
    learned: 'Learned Words',
    listen: 'Listen Mode',
    sos: 'SOS Darija',
    sosShort: 'SOS',
    wordsShort: 'Words',
  },
  es: {
    revision: 'Repaso',
    revisionShort: 'Repasar',
    levelPrefix: 'Nv.',
    learned: 'Aprendidas',
    listen: 'Modo Escucha',
    sos: 'SOS Dariya',
    sosShort: 'SOS',
    wordsShort: 'Palabras',
  },
  it: {
    revision: 'Ripasso',
    revisionShort: 'Ripassa',
    levelPrefix: 'Lv.',
    learned: 'Imparate',
    listen: 'Ascolto',
    sos: 'SOS Darija',
    sosShort: 'SOS',
    wordsShort: 'Parole',
  },
  de: {
    revision: 'Wiederholung',
    revisionShort: 'Üben',
    levelPrefix: 'Lv.',
    learned: 'Gelernt',
    listen: 'Hörmodus',
    sos: 'SOS Darija',
    sosShort: 'SOS',
    wordsShort: 'Wörter',
  },
  nl: {
    revision: 'Herhaling',
    revisionShort: 'Herhaal',
    levelPrefix: 'Niv.',
    learned: 'Geleerd',
    listen: 'Luistermodus',
    sos: 'SOS Darija',
    sosShort: 'SOS',
    wordsShort: 'Woorden',
  },
};

interface AppShellProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  profile: LearnerProfile;
  progress: LearningProgress;
  isPremium: boolean;
  learnedWordsCount: number;
  onEditProfile: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  profile,
  progress,
  isPremium,
  learnedWordsCount,
  onEditProfile,
  children,
}: AppShellProps) {
  const t = getTranslations(profile.language);
  const extra = EXTRA_NAV[profile.language];
  const levelsDone = progress.completedLessonIds.length;
  const asadUnlockedByLevel = levelsDone >= ASAD_REQUIRED_LEVELS;
  const revisionSnapshot = getRevisionSnapshot(progress.completedLessonIds);
  const [voiceId, setVoiceId] = usePreferredMoroccanVoice();

  const handleSelectVoice = (
    nextVoice: 'othmane-official' | 'ar-MA-JamalNeural' | 'ar-MA-MounaNeural'
  ) => {
    setVoiceId(nextVoice);
    void playDarijaTts({
      textArabic: nextVoice === 'othmane-official' ? 'لاباس عليك' : 'السلام، لاباس عليك؟ مرحبا بيك فالمغرب',
      voiceId: nextVoice,
      clipKey: `voice_preview_${nextVoice}`,
    });
  };

  const desktopNavItems: Array<{
    id: MainTab;
    label: string;
    icon: React.ReactNode;
    accent?: 'saffron' | 'terracotta';
    badge?: string;
  }> = [
    { id: 'path', label: t.nav.path, icon: <Map className="w-5 h-5" /> },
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
    {
      id: 'sos',
      label: extra.sos,
      icon: <LifeBuoy className="w-5 h-5" />,
      accent: 'terracotta',
    },
    { id: 'situations', label: t.nav.situations, icon: <Headphones className="w-5 h-5" /> },
    { id: 'culture', label: t.nav.culture, icon: <Compass className="w-5 h-5" /> },
    {
      id: 'premium',
      label: t.nav.premium,
      icon: <Crown className="w-5 h-5" />,
      accent: 'saffron',
      badge: isPremium
        ? asadUnlockedByLevel
          ? 'PRO'
          : `${levelsDone}/${ASAD_REQUIRED_LEVELS}`
        : undefined,
    },
  ];

  const isWordsHub = activeTab === 'words' || activeTab === 'learned' || activeTab === 'listen';

  const mobileNavItems: Array<{
    id: MainTab;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    accent?: 'saffron';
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
    {
      id: 'premium',
      label: t.nav.premium,
      icon: <Crown className="w-5 h-5" />,
      active: activeTab === 'premium',
      accent: 'saffron',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col transition-colors duration-200">
      <ZelligeBand />

      {/* En-tête mobile compact (<lg) avec accès Révision, SOS Darija et switch Clair/Sombre */}
      <header className="lg:hidden sticky top-0 z-20 bg-[#FDFBF7]/95 dark:bg-[#0F141A]/95 backdrop-blur-md border-b-2 border-[#EAE1D3] dark:border-[#24303F]">
        <div className="px-3.5 h-14 flex items-center justify-between gap-2">
          <HderBrand size="md" onClick={() => onSelectTab('path')} />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectTab('revision')}
              className={`min-h-[38px] px-2.5 rounded-xl font-display text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                activeTab === 'revision'
                  ? 'bg-[#006E49] text-white'
                  : 'bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] border border-[#B7E6D3] dark:border-[#1E5B45] hover:bg-[#D7F0E4] dark:hover:bg-[#164234]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{extra.revisionShort}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('sos')}
              className={`min-h-[38px] px-2.5 rounded-xl font-display text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                activeTab === 'sos'
                  ? 'bg-[#B03D1C] text-white'
                  : 'bg-[#E05A33] text-white hover:bg-[#C94D28]'
              }`}
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>{extra.sosShort}</span>
            </button>

            <span className="hidden xs:inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#006E49] dark:text-[#5CE0B2] whitespace-nowrap">
              <Clock className="w-3.5 h-3.5" />
              {progress.minutesToday}/{profile.dailyGoal}m
            </span>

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
              <HderBrand size="lg" onClick={() => onSelectTab('path')} />
              <MoroccanLanternIcon className="w-7 h-7 shrink-0 opacity-90" />
            </div>

            <nav className="space-y-1" aria-label="Main navigation">
              {desktopNavItems.map((item) => {
                const active = activeTab === item.id;
                const isPro = item.accent === 'saffron';
                const isSos = item.accent === 'terracotta';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full min-h-[44px] px-3.5 py-2 rounded-2xl flex items-center gap-3 font-display text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? isPro
                          ? 'bg-[#FFF6DF] dark:bg-[#3A2D0C] text-[#9A6700] dark:text-[#F6C445] border-2 border-[#F2A900]'
                          : isSos
                            ? 'bg-[#FDF0EB] dark:bg-[#3A1E17] text-[#B03D1C] dark:text-[#F89678] border-2 border-[#E05A33]'
                            : 'bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] border-2 border-[#009966]'
                        : isSos
                          ? 'text-[#B03D1C] dark:text-[#F59578] border-2 border-transparent hover:bg-[#FDF0EB] dark:hover:bg-[#2B1914]'
                          : 'text-[#4F4B45] dark:text-[#CBD5E1] border-2 border-transparent hover:bg-[#F3ECE0] dark:hover:bg-[#1D2734]'
                    }`}
                  >
                    <span
                      className={
                        isPro
                          ? 'text-[#C28200] dark:text-[#F6C445]'
                          : isSos
                            ? 'text-[#E05A33]'
                            : active
                              ? 'text-[#009966] dark:text-[#2DD49F]'
                              : 'text-[#6E6A63] dark:text-[#94A3B8]'
                      }
                    >
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`ml-auto text-[11px] font-extrabold tabular-nums ${
                          isPro
                            ? 'text-[#9A6700] dark:text-[#F6C445]'
                            : 'text-[#006E49] dark:text-[#5CE0B2]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 space-y-2 shrink-0">
            <ThemeSwitchButton lang={profile.language} />

            <div className="rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#18202A] p-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#6E6A63] dark:text-[#9BA8B8] px-1 mb-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#009966] dark:text-[#2DD49F]" />
                <span>
                  {profile.language === 'en'
                    ? 'Official Voice · Darija'
                    : profile.language === 'es'
                      ? 'Voz oficial · Dariya'
                      : profile.language === 'it'
                        ? 'Voce ufficiale · Darija'
                        : profile.language === 'de'
                          ? 'Offizielle Stimme'
                          : profile.language === 'nl'
                            ? 'Officiële stem'
                            : 'Voix officielle · Darija'}
                </span>
              </div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectVoice('othmane-official')}
                  className={`w-full min-h-[34px] px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    voiceId === 'othmane-official' || voiceId === 'gemini-asad'
                      ? 'bg-[#009966] text-white'
                      : 'bg-white dark:bg-[#1E2835] text-[#4F4B45] dark:text-[#CBD5E1] hover:bg-[#F3ECE0] dark:hover:bg-[#263344]'
                  }`}
                >
                  Othmane · Officielle
                </button>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectVoice('ar-MA-JamalNeural')}
                    className={`min-h-[30px] px-2 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                      voiceId === 'ar-MA-JamalNeural'
                        ? 'bg-[#009966] text-white'
                        : 'bg-white dark:bg-[#1E2835] text-[#4F4B45] dark:text-[#CBD5E1] hover:bg-[#F3ECE0] dark:hover:bg-[#263344]'
                    }`}
                  >
                    Jamal · Casa
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectVoice('ar-MA-MounaNeural')}
                    className={`min-h-[30px] px-2 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                      voiceId === 'ar-MA-MounaNeural' || voiceId === 'gemini-salma'
                        ? 'bg-[#009966] text-white'
                        : 'bg-white dark:bg-[#1E2835] text-[#4F4B45] dark:text-[#CBD5E1] hover:bg-[#F3ECE0] dark:hover:bg-[#263344]'
                    }`}
                  >
                    Mouna · Maroc
                  </button>
                </div>
              </div>
            </div>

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
                  onClick={() => onSelectTab('words')}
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
                  onClick={() => onSelectTab('learned')}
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
                  onClick={() => onSelectTab('listen')}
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
        <div className="grid grid-cols-6 items-center h-16 px-0.5">
          {mobileNavItems.map((item) => {
            const isPro = item.accent === 'saffron';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                  item.active
                    ? isPro
                      ? 'text-[#C28200] dark:text-[#F6C445]'
                      : 'text-[#009966] dark:text-[#2DD49F]'
                    : 'text-[#6E6A63] dark:text-[#94A3B8]'
                }`}
              >
                {item.icon}
                <span className="text-[9.5px] font-bold leading-none truncate max-w-[56px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
