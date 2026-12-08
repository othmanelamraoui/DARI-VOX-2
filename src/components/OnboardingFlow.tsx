import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { LEVEL_OPTIONS, SCENES, type SceneAccent } from '../shared/scenes.ts';
import type {
  BetaVerifyResponse,
  SceneId,
  StartConversationResponse,
  UserLevel,
} from '../shared/types.ts';
import { unlockAudioPlayback } from '../lib/audio.ts';
import { HderMascot, LevelSignalBars } from './MoroccanMotifs.tsx';

interface OnboardingFlowProps {
  initialBetaCode?: string;
  onCancel: () => void;
  onOpenPrivacy: () => void;
  onConversationStarted: (session: StartConversationResponse, betaCode: string) => void;
}

type OnboardingStep = 'access' | 'level' | 'scene';

const SCENE_SELECTED_STYLE: Record<SceneAccent, string> = {
  emerald: 'bg-[#EBF8F2] border-[#009966] border-b-[#006E49]',
  majorelle: 'bg-[#EDF3FD] border-[#1E60D5] border-b-[#134299]',
  terracotta: 'bg-[#FDF1EC] border-[#E05A33] border-b-[#B03D1C]',
};

const SCENE_ACCENT_TEXT: Record<SceneAccent, string> = {
  emerald: 'text-[#006E49]',
  majorelle: 'text-[#134299]',
  terracotta: 'text-[#B03D1C]',
};

