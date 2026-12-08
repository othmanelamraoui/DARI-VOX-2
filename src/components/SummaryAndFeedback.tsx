import React, { useState } from 'react';
import {
  Volume2,
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Loader2,
  Star,
} from 'lucide-react';
import type {
  FeedbackSubmitResponse,
  FinishConversationResponse,
  PayIntent,
  TtsResult,
} from '../shared/types.ts';
import {
  playBase64Audio,
  stopAudioPlayback,
  unlockAudioPlayback,
} from '../lib/audio.ts';
import { HderBrand, HderMascot, ZelligeBand } from './MoroccanMotifs.tsx';

interface SummaryAndFeedbackProps {
  finishData: FinishConversationResponse;
  onStartAnother: () => void;
  onBackHome: () => void;
}

type PostStep = 'summary' | 'feedback' | 'done';

export function SummaryAndFeedback({
  finishData,
  onStartAnother,
  onBackHome,
}: SummaryAndFeedbackProps) {
  const [step, setStep] = useState<PostStep>('summary');
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);

  const [rating, setRating] = useState<number>(0);
  const [frictionNote, setFrictionNote] = useState('');
  const [wouldPay, setWouldPay] = useState<PayIntent | null>(null);
  const [optionalEmail, setOptionalEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitRes, setSubmitRes] = useState<FeedbackSubmitResponse | null>(null);

  async function handlePlayPhrase(index: number, textArabic: string, slow: boolean) {
    unlockAudioPlayback();
    stopAudioPlayback();
    setPlayingIdx(index);

    const onEnd = () => setPlayingIdx(null);

    try {
      const res = await fetch(`/api/conversations/${finishData.conversationId}/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          textArabic,
          voiceId: finishData.voiceId,
          slow,
        }),
      });
      const data = (await res.json()) as { result?: TtsResult; error?: string };
      if (data.result?.audioBase64) {
        await playBase64Audio(data.result.audioBase64, data.result.mimeType, onEnd);
      } else {
        setError(data.error || 'Voix marocaine indisponible côté serveur.');
        onEnd();
      }
    } catch {
      onEnd();
    }
  }

  async function handleSubmitFeedback(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (rating < 1 || rating > 5) {
      setError('Choisis une note de 1 à 5.');
      return;
    }
    if (!wouldPay) {
      setError('Indique si tu paierais 19 € par an (oui, peut-être ou non).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/conversations/${finishData.conversationId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          frictionNote: frictionNote.trim(),
          wouldPay19Eur: wouldPay,
          optionalEmail: optionalEmail.trim(),
        }),
      });
      const data = (await res.json()) as FeedbackSubmitResponse & { error?: string };
      if (!res.ok || !data.saved) {
        setError(data.error || 'Impossible d’enregistrer ton avis.');
        return;
      }
      setSubmitRes(data);
      setStep('done');
    } catch {
      setError('Réseau indisponible. Réessaie dans un instant.');
    } finally {
      setSubmitting(false);
    }
  }

  const mins = Math.floor(finishData.durationSeconds / 60);
  const secs = finishData.durationSeconds % 60;
  const durationText =
    mins > 0 ? `${mins} min ${String(secs).padStart(2, '0')} s` : `${secs} s`;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926] flex flex-col">
      <ZelligeBand />

      <header className="sticky top-0 z-30 h-16 border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <HderBrand
            onClick={() => {
              stopAudioPlayback();
              onBackHome();
            }}
          />
          <span className="font-mono tabular-nums text-xs font-bold text-[#006E49] whitespace-nowrap">
            {step === 'summary'
              ? `${finishData.turnsCount} échanges · ${durationText}`
              : step === 'feedback'
              ? 'Ton avis (30 sec)'
              : 'Chokran !'}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-10 space-y-6">
        {/* ÉTAPE 6 : CÉLÉBRATION & BILAN FAÇON DUOLINGO */}
        {step === 'summary' && (
          <>
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <HderMascot className="w-28 h-28 sm:w-32 sm:h-32 shrink-0" />
              <div className="space-y-1.5">
                <div className="font-display text-sm font-bold text-[#C28200]">
                  Tbarkellah 3lik !
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2B2926]">
                  Conversation terminée !
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#6E6A63]">
                  Voici ton bilan court et tes 3 phrases à ressortir en famille.
                </p>
              </div>
            </div>

            {/* 1 point réussi — carte émeraude zellige */}
            <section className="rounded-3xl bg-[#009966] border-2 border-[#009966] border-b-4 border-b-[#006E49] text-white p-5 sm:p-6 space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white/85">
                1 point réussi
              </div>
              <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
                {finishData.summary.point_reussi}
              </p>
            </section>

            {/* 2 corrections maximum */}
            {finishData.summary.corrections.length > 0 && (
              <section className="duo-card p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#2B2926]">
                    Pour sonner encore plus naturel
                  </h2>
                  <p className="text-xs font-semibold text-[#6E6A63] mt-0.5">
                    2 conseils maximum à garder en tête.
                  </p>
                </div>

                <div className="divide-y-2 divide-[#F3ECE0]">
                  {finishData.summary.corrections.slice(0, 2).map((corr, idx) => (
                    <div key={idx} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="font-display text-base sm:text-lg font-bold text-[#006E49]">
                        {corr.mieux_latin}
                      </div>
                      <div className="text-sm font-bold text-[#2B2926]">{corr.mieux_francais}</div>
                      <p className="text-xs sm:text-sm font-medium text-[#6E6A63] leading-relaxed">
                        {corr.explication}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3 phrases à retenir avec audio */}
            <section className="duo-card p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#2B2926]">
                  3 phrases à retenir avec audio
                </h2>
                <p className="text-xs font-semibold text-[#6E6A63] mt-0.5">
                  Écoute-les et répète-les à voix haute.
                </p>
              </div>

              <div className="space-y-3">
                {finishData.summary.phrases_a_retenir.map((phrase, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#FDFBF7] border-2 border-[#E5DDD0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="font-display text-base sm:text-lg font-bold text-[#2B2926]">
                        {phrase.darija_latin}
                      </div>
                      <div className="text-sm font-semibold text-[#6E6A63]">{phrase.francais}</div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handlePlayPhrase(idx, phrase.darija_arabe, false)}
                        className={`duo-btn min-h-[42px] px-3.5 text-xs ${
                          playingIdx === idx ? 'duo-btn-saffron' : 'duo-btn-majorelle'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Écouter</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handlePlayPhrase(idx, phrase.darija_arabe, true)}
                        className="duo-btn duo-btn-outline min-h-[42px] px-3 text-xs"
                      >
                        <span>Lent</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <button
              type="button"
              onClick={() => {
                stopAudioPlayback();
                setStep('feedback');
              }}
              className="duo-btn duo-btn-emerald w-full min-h-[58px] px-6 text-base"
            >
              <span>Donner mon avis (30 sec)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* ÉTAPE 7 : AVIS */}
        {step === 'feedback' && (
          <form onSubmit={handleSubmitFeedback} className="space-y-6">
            <div>
              <h1 className="font-display text-3xl font-bold text-[#2B2926]">
                Comment tu as trouvé cet essai ?
              </h1>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-[#6E6A63]">
                Ton avis sincère nous aide à rendre Darivox vraiment utile.
              </p>
            </div>

            <div className="duo-card p-5 sm:p-7 space-y-6">
              {/* Note 1 à 5 façon étoiles safran */}
              <div className="space-y-2.5">
                <label className="block font-display text-base font-bold text-[#2B2926]">
                  Ta note (de 1 à 5)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const active = rating === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className={`duo-btn min-h-[54px] text-lg font-mono tabular-nums ${
                          active ? 'duo-btn-saffron' : 'duo-btn-outline'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${active ? 'fill-current' : ''}`} />
                        <span>{n}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="friction-note"
                  className="block font-display text-base font-bold text-[#2B2926]"
                >
                  Qu’est-ce qui t’a gêné ?{' '}
                  <span className="font-sans text-xs font-semibold text-[#6E6A63]">(facultatif)</span>
                </label>
                <textarea
                  id="friction-note"
                  rows={3}
                  value={frictionNote}
                  onChange={(e) => setFrictionNote(e.target.value)}
                  placeholder="Ex. : un mot pas compris, micro, rythme de la voix…"
                  className="w-full p-3.5 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-sm font-medium text-[#2B2926] placeholder:text-[#9A9389] focus:outline-none focus:border-[#009966]"
                />
              </div>

              <div className="space-y-2.5">
                <span className="block font-display text-base font-bold text-[#2B2926]">
                  Paierais-tu 19 € par an pour parler darija chaque semaine ?
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'oui', label: 'Oui' },
                      { id: 'peut_etre', label: 'Peut-être' },
                      { id: 'non', label: 'Non' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWouldPay(opt.id)}
                      className={`duo-btn min-h-[50px] px-3 text-sm ${
                        wouldPay === opt.id ? 'duo-btn-emerald' : 'duo-btn-outline'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="optional-email"
                  className="block font-display text-base font-bold text-[#2B2926]"
                >
                  Ton email{' '}
                  <span className="font-sans text-xs font-semibold text-[#6E6A63]">
                    (facultatif — liste d’attente ou nouveautés)
                  </span>
                </label>
                <input
                  id="optional-email"
                  type="email"
                  value={optionalEmail}
                  onChange={(e) => setOptionalEmail(e.target.value)}
                  placeholder="prenom@exemple.fr"
                  className="w-full min-h-[50px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] text-sm font-medium text-[#2B2926] placeholder:text-[#9A9389] focus:outline-none focus:border-[#009966]"
                />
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

            <button
              type="submit"
              disabled={submitting}
              className="duo-btn duo-btn-terracotta w-full min-h-[58px] px-6 text-base"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Envoi en cours…</span>
                </>
              ) : (
                <span>Envoyer mon avis</span>
              )}
            </button>
          </form>
        )}

        {/* ÉTAPE 8 : REMERCIEMENT + PAYMENT_URL OU LISTE D'ATTENTE */}
        {step === 'done' && (
          <div className="duo-card p-6 sm:p-8 space-y-6 text-center">
            <div className="flex justify-center">
              <HderMascot className="w-32 h-32" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl font-bold text-[#2B2926]">
                Chokran bezzaf !
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#6E6A63] max-w-md mx-auto">
                Ton avis a bien été enregistré (sans aucun fichier audio).
              </p>
            </div>

            {wouldPay === 'oui' && (
              <div className="rounded-2xl bg-[#EBF8F2] border-2 border-[#009966] p-5 space-y-3 text-left">
                {submitRes?.paymentUrl ? (
                  <>
                    <h2 className="font-display text-lg font-bold text-[#006E49]">
                      Accéder à l’offre 19 € par an
                    </h2>
                    <p className="text-sm font-medium text-[#2B2926]">
                      Tu peux réserver ton accès annuel dès maintenant via le lien sécurisé.
                    </p>
                    <a
                      href={submitRes.paymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="duo-btn duo-btn-emerald min-h-[48px] px-5 text-sm"
                    >
                      <span>Ouvrir l’offre 19 €/an</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </>
                ) : (
                  <>
                    <h2 className="font-display text-lg font-bold text-[#006E49]">
                      Tu es sur la liste d’attente (19 €/an)
                    </h2>
                    <p className="text-sm font-medium text-[#2B2926] leading-relaxed">
                      L’abonnement annuel n’est pas encore ouvert au paiement.{' '}
                      {optionalEmail.trim()
                        ? `Nous te préviendrons en priorité sur ${optionalEmail.trim()} dès le lancement !`
                        : 'Ton intérêt est bien noté ! Tu pourras laisser ton email lors de ta prochaine conversation pour être prévenu en priorité.'}
                    </p>
                  </>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onStartAnother}
                className="duo-btn duo-btn-emerald flex-1 min-h-[54px] px-5 text-base"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Essayer une autre scène</span>
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="duo-btn duo-btn-outline min-h-[54px] px-5 text-base"
              >
                <span>Accueil</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
