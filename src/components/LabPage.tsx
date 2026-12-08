import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Mic,
  Square,
  Volume2,
  Check,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Download,
  Lock,
  AlertCircle,
  Loader2,
  SlidersHorizontal,
  Pencil,
} from 'lucide-react';
import {
  DEFAULT_LAB_PHRASES,
  LAB_PASS_THRESHOLD,
  LAB_TOTAL_PHRASES,
  MAX_UTTERANCE_SECONDS,
  TARGET_LATENCY_MS,
} from '../shared/labPhrases.ts';
import type {
  LabConfigResponse,
  LabPhrase,
  MoroccanVoiceId,
  PhraseTier,
  SttProviderId,
  SttResult,
  TtsProviderId,
  TtsResult,
  VerdictValue,
} from '../shared/types.ts';
import {
  VoiceRecorder,
  playBase64Audio,
  stopAudioPlayback,
  unlockAudioPlayback,
} from '../lib/audio.ts';
import { HderBrand, ZelligeBand } from './MoroccanMotifs.tsx';

export const LAB_STORAGE_KEY = 'hder_lab_state_v1';

interface PhraseEvaluation {
  primaryStt?: SttResult;
  primaryVerdict: VerdictValue;
  secondaryStt?: SttResult;
  secondaryVerdict: VerdictValue;
  mounaTts?: Omit<TtsResult, 'audioBase64'>;
  mounaRating: number | null;
  jamalTts?: Omit<TtsResult, 'audioBase64'>;
  jamalRating: number | null;
}

interface StoredLabState {
  phrases: LabPhrase[];
  evaluations: Record<number, PhraseEvaluation>;
}

type VoiceStage = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

interface LabPageProps {
  token: string;
  onLock: () => void;
  onOpenPrivacy: () => void;
  onNavigateHome: () => void;
}

const EMPTY_EVAL: PhraseEvaluation = {
  primaryVerdict: null,
  secondaryVerdict: null,
  mounaRating: null,
  jamalRating: null,
};

function loadInitialLabState(): StoredLabState {
  try {
    const raw = localStorage.getItem(LAB_STORAGE_KEY);
    if (!raw) {
      return { phrases: DEFAULT_LAB_PHRASES, evaluations: {} };
    }
    const parsed = JSON.parse(raw) as Partial<StoredLabState>;
    if (Array.isArray(parsed.phrases) && parsed.phrases.length === LAB_TOTAL_PHRASES) {
      return {
        phrases: parsed.phrases,
        evaluations: parsed.evaluations ?? {},
      };
    }
  } catch {
    // Ignore
  }
  return { phrases: DEFAULT_LAB_PHRASES, evaluations: {} };
}

function formatUsd(amount: number): string {
  if (amount === 0) return '0,000 $';
  if (amount < 0.01) return `${amount.toFixed(4).replace('.', ',')} $`;
  return `${amount.toFixed(3).replace('.', ',')} $`;
}

function formatMs(ms: number | null): string {
  if (ms === null || Number.isNaN(ms)) return '—';
  if (ms >= 1000) return `${(ms / 1000).toFixed(2).replace('.', ',')} s`;
  return `${Math.round(ms)} ms`;
}

