import React, { useState } from 'react';
import { ArrowLeft, Trash2, CheckCircle2 } from 'lucide-react';
import { HderBrand, ZelligeBand } from './MoroccanMotifs.tsx';

interface PrivacyNoticeProps {
  onBack: () => void;
  onClearLocalData: () => void;
}

export function PrivacyNotice({ onBack, onClearLocalData }: PrivacyNoticeProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function handleClearAll(e: React.FormEvent) {
    e.preventDefault();
    onClearLocalData();
    setStatusMessage('Toutes tes données locales ont été effacées de ton navigateur.');
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC]">
      <ZelligeBand />
      <header className="sticky top-0 z-30 border-b-2 border-[#EAE1D3] dark:border-[#24303F] bg-[#FDFBF7]/95 dark:bg-[#0F141A]/95 backdrop-blur-md">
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
          <h1 className="font-display text-3xl font-bold">Confidentialité & données locales</h1>
          <p className="mt-2 text-base font-medium text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
            Darivox enregistre ta progression directement dans ton navigateur (profil, niveaux
            terminés, mots appris et préférences de thème).
          </p>
        </div>

        <section className="duo-card p-6 space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#006E49] dark:text-[#5CE0B2]">
            Aucun compte obligatoire
          </h2>
          <p className="text-sm font-medium text-[#2B2926]/85 dark:text-[#CBD5E1] leading-relaxed">
            Tu peux apprendre la darija marocaine librement sans créer de compte. Tes données
            restent sur ton appareil et peuvent être réinitialisées à tout moment.
          </p>
        </section>

        <section className="duo-card p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#006E49] dark:text-[#5CE0B2]">
            Supprimer mes données locales
          </h2>
          <form onSubmit={handleClearAll} className="space-y-3">
            <button
              type="submit"
              className="duo-btn duo-btn-terracotta min-h-[46px] px-5 text-sm"
            >
              <Trash2 className="w-4 h-4" />
              <span>Effacer ma progression locale</span>
            </button>
          </form>

          {statusMessage && (
            <div className="inline-flex items-start gap-2 text-sm font-bold text-[#006E49] dark:text-[#5CE0B2]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
