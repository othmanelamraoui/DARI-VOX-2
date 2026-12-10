import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  Gift,
  Lock,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import {
  DIRHAM_GAUGE_MILESTONES,
  MOROCCAN_REWARDS,
  getDirhamGaugeStatus,
  getRewardsStatus,
  type MoroccanReward,
} from '../shared/dirhamsRewards.ts';
import {
  generatePersonalizedPath,
  type LearnerProfile,
  type LearningProgress,
  type SpokenLanguage,
} from '../shared/learningPath.ts';
import {
  playTapSound,
  playWordMasteredSound,
  playWrongSound,
} from '../lib/soundEffects.ts';
import { CelebrationConfetti } from './FeedbackBurst.tsx';
import { MoroccanDirhamCoin, MoroccanRewardIllustration } from './MoroccanRewardArt.tsx';

interface ProgressRewardsViewProps {
  profile: LearnerProfile;
  progress: LearningProgress;
  totalLearnedWordsCount: number;
  onGoToPath: () => void;
  onResetAllProgress: () => void;
}

type RewardFilter = 'all' | 'unlocked' | 'locked';

const COPY: Record<
  SpokenLanguage,
  {
    pageTitle: string;
    pageSubtitle: string;
    balanceLabel: string;
    rankLabel: string;
    nextRankHint: (remaining: number, rankName: string) => string;
    maxRankReached: string;
    gaugeTitle: string;
    gaugeNextStep: (remaining: number, target: number) => string;
    gaugeMaxReached: string;
    walletTitle: string;
    walletEmpty: string;
    walletBill: string;
    walletCoin: string;
    kpiStages: string;
    kpiDirhams: string;
    kpiWords: string;
    kpiAccuracy: string;
    rewardsTitle: string;
    rewardsCount: (unlocked: number, total: number) => string;
    nextRewardTeaser: (title: string, remaining: number) => string;
    allRewardsUnlocked: string;
    filterAll: string;
    filterUnlocked: string;
    filterLocked: string;
    stageLabel: (n: number) => string;
    unlockedTag: string;
    lockedRemaining: (remaining: number) => string;
    tapToCelebrate: string;
    emptyUnlocked: string;
    emptyLocked: string;
    goToPathBtn: string;
    resetSectionTitle: string;
    resetSectionDesc: string;
    resetTriggerBtn: string;
    resetStep1Title: string;
    resetStep1Question: string;
    resetLossSummary: (stages: number, dh: number, words: number, rewards: number) => string;
    resetCancelBtn: string;
    resetContinueBtn: string;
    resetStep2Title: string;
    resetStep2Warning: string;
    resetCheckboxLabel: string;
    resetFinalConfirmBtn: string;
    resetDoneBanner: string;
    backBtn: string;
  }
