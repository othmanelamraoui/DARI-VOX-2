import React, { useState } from 'react';
import { ArrowLeft, Trash2, CheckCircle2 } from 'lucide-react';
import { HderBrand, ZelligeBand } from './MoroccanMotifs.tsx';

interface PrivacyNoticeProps {
  initialBetaCode?: string;
  onBack: () => void;
  onClearLocalData: () => void;
}

export function PrivacyNotice({
  initialBetaCode = '',
  onBack,
  onClearLocalData,
}: PrivacyNoticeProps) {
  const [betaCode, setBetaCode] = useState(initialBetaCode);
  const [clearing, setClearing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleClearAll(e: React.FormEvent) {
    e.preventDefault();
    setClearing(true);
    setStatusMessage(null);
    onClearLocalData();

    try {
      if (betaCode.trim().length >= 2) {
        const res = await fetch('/api/privacy/data', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: betaCode.trim() }),
        });
        const data = (await res.json()) as { deletedConversations?: number };
        setStatusMessage(
          `Données locales effacées et ${data.deletedConversations ?? 0} session(s) associée(s) au code ${betaCode
            .trim()
            .toUpperCase()} supprimée(s) du serveur.`
        );
      } else {
        setStatusMessage('Données locales de ton navigateur effacées.');
      }
    } catch {
      setStatusMessage('Données locales effacées (serveur injoignable pour le moment).');
    } finally {
      setClearing(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B2926]">
      <ZelligeBand />
      <header className="sticky top-0 z-30 border-b-2 border-[#EAE1D3] bg-[#FDFBF7]/95 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#009966] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour</span>
          </button>
          <HderBrand onClick={onBack} />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#2B2926]">
            Confidentialité & données vocales
          </h1>
          <p className="mt-2 text-base font-medium text-[#6E6A63] leading-relaxed">
            Darivox est conçu pour t’aider à parler darija marocaine en toute sérénité, en collectant
            le strict minimum.
          </p>
        </div>

        <section className="duo-card p-6 space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#006E49]">
            Aucun enregistrement audio conservé
          </h2>
          <p className="text-sm font-medium text-[#2B2926]/85 leading-relaxed">
            Ta voix est convertie en WAV 16 kHz dans ton navigateur, envoyée uniquement le temps de
            la transcription, puis immédiatement oubliée. Aucun fichier audio n’est stocké sur nos
            serveurs ni dans la base de données.
          </p>
        </section>

        <section className="duo-card p-6 space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#006E49]">
            Ce que nous stockons uniquement
          </h2>
          <p className="text-sm font-medium text-[#2B2926]/85 leading-relaxed">
            Pour suivre la bêta et protéger le service contre les abus, nous conservons uniquement :
            ton code d’invitation, le niveau choisi, la scène, la durée, le nombre d’échanges, le
            coût API estimé, ton avis (note, gêne, réponse à 19 €/an) et ton email si tu choisis de
            le laisser.
          </p>
        </section>

        <section className="duo-card p-6 space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#006E49]">
            Prestataires techniques utilisés
          </h2>
          <ul className="space-y-2 text-sm font-medium text-[#2B2926]/85 leading-relaxed list-disc pl-5">
            <li>
              <strong>Microsoft Azure AI Speech (locale ar-MA)</strong> : reconnaissance vocale et
              voix marocaines (Mouna et Jamal).
            </li>
            <li>
              <strong>Anthropic (API Claude)</strong> : génération des dialogues en darija marocaine
              et du bilan.
            </li>
            <li>
              <strong>Supabase</strong> : base de données avec Row Level Security (RLS) activé pour
              les métadonnées de session et avis.
            </li>
            <li>
              <strong>Google Gemini / OpenAI (comparateurs du /lab uniquement)</strong> : utilisés
              uniquement lors des tests manuels dans le laboratoire vocal.
            </li>
          </ul>
        </section>

        <section className="duo-card p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#006E49]">
            Supprimer mes données
          </h2>
          <p className="text-sm font-medium text-[#6E6A63] leading-relaxed">
            Indique ton code bêta (facultatif) pour supprimer tes sessions et avis enregistrés côté
            serveur, ainsi que tes préférences locales du navigateur.
          </p>
          <form onSubmit={handleClearAll} className="space-y-3">
            <input
              type="text"
              value={betaCode}
              onChange={(e) => setBetaCode(e.target.value)}
              placeholder="Code bêta (ex. HDER-BETA-01)"
              className="w-full sm:max-w-xs min-h-[48px] px-4 rounded-2xl border-2 border-[#E5DDD0] bg-[#FDFBF7] font-mono text-sm font-bold uppercase text-[#2B2926] placeholder:normal-case focus:outline-none focus:border-[#009966]"
            />
            <div>
              <button
                type="submit"
                disabled={clearing}
                className="duo-btn duo-btn-terracotta min-h-[46px] px-5 text-sm"
              >
                <Trash2 className="w-4 h-4" />
                <span>{clearing ? 'Suppression…' : 'Supprimer mes données'}</span>
              </button>
            </div>
          </form>

          {statusMessage && (
            <div className="inline-flex items-start gap-2 text-sm font-bold text-[#006E49]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
