import React from 'react';
import {
  AudioLines,
  Blocks,
  Headphones,
  Mic,
  Puzzle,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import { getDarijaSoundsUi } from '../shared/darijaSounds.ts';
import { getRevisionSnapshot } from '../shared/revisionEngine.ts';
import {
  TIER_COLORS,
  type ExerciseType,
  type LearnerProfile,
  type LearningProgress,
} from '../shared/learningPath.ts';
import { HderMascot, MoroccanBaboucheIcon, MoroccanLanternIcon } from './MoroccanMotifs.tsx';

interface TrainingHubViewProps {
  profile: LearnerProfile;
  progress: LearningProgress;
  onLaunchDrill: (mode: ExerciseType | 'mix') => void;
  onOpenRevision: () => void;
  onOpenSituations: () => void;
  onOpenSounds: () => void;
}

export function TrainingHubView({
  profile,
  progress,
  onLaunchDrill,
  onOpenRevision,
  onOpenSituations,
  onOpenSounds,
}: TrainingHubViewProps) {
  const t = getTranslations(profile.language);
  const soundsUi = getDarijaSoundsUi(profile.language);
  const rev = getRevisionSnapshot(progress.completedLessonIds);
  const tierMeta = t.tiers[progress.currentTier];
  const tierColor = TIER_COLORS[progress.currentTier];

  const revTitle =
    profile.language === 'en'
      ? rev.hasProgress
        ? `Personal Review (Lv. 1 → ${rev.reachedLevelNumber})`
        : 'Personal Review'
      : profile.language === 'es'
        ? rev.hasProgress
          ? `Repaso personal (Nv. 1 → ${rev.reachedLevelNumber})`
          : 'Repaso personal'
        : profile.language === 'it'
          ? rev.hasProgress
            ? `Ripasso personale (Lv. 1 → ${rev.reachedLevelNumber})`
            : 'Ripasso personale'
          : profile.language === 'de'
            ? rev.hasProgress
              ? `Wiederholung (Lv. 1 → ${rev.reachedLevelNumber})`
              : 'Wiederholung'
            : profile.language === 'nl'
              ? rev.hasProgress
                ? `Herhaling (Niv. 1 → ${rev.reachedLevelNumber})`
                : 'Herhaling'
              : rev.hasProgress
                ? `Révision ciblée (Niv. 1 → ${rev.reachedLevelNumber})`
                : 'Révision ciblée';

  const revDesc =
    profile.language === 'en'
      ? rev.hasProgress
        ? `Revise all ${rev.items.length} words & phrases learned so far up to your current level.`
        : 'Every completed lesson unlocks its words & phrases here for focused review.'
      : rev.hasProgress
        ? `Révise les ${rev.items.length} mots et phrases appris jusqu’à ton niveau actuel.`
        : 'Chaque leçon terminée débloque ici ses mots et phrases pour réviser à ton rythme.';

  const revCta =
    profile.language === 'en'
      ? 'Open Review'
      : profile.language === 'es'
        ? 'Abrir repaso'
        : profile.language === 'it'
          ? 'Apri ripasso'
          : profile.language === 'de'
            ? 'Wiederholung öffnen'
            : profile.language === 'nl'
              ? 'Open herhaling'
              : 'Ouvrir la révision';

  const cards: Array<{
    id: string;
    title: string;
    desc: string;
    cta: string;
    icon: React.ReactNode;
    iconBg: string;
    btnClass: string;
    onClick: () => void;
  }> = [
    {
      id: 'revision',
      title: revTitle,
      desc: revDesc,
      cta: revCta,
      icon: <RotateCcw className="w-6 h-6" />,
      iconBg: 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]',
      btnClass: 'duo-btn-emerald',
      onClick: onOpenRevision,
    },
    {
      id: 'mix',
      title: t.training.modes.mix.title,
      desc: t.training.modes.mix.desc,
      cta: t.training.modes.mix.cta,
      icon: <Shuffle className="w-6 h-6" />,
      iconBg: 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966] dark:text-[#4AE0A8]',
      btnClass: 'duo-btn-emerald',
      onClick: () => onLaunchDrill('mix'),
    },
    {
      id: 'match',
      title: t.training.modes.match.title,
      desc: t.training.modes.match.desc,
      cta: t.training.modes.match.cta,
      icon: <Puzzle className="w-6 h-6" />,
      iconBg: 'bg-[#EDF3FE] dark:bg-[#132544] text-[#1E60D5] dark:text-[#68A2FF]',
      btnClass: 'duo-btn-majorelle',
      onClick: () => onLaunchDrill('match'),
    },
    {
      id: 'speak',
      title: t.training.modes.speak.title,
      desc: t.training.modes.speak.desc,
      cta: t.training.modes.speak.cta,
      icon: <Mic className="w-6 h-6" />,
      iconBg: 'bg-[#FDF0EB] dark:bg-[#361A12] text-[#E05A33] dark:text-[#FF8D6B]',
      btnClass: 'duo-btn-terracotta',
      onClick: () => onLaunchDrill('speak'),
    },
    {
      id: 'sounds',
      title: soundsUi.hubCardTitle,
      desc: soundsUi.hubCardDesc,
      cta: soundsUi.hubCardCta,
      icon: <AudioLines className="w-6 h-6" />,
      iconBg: 'bg-[#FFF6DF] dark:bg-[#33270A] text-[#9A6700] dark:text-[#F2A900]',
      btnClass: 'duo-btn-saffron',
      onClick: onOpenSounds,
    },
    {
      id: 'situation',
      title: t.training.modes.situation.title,
      desc: t.training.modes.situation.desc,
      cta: t.training.modes.situation.cta,
      icon: <Headphones className="w-6 h-6" />,
      iconBg: 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]',
      btnClass: 'duo-btn-emerald',
      onClick: onOpenSituations,
    },
    {
      id: 'build',
      title: t.training.modes.build.title,
      desc: t.training.modes.build.desc,
      cta: t.training.modes.build.cta,
      icon: <Blocks className="w-6 h-6" />,
      iconBg: 'bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#006E49] dark:text-[#4AE0A8]',
      btnClass: 'duo-btn-outline',
      onClick: () => onLaunchDrill('build'),
    },
    {
      id: 'choice',
      title: t.training.modes.choice.title,
      desc: t.training.modes.choice.desc,
      cta: t.training.modes.choice.cta,
      icon: <Volume2 className="w-6 h-6" />,
      iconBg: 'bg-[#EDF3FE] dark:bg-[#132544] text-[#134299] dark:text-[#68A2FF]',
      btnClass: 'duo-btn-outline',
      onClick: () => onLaunchDrill('choice'),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* En-tête avec Asad + touches marocaines */}
      <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="welcome" className="w-24 h-24 shrink-0" alt="Asad" />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-2 justify-center sm:justify-start">
            <MoroccanLanternIcon className="w-5 h-5" />
            <MoroccanBaboucheIcon className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {t.training.title}
          </h1>
          <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
            {t.training.subtitle}
          </p>
          <div className="text-xs font-bold pt-1" style={{ color: tierColor.color }}>
            {tierMeta.name}
          </div>
        </div>
      </div>

      {/* Grille des modes d'entraînement diversifiés */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className="duo-card p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <span
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBg}`}
              >
                {card.icon}
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                  {card.title}
                </h2>
                <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] leading-snug mt-1">
                  {card.desc}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={card.onClick}
              className={`w-full min-h-[46px] duo-btn text-sm ${card.btnClass}`}
            >
              {card.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
