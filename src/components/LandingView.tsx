import React, { useState } from 'react';
import { ArrowRight, Mic, Volume2, MessageCircleHeart } from 'lucide-react';
import { SCENES, type SceneAccent } from '../shared/scenes.ts';
import {
  HderBrand,
  HderMascot,
  MoroccanAtlasIcon,
  MoroccanBaboucheIcon,
  MoroccanDesertIcon,
  MoroccanDjellabaIcon,
  MoroccanMosqueIcon,
  MoroccanTeapotIcon,
  ThemeSwitchButton,
  ZelligeBand,
} from './MoroccanMotifs.tsx';

interface LandingViewProps {
  onStartTrial: () => void;
  onNavigate: (route: '/lab' | '/admin' | '/confidentialite') => void;
}

const ACCENT_RING: Record<SceneAccent, string> = {
  emerald: 'border-[#009966] bg-[#EBF8F2] dark:bg-[#113429]',
  majorelle: 'border-[#1E60D5] bg-[#EDF3FD] dark:bg-[#142749]',
  terracotta: 'border-[#E05A33] bg-[#FDF1EC] dark:bg-[#3A1E17]',
};

const ACCENT_TEXT: Record<SceneAccent, string> = {
  emerald: 'text-[#006E49] dark:text-[#5CE0B2]',
  majorelle: 'text-[#134299] dark:text-[#7EB0FF]',
  terracotta: 'text-[#B03D1C] dark:text-[#F89678]',
};