> = {
  fr: {
    pageTitle: 'Progression & Dirhams',
    pageSubtitle: 'Suis ta jauge de dirhams marocains, collectionne tes récompenses gourmandes et gère ton parcours.',
    balanceLabel: 'Ta bourse Darivox',
    rankLabel: 'Rang actuel',
    nextRankHint: (rem, name) => `Encore ${rem} DH pour devenir « ${name} »`,
    maxRankReached: 'Rang suprême atteint — Tbarkellah 3lik !',
    gaugeTitle: 'Jauge des Dirhams Marocains',
    gaugeNextStep: (rem, target) => `Prochain palier : ${target} DH (encore ${rem} DH)`,
    gaugeMaxReached: 'Jauge maximale atteinte (10 000+ DH) !',
    walletTitle: 'Dans ton porte-monnaie',
    walletEmpty: 'Termine ton 1er stage pour gagner tes premiers dirhams marocains !',
    walletBill: 'Billet',
    walletCoin: 'Pièce',
    kpiStages: 'Stages terminés',
    kpiDirhams: 'Dirhams gagnés',
    kpiWords: 'Mots appris',
    kpiAccuracy: 'Précision',
    rewardsTitle: 'Récompenses Marocaines',
    rewardsCount: (u, t) => `${u} / ${t} débloquées`,
    nextRewardTeaser: (title, rem) =>
      `Prochaine récompense : ${title} dans ${rem} stage${rem > 1 ? 's' : ''}`,
    allRewardsUnlocked: 'Toutes les récompenses marocaines sont débloquées !',
    filterAll: 'Toutes',
    filterUnlocked: 'Débloquées',
    filterLocked: 'À débloquer',
    stageLabel: (n) => `Stage ${n}`,
    unlockedTag: 'Débloquée',
    lockedRemaining: (rem) => `Encore ${rem} stage${rem > 1 ? 's' : ''}`,
    tapToCelebrate: 'Cliquer pour savourer',
    emptyUnlocked: 'Aucune récompense débloquée pour l’instant. Termine ton 1er stage pour ta pièce de 10 DH !',
    emptyLocked: 'Bravo ! Tu as collectionné absolument toutes les récompenses.',
    goToPathBtn: 'Continuer le parcours',
    resetSectionTitle: 'Remettre la progression à zéro',
    resetSectionDesc:
      'Efface tous les stages terminés, remet tes dirhams à 0 DH, verrouille les récompenses et supprime tous les mots appris.',
    resetTriggerBtn: 'Tout remettre à zéro',
    resetStep1Title: 'Vérification 1 / 2',
    resetStep1Question: 'Voulez-vous vraiment tout perdre et recommencer à zéro ?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `Vous allez perdre définitivement : ${stages} stage${stages > 1 ? 's' : ''}, ${dh} DH, ${words} mot${words > 1 ? 's' : ''} appris et ${rewards} récompense${rewards > 1 ? 's' : ''}.`,
    resetCancelBtn: 'Annuler',
    resetContinueBtn: 'Oui, continuer',
    resetStep2Title: 'Double confirmation (2 / 2)',
    resetStep2Warning:
      'Action irréversible : tous vos niveaux reviendront à 0 (Niveau 1), votre bourse passera à 0 DH et toute votre liste de mots appris sera vidée.',
    resetCheckboxLabel:
      'Je confirme vouloir tout perdre et recommencer à zéro (niveaux, dirhams et mots appris)',
    resetFinalConfirmBtn: 'Confirmer et tout effacer',
    resetDoneBanner: 'Progression remise à zéro ! Tu repars proprement au Niveau 1 avec 0 DH.',
    backBtn: 'Retour',
  },
  en: {
    pageTitle: 'Progress & Dirhams',
    pageSubtitle: 'Track your Moroccan Dirhams gauge, collect nostalgic treats, and manage your progress.',
    balanceLabel: 'Your Darivox pouch',
    rankLabel: 'Current rank',
    nextRankHint: (rem, name) => `${rem} DH more to reach "${name}"`,
    maxRankReached: 'Highest rank achieved — Tbarkellah 3lik!',
    gaugeTitle: 'Moroccan Dirhams Gauge',
    gaugeNextStep: (rem, target) => `Next milestone: ${target} DH (${rem} DH to go)`,
    gaugeMaxReached: 'Max gauge reached (10,000+ DH)!',
    walletTitle: 'Inside your wallet',
    walletEmpty: 'Finish your 1st stage to earn your very first Moroccan Dirhams!',
    walletBill: 'Banknote',
    walletCoin: 'Coin',
    kpiStages: 'Stages completed',
    kpiDirhams: 'Dirhams earned',
    kpiWords: 'Words learned',
    kpiAccuracy: 'Accuracy',
    rewardsTitle: 'Moroccan Rewards',
    rewardsCount: (u, t) => `${u} / ${t} unlocked`,
    nextRewardTeaser: (title, rem) =>
      `Next reward: ${title} in ${rem} stage${rem > 1 ? 's' : ''}`,
    allRewardsUnlocked: 'Every single Moroccan reward is unlocked!',
    filterAll: 'All',
    filterUnlocked: 'Unlocked',
    filterLocked: 'Locked',
    stageLabel: (n) => `Stage ${n}`,
    unlockedTag: 'Unlocked',
    lockedRemaining: (rem) => `${rem} stage${rem > 1 ? 's' : ''} left`,
    tapToCelebrate: 'Tap to inspect',
    emptyUnlocked: 'No rewards unlocked yet. Complete your 1st stage to earn your Lucky 10 DH Coin!',
    emptyLocked: 'Amazing! You have unlocked every reward in the collection.',
    goToPathBtn: 'Continue learning path',
    resetSectionTitle: 'Reset all progress',
    resetSectionDesc:
      'Resets all completed stages to 0, resets Dirhams to 0 DH, locks rewards, and clears all learned words.',
    resetTriggerBtn: 'Reset everything to zero',
    resetStep1Title: 'Check 1 / 2',
    resetStep1Question: 'Do you really want to lose everything and start over from zero?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `You will permanently lose: ${stages} stage${stages !== 1 ? 's' : ''}, ${dh} DH, ${words} learned word${words !== 1 ? 's' : ''}, and ${rewards} reward${rewards !== 1 ? 's' : ''}.`,
    resetCancelBtn: 'Cancel',
    resetContinueBtn: 'Yes, continue',
    resetStep2Title: 'Double confirmation (2 / 2)',
    resetStep2Warning:
      'Irreversible action: all levels will reset to 0 (Level 1), your balance will become 0 DH, and all learned words will be erased.',
    resetCheckboxLabel:
      'I confirm I want to lose all progress, Dirhams, and learned words and start from zero',
    resetFinalConfirmBtn: 'Confirm and erase all',
    resetDoneBanner: 'Progress reset to zero! You are starting fresh at Level 1 with 0 DH.',
    backBtn: 'Back',
  },
  es: {
    pageTitle: 'Progreso y Dírhams',
    pageSubtitle: 'Sigue tu indicador de dírhams marroquíes, colecciona recompensas y gestiona tu avance.',
    balanceLabel: 'Tu bolsa Darivox',
    rankLabel: 'Rango actual',
    nextRankHint: (rem, name) => `Faltan ${rem} DH para alcanzar «${name}»`,
    maxRankReached: '¡Rango máximo alcanzado — Tbarkellah 3lik!',
    gaugeTitle: 'Indicador de Dírhams Marroquíes',
    gaugeNextStep: (rem, target) => `Próximo hito: ${target} DH (faltan ${rem} DH)`,
    gaugeMaxReached: '¡Indicador máximo alcanzado (10 000+ DH)!',
    walletTitle: 'En tu cartera',
    walletEmpty: '¡Completa tu 1.ª etapa para ganar tus primeros dírhams marroquíes!',
    walletBill: 'Billete',
    walletCoin: 'Moneda',
    kpiStages: 'Etapas completadas',
    kpiDirhams: 'Dírhams ganados',
    kpiWords: 'Palabras aprendidas',
    kpiAccuracy: 'Precisión',
    rewardsTitle: 'Recompensas Marroquíes',
    rewardsCount: (u, t) => `${u} / ${t} desbloqueadas`,
    nextRewardTeaser: (title, rem) =>
      `Próxima recompensa: ${title} en ${rem} etapa${rem > 1 ? 's' : ''}`,
    allRewardsUnlocked: '¡Has desbloqueado todas las recompensas marroquíes!',
    filterAll: 'Todas',
    filterUnlocked: 'Desbloqueadas',
    filterLocked: 'Por desbloquear',
    stageLabel: (n) => `Etapa ${n}`,
    unlockedTag: 'Desbloqueada',
    lockedRemaining: (rem) => `Faltan ${rem} etapa${rem > 1 ? 's' : ''}`,
    tapToCelebrate: 'Toca para ver',
    emptyUnlocked: 'Aún no hay recompensas desbloqueadas. ¡Completa tu 1.ª etapa!',
    emptyLocked: '¡Genial! Has coleccionado todas las recompensas.',
    goToPathBtn: 'Seguir el camino',
    resetSectionTitle: 'Reiniciar el progreso a cero',
    resetSectionDesc:
      'Borra todas las etapas, devuelve tus dírhams a 0 DH y elimina todas las palabras aprendidas.',
    resetTriggerBtn: 'Reiniciar todo a cero',
    resetStep1Title: 'Verificación 1 / 2',
    resetStep1Question: '¿Seguro que quieres perderlo todo y empezar desde cero?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `Perderás permanentemente: ${stages} etapas, ${dh} DH, ${words} palabras aprendidas y ${rewards} recompensas.`,
    resetCancelBtn: 'Cancelar',
    resetContinueBtn: 'Sí, continuar',
    resetStep2Title: 'Doble confirmación (2 / 2)',
    resetStep2Warning:
      'Acción irreversible: todos los niveles volverán a 0 (Nivel 1), tu saldo pasará a 0 DH y se borrarán todas tus palabras aprendidas.',
    resetCheckboxLabel:
      'Confirmo que quiero perder todo mi progreso, dírhams y palabras aprendidas',
    resetFinalConfirmBtn: 'Confirmar y borrar todo',
    resetDoneBanner: '¡Progreso reiniciado a cero! Empiezas de nuevo en el Nivel 1 con 0 DH.',
    backBtn: 'Volver',
  },
  it: {
    pageTitle: 'Progressi e Dirham',
    pageSubtitle: 'Segui la tua barra di dirham marocchini, colleziona ricompense e gestisci il percorso.',
    balanceLabel: 'Il tuo borsellino',
    rankLabel: 'Grado attuale',
    nextRankHint: (rem, name) => `Ancora ${rem} DH per diventare «${name}»`,
    maxRankReached: 'Grado massimo raggiunto — Tbarkellah 3lik!',
    gaugeTitle: 'Barra dei Dirham Marocchini',
    gaugeNextStep: (rem, target) => `Prossimo traguardo: ${target} DH (mancano ${rem} DH)`,
    gaugeMaxReached: 'Barra massima raggiunta (10 000+ DH)!',
    walletTitle: 'Nel tuo portafoglio',
    walletEmpty: 'Completa la 1ª tappa per guadagnare i tuoi primi dirham marocchini!',
    walletBill: 'Banconota',
    walletCoin: 'Moneta',
    kpiStages: 'Tappe completate',
    kpiDirhams: 'Dirham guadagnati',
    kpiWords: 'Parole imparate',
    kpiAccuracy: 'Precisione',
    rewardsTitle: 'Ricompense Marocchine',
    rewardsCount: (u, t) => `${u} / ${t} sbloccate`,
    nextRewardTeaser: (title, rem) =>
      `Prossima ricompensa: ${title} tra ${rem} tapp${rem > 1 ? 'e' : 'a'}`,
    allRewardsUnlocked: 'Tutte le ricompense marocchine sono state sbloccate!',
    filterAll: 'Tutte',
    filterUnlocked: 'Sbloccate',
    filterLocked: 'Da sbloccare',
    stageLabel: (n) => `Tappa ${n}`,
    unlockedTag: 'Sbloccata',
    lockedRemaining: (rem) => `Ancora ${rem} tapp${rem > 1 ? 'e' : 'a'}`,
    tapToCelebrate: 'Tocca per aprire',
    emptyUnlocked: 'Nessuna ricompensa ancora sbloccata. Completa la 1ª tappa!',
    emptyLocked: 'Complimenti! Hai collezionato tutte le ricompense.',
    goToPathBtn: 'Continua il percorso',
    resetSectionTitle: 'Azzera tutti i progressi',
    resetSectionDesc:
      'Azzera tutte le tappe, riporta i dirham a 0 DH ed elimina tutte le parole imparate.',
    resetTriggerBtn: 'Azzera tutto a zero',
    resetStep1Title: 'Verifica 1 / 2',
    resetStep1Question: 'Vuoi davvero perdere tutto e ricominciare da zero?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `Perderai definitivamente: ${stages} tappe, ${dh} DH, ${words} parole imparate e ${rewards} ricompense.`,
    resetCancelBtn: 'Annulla',
    resetContinueBtn: 'Sì, continua',
    resetStep2Title: 'Doppia conferma (2 / 2)',
    resetStep2Warning:
      'Azione irreversibile: tutti i livelli torneranno a 0 (Livello 1), il saldo a 0 DH e tutte le parole imparate saranno cancellate.',
    resetCheckboxLabel:
      'Confermo di voler perdere tutti i progressi, i dirham e le parole imparate',
    resetFinalConfirmBtn: 'Conferma e cancella tutto',
    resetDoneBanner: 'Progressi azzerati! Riparti dal Livello 1 con 0 DH.',
    backBtn: 'Indietro',
  },
  de: {
    pageTitle: 'Fortschritt & Dirham',
    pageSubtitle: 'Verfolge deine marokkanischen Dirham, sammle Belohnungen und verwalte deinen Lernstand.',
    balanceLabel: 'Dein Darivox-Beutel',
    rankLabel: 'Aktueller Rang',
    nextRankHint: (rem, name) => `Noch ${rem} DH bis „${name}“`,
    maxRankReached: 'Höchster Rang erreicht — Tbarkellah 3lik!',
    gaugeTitle: 'Marokkanische Dirham-Anzeige',
    gaugeNextStep: (rem, target) => `Nächster Meilenstein: ${target} DH (noch ${rem} DH)`,
    gaugeMaxReached: 'Maximale Anzeige erreicht (10.000+ DH)!',
    walletTitle: 'In deiner Geldbörse',
    walletEmpty: 'Schließe deine 1. Etappe ab, um deine ersten Dirham zu verdienen!',
    walletBill: 'Schein',
    walletCoin: 'Münze',
    kpiStages: 'Etappen geschafft',
    kpiDirhams: 'Dirham verdient',
    kpiWords: 'Gelernte Wörter',
    kpiAccuracy: 'Genauigkeit',
    rewardsTitle: 'Marokkanische Belohnungen',
    rewardsCount: (u, t) => `${u} / ${t} freigeschaltet`,
    nextRewardTeaser: (title, rem) =>
      `Nächste Belohnung: ${title} in ${rem} Etappe${rem > 1 ? 'n' : ''}`,
    allRewardsUnlocked: 'Alle marokkanischen Belohnungen sind freigeschaltet!',
    filterAll: 'Alle',
    filterUnlocked: 'Freigeschaltet',
    filterLocked: 'Noch gesperrt',
    stageLabel: (n) => `Etappe ${n}`,
    unlockedTag: 'Freigeschaltet',
    lockedRemaining: (rem) => `Noch ${rem} Etappe${rem > 1 ? 'n' : ''}`,
    tapToCelebrate: 'Zum Ansehen tippen',
    emptyUnlocked: 'Noch keine Belohnungen freigeschaltet. Schließe deine 1. Etappe ab!',
    emptyLocked: 'Fantastisch! Du hast alle Belohnungen gesammelt.',
    goToPathBtn: 'Weiterlernen',
    resetSectionTitle: 'Fortschritt zurücksetzen',
    resetSectionDesc:
      'Setzt alle Etappen auf 0, deine Dirham auf 0 DH und löscht alle gelernten Wörter.',
    resetTriggerBtn: 'Alles auf Null zurücksetzen',
    resetStep1Title: 'Prüfung 1 / 2',
    resetStep1Question: 'Möchtest du wirklich alles verlieren und bei Null neu anfangen?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `Dauerhafter Verlust: ${stages} Etappen, ${dh} DH, ${words} gelernte Wörter und ${rewards} Belohnungen.`,
    resetCancelBtn: 'Abbrechen',
    resetContinueBtn: 'Ja, weiter',
    resetStep2Title: 'Doppelte Bestätigung (2 / 2)',
    resetStep2Warning:
      'Unwiderruflich: Alle Level gehen zurück auf 0 (Level 1), dein Guthaben auf 0 DH und alle gelernten Wörter werden gelöscht.',
    resetCheckboxLabel:
      'Ich bestätige, dass ich meinen gesamten Fortschritt, alle Dirham und gelernten Wörter löschen möchte',
    resetFinalConfirmBtn: 'Bestätigen und alles löschen',
    resetDoneBanner: 'Fortschritt zurückgesetzt! Du startest neu auf Level 1 mit 0 DH.',
    backBtn: 'Zurück',
  },
  nl: {
    pageTitle: 'Voortgang & Dirhams',
    pageSubtitle: 'Volg je Marokkaanse dirham-meter, verzamel beloningen en beheer je voortgang.',
    balanceLabel: 'Jouw Darivox-beurs',
    rankLabel: 'Huidige rang',
    nextRankHint: (rem, name) => `Nog ${rem} DH tot “${name}”`,
    maxRankReached: 'Hoogste rang bereikt — Tbarkellah 3lik!',
    gaugeTitle: 'Marokkaanse Dirham-Meter',
    gaugeNextStep: (rem, target) => `Volgende mijlpaal: ${target} DH (nog ${rem} DH)`,
    gaugeMaxReached: 'Maximale meter bereikt (10.000+ DH)!',
    walletTitle: 'In je portemonnee',
    walletEmpty: 'Voltooi je 1e fase om je eerste Marokkaanse dirhams te verdienen!',
    walletBill: 'Biljet',
    walletCoin: 'Munt',
    kpiStages: 'Fases voltooid',
    kpiDirhams: 'Dirhams verdiend',
    kpiWords: 'Geleerde woorden',
    kpiAccuracy: 'Nauwkeurigheid',
    rewardsTitle: 'Marokkaanse Beloningen',
    rewardsCount: (u, t) => `${u} / ${t} ontgrendeld`,
    nextRewardTeaser: (title, rem) =>
      `Volgende beloning: ${title} over ${rem} fase${rem > 1 ? 's' : ''}`,
    allRewardsUnlocked: 'Alle Marokkaanse beloningen zijn ontgrendeld!',
    filterAll: 'Alle',
    filterUnlocked: 'Ontgrendeld',
    filterLocked: 'Vergrendeld',
    stageLabel: (n) => `Fase ${n}`,
    unlockedTag: 'Ontgrendeld',
    lockedRemaining: (rem) => `Nog ${rem} fase${rem > 1 ? 's' : ''}`,
    tapToCelebrate: 'Tik om te bekijken',
    emptyUnlocked: 'Nog geen beloningen ontgrendeld. Voltooi je 1e fase!',
    emptyLocked: 'Geweldig! Je hebt alle beloningen verzameld.',
    goToPathBtn: 'Verder op het pad',
    resetSectionTitle: 'Voortgang resetten naar nul',
    resetSectionDesc:
      'Zet alle fases terug naar 0, je dirhams naar 0 DH en wist alle geleerde woorden.',
    resetTriggerBtn: 'Alles terugzetten naar nul',
    resetStep1Title: 'Controle 1 / 2',
    resetStep1Question: 'Weet je zeker dat je alles wilt verliezen en opnieuw bij nul wilt beginnen?',
    resetLossSummary: (stages, dh, words, rewards) =>
      `Je verliest definitief: ${stages} fases, ${dh} DH, ${words} geleerde woorden en ${rewards} beloningen.`,
    resetCancelBtn: 'Annuleren',
    resetContinueBtn: 'Ja, doorgaan',
    resetStep2Title: 'Dubbele bevestiging (2 / 2)',
    resetStep2Warning:
      'Onomkeerbaar: alle niveaus gaan naar 0 (Niveau 1), je saldo wordt 0 DH en alle geleerde woorden worden gewist.',
    resetCheckboxLabel:
      'Ik bevestig dat ik alle voortgang, dirhams en geleerde woorden wil wissen',
    resetFinalConfirmBtn: 'Bevestigen en alles wissen',
    resetDoneBanner: 'Voortgang gereset naar nul! Je begint opnieuw op Niveau 1 met 0 DH.',
    backBtn: 'Terug',
  },
};