export function LabPage({ token, onLock, onOpenPrivacy, onNavigateHome }: LabPageProps) {
  const initial = useMemo(() => loadInitialLabState(), []);
  const [phrases, setPhrases] = useState<LabPhrase[]>(initial.phrases);
  const [evaluations, setEvaluations] = useState<Record<number, PhraseEvaluation>>(
    initial.evaluations
  );
  const [activeId, setActiveId] = useState<number>(1);
  const [tierFilter, setTierFilter] = useState<PhraseTier | 'Toutes'>('Toutes');
  const [editingPhrase, setEditingPhrase] = useState(false);
  const [showProvidersPanel, setShowProvidersPanel] = useState(false);

  const [config, setConfig] = useState<LabConfigResponse | null>(null);
  const [primaryStt, setPrimaryStt] = useState<SttProviderId>('azure');
  const [secondaryStt, setSecondaryStt] = useState<SttProviderId | 'none'>('gemini');
  const [ttsProvider, setTtsProvider] = useState<TtsProviderId>('elevenlabs');
  const [slowPlayback, setSlowPlayback] = useState(false);

  const [stage, setStage] = useState<VoiceStage>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [playingVoice, setPlayingVoice] = useState<MoroccanVoiceId | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recorderRef = useRef<VoiceRecorder | null>(null);

  useEffect(() => {
    try {
      const payload: StoredLabState = { phrases, evaluations };
      localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore
    }
  }, [phrases, evaluations]);

  useEffect(() => {
    let active = true;
    async function loadConfig() {
      try {
        const res = await fetch('/api/lab/config', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          onLock();
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as LabConfigResponse;
        if (!active) return;
        setConfig(data);

        const geminiSttReady = data.sttProviders.some((p) => p.id === 'gemini' && p.configured);
        const openaiSttReady = data.sttProviders.some((p) => p.id === 'openai' && p.configured);
        if (!geminiSttReady && openaiSttReady) {
          setSecondaryStt('openai');
        }
        const azureTtsReady = data.ttsProviders.some((p) => p.id === 'azure' && p.configured);
        const geminiTtsReady = data.ttsProviders.some((p) => p.id === 'gemini' && p.configured);
        if (!azureTtsReady && geminiTtsReady) {
          setTtsProvider('gemini');
        }
      } catch {
        // Offline handled per-request
      }
    }
    void loadConfig();
    return () => {
      active = false;
      recorderRef.current?.cancel();
      stopAudioPlayback();
    };
  }, [token, onLock]);

  const activePhrase = useMemo(
    () => phrases.find((p) => p.id === activeId) ?? phrases[0],
    [phrases, activeId]
  );

  const activeEval: PhraseEvaluation = evaluations[activePhrase.id] ?? EMPTY_EVAL;

  const filteredPhrases = useMemo(() => {
    if (tierFilter === 'Toutes') return phrases;
    return phrases.filter((p) => p.tier === tierFilter);
  }, [phrases, tierFilter]);

  const metrics = useMemo(() => {
    let primaryOk = 0;
    let primaryRated = 0;
    let secondaryOk = 0;

    const mounaRatings: number[] = [];
    const jamalRatings: number[] = [];
    const sttLatencies: number[] = [];
    const ttsLatencies: number[] = [];
    let sessionCostUsd = 0;

    for (const phrase of phrases) {
      const ev = evaluations[phrase.id];
      if (!ev) continue;

      if (ev.primaryVerdict === 'compris') primaryOk += 1;
      if (ev.primaryVerdict !== null) primaryRated += 1;
      if (ev.secondaryVerdict === 'compris') secondaryOk += 1;

      if (ev.primaryStt) {
        sttLatencies.push(ev.primaryStt.latencyMs);
        sessionCostUsd += ev.primaryStt.estimatedCostUsd;
      }
      if (ev.secondaryStt) sessionCostUsd += ev.secondaryStt.estimatedCostUsd;
      if (ev.mounaTts) {
        ttsLatencies.push(ev.mounaTts.latencyMs);
        sessionCostUsd += ev.mounaTts.estimatedCostUsd;
      }
      if (ev.jamalTts) {
        ttsLatencies.push(ev.jamalTts.latencyMs);
        sessionCostUsd += ev.jamalTts.estimatedCostUsd;
      }
      if (typeof ev.mounaRating === 'number') mounaRatings.push(ev.mounaRating);
      if (typeof ev.jamalRating === 'number') jamalRatings.push(ev.jamalRating);
    }

    const avg = (arr: number[]) =>
      arr.length > 0 ? arr.reduce((a, b) => a + b, 0) / arr.length : null;

    const avgSttMs = avg(sttLatencies);
    const avgTtsMs = avg(ttsLatencies);
    const combinedVoiceMs =
      avgSttMs !== null || avgTtsMs !== null ? (avgSttMs ?? 0) + (avgTtsMs ?? 0) : null;
    const projectedPerConvUsd = 8 * ((6 / 3600) * 1.0 + (110 / 1_000_000) * 15) + 0.018;

    return {
      primaryOk,
      primaryRated,
      secondaryOk,
      avgMouna: avg(mounaRatings),
      avgJamal: avg(jamalRatings),
      avgSttMs,
      avgTtsMs,
      combinedVoiceMs,
      sessionCostUsd,
      projectedPerConvUsd,
      passed: primaryOk >= LAB_PASS_THRESHOLD,
    };
  }, [phrases, evaluations]);

  const primaryProviderInfo = config?.sttProviders.find((p) => p.id === primaryStt);
  const ttsProviderInfo = config?.ttsProviders.find((p) => p.id === ttsProvider);
  const isRunningDemo =
    primaryStt === 'demo' ||
    ttsProvider === 'demo' ||
    (primaryProviderInfo ? !primaryProviderInfo.configured : false) ||
    (ttsProviderInfo ? !ttsProviderInfo.configured : false);

  function updateEval(phraseId: number, patch: Partial<PhraseEvaluation>) {
    setEvaluations((prev) => ({
      ...prev,
      [phraseId]: {
        ...(prev[phraseId] ?? EMPTY_EVAL),
        ...patch,
      },
    }));
  }

  function updatePhraseField(
    phraseId: number,
    field: 'darijaLatin' | 'darijaArabic' | 'francais',
    value: string
  ) {
    setPhrases((prev) =>
      prev.map((p) => (p.id === phraseId ? { ...p, [field]: value } : p))
    );
  }

  function handleResetPhrases() {
    setPhrases(DEFAULT_LAB_PHRASES);
    setEvaluations({});
    setActiveId(1);
    setErrorMessage(null);
    setStage('idle');
  }

  async function callSttEndpoint(
    wavBase64: string,
    provider: SttProviderId,
    expectedHint: string
  ): Promise<SttResult> {
    const res = await fetch('/api/lab/transcribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        audioBase64: wavBase64,
        provider,
        allowDemoFallback: true,
        expectedHint,
      }),
    });
    if (res.status === 401) {
      onLock();
      throw new Error('Session expirée. Reconnecte-toi.');
    }
    const data = (await res.json()) as {
      result?: SttResult;
      dailySpendUsd?: number;
      error?: string;
    };
    if (!res.ok || !data.result) {
      throw new Error(data.error || 'Erreur lors de la transcription.');
    }
    if (typeof data.dailySpendUsd === 'number') {
      setConfig((prev) => (prev ? { ...prev, dailySpendUsd: data.dailySpendUsd! } : prev));
    }
    return data.result;
  }

  async function stopAndTranscribe() {
    const recorder = recorderRef.current;
    if (!recorder) return;

    setStage('thinking');
    setErrorMessage(null);

    try {
      const recorded = await recorder.stop();
      recorderRef.current = null;
      setElapsedSec(0);

      const phraseId = activePhrase.id;
      const hint = activePhrase.darijaArabic;

      const jobs: Array<Promise<{ slot: 'primary' | 'secondary'; res: SttResult }>> = [
        callSttEndpoint(recorded.wavBase64, primaryStt, hint).then((res) => ({
          slot: 'primary' as const,
          res,
        })),
      ];

      if (secondaryStt !== 'none' && secondaryStt !== primaryStt) {
        jobs.push(
          callSttEndpoint(recorded.wavBase64, secondaryStt, hint).then((res) => ({
            slot: 'secondary' as const,
            res,
          }))
        );
      }

      const settled = await Promise.allSettled(jobs);
      const patch: Partial<PhraseEvaluation> = {};
      const errors: string[] = [];

      for (const item of settled) {
        if (item.status === 'fulfilled') {
          if (item.value.slot === 'primary') patch.primaryStt = item.value.res;
          else patch.secondaryStt = item.value.res;
        } else {
          errors.push(
            item.reason instanceof Error ? item.reason.message : 'Erreur de transcription.'
          );
        }
      }

      if (Object.keys(patch).length > 0) updateEval(phraseId, patch);
      if (errors.length > 0) {
        setErrorMessage(errors.join(' · '));
        setStage('error');
      } else {
        setStage('idle');
      }
    } catch (err) {
      recorderRef.current = null;
      setElapsedSec(0);
      setErrorMessage(
        err instanceof Error ? err.message : 'Impossible de traiter ton enregistrement.'
      );
      setStage('error');
    }
  }

  async function handleMicToggle() {
    unlockAudioPlayback();
    stopAudioPlayback();
    setPlayingVoice(null);

    if (stage === 'listening') {
      await stopAndTranscribe();
      return;
    }
    if (stage === 'thinking') return;

    setErrorMessage(null);
    setElapsedSec(0);

    const recorder = new VoiceRecorder();
    recorderRef.current = recorder;

    try {
      await recorder.start({
        maxSeconds: MAX_UTTERANCE_SECONDS,
        onTick: (sec) => setElapsedSec(sec),
        onAutoStop: () => {
          void stopAndTranscribe();
        },
      });
      setStage('listening');
    } catch (err) {
      recorderRef.current = null;
      setErrorMessage(err instanceof Error ? err.message : 'Accès au micro impossible.');
      setStage('error');
    }
  }

  async function handlePlayVoice(voiceId: MoroccanVoiceId) {
    unlockAudioPlayback();
    if (stage === 'listening' || stage === 'thinking') return;

    if (playingVoice === voiceId) {
      stopAudioPlayback();
      setPlayingVoice(null);
      setStage('idle');
      return;
    }

    stopAudioPlayback();
    setErrorMessage(null);
    setPlayingVoice(voiceId);
    setStage('thinking');

    try {
      const res = await fetch('/api/lab/synthesize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          textArabic: activePhrase.darijaArabic,
          voiceId,
          provider: ttsProvider,
          slow: slowPlayback,
          allowDemoFallback: true,
        }),
      });

      if (res.status === 401) {
        onLock();
        return;
      }

      const data = (await res.json()) as {
        result?: TtsResult;
        dailySpendUsd?: number;
        error?: string;
      };
      if (!res.ok || !data.result) {
        throw new Error(data.error || 'Synthèse vocale indisponible.');
      }
      if (typeof data.dailySpendUsd === 'number') {
        setConfig((prev) => (prev ? { ...prev, dailySpendUsd: data.dailySpendUsd! } : prev));
      }

      const { audioBase64, ...meta } = data.result;
      updateEval(
        activePhrase.id,
        voiceId === 'ar-MA-MounaNeural' ? { mounaTts: meta } : { jamalTts: meta }
      );

      setStage('speaking');

      if (audioBase64) {
        await playBase64Audio(audioBase64, data.result.mimeType, () => {
          setPlayingVoice(null);
          setStage('idle');
        });
      } else {
        setPlayingVoice(null);
        setStage('error');
        setErrorMessage(
          'Aucun flux audio reçu. Vérifie AZURE_SPEECH_KEY ou GEMINI_API_KEY dans Settings > Secrets.'
        );
      }
    } catch (err) {
      setPlayingVoice(null);
      setStage('error');
      setErrorMessage(err instanceof Error ? err.message : 'Erreur lors de la lecture audio.');
    }
  }

  function handleExportReport() {
    const report = {
      exportedAt: new Date().toISOString(),
      threshold: `${LAB_PASS_THRESHOLD}/${LAB_TOTAL_PHRASES}`,
      passed: metrics.passed,
      primaryProvider: primaryStt,
      secondaryProvider: secondaryStt,
      ttsProvider,
      summary: {
        primaryScore: `${metrics.primaryOk}/${LAB_TOTAL_PHRASES}`,
        secondaryScore:
          secondaryStt !== 'none' ? `${metrics.secondaryOk}/${LAB_TOTAL_PHRASES}` : null,
        avgMounaNaturalness: metrics.avgMouna ? Number(metrics.avgMouna.toFixed(2)) : null,
        avgJamalNaturalness: metrics.avgJamal ? Number(metrics.avgJamal.toFixed(2)) : null,
        avgSttLatencyMs: metrics.avgSttMs ? Math.round(metrics.avgSttMs) : null,
        avgTtsLatencyMs: metrics.avgTtsMs ? Math.round(metrics.avgTtsMs) : null,
        sessionCostUsd: Number(metrics.sessionCostUsd.toFixed(5)),
        projectedConversationCostUsd: Number(metrics.projectedPerConvUsd.toFixed(4)),
      },
      phrases: phrases.map((p) => ({ ...p, evaluation: evaluations[p.id] ?? EMPTY_EVAL })),
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hder-lab-bilan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function goToRelative(delta: number) {
    const idx = phrases.findIndex((p) => p.id === activePhrase.id);
    const nextIdx = (idx + delta + phrases.length) % phrases.length;
    stopAudioPlayback();
    setPlayingVoice(null);
    setActiveId(phrases[nextIdx].id);
    setEditingPhrase(false);
    setErrorMessage(null);
    if (stage === 'error') setStage('idle');
  }

  const stageLabel: Record<VoiceStage, string> = {
    idle: 'Prêt à enregistrer',
    listening: `Écoute en cours · ${elapsedSec} s / ${MAX_UTTERANCE_SECONDS} s`,
    thinking: 'Réflexion et transcription en cours…',
    speaking:
      playingVoice === 'ar-MA-MounaNeural'
        ? 'Parole · Voix Mouna en cours'
        : 'Parole · Voix Jamal en cours',
    error: 'Action interrompue',
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      <ZelligeBand />

      <header className="sticky top-0 z-30 h-16 border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-6">
          <HderBrand onClick={onNavigateHome} />

          <nav className="flex items-center gap-5 text-sm font-bold text-[#6E6A63]">
            <span className="text-[#009966] whitespace-nowrap">Laboratoire</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#009966] whitespace-nowrap cursor-pointer"
            >
              Confidentialité
            </button>
            <button
              type="button"
              onClick={onLock}
              className="hover:text-[#009966] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Verrouiller</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={handleExportReport}
            className="duo-btn duo-btn-emerald min-h-[42px] px-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Exporter le bilan</span>
            <span className="sm:hidden">Bilan</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-7 pb-24 lg:pb-10 space-y-6">
        {isRunningDemo && (
          <div className="rounded-2xl bg-[#FFF6DF] border-2 border-[#F2A900] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm font-bold text-[#8A5A00]">
            <span>
              Mode démo actif — aucune clé Azure Speech détectée côté serveur pour le fournisseur
              sélectionné.
            </span>
            <button
              type="button"
              onClick={() => setShowProvidersPanel((v) => !v)}
              className="underline underline-offset-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Voir les fournisseurs
            </button>
          </div>
        )}

        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926]">
                Laboratoire vocal darija
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#6E6A63]">
                Enregistre les 20 phrases, note la compréhension (seuil {LAB_PASS_THRESHOLD}/20) et
                évalue Mouna & Jamal.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowProvidersPanel((v) => !v)}
              className="duo-btn duo-btn-outline min-h-[44px] px-4 text-sm self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#1E60D5]" />
              <span>Fournisseurs & comparateur</span>
            </button>
          </div>

          {showProvidersPanel && (
            <div className="duo-card p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="stt-primary"
                  className="block text-xs font-extrabold text-[#6E6A63] mb-1.5"
                >
                  Transcription principale (STT 1)
                </label>
                <select
                  id="stt-primary"
                  value={primaryStt}
                  onChange={(e) => setPrimaryStt(e.target.value as SttProviderId)}
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-sm font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                >
                  {(config?.sttProviders ?? [
                    { id: 'azure', label: 'Azure Speech (ar-MA)', configured: false, modelOrLocale: 'ar-MA' },
                    { id: 'gemini', label: 'Gemini 3.5 Transcribe', configured: false, modelOrLocale: 'gemini' },
                    { id: 'openai', label: 'OpenAI Transcribe', configured: false, modelOrLocale: 'gpt-transcribe' },
                    { id: 'demo', label: 'Mode démo (simulé)', configured: true, modelOrLocale: 'local' },
                  ]).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label} {p.id !== 'demo' ? (p.configured ? '· clé prête' : '· sans clé → démo') : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="stt-secondary"
                  className="block text-xs font-extrabold text-[#6E6A63] mb-1.5"
                >
                  Comparateur (2e fournisseur STT)
                </label>
                <select
                  id="stt-secondary"
                  value={secondaryStt}
                  onChange={(e) => setSecondaryStt(e.target.value as SttProviderId | 'none')}
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-sm font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                >
                  <option value="none">Désactivé (1 seul fournisseur)</option>
                  {(config?.sttProviders ?? [
                    { id: 'gemini', label: 'Gemini 3.5 Transcribe', configured: false, modelOrLocale: 'gemini' },
                    { id: 'openai', label: 'OpenAI Transcribe', configured: false, modelOrLocale: 'gpt-transcribe' },
                    { id: 'azure', label: 'Azure Speech (ar-MA)', configured: false, modelOrLocale: 'ar-MA' },
                    { id: 'demo', label: 'Mode démo (simulé)', configured: true, modelOrLocale: 'local' },
                  ])
                    .filter((p) => p.id !== primaryStt)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} {p.id !== 'demo' ? (p.configured ? '· clé prête' : '· sans clé → démo') : ''}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="tts-provider"
                  className="block text-xs font-extrabold text-[#6E6A63] mb-1.5"
                >
                  Synthèse vocale (TTS)
                </label>
                <select
                  id="tts-provider"
                  value={ttsProvider}
                  onChange={(e) => setTtsProvider(e.target.value as TtsProviderId)}
                  className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-sm font-semibold text-[#2B2926] focus:outline-none focus:border-[#009966]"
                >
                  {(config?.ttsProviders ?? [
                    { id: 'elevenlabs', label: 'ElevenLabs · Voix officielle Darija (21m00Tcm4TlvDq8ikWAM)', configured: false, modelOrLocale: 'eleven_v3 · ar-MA' },
                    { id: 'azure', label: 'Azure Speech TTS (ar-MA)', configured: false, modelOrLocale: 'ar-MA' },
                    { id: 'edge', label: 'Voix neuronale marocaine (ar-MA)', configured: true, modelOrLocale: 'ar-MA' },
                    { id: 'gemini', label: 'Gemini 3.8 TTS (comparaison)', configured: false, modelOrLocale: 'gemini' },
                  ]).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label} {p.id !== 'demo' ? (p.configured ? '· clé prête' : '· sans clé → démo') : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* 4 KPI façon Duolingo */}
          <div className="duo-card grid grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 divide-x-2 divide-[#F3ECE0] overflow-hidden">
            <div className="p-4">
              <div className="text-xs font-extrabold text-[#6E6A63]">Score compréhension</div>
              <div className="mt-1 flex items-baseline gap-2 font-mono tabular-nums">
                <span
                  className={`text-2xl font-bold ${
                    metrics.passed ? 'text-[#009966]' : 'text-[#2B2926]'
                  }`}
                >
                  {metrics.primaryOk}/{LAB_TOTAL_PHRASES}
                </span>
                {secondaryStt !== 'none' && (
                  <span className="text-xs font-semibold text-[#6E6A63]">
                    vs {metrics.secondaryOk}/{LAB_TOTAL_PHRASES}
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#6E6A63]">
                {metrics.passed
                  ? 'Seuil 16/20 atteint'
                  : `${metrics.primaryRated} notées · seuil ${LAB_PASS_THRESHOLD}/20`}
              </div>
            </div>

            <div className="p-4">
              <div className="text-xs font-extrabold text-[#6E6A63]">Naturel voix (1 à 5)</div>
              <div className="mt-1 font-mono tabular-nums text-lg font-bold text-[#1E60D5]">
                Mouna {metrics.avgMouna ? metrics.avgMouna.toFixed(1) : '—'}
                <span className="text-[#B8ADA0] mx-1.5">·</span>
                Jamal {metrics.avgJamal ? metrics.avgJamal.toFixed(1) : '—'}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#6E6A63]">ar-MA-Mouna · Jamal</div>
            </div>

            <div className="p-4">
              <div className="text-xs font-extrabold text-[#6E6A63]">Latence vocale moyenne</div>
              <div
                className={`mt-1 font-mono tabular-nums text-2xl font-bold ${
                  metrics.combinedVoiceMs && metrics.combinedVoiceMs > TARGET_LATENCY_MS
                    ? 'text-[#E05A33]'
                    : 'text-[#2B2926]'
                }`}
              >
                {formatMs(metrics.combinedVoiceMs)}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#6E6A63] font-mono tabular-nums">
                STT {formatMs(metrics.avgSttMs)} · TTS {formatMs(metrics.avgTtsMs)}
              </div>
            </div>

            <div className="p-4">
              <div className="text-xs font-extrabold text-[#6E6A63]">Coût estimé</div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#2B2926]">
                {formatUsd(metrics.sessionCostUsd)}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#6E6A63] font-mono tabular-nums">
                ~{formatUsd(metrics.projectedPerConvUsd)} / conv. 3 min
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Liste 20 phrases */}
          <aside className="lg:col-span-4 duo-card overflow-hidden">
            <div className="p-4 border-b-2 border-[#F3ECE0] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#2B2926]">
                  20 phrases de test
                </h2>
                <button
                  type="button"
                  onClick={handleResetPhrases}
                  className="text-xs font-bold text-[#6E6A63] hover:text-[#E05A33] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réinitialiser</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['Toutes', 'Simple', 'Quotidien', 'Souk & famille', 'Darija + français'] as const).map(
                  (tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setTierFilter(tier)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tierFilter === tier
                          ? 'bg-[#009966] text-white'
                          : 'bg-[#F3ECE0] text-[#6E6A63] hover:text-[#2B2926]'
                      }`}
                    >
                      {tier}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible lg:max-h-[640px] lg:overflow-y-auto divide-x-2 lg:divide-x-0 lg:divide-y-2 divide-[#F3ECE0]">
              {filteredPhrases.map((phrase) => {
                const ev = evaluations[phrase.id];
                const isSelected = phrase.id === activePhrase.id;
                const verdict = ev?.primaryVerdict ?? null;

                return (
                  <button
                    key={phrase.id}
                    type="button"
                    onClick={() => {
                      stopAudioPlayback();
                      setPlayingVoice(null);
                      setActiveId(phrase.id);
                      setEditingPhrase(false);
                      setErrorMessage(null);
                      if (stage === 'error') setStage('idle');
                    }}
                    className={`min-w-[205px] lg:min-w-0 w-full text-left px-4 py-3.5 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#EBF8F2]' : 'hover:bg-[#FAF6EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono tabular-nums font-bold text-[#006E49]">
                        {String(phrase.id).padStart(2, '0')} · {phrase.tier}
                      </span>
                      {verdict === 'compris' && (
                        <span className="text-[#009966] font-extrabold">Compris</span>
                      )}
                      {verdict === 'rate' && (
                        <span className="text-[#E05A33] font-extrabold">Raté</span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#2B2926] line-clamp-1">
                      {phrase.darijaLatin}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Banc de test actif */}
          <section className="lg:col-span-8 space-y-5">
            <div className="duo-card p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono tabular-nums text-xs font-bold text-[#006E49]">
                  Phrase {activePhrase.id} / {LAB_TOTAL_PHRASES} · {activePhrase.tier}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingPhrase((v) => !v)}
                  className="duo-btn duo-btn-outline min-h-[38px] px-3 text-xs text-[#1E60D5]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{editingPhrase ? 'Terminer' : 'Modifier'}</span>
                </button>
              </div>

              {editingPhrase ? (
                <div className="space-y-3 bg-[#FDFBF7] rounded-2xl p-4 border-2 border-[#E5DDD0]">
                  <div>
                    <label className="block text-xs font-extrabold text-[#6E6A63] mb-1">
                      Darija en lettres latines (3, 7, 9)
                    </label>
                    <input
                      type="text"
                      value={activePhrase.darijaLatin}
                      onChange={(e) =>
                        updatePhraseField(activePhrase.id, 'darijaLatin', e.target.value)
                      }
                      className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-white text-sm font-semibold focus:outline-none focus:border-[#009966]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#6E6A63] mb-1">
                      Darija en arabe (pour Azure ar-MA)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={activePhrase.darijaArabic}
                      onChange={(e) =>
                        updatePhraseField(activePhrase.id, 'darijaArabic', e.target.value)
                      }
                      className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-white font-arabic text-base focus:outline-none focus:border-[#009966]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#6E6A63] mb-1">
                      Sens en français
                    </label>
                    <input
                      type="text"
                      value={activePhrase.francais}
                      onChange={(e) =>
                        updatePhraseField(activePhrase.id, 'francais', e.target.value)
                      }
                      className="w-full min-h-[44px] px-3 rounded-xl border-2 border-[#E5DDD0] bg-white text-sm font-semibold focus:outline-none focus:border-[#009966]"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] leading-snug">
                    {activePhrase.darijaLatin}
                  </p>
                  <p
                    dir="rtl"
                    className="font-arabic text-xl sm:text-2xl text-[#006E49] leading-relaxed text-right"
                  >
                    {activePhrase.darijaArabic}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#6E6A63]">
                    {activePhrase.francais}
                  </p>
                </div>
              )}

              <div
                aria-live="polite"
                className={`rounded-2xl px-4 py-3 text-sm font-bold flex items-center justify-between gap-3 border-2 ${
                  stage === 'listening'
                    ? 'bg-[#FFF6DF] border-[#F2A900] text-[#8A5A00]'
                    : stage === 'thinking'
                    ? 'bg-[#EDF3FD] border-[#1E60D5] text-[#134299]'
                    : stage === 'speaking'
                    ? 'bg-[#EBF8F2] border-[#009966] text-[#006E49]'
                    : stage === 'error'
                    ? 'bg-[#FDF1EC] border-[#E05A33] text-[#B03D1C]'
                    : 'bg-[#FDFBF7] border-[#E5DDD0] text-[#6E6A63]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {stage === 'thinking' && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
                  {stage === 'listening' && <Mic className="w-4 h-4 shrink-0" />}
                  {stage === 'speaking' && <Volume2 className="w-4 h-4 shrink-0" />}
                  {stage === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
                  <span>{stageLabel[stage]}</span>
                </span>
                <span className="text-xs font-mono tabular-nums shrink-0">WAV 16 kHz</span>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="button"
                onClick={() => void handleMicToggle()}
                disabled={stage === 'thinking'}
                className={`duo-btn w-full min-h-[58px] px-6 text-base ${
                  stage === 'listening' ? 'duo-btn-saffron' : 'duo-btn-terracotta'
                }`}
              >
                {stage === 'listening' ? (
                  <>
                    <Square className="w-5 h-5 fill-current" />
                    <span>Toucher pour envoyer ({elapsedSec} s)</span>
                  </>
                ) : stage === 'thinking' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Transcription en cours…</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    <span>Toucher pour prononcer cette phrase</span>
                  </>
                )}
              </button>
            </div>

            <div
              className={`grid grid-cols-1 ${secondaryStt !== 'none' ? 'md:grid-cols-2' : ''} gap-4`}
            >
              <TranscriptionCard
                title="Fournisseur principal"
                providerLabel={
                  activeEval.primaryStt?.providerLabel ??
                  (primaryProviderInfo?.label || 'Azure Speech (ar-MA)')
                }
                result={activeEval.primaryStt}
                verdict={activeEval.primaryVerdict}
                onVerdict={(v) => updateEval(activePhrase.id, { primaryVerdict: v })}
              />

              {secondaryStt !== 'none' && (
                <TranscriptionCard
                  title="Comparateur (2e fournisseur)"
                  providerLabel={
                    activeEval.secondaryStt?.providerLabel ??
                    (config?.sttProviders.find((p) => p.id === secondaryStt)?.label ||
                      secondaryStt)
                  }
                  result={activeEval.secondaryStt}
                  verdict={activeEval.secondaryVerdict}
                  onVerdict={(v) => updateEval(activePhrase.id, { secondaryVerdict: v })}
                />
              )}
            </div>

            <div className="duo-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#2B2926]">
                    Écouter les 2 voix marocaines
                  </h2>
                  <p className="text-xs font-semibold text-[#6E6A63] mt-0.5">
                    Note le naturel de 1 à 5 pour Mouna et Jamal.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSlowPlayback((v) => !v)}
                  className={`duo-btn min-h-[42px] px-3.5 text-xs ${
                    slowPlayback ? 'duo-btn-majorelle' : 'duo-btn-outline'
                  }`}
                >
                  <span>Lecture lente : {slowPlayback ? 'Activée (0,8×)' : 'Normale'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <VoiceRatingRow
                  voiceName="Mouna"
                  voiceTechId="ar-MA-MounaNeural"
                  isPlaying={playingVoice === 'ar-MA-MounaNeural'}
                  disabled={stage === 'listening' || stage === 'thinking'}
                  meta={activeEval.mounaTts}
                  rating={activeEval.mounaRating}
                  onPlay={() => void handlePlayVoice('ar-MA-MounaNeural')}
                  onRate={(r) => updateEval(activePhrase.id, { mounaRating: r })}
                />

                <VoiceRatingRow
                  voiceName="Jamal"
                  voiceTechId="ar-MA-JamalNeural"
                  isPlaying={playingVoice === 'ar-MA-JamalNeural'}
                  disabled={stage === 'listening' || stage === 'thinking'}
                  meta={activeEval.jamalTts}
                  rating={activeEval.jamalRating}
                  onPlay={() => void handlePlayVoice('ar-MA-JamalNeural')}
                  onRate={(r) => updateEval(activePhrase.id, { jamalRating: r })}
                />
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => goToRelative(-1)}
                className="duo-btn duo-btn-outline min-h-[46px] px-4 text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Phrase précédente</span>
              </button>
              <button
                type="button"
                onClick={() => goToRelative(1)}
                className="duo-btn duo-btn-emerald min-h-[46px] px-5 text-sm"
              >
                <span>Phrase suivante</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      </main>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t-2 border-[#EAE1D3] bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-safe">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToRelative(-1)}
            className="duo-btn duo-btn-outline min-h-[44px] px-3.5 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Préc.</span>
          </button>

          <span className="text-xs font-mono tabular-nums font-bold text-[#6E6A63] whitespace-nowrap">
            {activePhrase.id}/20 · Score {metrics.primaryOk}/20
          </span>

          <button
            type="button"
            onClick={() => goToRelative(1)}
            className="duo-btn duo-btn-emerald min-h-[44px] px-4 text-sm"
          >
            <span>Suiv.</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function TranscriptionCard({
  title,
  providerLabel,
  result,
  verdict,
  onVerdict,
}: {
  title: string;
  providerLabel: string;
  result?: SttResult;
  verdict: VerdictValue;
  onVerdict: (v: VerdictValue) => void;
}) {
  return (
    <div className="duo-card p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-extrabold text-[#2B2926]">{title}</span>
          <span className="font-semibold text-[#6E6A63] truncate">{providerLabel}</span>
        </div>

        <div className="min-h-[68px] rounded-2xl bg-[#FDFBF7] border-2 border-[#EAE1D3] p-3.5 flex items-center">
          {result ? (
            <div className="w-full space-y-1">
              <p dir="auto" className="text-base font-bold text-[#2B2926] leading-relaxed break-words">
                {result.text || 'Aucune parole reconnue.'}
              </p>
              {result.note && <p className="text-xs font-semibold text-[#B03D1C]">{result.note}</p>}
            </div>
          ) : (
            <p className="text-sm font-medium text-[#9A9389]">
              Enregistre la phrase pour voir la transcription ici.
            </p>
          )}
        </div>

        {result && (
          <div className="text-xs font-mono tabular-nums font-semibold text-[#6E6A63] flex flex-wrap gap-x-2 gap-y-1">
            <span>{formatMs(result.latencyMs)}</span>
            <span aria-hidden="true">·</span>
            <span>{result.audioDurationSec.toFixed(1)} s</span>
            <span aria-hidden="true">·</span>
            <span>{formatUsd(result.estimatedCostUsd)}</span>
            {result.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#C28200] font-bold">Mode démo</span>
              </>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onVerdict(verdict === 'compris' ? null : 'compris')}
          className={`duo-btn min-h-[44px] px-3 text-sm ${
            verdict === 'compris' ? 'duo-btn-emerald' : 'duo-btn-outline'
          }`}
        >
          <Check className="w-4 h-4" />
          <span>Compris</span>
        </button>

        <button
          type="button"
          onClick={() => onVerdict(verdict === 'rate' ? null : 'rate')}
          className={`duo-btn min-h-[44px] px-3 text-sm ${
            verdict === 'rate' ? 'duo-btn-terracotta' : 'duo-btn-outline'
          }`}
        >
          <X className="w-4 h-4" />
          <span>Raté</span>
        </button>
      </div>
    </div>
  );
}

function VoiceRatingRow({
  voiceName,
  voiceTechId,
  isPlaying,
  disabled,
  meta,
  rating,
  onPlay,
  onRate,
}: {
  voiceName: string;
  voiceTechId: MoroccanVoiceId;
  isPlaying: boolean;
  disabled: boolean;
  meta?: Omit<TtsResult, 'audioBase64'>;
  rating: number | null;
  onPlay: () => void;
  onRate: (score: number) => void;
}) {
  return (
    <div className="rounded-2xl bg-[#FDFBF7] border-2 border-[#E5DDD0] p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-display text-base font-bold text-[#2B2926]">{voiceName}</div>
          <div className="text-xs font-mono font-semibold text-[#6E6A63]">{voiceTechId}</div>
        </div>
        <button
          type="button"
          onClick={onPlay}
          disabled={disabled}
          className={`duo-btn min-h-[44px] px-4 text-sm whitespace-nowrap shrink-0 ${
            isPlaying ? 'duo-btn-saffron' : 'duo-btn-majorelle'
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
          <span>{isPlaying ? 'Stop' : 'Écouter'}</span>
        </button>
      </div>

      {meta && (
        <div className="text-xs font-mono tabular-nums font-semibold text-[#6E6A63]">
          {formatMs(meta.latencyMs)} · {formatUsd(meta.estimatedCostUsd)}
          {meta.isDemo ? ' · Mode démo' : ''}
        </div>
      )}

      <div>
        <div className="text-xs font-extrabold text-[#6E6A63] mb-1.5">Note de naturel (1 à 5)</div>
        <div className="grid grid-cols-5 gap-1.5">
          {[1, 2, 3, 4, 5].map((score) => (
            <button
              key={score}
              type="button"
              onClick={() => onRate(score)}
              aria-label={`Noter ${voiceName} ${score} sur 5`}
              className={`duo-btn min-h-[44px] font-mono tabular-nums text-sm ${
                rating === score ? 'duo-btn-saffron' : 'duo-btn-outline'
              }`}
            >
              {score}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