export function LandingView({ onStartTrial, onNavigate }: LandingViewProps) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0F141A] text-[#2B2926] dark:text-[#F3F1EC] flex flex-col transition-colors duration-200">
      <ZelligeBand />

      {/* Top Bar — contrat 3 zones, 1 ligne */}
      <header className="w-full border-b-2 border-[#EAE1D3] dark:border-[#24303F] bg-[#FDFBF7]/95 dark:bg-[#0F141A]/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <HderBrand size="lg" />

          <nav className="flex items-center gap-5 sm:gap-7 text-sm font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
            <button
              type="button"
              onClick={() => onNavigate('/confidentialite')}
              className="hover:text-[#009966] dark:hover:text-[#2DD49F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Confidentialité
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/lab')}
              className="hover:text-[#009966] dark:hover:text-[#2DD49F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Labo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="hover:text-[#009966] dark:hover:text-[#2DD49F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Admin
            </button>
          </nav>

          <ThemeSwitchButton compact />
        </div>
      </header>

      {/* Hero façon Duolingo × Maroc : mascotte expressive + touches marocaines + 1 seul gros bouton 3D */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Mascotte marocaine avec bulle de dialogue */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative bg-white dark:bg-[#18202A] border-2 border-[#E5DDD0] dark:border-[#2B3849] border-b-4 rounded-2xl px-5 py-3 mb-4 text-center max-w-xs">
              <p className="font-display text-base font-semibold text-[#2B2926] dark:text-[#F3F1EC]">
                Salam ! Prêt à parler 3 minutes en darija ?
              </p>
              <span
                aria-hidden="true"
                className="w-3.5 h-3.5 bg-white dark:bg-[#18202A] border-r-2 border-b-2 border-[#E5DDD0] dark:border-[#2B3849] rotate-45 absolute left-1/2 -bottom-2 -translate-x-1/2"
              />
            </div>

            <HderMascot
              className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72"
              alt="Mascotte Darivox — Lion de l'Atlas accueillant"
            />

            <div className="mt-4 flex items-center justify-center gap-3">
              <MoroccanTeapotIcon className="w-8 h-8" />
              <MoroccanBaboucheIcon className="w-8 h-8" />
              <MoroccanDjellabaIcon className="w-8 h-8" />
              <MoroccanMosqueIcon className="w-8 h-8" />
              <MoroccanAtlasIcon className="w-8 h-8" />
              <MoroccanDesertIcon className="w-8 h-8" />
            </div>
          </div>

          {/* Titre et bouton unique dominant */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2B2926] dark:text-[#F3F1EC] leading-[1.12] tracking-tight">
              Parle enfin darija avec ta famille.
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#6E6A63] dark:text-[#CBD5E1] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Tu comprends déjà un peu, ou tu pars de zéro pour tes proches ? Entraîne-toi à voix
              haute pendant 3 minutes dans de vraies scènes marocaines — sans lire l’arabe et sans
              inscription compliquée.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onStartTrial}
                className="duo-btn duo-btn-emerald w-full sm:w-auto min-h-[58px] px-8 py-4 text-base sm:text-lg"
              >
                <span>Essayer une conversation</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-1 text-sm font-semibold text-[#6E6A63] dark:text-[#9BA8B8] flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1">
              <span>Écrit en lettres latines</span>
              <span aria-hidden="true">·</span>
              <span>Mots français acceptés</span>
              <span aria-hidden="true">·</span>
              <span>Zéro audio stocké</span>
            </div>
          </div>
        </section>

        {/* Bande des 3 personnages marocains */}
        <section className="border-t-2 border-[#EAE1D3] dark:border-[#24303F] bg-white dark:bg-[#141B24]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                3 vraies conversations du quotidien au Maroc
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#6E6A63] dark:text-[#9BA8B8]">
                Chaque personnage te parle avec sa vraie personnalité et s’adapte à ton rythme.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SCENES.map((scene) => (
                <CharacterShowcaseCard key={scene.id} scene={scene} />
              ))}
            </div>
          </div>
        </section>

        {/* 3 promesses simples façon Duolingo */}
        <section className="border-t-2 border-[#EAE1D3] dark:border-[#24303F] bg-[#FDFBF7] dark:bg-[#0F141A]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="duo-card p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EBF8F2] dark:bg-[#113429] border-2 border-[#009966] text-[#009966] dark:text-[#2DD49F] flex items-center justify-center">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                Parle d’une seule main
              </h3>
              <p className="text-sm font-medium text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
                Un gros bouton micro pour parler, un bouton « Aide-moi » avec 2 réponses toutes
                prêtes si tu hésites.
              </p>
            </div>

            <div className="duo-card p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EDF3FD] dark:bg-[#142749] border-2 border-[#1E60D5] text-[#1E60D5] dark:text-[#7EB0FF] flex items-center justify-center">
                <Volume2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                Réécoute lentement
              </h3>
              <p className="text-sm font-medium text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
                Chaque réplique propose la lecture lente (0,8×) et une traduction française que tu
                peux masquer quand tu veux.
              </p>
            </div>

            <div className="duo-card p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF6DF] dark:bg-[#33270D] border-2 border-[#F2A900] text-[#B87A00] dark:text-[#F6C445] flex items-center justify-center">
                <MessageCircleHeart className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                Zéro jugement, 3 phrases clés
              </h3>
              <p className="text-sm font-medium text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
                Personne ne te coupe pendant la scène. À la fin, tu repars avec 1 point réussi, 2
                conseils et 3 phrases avec audio.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#EAE1D3] dark:border-[#24303F] bg-white dark:bg-[#141B24] py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm font-semibold text-[#6E6A63] dark:text-[#9BA8B8]">
          <span>Darivox · Parle darija avec le sourire</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/confidentialite')}
              className="hover:text-[#009966] dark:hover:text-[#2DD49F] cursor-pointer"
            >
              Confidentialité & suppression
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/lab')}
              className="hover:text-[#009966] dark:hover:text-[#2DD49F] cursor-pointer"
            >
              Labo /lab
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CharacterShowcaseCard({ scene }: { scene: (typeof SCENES)[number] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="duo-card p-5 flex flex-col items-center text-center space-y-3.5">
      <div
        className={`w-28 h-28 rounded-3xl border-2 overflow-hidden flex items-center justify-center ${ACCENT_RING[scene.accent]}`}
      >
        {!imgError ? (
          <img
            src={scene.imageUrl}
            alt={`${scene.characterName} — ${scene.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={`font-display text-2xl font-bold ${ACCENT_TEXT[scene.accent]}`}>
            {scene.characterName.slice(0, 2)}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <div className={`text-xs font-extrabold ${ACCENT_TEXT[scene.accent]}`}>
          {scene.characterName} · {scene.personality}
        </div>
        <h3 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">{scene.title}</h3>
        <p className="text-sm font-medium text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">{scene.contextHint}</p>
      </div>
    </div>
  );
}
