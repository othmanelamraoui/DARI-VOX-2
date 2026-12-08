import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  Clock,
  Compass,
  Coffee,
  Landmark,
  Users,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import {
  DAILY_GOAL_OPTIONS,
  LANGUAGE_OPTIONS,
  LEVEL_CHOICE_OPTIONS,
  MOTIVATION_IDS,
  TIER_COLORS,
  mapInitialLevelToTier,
  type DailyGoalMinutes,
  type LearnerProfile,
  type LearningMotivation,
  type NotificationPreference,
  type SelfAssessedLevel,
  type SpokenLanguage,
} from '../shared/learningPath.ts';
import {
  CountryFlag,
  HderBrand,
  HderMascot,
  LevelSignalBars,
  MoroccanBaboucheIcon,
  MoroccanDesertIcon,
  MoroccanDjellabaIcon,
  MoroccanTeapotIcon,
  ThemeSwitchButton,
  ZelligeBand,
} from './MoroccanMotifs.tsx';

interface ProfileOnboardingProps {
  initialProfile?: LearnerProfile | null;
  onComplete: (profile: LearnerProfile) => void;
  onCancel?: () => void;
}

type OnboardingStep = 1 | 2 | 3 | 4 | 5 | 6;

const MOTIVATION_ICONS: Record<LearningMotivation, React.ReactNode> = {
  connect: <MoroccanTeapotIcon className="w-7 h-7" />,
  culture: <MoroccanDjellabaIcon className="w-7 h-7" />,
  travel: <MoroccanDesertIcon className="w-7 h-7" />,
  daily: <MoroccanBaboucheIcon className="w-7 h-7" />,
};

const MOTIVATION_ICON_COLORS: Record<LearningMotivation, string> = {
  connect: 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966]',
  culture: 'bg-[#EDF3FE] dark:bg-[#132544] text-[#1E60D5]',
  travel: 'bg-[#FDF0EB] dark:bg-[#361A12] text-[#E05A33]',
  daily: 'bg-[#FFF6DF] dark:bg-[#33270A] text-[#9A6700]',
};