/**
 * Calcule un pourcentage lissé par paliers sur la jauge (0 -> 50 -> 150 -> ... -> 10000 DH)
 * pour que les premiers dirhams remplissent visiblement la jauge dès le 1er stage.
 */
function computeSteppedGaugePercent(dirhams: number): number {
  const milestones = DIRHAM_GAUGE_MILESTONES;
  const maxVal = milestones[milestones.length - 1];
  if (dirhams <= 0) return 0;
  if (dirhams >= maxVal) return 100;

  const segments = milestones.length - 1;
  for (let i = 0; i < segments; i += 1) {
    const start = milestones[i];
    const end = milestones[i + 1];
    if (dirhams >= start && dirhams <= end) {
      const localRatio = (dirhams - start) / Math.max(1, end - start);
      return Math.round(((i + localRatio) / segments) * 100);
    }
  }
  return 100;
}

function getBillStyle(denomination: number): {
  bg: string;
  border: string;
  text: string;
  stripe: string;
} {
  switch (denomination) {
    case 200:
      return {
        bg: 'bg-[#E9F1FD] dark:bg-[#132543]',
        border: 'border-[#1E60D5]/45 dark:border-[#4A8AF4]/50',
        text: 'text-[#15459C] dark:text-[#8AB8FF]',
        stripe: 'bg-[#1E60D5]',
      };
    case 100:
      return {
        bg: 'bg-[#FDF1E5] dark:bg-[#3A2213]',
        border: 'border-[#C86D2D]/45 dark:border-[#E08A48]/50',
        text: 'text-[#964914] dark:text-[#F5B076]',
        stripe: 'bg-[#C86D2D]',
      };
    case 50:
      return {
        bg: 'bg-[#EBF8F2] dark:bg-[#113429]',
        border: 'border-[#009966]/45 dark:border-[#2DD49F]/50',
        text: 'text-[#006E49] dark:text-[#5CE0B2]',
        stripe: 'bg-[#009966]',
      };
    default:
      return {
        bg: 'bg-[#F4EEFD] dark:bg-[#271B3D]',
        border: 'border-[#7C4DDB]/40 dark:border-[#A78BFA]/45',
        text: 'text-[#5A2EB5] dark:text-[#C4B5FD]',
        stripe: 'bg-[#7C4DDB]',
      };
  }
}