export function OnboardingFlow({
  initialBetaCode = '',
  onCancel,
  onOpenPrivacy,
  onConversationStarted,
}: OnboardingFlowProps) {
  const [step, setStep] = useState<OnboardingStep>('access');
  const [code, setCode] = useState(initialBetaCode);
  const [isAdult, setIsAdult] = useState(false);
  const [voiceConsent, setVoiceConsent] = useState(false);
  const [verifiedBeta, setVerifiedBeta] = useState<BetaVerifyResponse | null>(null);

  const [level, setLevel] = useState<UserLevel>('comprend_ne_parle_pas');
  const [scene, setScene] = useState<SceneId>('grand_mere');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleVerifyAccess(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!code.trim()) {
      setError('Entre ton code d’invitation bêta.');
      return;
    }
    if (!isAdult) {
      setError('Confirme que tu as 18 ans ou plus pour continuer.');
      return;
    }
    if (!voiceConsent) {
      setError('Le consentement vocal est nécessaire pour la conversation.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/beta/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code.trim() }),
      });
      const data = (await res.json()) as BetaVerifyResponse & { error?: string };
      if (!res.ok || !data.valid) {
        setError(data.error || 'Code d’invitation non reconnu.');
        return;
      }
      if (data.remainingToday <= 0) {
        setError(
          `Tu as déjà utilisé tes ${data.dailyLimit} conversations aujourd’hui avec ce code. Reviens demain !`
        );
        return;
      }
      setVerifiedBeta(data);
      setStep('level');
    } catch {
      setError('Réseau indisponible. Vérifie ta connexion et réessaie.');
    } finally {
      setLoading(false);
    }
  }

  async function handleStartScene() {
    unlockAudioPlayback();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/conversations/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: (verifiedBeta?.code ?? code).trim(),
          level,
          scene,
          isAdult18Plus: true,
          voiceConsent: true,
        }),
      });
      const data = (await res.json()) as StartConversationResponse & { error?: string };
      if (!res.ok || !data.conversationId) {
        setError(data.error || 'Impossible de lancer la conversation pour le moment.');
        return;
      }
      onConversationStarted(data, verifiedBeta?.code ?? code.trim().toUpperCase());
    } catch {
      setError('Connexion interrompue. Réessaie dans un instant.');
    } finally {
      setLoading(false);
    }
  }

  function handleBack() {
    setError(null);
    if (step === 'access') {
      onCancel();
    } else if (step === 'level') {
      setStep('access');
    } else {
      setStep('level');
    }
  }

  const progressPct = step === 'access' ? 34 : step === 'level' ? 68 : 100;
  const mascotPrompt =
    step === 'access'
      ? 'Mer7ba ! Entre ton code bêta et on démarre.'
      : step === 'level'
      ? 'Quel est ton niveau en darija ?'
      : 'Avec qui veux-tu discuter pendant 3 minutes ?';

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      {/* Barre de progression Duolingo en haut */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b-2 border-[#EAE1D3]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Revenir en arrière"
            className="min-h-[44px] min-w-[44px] -ml-2 rounded-xl flex items-center justify-center text-[#6E6A63] hover:text-[#2B2926] hover:bg-[#F3ECE0] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-6 h-6" />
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

          <span className="font-mono tabular-nums text-xs font-bold text-[#006E49] whitespace-nowrap shrink-0">
            {step === 'access' ? '1/3' : step === 'level' ? '2/3' : '3/3'}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-9 pb-32 space-y-6">
        {/* Mascotte + bulle de question façon Duolingo */}
        <div className="flex items-center gap-4">
          <HderMascot className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
          <div className="relative flex-1 bg-white border-2 border-[#E5DDD0] border-b-4 rounded-2xl px-4 py-3.5">
            <p className="font-display text-lg sm:text-xl font-bold text-[#2B2926] leading-snug">
              {mascotPrompt}
            </p>
            {verifiedBeta && step !== 'access' && (
              <p className="text-xs font-bold text-[#006E49] mt-1">
                Code {verifiedBeta.code} · {verifiedBeta.remainingToday} conversation
                {verifiedBeta.remainingToday > 1 ? 's' : ''} restante
                {verifiedBeta.remainingToday > 1 ? 's' : ''} aujourd’hui
              </p>
            )}
          </div>
        </div>

        {/* ÉTAPE 1 : Code bêta + 18+ + Consentement vocal */}
        {step === 'access' && (
          <form id="beta-access-form" onSubmit={handleVerifyAccess} className="space-y-5">
            <div className="duo-card p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="beta-code"
                  className="block font-display text-sm font-bold text-[#2B2926] mb-2"
                >
                  Code d’invitation bêta
                </label>
                <input
                  id="beta-code"
                  type="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Ex. HDER-BETA-01"
                  className="w-full min-h-[54px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] font-mono text-base font-semibold uppercase tracking-wider text-[#2B2926] placeholder:text-[#9A9389] placeholder:normal-case focus:outline-none focus:border-[#009966]"
                />
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#6E6A63]">
                  <span>Envie d’essayer tout de suite ?</span>
                  <button
                    type="button"
                    onClick={() => setCode('HDER-BETA-01')}
                    className="font-mono font-bold text-[#1E60D5] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Remplir HDER-BETA-01
                  </button>
                </div>
              </div>

              <div className="border-t-2 border-[#F3ECE0] pt-4 space-y-3">
                <label
                  className={`flex items-center gap-3.5 p-3.5 rounded-2xl border-2 transition-colors cursor-pointer ${
                    isAdult
                      ? 'bg-[#EBF8F2] border-[#009966]'
                      : 'bg-[#FDFBF7] border-[#E5DDD0] hover:bg-[#FAF6EE]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isAdult}
                    onChange={(e) => setIsAdult(e.target.checked)}
                    className="w-5 h-5 rounded accent-[#009966] shrink-0"
                  />
                  <span className="text-sm font-bold text-[#2B2926]">
                    J’ai 18 ans ou plus
                  </span>
                </label>

                <label
                  className={`flex items-start gap-3.5 p-3.5 rounded-2xl border-2 transition-colors cursor-pointer ${
                    voiceConsent
                      ? 'bg-[#EBF8F2] border-[#009966]'
                      : 'bg-[#FDFBF7] border-[#E5DDD0] hover:bg-[#FAF6EE]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={voiceConsent}
                    onChange={(e) => setVoiceConsent(e.target.checked)}
                    className="mt-0.5 w-5 h-5 rounded accent-[#009966] shrink-0"
                  />
                  <span className="text-sm font-semibold text-[#2B2926] leading-relaxed">
                    J’accepte le traitement vocal le temps de la conversation (aucun audio n’est
                    conservé).{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#1E60D5] font-bold hover:underline underline-offset-4 cursor-pointer"
                    >
                      Confidentialité
                    </button>
                  </span>
                </label>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]"
              >
                {error}
              </div>
            )}
          </form>
        )}

        {/* ÉTAPE 2 : Niveau (tuiles tactiles Duolingo avec barres de signal) */}
        {step === 'level' && (
          <div className="space-y-3.5">
            {LEVEL_OPTIONS.map((option) => {
              const selected = level === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLevel(option.id)}
                  className={`w-full text-left p-4 sm:p-5 flex items-center gap-4 ${
                    selected ? 'duo-tile duo-tile-selected' : 'duo-tile'
                  }`}
                >
                  <LevelSignalBars count={option.bars} active={selected} />

                  <div className="flex-1 min-w-0">
                    <div className="font-display text-base sm:text-lg font-bold text-[#2B2926]">
                      {option.label}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#6E6A63] mt-0.5 leading-relaxed">
                      {option.subtitle}
                    </p>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-[#009966] border-[#009966] text-white'
                        : 'border-[#D8CBB8] bg-white'
                    }`}
                  >
                    {selected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* ÉTAPE 3 : Choix de la scène (3 cartes illustrées marocaines) */}
        {step === 'scene' && (
          <div className="space-y-4">
            {verifiedBeta?.demoMode && (
              <div className="rounded-2xl bg-[#FFF6DF] border-2 border-[#F2A900] px-4 py-3 text-xs sm:text-sm font-bold text-[#8A5A00]">
                Mode démo actif — tu peux tester tout le parcours immédiatement sans clé API.
              </div>
            )}

            <div className="space-y-3.5">
              {SCENES.map((item) => (
                <SceneDuoTile
                  key={item.id}
                  scene={item}
                  selected={scene === item.id}
                  onSelect={() => setScene(item.id)}
                />
              ))}
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FDF1EC] border-2 border-[#E05A33] px-4 py-3 text-sm font-bold text-[#B03D1C]"
              >
                {error}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Barre d'action inférieure fixe façon Duolingo (zone du pouce) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t-2 border-[#EAE1D3] bg-white/95 backdrop-blur-md px-4 pt-3 pb-safe">
        <div className="max-w-2xl mx-auto">
          {step === 'access' && (
            <button
              type="submit"
              form="beta-access-form"
              disabled={loading}
              className="duo-btn duo-btn-emerald w-full min-h-[54px] px-6 text-base"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Vérification…</span>
                </>
              ) : (
                <>
                  <span>Continuer</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}

          {step === 'level' && (
            <button
              type="button"
              onClick={() => setStep('scene')}
              className="duo-btn duo-btn-emerald w-full min-h-[54px] px-6 text-base"
            >
              <span>Choisir ma scène</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {step === 'scene' && (
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleStartScene()}
              className="duo-btn duo-btn-terracotta w-full min-h-[54px] px-6 text-base"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Ouverture de la scène…</span>
                </>
              ) : (
                <>
                  <span>Commencer la conversation</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SceneDuoTile({
  scene,
  selected,
  onSelect,
}: {
  scene: (typeof SCENES)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left p-4 flex items-center gap-4 border-2 border-b-4 rounded-2xl transition-all active:translate-y-[2px] cursor-pointer ${
        selected
          ? SCENE_SELECTED_STYLE[scene.accent]
          : 'bg-white border-[#E5DDD0] border-b-[#D8CBB8] hover:bg-[#FAF6EE]'
      }`}
    >
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#FDFBF7] border-2 border-[#E5DDD0] shrink-0">
        {!imgError ? (
          <img
            src={scene.imageUrl}
            alt={scene.characterName}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-[#009966]">
            {scene.characterName.slice(0, 2)}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-1">
        <div className={`text-xs font-extrabold ${SCENE_ACCENT_TEXT[scene.accent]}`}>
          {scene.characterName} · {scene.personality}
        </div>
        <div className="font-display text-lg font-bold text-[#2B2926] leading-snug">
          {scene.title}
        </div>
        <p className="text-xs sm:text-sm font-medium text-[#6E6A63] leading-relaxed line-clamp-2">
          {scene.contextHint}
        </p>
      </div>

      <div
        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${
          selected
            ? 'bg-[#009966] border-[#009966] text-white'
            : 'border-[#D8CBB8] bg-white'
        }`}
      >
        {selected && <Check className="w-4 h-4 stroke-[3]" />}
      </div>
    </button>
  );
}