export function ProfileOnboarding({
  initialProfile,
  onComplete,
  onCancel,
}: ProfileOnboardingProps) {
  const [step, setStep] = useState<OnboardingStep>(1);
  const [language, setLanguage] = useState<SpokenLanguage>(
    initialProfile?.language ?? 'fr'
  );
  const [motivation, setMotivation] = useState<LearningMotivation | null>(
    initialProfile?.motivation ?? null
  );
  const [level, setLevel] = useState<SelfAssessedLevel | null>(
    initialProfile?.initialLevel ?? null
  );
  const [dailyGoal, setDailyGoal] = useState<DailyGoalMinutes>(
    initialProfile?.dailyGoal ?? 10
  );
  const [notifications, setNotifications] = useState<NotificationPreference | null>(
    initialProfile?.notifications ?? null
  );
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);
  const [requestingNotif, setRequestingNotif] = useState(false);

  // Toute l'interface bascule immédiatement dans la langue choisie !
  const t = getTranslations(language);
  const progressPercent = step === 6 ? 100 : (step / 5) * 100;

  function goBack() {
    if (step > 1) {
      setStep((s) => (s - 1) as OnboardingStep);
    } else if (onCancel) {
      onCancel();
    }
  }

  async function handleSelectNotifications(choice: NotificationPreference) {
    setNotifFeedback(null);
    if (choice === 'denied') {
      setNotifications('denied');
      setNotifFeedback(t.onboarding.notifFeedbackDenied);
      return;
    }

    setNotifications('granted');
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifFeedback(t.onboarding.notifFeedbackSaved);
      return;
    }

    if (Notification.permission === 'granted') {
      setNotifFeedback(t.onboarding.notifFeedbackGranted);
      return;
    }

    if (Notification.permission === 'denied') {
      setNotifFeedback(t.onboarding.notifFeedbackSaved);
      return;
    }

    try {
      setRequestingNotif(true);
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotifFeedback(t.onboarding.notifFeedbackGranted);
      } else {
        setNotifFeedback(t.onboarding.notifFeedbackSaved);
      }
    } catch {
      setNotifFeedback(t.onboarding.notifFeedbackSaved);
    } finally {
      setRequestingNotif(false);
    }
  }

  function handleContinue() {
    if (step === 1) {
      setStep(2);
    } else if (step === 2 && motivation) {
      setStep(3);
    } else if (step === 3 && level) {
      setStep(4);
    } else if (step === 4) {
      setStep(5);
    } else if (step === 5 && notifications) {
      setStep(6);
    } else if (step === 6 && motivation && level && notifications) {
      onComplete({
        language,
        motivation,
        initialLevel: level,
        dailyGoal,
        notifications,
        createdAt: new Date().toISOString(),
      });
    }
  }

  const canContinue =
    step === 1 ||
    (step === 2 && motivation !== null) ||
    (step === 3 && level !== null) ||
    step === 4 ||
    (step === 5 && notifications !== null && !requestingNotif) ||
    step === 6;

  const mascotMoodByStep: Record<OnboardingStep, 'welcome' | 'celebrate' | 'encourage'> = {
    1: 'welcome',
    2: 'welcome',
    3: 'encourage',
    4: 'welcome',
    5: 'encourage',
    6: 'celebrate',
  };

  const selectedLanguageObj = LANGUAGE_OPTIONS.find((l) => l.id === language);
  const startingTier = level ? mapInitialLevelToTier(level) : 1;
  const startingTierMeta = t.tiers[startingTier];
  const startingTierColor = TIER_COLORS[startingTier];

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col">
      <ZelligeBand />

      {/* Barre supérieure compacte façon Duolingo */}
      <header className="sticky top-0 z-20 bg-[#FDFBF7]/95 dark:bg-[#161E29]/95 backdrop-blur-md border-b-2 border-[#EAE1D3] dark:border-[#2B3849]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          {step > 1 || onCancel ? (
            <button
              type="button"
              onClick={goBack}
              aria-label={t.onboarding.backAria}
              className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-xl text-[#757068] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] hover:bg-[#F3ECE0] dark:hover:bg-[#1E2A38] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <HderBrand size="md" />
          )}

          <div
            className="flex-1 duo-progress-track"
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="duo-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="font-mono text-xs font-bold tabular-nums text-[#757068] dark:text-[#9BA8B8] whitespace-nowrap shrink-0">
            {step <= 5 ? `${step} / 5` : t.onboarding.readyLabel}
          </span>
          <ThemeSwitchButton lang={language} compact />
        </div>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-28 flex flex-col">
        {/* Mascotte Lion de l'Atlas + bulle de dialogue traduite en direct */}
        <div className="flex items-center gap-4 sm:gap-5 mb-7">
          <HderMascot
            mood={mascotMoodByStep[step]}
            className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
            alt="Asad le Lion de l'Atlas en tenue fassie"
          />
          <div className="relative flex-1 bg-white dark:bg-[#161E29] border-2 border-[#E5DDD0] dark:border-[#2B3849] border-b-4 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-[#161E29] border-l-2 border-b-2 border-[#E5DDD0] dark:border-[#2B3849] rotate-45"
            />
            <p className="font-display text-base sm:text-lg font-semibold leading-snug text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.prompts[step]}
            </p>
          </div>
        </div>

        {/* ÉTAPE 1 : JE PARLE ... (avec drapeaux des pays + traduction immédiate) */}
        {step === 1 && (
          <section aria-labelledby="step1-title" className="space-y-4">
            <h1 id="step1-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[1]}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LANGUAGE_OPTIONS.map((opt) => {
                const selected = language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLanguage(opt.id)}
                    aria-pressed={selected}
                    className={`w-full min-h-[70px] px-4 py-3.5 flex items-center justify-between gap-3 text-left ${
                      selected ? 'duo-tile duo-tile-selected' : 'duo-tile'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <CountryFlag lang={opt.id} className="w-11 h-8" />
                      <div className="min-w-0">
                        <div className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
                          {opt.nativeLabel}
                        </div>
                        <div className="text-xs font-semibold text-[#6E6A63] dark:text-[#9BA8B8] truncate">
                          {opt.labels[language]}
                        </div>
                      </div>
                    </div>
                    {selected && (
                      <span className="w-7 h-7 rounded-full bg-[#009966] text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ÉTAPE 2 : POURQUOI APPRENEZ-VOUS LE DARIJA ? */}
        {step === 2 && (
          <section aria-labelledby="step2-title" className="space-y-4">
            <h1 id="step2-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[2]}
            </h1>

            <div className="space-y-3">
              {MOTIVATION_IDS.map((motId) => {
                const selected = motivation === motId;
                const copy = t.onboarding.motivations[motId];
                return (
                  <button
                    key={motId}
                    type="button"
                    onClick={() => setMotivation(motId)}
                    aria-pressed={selected}
                    className={`w-full min-h-[76px] px-4 py-4 flex items-center justify-between gap-4 text-left ${
                      selected ? 'duo-tile duo-tile-selected' : 'duo-tile'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${MOTIVATION_ICON_COLORS[motId]}`}
                      >
                        {MOTIVATION_ICONS[motId]}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base sm:text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                          {copy.label}
                        </div>
                        <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] leading-snug mt-0.5">
                          {copy.subtitle}
                        </div>
                      </div>
                    </div>
                    {selected && (
                      <span className="w-7 h-7 rounded-full bg-[#009966] text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ÉTAPE 3 : NIVEAU EN DARIJA */}
        {step === 3 && (
          <section aria-labelledby="step3-title" className="space-y-4">
            <h1 id="step3-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[3]}
            </h1>

            <div className="space-y-3">
              {LEVEL_CHOICE_OPTIONS.map((opt) => {
                const selected = level === opt.id;
                const copy = t.onboarding.levels[opt.id];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevel(opt.id)}
                    aria-pressed={selected}
                    className={`w-full min-h-[76px] px-4 py-4 flex items-center justify-between gap-4 text-left ${
                      selected ? 'duo-tile duo-tile-selected' : 'duo-tile'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <LevelSignalBars count={opt.bars} max={4} active={selected} />
                      <div className="min-w-0">
                        <div className="font-display text-base sm:text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                          {copy.label}
                        </div>
                        <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] leading-snug mt-0.5">
                          {copy.subtitle}
                        </div>
                      </div>
                    </div>
                    {selected && (
                      <span className="w-7 h-7 rounded-full bg-[#009966] text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ÉTAPE 4 : OBJECTIF QUOTIDIEN */}
        {step === 4 && (
          <section aria-labelledby="step4-title" className="space-y-4">
            <h1 id="step4-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[4]}
            </h1>

            <div className="space-y-3">
              {DAILY_GOAL_OPTIONS.map((opt) => {
                const selected = dailyGoal === opt.minutes;
                const copy = t.onboarding.goals[opt.minutes];
                return (
                  <button
                    key={opt.minutes}
                    type="button"
                    onClick={() => setDailyGoal(opt.minutes)}
                    aria-pressed={selected}
                    className={`w-full min-h-[68px] px-5 py-4 flex items-center justify-between gap-4 text-left ${
                      selected ? 'duo-tile duo-tile-selected' : 'duo-tile'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-[#009966] text-white'
                            : 'bg-[#FFF6DF] dark:bg-[#33270A] text-[#9A6700] dark:text-[#F2A900]'
                        }`}
                      >
                        <Clock className="w-5 h-5" />
                      </span>
                      <span className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] tabular-nums">
                        {copy.label}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-bold whitespace-nowrap ${
                        selected ? 'text-[#006E49] dark:text-[#4AE0A8]' : 'text-[#6E6A63] dark:text-[#9BA8B8]'
                      }`}
                    >
                      {copy.rhythm}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* ÉTAPE 5 : NOTIFICATIONS */}
        {step === 5 && (
          <section aria-labelledby="step5-title" className="space-y-5">
            <h1 id="step5-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[5]}
            </h1>
            <p className="text-base text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
              {t.onboarding.notifSubtitle(dailyGoal)}
            </p>

            <div className="space-y-3">
              <button
                type="button"
                disabled={requestingNotif}
                onClick={() => void handleSelectNotifications('granted')}
                aria-pressed={notifications === 'granted'}
                className={`w-full min-h-[78px] px-5 py-4 flex items-center justify-between gap-4 text-left ${
                  notifications === 'granted' ? 'duo-tile duo-tile-selected' : 'duo-tile'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966] dark:text-[#4AE0A8] flex items-center justify-center shrink-0">
                    <Bell className="w-6 h-6" />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                      {t.onboarding.notifYesTitle}
                    </div>
                    <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8]">{t.onboarding.notifYesSub}</div>
                  </div>
                </div>
                {notifications === 'granted' && (
                  <span className="w-7 h-7 rounded-full bg-[#009966] text-white flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
              </button>

              <button
                type="button"
                disabled={requestingNotif}
                onClick={() => void handleSelectNotifications('denied')}
                aria-pressed={notifications === 'denied'}
                className={`w-full min-h-[78px] px-5 py-4 flex items-center justify-between gap-4 text-left ${
                  notifications === 'denied' ? 'duo-tile duo-tile-selected' : 'duo-tile'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-[#F3ECE0] dark:bg-[#1E2A38] text-[#6E6A63] dark:text-[#9BA8B8] flex items-center justify-center shrink-0">
                    <BellOff className="w-6 h-6" />
                  </span>
                  <div>
                    <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                      {t.onboarding.notifNoTitle}
                    </div>
                    <div className="text-sm text-[#6E6A63] dark:text-[#9BA8B8]">{t.onboarding.notifNoSub}</div>
                  </div>
                </div>
                {notifications === 'denied' && (
                  <span className="w-7 h-7 rounded-full bg-[#009966] text-white flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
              </button>
            </div>

            {notifFeedback && (
              <p className="text-sm font-semibold text-[#006E49] dark:text-[#4AE0A8] bg-[#EBF8F2] dark:bg-[#0D2E22] border-2 border-[#B7E6D3] dark:border-[#1E6B4F] rounded-2xl px-4 py-3">
                {notifFeedback}
              </p>
            )}
          </section>
        )}

        {/* ÉTAPE 6 : RÉCAPITULATIF */}
        {step === 6 && motivation && level && (
          <section aria-labelledby="step6-title" className="space-y-5">
            <h1 id="step6-title" className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.onboarding.titles[6]}
            </h1>

            <div className="duo-card p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                    {t.onboarding.summary.language}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <CountryFlag lang={language} className="w-7 h-5" />
                    <span className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                      {selectedLanguageObj?.nativeLabel}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                    {t.onboarding.summary.goal}
                  </div>
                  <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] mt-0.5">
                    {t.onboarding.motivations[motivation].unitTitle}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                    {t.onboarding.summary.startLevel}
                  </div>
                  <div
                    className="font-display text-lg font-bold mt-0.5"
                    style={{ color: startingTierColor.color }}
                  >
                    {startingTierMeta.shortName}
                  </div>
                  <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">{t.onboarding.levels[level].label}</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                    {t.onboarding.summary.dailyRhythm}
                  </div>
                  <div className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC] tabular-nums mt-0.5">
                    {t.onboarding.goals[dailyGoal].label} ·{' '}
                    {notifications === 'granted'
                      ? t.onboarding.summary.remindersOn
                      : t.onboarding.summary.remindersOff}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAE1D3] dark:border-[#2B3849] text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
                <strong className="text-[#006E49] dark:text-[#4AE0A8]">{t.onboarding.summary.adaptiveTitle}</strong>{' '}
                {t.onboarding.summary.adaptiveDesc}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Barre d'action inférieure fixe */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 bg-[#FDFBF7]/95 dark:bg-[#161E29]/95 backdrop-blur-md border-t-2 border-[#EAE1D3] dark:border-[#2B3849] pb-safe">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3">
          <button
            type="button"
            disabled={!canContinue}
            onClick={handleContinue}
            className="w-full min-h-[52px] duo-btn duo-btn-emerald text-base sm:text-lg whitespace-nowrap"
          >
            {step < 5
              ? t.onboarding.continueBtn
              : step === 5
                ? t.onboarding.createPathBtn
                : t.onboarding.startPathBtn}
          </button>
        </div>
      </footer>
    </div>
  );
}
