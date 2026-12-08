import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Crown,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  MessageCircle,
  Mic,
  RotateCcw,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import { getTranslations } from '../shared/i18n.ts';
import {
  PREMIUM_MAX_USER_MESSAGES,
  getAsadPremiumReply,
  type AsadChatMessage,
} from '../shared/extraContent.ts';
import {
  playDarijaTts,
  stopDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import type { LearnerProfile, LearningProgress, SpokenLanguage } from '../shared/learningPath.ts';
import { HderMascot, MoroccanTeapotIcon } from './MoroccanMotifs.tsx';

export const ASAD_REQUIRED_LEVELS = 3;

export function getAsadUnlockStatus(completedLessonsCount: number, isPremium: boolean): {
  unlocked: boolean;
  hasEnoughLevels: boolean;
  remainingLevels: number;
  completedLessonsCount: number;
  requiredLevels: number;
} {
  const safeCount = Math.max(0, completedLessonsCount);
  const hasEnoughLevels = safeCount >= ASAD_REQUIRED_LEVELS;
  return {
    unlocked: isPremium && hasEnoughLevels,
    hasEnoughLevels,
    remainingLevels: Math.max(0, ASAD_REQUIRED_LEVELS - safeCount),
    completedLessonsCount: safeCount,
    requiredLevels: ASAD_REQUIRED_LEVELS,
  };
}

interface PremiumAsadChatViewProps {
  profile: LearnerProfile;
  progress: LearningProgress;
  isPremium: boolean;
  onTogglePremium: (enabled: boolean) => void;
  onGoToPath: () => void;
}

const ASAD_EXT_UI: Record<
  SpokenLanguage,
  {
    levelGateTitle: string;
    levelGateDesc: (remaining: number, completed: number) => string;
    levelProgressLabel: (completed: number) => string;
    goToPathBtn: string;
    userFirstBadge: string;
    userFirstTitle: string;
    userFirstDesc: string;
    starterLabel: string;
    thinkingLabel: string;
    starters: string[];
  }
> = {
  fr: {
    levelGateTitle: 'Passe encore quelques niveaux pour parler avec Asad',
    levelGateDesc: (rem, done) =>
      `Tu as terminé ${done} / ${ASAD_REQUIRED_LEVELS} niveaux. Encore ${rem} niveau${rem > 1 ? 'x' : ''} sur ton parcours pour débloquer la discussion directe où tu prends la parole avec Asad !`,
    levelProgressLabel: (done) => `Progression : ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} niveaux`,
    goToPathBtn: 'Continuer mon parcours',
    userFirstBadge: 'C’EST TOI QUI COMMENCES',
    userFirstTitle: 'Lance la discussion avec Asad !',
    userFirstDesc:
      'Écris ou dis ta première phrase en darija (ou dans ta langue). Asad t’attend pour 5 échanges avant sa pause thé au ne3na3.',
    starterLabel: 'Exemples pour démarrer :',
    thinkingLabel: 'Asad réfléchit…',
    starters: [
      'Salam Asad ! Labas 3lik ?',
      'Sba7 lkhir a khouya, fin ghadi lyoum ?',
      'Bghit nt3ellem darija m3ak !',
    ],
  },
  en: {
    levelGateTitle: 'Complete 3 levels to unlock chatting with Asad',
    levelGateDesc: (rem, done) =>
      `You have completed ${done} / ${ASAD_REQUIRED_LEVELS} levels. Finish ${rem} more level${rem > 1 ? 's' : ''} on your path to start your own conversation with Asad!`,
    levelProgressLabel: (done) => `Progress: ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} levels`,
    goToPathBtn: 'Continue my path',
    userFirstBadge: 'YOU START THE CHAT',
    userFirstTitle: 'Start the conversation with Asad!',
    userFirstDesc:
      'Write or speak your opening line in Darija (or English). Asad will reply for 5 exchanges before mint tea time.',
    starterLabel: 'Opening ideas:',
    thinkingLabel: 'Asad is replying…',
    starters: [
      'Salam Asad! Labas 3lik?',
      'Sba7 lkhir Asad, kidayr lyoum?',
      'Bghit nhder m3ak b darija!',
    ],
  },
  es: {
    levelGateTitle: 'Supera 3 niveles para hablar con Asad',
    levelGateDesc: (rem, done) =>
      `Has completado ${done} / ${ASAD_REQUIRED_LEVELS} niveles. Completa ${rem} nivel${rem > 1 ? 'es' : ''} más para iniciar la charla con Asad.`,
    levelProgressLabel: (done) => `Progreso: ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} niveles`,
    goToPathBtn: 'Continuar mi camino',
    userFirstBadge: 'TÚ EMPIEZAS LA CHARLA',
    userFirstTitle: '¡Inicia la conversación con Asad!',
    userFirstDesc:
      'Escribe o di tu primera frase en dariya. Asad te espera para 5 mensajes antes del té con ne3na3.',
    starterLabel: 'Ideas para empezar:',
    thinkingLabel: 'Asad está escribiendo…',
    starters: [
      'Salam Asad! Labas 3lik?',
      'Sba7 lkhir Asad, kidayr?',
      'Bghit nt3ellem darija m3ak!',
    ],
  },
  it: {
    levelGateTitle: 'Supera 3 livelli per parlare con Asad',
    levelGateDesc: (rem, done) =>
      `Hai completato ${done} / ${ASAD_REQUIRED_LEVELS} livelli. Completa ancora ${rem} livell${rem > 1 ? 'i' : 'o'} per iniziare la chat con Asad.`,
    levelProgressLabel: (done) => `Progresso: ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} livelli`,
    goToPathBtn: 'Continua il percorso',
    userFirstBadge: 'INIZI TU LA CHAT',
    userFirstTitle: 'Avvia la conversazione con Asad!',
    userFirstDesc:
      'Scrivi o pronuncia la tua prima frase in darija. Asad risponde per 5 scambi prima del tè al ne3na3.',
    starterLabel: 'Idee per iniziare:',
    thinkingLabel: 'Asad sta rispondendo…',
    starters: [
      'Salam Asad! Labas 3lik?',
      'Sba7 lkhir Asad, kidayr?',
      'Bghit nhder m3ak b darija!',
    ],
  },
  de: {
    levelGateTitle: 'Schließe 3 Level ab, um mit Asad zu sprechen',
    levelGateDesc: (rem, done) =>
      `Du hast ${done} / ${ASAD_REQUIRED_LEVELS} Level abgeschlossen. Noch ${rem} Level bis zu deinem Gespräch mit Asad!`,
    levelProgressLabel: (done) => `Fortschritt: ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} Level`,
    goToPathBtn: 'Weiter auf dem Lernpfad',
    userFirstBadge: 'DU BEGINNST DAS GESPRÄCH',
    userFirstTitle: 'Starte das Gespräch mit Asad!',
    userFirstDesc:
      'Schreib oder sprich deinen ersten Satz auf Darija. Asad antwortet für 5 Nachrichten vor der Minztee-Pause.',
    starterLabel: 'Startideen:',
    thinkingLabel: 'Asad antwortet…',
    starters: [
      'Salam Asad! Labas 3lik?',
      'Sba7 lkhir Asad, kidayr?',
      'Bghit nhder m3ak b darija!',
    ],
  },
  nl: {
    levelGateTitle: 'Voltooi 3 levels om met Asad te praten',
    levelGateDesc: (rem, done) =>
      `Je hebt ${done} / ${ASAD_REQUIRED_LEVELS} levels voltooid. Nog ${rem} level${rem > 1 ? 's' : ''} te gaan om het gesprek met Asad te openen!`,
    levelProgressLabel: (done) => `Voortgang: ${Math.min(done, ASAD_REQUIRED_LEVELS)} / ${ASAD_REQUIRED_LEVELS} levels`,
    goToPathBtn: 'Verder op mijn pad',
    userFirstBadge: 'JIJ BEGINT HET GESPREK',
    userFirstTitle: 'Begin het gesprek met Asad!',
    userFirstDesc:
      'Typ of spreek je eerste zin in Darija. Asad praat 5 berichten met je mee voor de muntthee.',
    starterLabel: 'Ideeën om te starten:',
    thinkingLabel: 'Asad antwoordt…',
    starters: [
      'Salam Asad! Labas 3lik?',
      'Sba7 lkhir Asad, kidayr?',
      'Bghit nhder m3ak b darija!',
    ],
  },
};

export function PremiumAsadChatView({
  profile,
  progress,
  isPremium,
  onTogglePremium,
  onGoToPath,
}: PremiumAsadChatViewProps) {
  const lang = profile.language;
  const t = getTranslations(lang);
  const ext = ASAD_EXT_UI[lang];

  const unlock = getAsadUnlockStatus(progress.completedLessonIds.length, isPremium);

  // IMPORTANT : C'est l'utilisateur qui commence la discussion, PAS Asad !
  const [messages, setMessages] = useState<AsadChatMessage[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [ended, setEnded] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [inputText, setInputText] = useState('');
  const [showTranslations, setShowTranslations] = useState(true);
  const [quickReplies, setQuickReplies] = useState<string[]>(ext.starters);
  const [isRecording, setIsRecording] = useState(false);
  const tts = useDarijaTtsState();

  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => stopDarijaTts();
  }, []);

  useEffect(() => {
    if (userCount === 0) {
      setQuickReplies(ext.starters);
    }
  }, [lang, userCount, ext.starters]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  function resetSession() {
    stopDarijaTts();
    setMessages([]);
    setUserCount(0);
    setEnded(false);
    setIsSending(false);
    setInputText('');
    setQuickReplies(ext.starters);
  }

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || ended || isSending || userCount >= PREMIUM_MAX_USER_MESSAGES) return;

    const nextCount = userCount + 1;
    const userMsg: AsadChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      darijaLatin: trimmed,
      translation: trimmed,
    };

    const nextHistory = [
      ...messages.map((m) => ({
        sender: m.sender,
        text: m.darijaLatin,
      })),
    ];

    setMessages((prev) => [...prev, userMsg]);
    setUserCount(nextCount);
    setInputText('');
    setIsSending(true);

    try {
      const res = await fetch('/api/asad/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userText: trimmed,
          userMessageNumber: nextCount,
          language: lang,
          tier: progress.currentTier,
          history: nextHistory,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: {
          darijaLatin: string;
          darijaArabic: string;
          translation: string;
          ended: boolean;
          isClosingTea: boolean;
          quickReplies: string[];
        };
      };

      let replyMsg: AsadChatMessage;
      let nowEnded: boolean;
      let nextQuick: string[];

      if (res.ok && data.reply) {
        replyMsg = {
          id: `asad_${Date.now()}`,
          sender: 'asad',
          darijaLatin: data.reply.darijaLatin,
          darijaArabic: data.reply.darijaArabic,
          translation: data.reply.translation,
          isClosingTea: data.reply.isClosingTea,
        };
        nowEnded = data.reply.ended;
        nextQuick = data.reply.quickReplies;
      } else {
        const local = getAsadPremiumReply({
          userMessageNumber: nextCount,
          userText: trimmed,
          language: lang,
          tier: progress.currentTier,
        });
        replyMsg = local.reply;
        nowEnded = local.ended;
        nextQuick = local.quickReplies;
      }

      setMessages((prev) => [...prev, replyMsg]);
      setEnded(nowEnded);
      setQuickReplies(nextQuick);

      if (replyMsg.darijaArabic) {
        void playDarijaTts({
          textArabic: replyMsg.darijaArabic,
          voiceId: 'ar-MA-JamalNeural',
          slow: false,
          clipKey: `asad_msg_${replyMsg.id}`,
        });
      }
    } catch {
      const local = getAsadPremiumReply({
        userMessageNumber: nextCount,
        userText: trimmed,
        language: lang,
        tier: progress.currentTier,
      });
      setMessages((prev) => [...prev, local.reply]);
      setEnded(local.ended);
      setQuickReplies(local.quickReplies);
      if (local.reply.darijaArabic) {
        void playDarijaTts({
          textArabic: local.reply.darijaArabic,
          voiceId: 'ar-MA-JamalNeural',
          slow: false,
          clipKey: `asad_msg_${local.reply.id}`,
        });
      }
    } finally {
      setIsSending(false);
    }
  }

  function handleToggleMic() {
    if (ended || isSending) return;
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => Record<string, unknown> })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => Record<string, unknown> })
        .webkitSpeechRecognition;

    if (!SpeechRec) return;

    try {
      const rec = new SpeechRec();
      rec.lang = 'ar-MA';
      rec.interimResults = false;
      rec.onresult = (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
        const transcript = event.results[0]?.[0]?.transcript ?? '';
        setIsRecording(false);
        if (transcript.trim()) {
          setInputText(transcript.trim());
        }
      };
      rec.onerror = () => setIsRecording(false);
      rec.onend = () => setIsRecording(false);
      recognitionRef.current = rec as unknown as { stop: () => void };
      setIsRecording(true);
      (rec.start as () => void)();
    } catch {
      setIsRecording(false);
    }
  }

  // ==================== ÉCRAN 1 : NON-ABONNÉ PREMIUM ====================
  if (!isPremium) {
    const pct = Math.min(100, Math.round((unlock.completedLessonsCount / ASAD_REQUIRED_LEVELS) * 100));
    return (
      <div className="max-w-xl mx-auto py-4">
        <div className="duo-card overflow-hidden">
          <div className="bg-[#F2A900] border-b-[5px] border-[#C28200] p-6 text-[#2B2926] flex items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                <Crown className="w-4 h-4" />
                <span>DARIVOX PRO</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {t.premium.lockedTitle}
              </h1>
            </div>
            <Lock className="w-8 h-8 opacity-75 shrink-0" />
          </div>

          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <HderMascot mood="encourage" className="w-32 h-32 shrink-0" alt="Asad avec son thé à la menthe" />
              <p className="text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed text-center sm:text-left">
                {t.premium.lockedDesc}
              </p>
            </div>

            {/* Progression 3 niveaux */}
            <div className="rounded-2xl border-2 border-[#EAE1D3] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#2B2926] dark:text-[#F3F1EC]">
                <span>{ext.levelProgressLabel(unlock.completedLessonsCount)}</span>
                <span className="text-[#006E49] dark:text-[#4AE0A8]">{pct}%</span>
              </div>
              <div className="duo-progress-track">
                <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <ul className="space-y-3 text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {[t.premium.perk1, t.premium.perk2, t.premium.perk3].map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#EBF8F2] dark:bg-[#0D2E22] text-[#009966] dark:text-[#4AE0A8] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onTogglePremium(true)}
              className="w-full min-h-[54px] duo-btn duo-btn-saffron text-base sm:text-lg"
            >
              <Crown className="w-5 h-5" />
              {t.premium.unlockDemoBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ÉCRAN 2 : ABONNÉ MAIS < 3 NIVEAUX TERMINÉS ====================
  if (!unlock.hasEnoughLevels) {
    const pct = Math.min(100, Math.round((unlock.completedLessonsCount / ASAD_REQUIRED_LEVELS) * 100));
    return (
      <div className="max-w-xl mx-auto py-4">
        <div className="duo-card overflow-hidden">
          <div className="bg-[#009966] border-b-[5px] border-[#006E49] p-6 text-white flex items-center justify-between gap-4 moroccan-zellige-bg">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white/90">
                <Crown className="w-4 h-4" />
                <span>{t.premium.subscriberLabel}</span>
              </div>
              <h1 className="font-display text-2xl font-bold mt-1">{ext.levelGateTitle}</h1>
            </div>
            <Lock className="w-8 h-8 opacity-80 shrink-0" />
          </div>

          <div className="p-6 space-y-6 text-center">
            <HderMascot mood="encourage" className="w-32 h-32 mx-auto" alt="Asad" />

            <p className="text-base text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">
              {ext.levelGateDesc(unlock.remainingLevels, unlock.completedLessonsCount)}
            </p>

            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8]">
                <span>{ext.levelProgressLabel(unlock.completedLessonsCount)}</span>
                <span className="font-mono tabular-nums">{pct}%</span>
              </div>
              <div className="duo-progress-track">
                <div className="duo-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[1, 2, 3].map((step) => {
                  const done = unlock.completedLessonsCount >= step;
                  return (
                    <div
                      key={step}
                      className={`rounded-xl border-2 p-2.5 text-center text-xs font-extrabold ${
                        done
                          ? 'bg-[#EBF8F2] dark:bg-[#0D2E22] border-[#009966] text-[#006E49] dark:text-[#4AE0A8]'
                          : 'bg-[#FAF6EE] dark:bg-[#1E2A38] border-[#E5DDD0] dark:border-[#2B3849] text-[#8A837A] dark:text-[#9BA8B8]'
                      }`}
                    >
                      {done ? '✓ ' : ''}
                      {t.path.levelLabel} {step}
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onGoToPath}
              className="w-full min-h-[54px] duo-btn duo-btn-emerald text-base"
            >
              <span>{ext.goToPathBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ÉCRAN 3 : DÉBLOQUÉ (3+ NIVEAUX & PRO) — L'UTILISATEUR COMMENCE ====================
  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      {/* En-tête de session */}
      <div className="duo-card p-4 sm:p-5 flex items-center justify-between gap-3 moroccan-zellige-bg">
        <div className="flex items-center gap-3.5 min-w-0">
          <HderMascot
            mood={ended ? 'encourage' : 'welcome'}
            className="w-16 h-16 shrink-0"
            alt="Asad"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold text-[#9A6700] dark:text-[#F2A900]">
              <Crown className="w-3.5 h-3.5" />
              <span>{t.premium.subscriberLabel}</span>
              <MoroccanTeapotIcon className="w-4 h-4" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
              {t.premium.title}
            </h1>
            <div className="font-mono text-xs font-bold tabular-nums text-[#006E49] dark:text-[#4AE0A8]">
              {t.premium.messagesCounter(userCount, PREMIUM_MAX_USER_MESSAGES)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowTranslations((v) => !v)}
            className="min-h-[40px] px-3 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {showTranslations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {showTranslations ? t.premium.hideTranslation : t.premium.showTranslation}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onTogglePremium(false)}
            title={t.premium.lockAgainBtn}
            aria-label={t.premium.lockAgainBtn}
            className="min-w-[40px] min-h-[40px] rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] flex items-center justify-center cursor-pointer"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>

      {tts.error && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] dark:bg-[#361A12] px-4 py-3 text-sm font-bold text-[#B03D1C] dark:text-[#FF8D6B] flex items-center justify-between gap-3"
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

      {/* Fil de discussion (vide au départ : c'est l'utilisateur qui lance !) */}
      <div className="duo-card p-4 sm:p-5 space-y-4 min-h-[320px] max-h-[55vh] overflow-y-auto">
        {messages.length === 0 ? (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-3 px-4 py-6">
            <HderMascot mood="welcome" className="w-24 h-24" alt="Asad t'écoute" />
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8] bg-[#EBF8F2] dark:bg-[#0D2E22] border border-[#B7E6D3] dark:border-[#1E6B4F] rounded-xl px-3 py-1">
              <MessageCircle className="w-3.5 h-3.5" />
              {ext.userFirstBadge}
            </span>
            <h2 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">{ext.userFirstTitle}</h2>
            <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] max-w-md leading-relaxed">{ext.userFirstDesc}</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isAsad = msg.sender === 'asad';
            const clipKey = `asad_msg_${msg.id}`;
            const isLoadingClip = tts.status === 'loading' && tts.activeKey === clipKey;
            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${isAsad ? 'justify-start' : 'justify-end'}`}
              >
                {isAsad && (
                  <HderMascot
                    mood={msg.isClosingTea ? 'encourage' : 'welcome'}
                    className="w-11 h-11 shrink-0"
                    alt="Asad"
                  />
                )}

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 space-y-1.5 ${
                    isAsad
                      ? msg.isClosingTea
                        ? 'bg-[#FFF6DF] dark:bg-[#33270A] border-2 border-[#F2A900] text-[#2B2926] dark:text-[#F3F1EC]'
                        : 'bg-[#FAF6EE] dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#2B2926] dark:text-[#F3F1EC]'
                      : 'bg-[#009966] text-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <p className="font-display text-base font-bold leading-snug">
                      {msg.darijaLatin}
                    </p>
                    {isAsad && msg.darijaArabic && (
                      <button
                        type="button"
                        onClick={() =>
                          void playDarijaTts({
                            textArabic: msg.darijaArabic!,
                            slow: false,
                            clipKey,
                          })
                        }
                        aria-label="Listen"
                        className="min-w-[32px] min-h-[32px] rounded-lg bg-white/80 dark:bg-[#161E29] text-[#1E60D5] dark:text-[#68A2FF] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        {isLoadingClip ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>

                  {isAsad && showTranslations && (
                    <p className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] leading-snug">{msg.translation}</p>
                  )}
                </div>
              </div>
            );
          })
        )}

        {isSending && (
          <div className="flex items-center gap-2.5 text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <Loader2 className="w-4 h-4 animate-spin text-[#009966]" />
            <span>{ext.thinkingLabel}</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Fin de conversation après les 5 échanges : pause thé au ne3na3 */}
      {ended ? (
        <div className="rounded-3xl border-2 border-[#F2A900] bg-[#FFF6DF] dark:bg-[#33270A] p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative shrink-0">
            <HderMascot mood="encourage" className="w-24 h-24" alt="Asad boit son thé à la menthe" />
            <MoroccanTeapotIcon className="w-9 h-9 absolute -right-2 -bottom-1 drop-shadow" />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1">
            <h2 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
              {t.premium.teaClosedTitle}
            </h2>
            <p className="text-sm font-bold text-[#9A6700] dark:text-[#F2A900]">
              {t.premium.teaClosedSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={resetSession}
            className="min-h-[48px] px-4 duo-btn duo-btn-emerald text-sm whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            {t.premium.newSessionBtn}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Suggestions rapides */}
          {quickReplies.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                {messages.length === 0 ? ext.starterLabel : t.premium.quickRepliesLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    disabled={isSending}
                    onClick={() => void sendMessage(qr)}
                    className="min-h-[40px] px-3.5 py-1.5 duo-btn duo-btn-outline text-xs sm:text-sm"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Barre d'envoi texte + micro */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(inputText);
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={t.premium.micBtnAria}
              className={`min-w-[50px] min-h-[50px] rounded-2xl duo-btn shrink-0 ${
                isRecording ? 'duo-btn-saffron' : 'duo-btn-terracotta'
              }`}
            >
              {isRecording ? (
                <Square className="w-5 h-5 fill-current" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.premium.placeholder}
              className="flex-1 min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#161E29] text-sm sm:text-base font-semibold text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966]"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="min-h-[50px] px-4 duo-btn duo-btn-emerald text-sm shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.premium.sendBtn}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