function getRewardAccentClasses(accent: MoroccanReward['accent'], unlocked: boolean): string {
  if (!unlocked) {
    return 'border-[#E5DDD0] dark:border-[#24303F] bg-[#FAF7F1] dark:bg-[#141B24]';
  }
  switch (accent) {
    case 'emerald':
      return 'border-[#009966]/60 dark:border-[#1E7A5B] bg-white dark:bg-[#16202B] hover:border-[#009966]';
    case 'saffron':
      return 'border-[#E5A000]/65 dark:border-[#8C6514] bg-white dark:bg-[#16202B] hover:border-[#E5A000]';
    case 'terracotta':
      return 'border-[#E05A33]/60 dark:border-[#943B22] bg-white dark:bg-[#16202B] hover:border-[#E05A33]';
    case 'majorelle':
      return 'border-[#1E60D5]/60 dark:border-[#2A5298] bg-white dark:bg-[#16202B] hover:border-[#1E60D5]';
  }
}

export function ProgressRewardsView({
  profile,
  progress,
  totalLearnedWordsCount,
  onGoToPath,
  onResetAllProgress,
}: ProgressRewardsViewProps) {
  const lang = profile.language;
  const copy = COPY[lang];

  const totalStages = useMemo(
    () => generatePersonalizedPath(profile).reduce((sum, unit) => sum + unit.lessons.length, 0),
    [profile]
  );
  const dirhamStatus = useMemo(() => getDirhamGaugeStatus(progress.xp), [progress.xp]);
  const rewardsStatus = useMemo(
    () => getRewardsStatus(progress.completedLessonIds.length),
    [progress.completedLessonIds.length]
  );

  const steppedGaugePct = useMemo(
    () => computeSteppedGaugePercent(dirhamStatus.dirhams),
    [dirhamStatus.dirhams]
  );

  const totalAnswered = progress.totalCorrect + progress.totalWrong;
  const accuracy =
    totalAnswered > 0 ? Math.round((progress.totalCorrect / totalAnswered) * 100) : null;

  const [rewardFilter, setRewardFilter] = useState<RewardFilter>('all');
  const [selectedReward, setSelectedReward] = useState<MoroccanReward | null>(null);
  const [confettiBurst, setConfettiBurst] = useState<boolean>(false);

  // État de la double vérification pour le reset complet (0 = fermé, 1 = 1re vérif, 2 = 2e vérif)
  const [resetStep, setResetStep] = useState<0 | 1 | 2>(0);
  const [resetConfirmedCheck, setResetConfirmedCheck] = useState<boolean>(false);
  const [justReset, setJustReset] = useState<boolean>(false);

  const visibleRewards = useMemo(() => {
    if (rewardFilter === 'unlocked') return rewardsStatus.unlocked;
    if (rewardFilter === 'locked') return rewardsStatus.locked;
    return MOROCCAN_REWARDS;
  }, [rewardFilter, rewardsStatus.locked, rewardsStatus.unlocked]);

  function handleInspectReward(reward: MoroccanReward, unlocked: boolean) {
    if (!unlocked) {
      playTapSound();
      return;
    }
    playWordMasteredSound();
    setSelectedReward(reward);
    setConfettiBurst(true);
    window.setTimeout(() => setConfettiBurst(false), 1800);
  }

  function handleOpenResetStep1() {
    playTapSound();
    setJustReset(false);
    setResetConfirmedCheck(false);
    setResetStep(1);
  }

  function handleCancelReset() {
    playTapSound();
    setResetStep(0);
    setResetConfirmedCheck(false);
  }

  function handleProceedResetStep2() {
    playTapSound();
    setResetConfirmedCheck(false);
    setResetStep(2);
  }

  function handleExecuteFullReset() {
    if (!resetConfirmedCheck) return;
    playWrongSound();
    onResetAllProgress();
    setSelectedReward(null);
    setResetStep(0);
    setResetConfirmedCheck(false);
    setJustReset(true);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-7">
      <CelebrationConfetti active={confettiBurst} />

      {/* En-tête de section */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2.5">
            <MoroccanDirhamCoin className="w-8 h-8 shrink-0" />
            <span>{copy.pageTitle}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8]">
            {copy.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playTapSound();
            onGoToPath();
          }}
          className="min-h-[44px] px-4 duo-btn duo-btn-emerald text-sm shrink-0 self-start sm:self-auto"
        >
          <span>{copy.goToPathBtn}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Confirmation visuelle après une remise à zéro */}
      {justReset && (
        <div
          role="status"
          className="rounded-2xl border-2 border-[#009966] bg-[#EBF8F2] dark:bg-[#113429] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 darivox-pop-in"
        >
          <div className="flex items-center gap-2.5 text-sm font-bold text-[#006E49] dark:text-[#5CE0B2]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{copy.resetDoneBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onGoToPath();
            }}
            className="min-h-[38px] px-3.5 rounded-xl bg-[#006E49] text-white font-display text-xs font-bold hover:bg-[#00593B] cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {copy.goToPathBtn}
          </button>
        </div>
      )}

      {/* ==================== 1. JAUGE DES DIRHAMS MAROCAINS ==================== */}
      <section className="duo-card p-5 sm:p-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Solde en Dirhams */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FFF6DC] dark:bg-[#2F250F] border-2 border-[#F2A900]/60 flex items-center justify-center shrink-0">
              <MoroccanDirhamCoin className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#6E6A63] dark:text-[#9BA8B8]">
                {copy.balanceLabel}
              </div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-[#C28200] dark:text-[#F6C445]">
                  {dirhamStatus.dirhams.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')}
                </span>
                <span className="font-display text-xl sm:text-2xl font-bold text-[#006E49] dark:text-[#4AE0A8]">
                  DH
                </span>
              </div>
              <div className="text-sm font-semibold text-[#2B2926] dark:text-[#E2E8F0] mt-0.5">
                {copy.rankLabel} :{' '}
                <span className="font-bold text-[#006E49] dark:text-[#5CE0B2]">
                  {dirhamStatus.currentRank.label[lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Progression vers le prochain rang */}
          <div className="md:w-72 space-y-2 rounded-2xl bg-[#FAF6EE] dark:bg-[#1B2430] border border-[#E5DDD0] dark:border-[#2B3849] p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#4F4B45] dark:text-[#CBD5E1]">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#C28200] dark:text-[#F6C445]" />
                <span>{dirhamStatus.nextRank ? dirhamStatus.nextRank.label[lang] : copy.rankLabel}</span>
              </span>
              <span className="tabular-nums text-[#006E49] dark:text-[#5CE0B2]">
                {dirhamStatus.rankProgressPct}%
              </span>
            </div>
            <div className="duo-progress-track">
              <div
                className="duo-progress-fill"
                style={{ width: `${Math.max(dirhamStatus.dirhams > 0 ? 6 : 0, dirhamStatus.rankProgressPct)}%` }}
              />
            </div>
            <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-snug">
              {dirhamStatus.nextRank
                ? copy.nextRankHint(
                    dirhamStatus.dirhamsToNextRank,
                    dirhamStatus.nextRank.label[lang]
                  )
                : copy.maxRankReached}
            </p>
          </div>
        </div>

        {/* Jauge calibrée des paliers en Dirhams */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {copy.gaugeTitle}
            </h2>
            <span className="text-xs sm:text-sm font-bold tabular-nums text-[#006E49] dark:text-[#5CE0B2]">
              {dirhamStatus.nextMilestone !== null
                ? copy.gaugeNextStep(
                    dirhamStatus.nextMilestone - dirhamStatus.dirhams,
                    dirhamStatus.nextMilestone
                  )
                : copy.gaugeMaxReached}
            </span>
          </div>

          {/* Barre de jauge principale */}
          <div className="relative pt-1 pb-2">
            <div
              role="progressbar"
              aria-label={copy.gaugeTitle}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={steppedGaugePct}
              className="h-5 w-full rounded-full bg-[#EFE7D8] dark:bg-[#1E2A38] border border-[#DDD2BE] dark:border-[#2F3E52] overflow-hidden p-0.5"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#009966] via-[#2BB673] to-[#F2A900] transition-all duration-500 ease-out"
                style={{
                  width: `${steppedGaugePct === 0 ? 0 : Math.max(4, steppedGaugePct)}%`,
                }}
              />
            </div>

            {/* Repères de paliers en DH */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1 mt-2.5">
              {DIRHAM_GAUGE_MILESTONES.map((milestone) => {
                const reached = dirhamStatus.dirhams >= milestone;
                return (
                  <div
                    key={milestone}
                    className={`text-center rounded-lg py-1 px-0.5 text-[11px] font-bold tabular-nums transition-colors ${
                      reached
                        ? 'bg-[#EBF8F2] dark:bg-[#113429] text-[#006E49] dark:text-[#5CE0B2] border border-[#B7E6D3] dark:border-[#1E5B45]'
                        : 'text-[#847E75] dark:text-[#78879A]'
                    }`}
                  >
                    {milestone >= 1000 ? `${milestone / 1000}k` : milestone} DH
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Décomposition ludique en billets & pièces marocains */}
        <div className="pt-3 border-t border-[#EAE1D3] dark:border-[#24303F] space-y-3">
          <div className="text-xs font-bold uppercase tracking-wide text-[#6E6A63] dark:text-[#9BA8B8]">
            {copy.walletTitle}
          </div>

          {dirhamStatus.walletBreakdown.length === 0 ? (
            <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] bg-[#FAF6EE] dark:bg-[#1B2430] rounded-xl px-4 py-3 border border-[#E5DDD0] dark:border-[#2B3849]">
              {copy.walletEmpty}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {dirhamStatus.walletBreakdown.map((item) => {
                if (item.kind === 'bill') {
                  const style = getBillStyle(item.denomination);
                  return (
                    <div
                      key={item.denomination}
                      className={`relative overflow-hidden rounded-xl border-2 px-3.5 py-2 flex items-center gap-2.5 ${style.bg} ${style.border}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 self-stretch rounded-full ${style.stripe}`}
                      />
                      <div className="leading-tight">
                        <div className={`font-display text-sm font-bold tabular-nums ${style.text}`}>
                          {item.denomination} DH
                        </div>
                        <div className="text-[11px] font-semibold text-[#6E6A63] dark:text-[#9BA8B8]">
                          {copy.walletBill} ×{item.count}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.denomination}
                    className="rounded-xl border-2 border-[#E5A000]/45 dark:border-[#8C6514] bg-[#FFF9EB] dark:bg-[#2A2210] px-3 py-2 flex items-center gap-2"
                  >
                    <MoroccanDirhamCoin className="w-6 h-6 shrink-0" />
                    <div className="leading-tight">
                      <div className="font-display text-sm font-bold tabular-nums text-[#9A6700] dark:text-[#F6C445]">
                        {item.denomination} DH
                      </div>
                      <div className="text-[11px] font-semibold text-[#6E6A63] dark:text-[#9BA8B8]">
                        {copy.walletCoin} ×{item.count}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================== 2. BANDEAU DE 4 INDICATEURS CLÉS ==================== */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="duo-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <Target className="w-4 h-4 text-[#009966]" />
            <span>{copy.kpiStages}</span>
          </div>
          <div className="font-display text-2xl font-bold tabular-nums text-[#2B2926] dark:text-[#F3F1EC]">
            {progress.completedLessonIds.length}
            <span className="text-sm font-semibold text-[#847E75] dark:text-[#78879A]">
              {' '}/ {totalStages}
            </span>
          </div>
        </div>

        <div className="duo-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <MoroccanDirhamCoin className="w-4 h-4 shrink-0" />
            <span>{copy.kpiDirhams}</span>
          </div>
          <div className="font-display text-2xl font-bold tabular-nums text-[#C28200] dark:text-[#F6C445]">
            {dirhamStatus.dirhams} DH
          </div>
        </div>

        <div className="duo-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <BookMarked className="w-4 h-4 text-[#1E60D5] dark:text-[#68A2FF]" />
            <span>{copy.kpiWords}</span>
          </div>
          <div className="font-display text-2xl font-bold tabular-nums text-[#2B2926] dark:text-[#F3F1EC]">
            {totalLearnedWordsCount}
          </div>
        </div>

        <div className="duo-card p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <Sparkles className="w-4 h-4 text-[#E05A33]" />
            <span>{copy.kpiAccuracy}</span>
          </div>
          <div className="font-display text-2xl font-bold tabular-nums text-[#006E49] dark:text-[#4AE0A8]">
            {accuracy !== null ? `${accuracy}%` : '—'}
          </div>
        </div>
      </section>

      {/* ==================== 3. RÉCOMPENSES MAROCAINES (SANS MARQUE) ==================== */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#E05A33]" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                {copy.rewardsTitle}
              </h2>
              <span className="font-display text-sm font-bold tabular-nums text-[#006E49] dark:text-[#5CE0B2]">
                ({copy.rewardsCount(rewardsStatus.unlocked.length, MOROCCAN_REWARDS.length)})
              </span>
            </div>
            <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8]">
              {rewardsStatus.nextReward
                ? copy.nextRewardTeaser(
                    rewardsStatus.nextReward.title[lang],
                    Math.max(1, rewardsStatus.nextReward.requiredStages - rewardsStatus.completedStages)
                  )
                : copy.allRewardsUnlocked}
            </p>
          </div>

          {/* Filtres interactifs */}
          <div className="inline-flex rounded-2xl bg-[#F3ECE0] dark:bg-[#18202A] p-1 border-2 border-[#E5DDD0] dark:border-[#2B3849] self-start sm:self-auto">
            {(
              [
                { id: 'all', label: copy.filterAll },
                { id: 'unlocked', label: copy.filterUnlocked },
                { id: 'locked', label: copy.filterLocked },
              ] as Array<{ id: RewardFilter; label: string }>
            ).map((tab) => {
              const active = rewardFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setRewardFilter(tab.id);
                  }}
                  className={`min-h-[36px] px-3 rounded-xl font-display text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#24303F] text-[#006E49] dark:text-[#5CE0B2] shadow-xs'
                      : 'text-[#4F4B45] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carte de célébration lorsqu'une récompense débloquée est sélectionnée */}
        {selectedReward && (
          <div
            role="region"
            aria-label={selectedReward.title[lang]}
            className="rounded-3xl border-2 border-[#F2A900] bg-[#FFF9EB] dark:bg-[#28200E] p-5 flex flex-col sm:flex-row items-center gap-4 darivox-pop-in"
          >
            <div className="w-24 h-24 rounded-2xl bg-white dark:bg-[#1A160C] border-2 border-[#F2A900]/50 flex items-center justify-center shrink-0">
              <MoroccanRewardIllustration artId={selectedReward.artId} className="w-20 h-20" />
            </div>
            <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
              <div className="text-xs font-bold uppercase tracking-wide text-[#B07400] dark:text-[#F6C445]">
                {copy.stageLabel(selectedReward.requiredStages)} · {copy.unlockedTag}
              </div>
              <h3 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                {selectedReward.title[lang]}
              </h3>
              <p className="text-sm text-[#4F4B45] dark:text-[#CBD5E1] leading-relaxed">
                {selectedReward.funNote[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedReward(null)}
              aria-label={copy.backBtn}
              className="min-w-[40px] min-h-[40px] rounded-xl border border-[#E5DDD0] dark:border-[#493A18] bg-white dark:bg-[#1C160B] text-[#4F4B45] dark:text-[#CBD5E1] flex items-center justify-center cursor-pointer self-end sm:self-start"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Grille des 11 récompenses */}
        {visibleRewards.length === 0 ? (
          <div className="duo-card p-6 text-center text-sm text-[#6E6A63] dark:text-[#9BA8B8]">
            {rewardFilter === 'unlocked' ? copy.emptyUnlocked : copy.emptyLocked}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleRewards.map((reward) => {
              const unlocked = rewardsStatus.completedStages >= reward.requiredStages;
              const remainingStages = Math.max(
                0,
                reward.requiredStages - rewardsStatus.completedStages
              );

              return (
                <button
                  key={reward.id}
                  type="button"
                  onClick={() => handleInspectReward(reward, unlocked)}
                  className={`text-left rounded-2xl border-2 p-4 flex flex-col gap-3 transition-all ${getRewardAccentClasses(
                    reward.accent,
                    unlocked
                  )} ${unlocked ? 'cursor-pointer hover:-translate-y-0.5 shadow-xs' : 'cursor-default'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border ${
                        unlocked
                          ? 'bg-[#FDFBF7] dark:bg-[#101720] border-[#EAE1D3] dark:border-[#2B3849]'
                          : 'bg-[#F0E9DC] dark:bg-[#1A2330] border-[#E0D6C5] dark:border-[#24303F]'
                      }`}
                    >
                      <MoroccanRewardIllustration
                        artId={reward.artId}
                        className="w-14 h-14"
                        locked={!unlocked}
                      />
                    </div>

                    <div className="text-right space-y-1">
                      <div className="font-display text-xs font-bold tabular-nums text-[#6E6A63] dark:text-[#9BA8B8]">
                        {copy.stageLabel(reward.requiredStages)}
                      </div>
                      <div
                        className={`inline-flex items-center gap-1 text-xs font-bold ${
                          unlocked
                            ? 'text-[#006E49] dark:text-[#5CE0B2]'
                            : 'text-[#847E75] dark:text-[#78879A]'
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{copy.unlockedTag}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                            <span>{copy.lockedRemaining(remainingStages)}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 flex-1">
                    <h3
                      className={`font-display text-base font-bold leading-snug ${
                        unlocked
                          ? 'text-[#2B2926] dark:text-[#F3F1EC]'
                          : 'text-[#6E6A63] dark:text-[#8A99AC]'
                      }`}
                    >
                      {reward.title[lang]}
                    </h3>
                    <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
                      {reward.subtitle[lang]}
                    </p>
                  </div>

                  {unlocked && (
                    <div className="pt-1 text-xs font-bold text-[#C28200] dark:text-[#F6C445] inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{copy.tapToCelebrate}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ==================== 4. RÉINITIALISATION COMPLÈTE (DOUBLE CHECK) ==================== */}
      <section className="rounded-3xl border-2 border-[#F1C5B8] dark:border-[#6B2D1F] bg-[#FFF8F6] dark:bg-[#1E1412] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#B33919] dark:text-[#F4896B] flex items-center gap-2">
              <RotateCcw className="w-5 h-5 shrink-0" />
              <span>{copy.resetSectionTitle}</span>
            </h2>
            <p className="text-sm text-[#5C4944] dark:text-[#C7B3AE] leading-relaxed max-w-2xl">
              {copy.resetSectionDesc}
            </p>
          </div>

          {resetStep === 0 && (
            <button
              type="button"
              onClick={handleOpenResetStep1}
              className="min-h-[46px] px-4 rounded-2xl border-2 border-[#D94E2A] bg-white dark:bg-[#2A1915] text-[#C43C19] dark:text-[#FF9578] hover:bg-[#FCECE7] dark:hover:bg-[#3A211B] font-display text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4 shrink-0" />
              <span>{copy.resetTriggerBtn}</span>
            </button>
          )}
        </div>

        {/* Étape 1 de la double vérification */}
        {resetStep === 1 && (
          <div
            role="alertdialog"
            aria-labelledby="reset-step1-title"
            className="rounded-2xl border-2 border-[#E05A33] bg-white dark:bg-[#261714] p-4 sm:p-5 space-y-4 darivox-pop-in"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#E05A33] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wide text-[#C43C19] dark:text-[#FF9578]">
                  {copy.resetStep1Title}
                </div>
                <h3
                  id="reset-step1-title"
                  className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]"
                >
                  {copy.resetStep1Question}
                </h3>
                <p className="text-sm text-[#5C4944] dark:text-[#D5C3BE] leading-relaxed">
                  {copy.resetLossSummary(
                    progress.completedLessonIds.length,
                    dirhamStatus.dirhams,
                    totalLearnedWordsCount,
                    rewardsStatus.unlocked.length
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancelReset}
                className="min-h-[42px] px-4 duo-btn duo-btn-outline text-sm"
              >
                {copy.resetCancelBtn}
              </button>
              <button
                type="button"
                onClick={handleProceedResetStep2}
                className="min-h-[42px] px-4 rounded-2xl bg-[#E05A33] hover:bg-[#C94924] text-white font-display text-sm font-bold cursor-pointer transition-colors"
              >
                {copy.resetContinueBtn}
              </button>
            </div>
          </div>
        )}

        {/* Étape 2 de la double vérification */}
        {resetStep === 2 && (
          <div
            role="alertdialog"
            aria-labelledby="reset-step2-title"
            className="rounded-2xl border-2 border-[#B91C1C] dark:border-[#E05A33] bg-[#FFF0EC] dark:bg-[#2E1612] p-4 sm:p-5 space-y-4 darivox-pop-in"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#B91C1C] dark:text-[#FF7F62] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wide text-[#B91C1C] dark:text-[#FF9578]">
                  {copy.resetStep2Title}
                </div>
                <h3
                  id="reset-step2-title"
                  className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]"
                >
                  {copy.resetStep1Question}
                </h3>
                <p className="text-sm text-[#5C4944] dark:text-[#DFCCC6] leading-relaxed">
                  {copy.resetStep2Warning}
                </p>
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl bg-white dark:bg-[#1E1210] border border-[#EBC0B4] dark:border-[#5D2A20] p-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={resetConfirmedCheck}
                onChange={(e) => setResetConfirmedCheck(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-[#C43C19] cursor-pointer shrink-0"
              />
              <span className="text-sm font-semibold text-[#2B2926] dark:text-[#F3F1EC] leading-snug">
                {copy.resetCheckboxLabel}
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancelReset}
                className="min-h-[44px] px-4 duo-btn duo-btn-outline text-sm"
              >
                {copy.resetCancelBtn}
              </button>
              <button
                type="button"
                disabled={!resetConfirmedCheck}
                onClick={handleExecuteFullReset}
                className={`min-h-[44px] px-5 rounded-2xl font-display text-sm font-bold inline-flex items-center gap-2 transition-colors ${
                  resetConfirmedCheck
                    ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white cursor-pointer'
                    : 'bg-[#D6CFC4] dark:bg-[#3A302E] text-[#7D756D] dark:text-[#8E827E] cursor-not-allowed'
                }`}
              >
                <Trash2 className="w-4 h-4 shrink-0" />
                <span>{copy.resetFinalConfirmBtn}</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
