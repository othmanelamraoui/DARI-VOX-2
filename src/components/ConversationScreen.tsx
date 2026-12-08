import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Volume2,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  AlertCircle,
  ArrowRight,
  Send,
  X,
} from 'lucide-react';
import { getSceneMeta, MAX_CONVERSATION_SECONDS } from '../shared/scenes.ts';
import { MAX_UTTERANCE_SECONDS } from '../shared/labPhrases.ts';
import type {
  AiTurnResponse,
  ConversationTurnResponse,
  FinishConversationResponse,
  StartConversationResponse,
  TtsResult,
} from '../shared/types.ts';
import {
  VoiceRecorder,
  playBase64Audio,
  stopAudioPlayback,
  unlockAudioPlayback,
} from '../lib/audio.ts';

interface ChatEntry {
  id: string;
  role: 'ai' | 'user';
  darijaLatin: string;
  darijaArabic?: string;
  francais?: string;
  aides?: AiTurnResponse['aides'];
}

type VoiceStage = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

interface ConversationScreenProps {
  session: StartConversationResponse;
  onFinished: (finishData: FinishConversationResponse) => void;
  onAbortHome: () => void;
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.min(MAX_CONVERSATION_SECONDS, seconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ConversationScreen({
  session,
  onFinished,
  onAbortHome,
}: ConversationScreenProps) {
  const sceneMeta = getSceneMeta(session.scene);
  const [imgError, setImgError] = useState(false);

  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: 'opening',
      role: 'ai',
      darijaLatin: session.openingTurn.darija_latin,
      darijaArabic: session.openingTurn.darija_arabe,
      francais: session.openingTurn.francais,
      aides: session.openingTurn.aides,
    },
  ]);

  const [turnsCount, setTurnsCount] = useState(1);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [conversationEnded, setConversationEnded] = useState(session.openingTurn.fin);

  const [stage, setStage] = useState<VoiceStage>('idle');
  const [recSec, setRecSec] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showTranslationsGlobal, setShowTranslationsGlobal] = useState(true);
  const [hiddenMsgIds, setHiddenMsgIds] = useState<Record<string, boolean>>({});
  const [showHelp, setShowHelp] = useState(false);
  const [playingMsgId, setPlayingMsgId] = useState<string | null>(null);
  const [finishing, setFinishing] = useState(false);

  const recorderRef = useRef<VoiceRecorder | null>(null);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  const latestAiMessage = [...messages].reverse().find((m) => m.role === 'ai');
  const progressPct = Math.min(100, Math.round((turnsCount / session.maxTurns) * 100));

  useEffect(() => {
    if (conversationEnded) return;
    const interval = setInterval(() => {
      const sec = Math.floor((Date.now() - startedAtRef.current) / 1000);
      setElapsedSeconds(sec);
      if (sec >= session.maxSeconds) {
        setConversationEnded(true);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [conversationEnded, session.maxSeconds]);

  useEffect(() => {
    void playTtsResult(
      session.openingAudio,
      session.openingTurn.darija_arabe,
      false,
      'opening'
    );
    return () => {
      recorderRef.current?.cancel();
      stopAudioPlayback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, showHelp]);

  async function playTtsResult(
    tts: TtsResult | null,
    textArabic: string,
    slow: boolean,
    msgId: string
  ) {
    stopAudioPlayback();
    setPlayingMsgId(msgId);
    setStage('speaking');

    const finishPlay = () => {
      setPlayingMsgId(null);
      setStage((prev) => (prev === 'speaking' ? 'idle' : prev));
    };

    try {
      if (tts?.audioBase64) {
        await playBase64Audio(tts.audioBase64, tts.mimeType, finishPlay);
      } else {
        setErrorMsg(
          'Audio marocain indisponible : aucune clé TTS réelle (Azure ou Gemini) n’est configurée.'
        );
        finishPlay();
      }
    } catch {
      finishPlay();
    }
  }

  async function handleReplay(msg: ChatEntry, slow: boolean) {
    if (!msg.darijaArabic) return;
    unlockAudioPlayback();
    if (stage === 'listening' || stage === 'thinking') return;

    if (playingMsgId === msg.id && !slow) {
      stopAudioPlayback();
      setPlayingMsgId(null);
      setStage('idle');
      return;
    }

    setErrorMsg(null);
    setPlayingMsgId(msg.id);
    setStage('thinking');

    try {
      const res = await fetch(`/api/conversations/${session.conversationId}/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          textArabic: msg.darijaArabic,
          voiceId: session.voiceId,
          slow,
        }),
      });
      const data = (await res.json()) as { result?: TtsResult; error?: string };
      if (!res.ok || !data.result) {
        throw new Error(data.error || 'Lecture audio indisponible.');
      }
      await playTtsResult(data.result, msg.darijaArabic, slow, msg.id);
    } catch (err) {
      setPlayingMsgId(null);
      setStage('error');
      setErrorMsg(err instanceof Error ? err.message : 'Erreur de lecture audio.');
    }
  }

  async function submitTurnPayload(payload: { audioBase64?: string; demoText?: string }) {
    setStage('thinking');
    setErrorMsg(null);
    setShowHelp(false);

    try {
      const res = await fetch(`/api/conversations/${session.conversationId}/turn`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ConversationTurnResponse & { error?: string };
      if (!res.ok || !data.aiTurn) {
        throw new Error(data.error || 'Impossible de recevoir la réponse.');
      }

      const aiMsgId = `ai-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: `user-${Date.now()}`,
          role: 'user',
          darijaLatin: data.userTranscript || '…',
        },
        {
          id: aiMsgId,
          role: 'ai',
          darijaLatin: data.aiTurn.darija_latin,
          darijaArabic: data.aiTurn.darija_arabe,
          francais: data.aiTurn.francais,
          aides: data.aiTurn.aides,
        },
      ]);

      setTurnsCount(data.turnsCount);
      setElapsedSeconds(data.elapsedSeconds);
      if (data.endedByLimit || data.aiTurn.fin) {
        setConversationEnded(true);
      }

      await playTtsResult(data.aiAudio, data.aiTurn.darija_arabe, false, aiMsgId);
    } catch (err) {
      setStage('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Réseau coupé ou serveur indisponible. Réessaie.'
      );
    }
  }

  async function stopRecordingAndSend() {
    const recorder = recorderRef.current;
    if (!recorder) return;

    setStage('thinking');
    setRecSec(0);
    try {
      const recorded = await recorder.stop();
      recorderRef.current = null;
      const fallbackDemoText =
        latestAiMessage?.aides?.[0]?.darija_latin ?? 'Labas lhamdoullah';
      await submitTurnPayload({
        audioBase64: recorded.wavBase64,
        demoText: session.isDemo ? fallbackDemoText : undefined,
      });
    } catch (err) {
      recorderRef.current = null;
      setStage('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Enregistrement interrompu. Réessaie.'
      );
    }
  }

  async function handleMicPress() {
    unlockAudioPlayback();
    stopAudioPlayback();
    setPlayingMsgId(null);

    if (conversationEnded) return;

    if (stage === 'listening') {
      await stopRecordingAndSend();
      return;
    }

    if (stage === 'thinking') return;

    setErrorMsg(null);
    setRecSec(0);

    const recorder = new VoiceRecorder();
    recorderRef.current = recorder;

    try {
      await recorder.start({
        maxSeconds: MAX_UTTERANCE_SECONDS,
        onTick: (sec) => setRecSec(sec),
        onAutoStop: () => {
          void stopRecordingAndSend();
        },
      });
      setStage('listening');
    } catch (err) {
      recorderRef.current = null;
      setStage('error');
      setErrorMsg(err instanceof Error ? err.message : 'Impossible d’accéder au micro.');
    }
  }

  async function handleFinishConversation() {
    stopAudioPlayback();
    recorderRef.current?.cancel();
    setFinishing(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/conversations/${session.conversationId}/finish`, {
        method: 'POST',
      });
      const data = (await res.json()) as FinishConversationResponse & { error?: string };
      if (!res.ok || !data.summary) {
        throw new Error(data.error || 'Impossible de générer le bilan.');
      }
      onFinished(data);
    } catch (err) {
      setFinishing(false);
      setStage('error');
      setErrorMsg(err instanceof Error ? err.message : 'Erreur lors du bilan.');
    }
  }

  function isTranslationVisible(msgId: string): boolean {
    if (msgId in hiddenMsgIds) return !hiddenMsgIds[msgId];
    return showTranslationsGlobal;
  }

  function toggleMessageTranslation(msgId: string) {
    setHiddenMsgIds((prev) => ({
      ...prev,
      [msgId]: isTranslationVisible(msgId),
    }));
  }

  const stageText: Record<VoiceStage, string> = {
    idle: conversationEnded
      ? 'Bravo ! Conversation terminée — ouvre ton bilan'
      : `À toi de répondre à ${sceneMeta.characterName}`,
    listening: `Écoute en cours · ${recSec} s / ${MAX_UTTERANCE_SECONDS} s`,
    thinking: `${sceneMeta.characterName} réfléchit…`,
    speaking: `${sceneMeta.characterName} parle…`,
    error: 'Action interrompue',
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      {/* Barre supérieure façon session Duolingo : Quitter + Barre de progression épaisse + Chrono */}
      <header className="sticky top-0 z-30 border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <button
            type="button"
            disabled={finishing}
            onClick={() => {
              if (turnsCount >= 2) {
                void handleFinishConversation();
              } else {
                stopAudioPlayback();
                recorderRef.current?.cancel();
                onAbortHome();
              }
            }}
            aria-label={turnsCount >= 2 ? 'Terminer la conversation' : 'Quitter'}
            className="min-h-[42px] px-2.5 -ml-1 rounded-xl text-xs font-extrabold text-[#6E6A63] hover:text-[#2B2926] hover:bg-[#F3ECE0] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
            <span className="hidden sm:inline">{turnsCount >= 2 ? 'Terminer' : 'Quitter'}</span>
          </button>

          <div
            className="duo-progress-track flex-1"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="duo-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <span className="font-mono tabular-nums text-xs font-bold text-[#6E6A63] whitespace-nowrap shrink-0">
            {formatTimer(elapsedSeconds)} · {turnsCount}/{session.maxTurns}
          </span>

          <button
            type="button"
            onClick={() => {
              setShowTranslationsGlobal((v) => !v);
              setHiddenMsgIds({});
            }}
            aria-label={
              showTranslationsGlobal
                ? 'Masquer toutes les traductions'
                : 'Afficher toutes les traductions'
            }
            className="min-h-[40px] min-w-[40px] rounded-xl text-[#1E60D5] hover:bg-[#EDF3FD] inline-flex items-center justify-center shrink-0 cursor-pointer"
            title={showTranslationsGlobal ? 'Masquer les traductions' : 'Afficher les traductions'}
          >
            {showTranslationsGlobal ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fil de dialogue illustré */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 pb-56 space-y-5">
        {session.isDemo && (
          <div className="rounded-2xl bg-[#FFF6DF] border-2 border-[#F2A900] px-4 py-2.5 text-xs font-bold text-[#8A5A00]">
            Mode démo — parle au micro ou touche « Aide-moi » pour tester les 8 échanges en un clic.
          </div>
        )}

        <div className="space-y-5">
          {messages.map((msg) =>
            msg.role === 'ai' ? (
              <div key={msg.id} className="flex items-start gap-3">
                {/* Avatar Duolingo du personnage à côté de sa bulle */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-white border-2 border-[#E5DDD0] border-b-4 shrink-0">
                  {!imgError ? (
                    <img
                      src={sceneMeta.imageUrl}
                      alt={sceneMeta.characterName}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-sm font-bold text-[#009966]">
                      {sceneMeta.characterName.slice(0, 2)}
                    </div>
                  )}
                </div>

                <div className="flex-1 max-w-[85%] space-y-1.5">
                  <div className="text-xs font-extrabold text-[#6E6A63] pl-1">
                    {sceneMeta.characterName}
                  </div>
                  <div className="duo-card rounded-tl-md p-4 sm:p-5 space-y-3">
                    <p className="font-display text-lg sm:text-xl font-semibold text-[#2B2926] leading-snug">
                      {msg.darijaLatin}
                    </p>

                    {msg.francais && isTranslationVisible(msg.id) && (
                      <p className="text-sm font-semibold text-[#6E6A63] leading-relaxed border-t-2 border-[#F3ECE0] pt-2.5">
                        {msg.francais}
                      </p>
                    )}

                    {/* Boutons tactiles Réécouter / Lent / Traduire */}
                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleReplay(msg, false)}
                        className={`duo-btn min-h-[40px] px-3.5 text-xs ${
                          playingMsgId === msg.id ? 'duo-btn-majorelle' : 'duo-btn-outline text-[#1E60D5]'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Réécouter</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleReplay(msg, true)}
                        className="duo-btn duo-btn-outline min-h-[40px] px-3 text-xs"
                      >
                        <span>Lent 0,8×</span>
                      </button>

                      {msg.francais && (
                        <button
                          type="button"
                          onClick={() => toggleMessageTranslation(msg.id)}
                          className="min-h-[40px] px-2.5 rounded-xl text-xs font-bold text-[#6E6A63] hover:text-[#1E60D5] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {isTranslationVisible(msg.id) ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Masquer</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Traduire</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[82%] bg-[#009966] border-2 border-[#009966] border-b-4 border-b-[#006E49] text-white rounded-3xl rounded-tr-md px-4 py-3 text-sm sm:text-base font-bold leading-relaxed">
                  {msg.darijaLatin}
                </div>
              </div>
            )
          )}
        </div>

        {/* Tiroir « Aide-moi » style carte indice bleu Majorelle */}
        {showHelp && latestAiMessage?.aides && latestAiMessage.aides.length > 0 && !conversationEnded && (
          <div className="bg-[#EDF3FD] border-2 border-[#1E60D5] border-b-4 border-b-[#134299] rounded-3xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#134299]">
                2 réponses possibles à répéter à voix haute
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                aria-label="Fermer l'aide"
                className="p-1 text-[#134299] hover:opacity-75 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {latestAiMessage.aides.slice(0, 2).map((aide, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border-2 border-[#D4E2FA] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div>
                    <div className="font-display text-base font-bold text-[#2B2926]">
                      {aide.darija_latin}
                    </div>
                    <div className="text-xs font-semibold text-[#6E6A63] mt-0.5">
                      {aide.francais}
                    </div>
                  </div>
                  {session.isDemo && (
                    <button
                      type="button"
                      disabled={stage === 'thinking' || stage === 'listening'}
                      onClick={() => void submitTurnPayload({ demoText: aide.darija_latin })}
                      className="duo-btn duo-btn-majorelle min-h-[42px] px-3.5 text-xs whitespace-nowrap shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Répondre (démo)</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div ref={feedEndRef} />
      </main>

      {/* Dock inférieur 3D tactile (zone du pouce) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t-2 border-[#EAE1D3] bg-white/96 backdrop-blur-md px-4 pt-3 pb-safe">
        <div className="max-w-3xl mx-auto space-y-2.5">
          <div
            aria-live="polite"
            className="flex items-center justify-center gap-2 text-xs font-extrabold"
          >
            {stage === 'thinking' && <Loader2 className="w-4 h-4 animate-spin text-[#1E60D5]" />}
            {stage === 'speaking' && <Volume2 className="w-4 h-4 text-[#009966]" />}
            {stage === 'listening' && <Mic className="w-4 h-4 text-[#E05A33]" />}
            <span
              className={
                stage === 'listening'
                  ? 'text-[#B03D1C]'
                  : stage === 'speaking'
                  ? 'text-[#006E49]'
                  : stage === 'thinking'
                  ? 'text-[#134299]'
                  : 'text-[#6E6A63]'
              }
            >
              {stageText[stage]}
            </span>
          </div>

          {conversationEnded ? (
            <button
              type="button"
              disabled={finishing}
              onClick={() => void handleFinishConversation()}
              className="duo-btn duo-btn-emerald w-full min-h-[58px] px-6 text-base"
            >
              {finishing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Préparation de ton bilan…</span>
                </>
              ) : (
                <>
                  <span>Voir mon bilan et les 3 phrases</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowHelp((v) => !v)}
                disabled={stage === 'listening' || stage === 'thinking'}
                className={`duo-btn min-h-[58px] px-4 text-sm whitespace-nowrap shrink-0 ${
                  showHelp ? 'duo-btn-majorelle' : 'duo-btn-outline text-[#1E60D5]'
                }`}
              >
                <HelpCircle className="w-5 h-5" />
                <span>Aide-moi</span>
              </button>

              <button
                type="button"
                onClick={() => void handleMicPress()}
                disabled={stage === 'thinking'}
                className={`duo-btn flex-1 min-h-[58px] px-5 text-base ${
                  stage === 'listening' ? 'duo-btn-saffron' : 'duo-btn-terracotta'
                }`}
              >
                {stage === 'listening' ? (
                  <>
                    <Square className="w-5 h-5 fill-current" />
                    <span>Toucher pour envoyer ({recSec} s)</span>
                  </>
                ) : stage === 'thinking' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Un instant…</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    <span>Toucher pour parler</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
