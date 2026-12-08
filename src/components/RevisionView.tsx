import React, { useMemo, useState } from 'react';
import {
  Blocks,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  Loader2,
  Mic,
  Play,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  playDarijaTts,
  useDarijaTtsState,
} from '../lib/darijaTts.ts';
import type {
  ExerciseType,
  LearnerProfile,
  LearningProgress,
  SpokenLanguage,
} from '../shared/learningPath.ts';
import {
  getRevisionSnapshot,
  type RevisionItem,
  type RevisionScope,
} from '../shared/revisionEngine.ts';
import { HderMascot, MoroccanLanternIcon } from './MoroccanMotifs.tsx';

interface RevisionViewProps {
  profile: LearnerProfile;
  progress: LearningProgress;
  onLaunchRevisionQuiz: (options: {
    scope: RevisionScope;
    focusLessonId?: string;
    preferredMode: ExerciseType | 'mix';
  }) => void;
  onGoToPath: () => void;
}

const FLAGGED_STORAGE_KEY = 'hder_revision_flagged_v1';

function loadFlaggedIds(): string[] {
  try {
    const raw = localStorage.getItem(FLAGGED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface RevisionCopy {
  title: string;
  subtitleUpTo: (level: number, lessons: number, count: number) => string;
  emptyTitle: string;
  emptyDesc: string;
  emptyCta: string;
  starterPreviewLabel: string;
  startQuizBtn: (level: number) => string;
  modeMix: string;
  modeMatch: string;
  modeSpeak: string;
  modeBuild: string;
  scopeAll: (level: number) => string;
  scopeRecent: string;
  scopeFlagged: (count: number) => string;
  lessonFilterAll: string;
  flashcardHide: string;
  flashcardShow: string;
  tapToReveal: string;
  listenNormal: string;
  listenSlow: string;
  exampleLabel: string;
  flagBtn: string;
  flaggedBtn: string;
  levelShort: (lvl: number) => string;
  noFlaggedYet: string;
}

const REVISION_COPY: Record<SpokenLanguage, RevisionCopy> = {
  fr: {
    title: 'Révision personnalisée',
    subtitleUpTo: (lvl, lessons, count) =>
      `Révise les ${count} mots et phrases appris sur tes ${lessons} leçon(s) (du Niveau 1 au Niveau ${lvl}).`,
    emptyTitle: 'Ta zone de révision grandit avec toi !',
    emptyDesc:
      'Dès que tu termines une leçon du parcours, tous ses mots et phrases arrivent automatiquement ici pour te permettre de réviser jusqu’à ton niveau actuel.',
    emptyCta: 'Commencer le Niveau 1',
    starterPreviewLabel: 'Aperçu des 5 premiers mots du Niveau 1 :',
    startQuizBtn: (lvl) => `Lancer la révision (Niv. 1 → ${lvl})`,
    modeMix: 'Quiz complet',
    modeMatch: 'Puzzle paires',
    modeSpeak: 'Parler au micro',
    modeBuild: 'Construire',
    scopeAll: (lvl) => `Tout jusqu’au Niv. ${lvl}`,
    scopeRecent: 'Dernières leçons',
    scopeFlagged: (c) => `À revoir (${c})`,
    lessonFilterAll: 'Toutes mes leçons',
    flashcardHide: 'Mode Flashcard (cacher sens)',
    flashcardShow: 'Afficher toutes les traductions',
    tapToReveal: 'Appuie pour révéler la traduction',
    listenNormal: 'Écouter',
    listenSlow: 'Lent',
    exampleLabel: 'En phrase :',
    flagBtn: 'À revoir',
    flaggedBtn: 'Marqué à revoir',
    levelShort: (lvl) => `Niv. ${lvl}`,
    noFlaggedYet: 'Aucun mot marqué « À revoir » pour l’instant. Clique sur le drapeau d’une carte pour le garder de côté !',
  },
  en: {
    title: 'Personal Review',
    subtitleUpTo: (lvl, lessons, count) =>
      `Review all ${count} words & phrases learned across your ${lessons} lesson(s) (Level 1 to Level ${lvl}).`,
    emptyTitle: 'Your review deck grows with your progress!',
    emptyDesc:
      'Every time you finish a lesson on your path, its words and phrases appear here automatically so you can review everything up to your current level.',
    emptyCta: 'Start Level 1',
    starterPreviewLabel: 'Preview of the first 5 words from Level 1:',
    startQuizBtn: (lvl) => `Start Review Quiz (Lv. 1 → ${lvl})`,
    modeMix: 'Full Mix',
    modeMatch: 'Match Pairs',
    modeSpeak: 'Speak aloud',
    modeBuild: 'Word Order',
    scopeAll: (lvl) => `All up to Lv. ${lvl}`,
    scopeRecent: 'Recent lessons',
    scopeFlagged: (c) => `To review (${c})`,
    lessonFilterAll: 'All unlocked lessons',
    flashcardHide: 'Flashcard mode (hide meaning)',
    flashcardShow: 'Show all translations',
    tapToReveal: 'Tap to reveal meaning',
    listenNormal: 'Listen',
    listenSlow: 'Slow',
    exampleLabel: 'In a sentence:',
    flagBtn: 'Review again',
    flaggedBtn: 'Flagged for review',
    levelShort: (lvl) => `Lv. ${lvl}`,
    noFlaggedYet: 'No words flagged yet. Tap the flag on any card to focus on it later!',
  },
  es: {
    title: 'Repaso personalizado',
    subtitleUpTo: (lvl, lessons, count) =>
      `Repasa las ${count} palabras y frases aprendidas en tus ${lessons} lección(es) (Nivel 1 al Nivel ${lvl}).`,
    emptyTitle: '¡Tu zona de repaso crece contigo!',
    emptyDesc:
      'Al completar cada lección del recorrido, sus palabras y frases se guardan aquí automáticamente para repasar hasta tu nivel actual.',
    emptyCta: 'Empezar Nivel 1',
    starterPreviewLabel: 'Vista previa de las primeras 5 palabras del Nivel 1:',
    startQuizBtn: (lvl) => `Empezar repaso (Nv. 1 → ${lvl})`,
    modeMix: 'Quiz completo',
    modeMatch: 'Emparejar',
    modeSpeak: 'Hablar',
    modeBuild: 'Ordenar',
    scopeAll: (lvl) => `Todo hasta Nv. ${lvl}`,
    scopeRecent: 'Últimas lecciones',
    scopeFlagged: (c) => `Por repasar (${c})`,
    lessonFilterAll: 'Todas mis lecciones',
    flashcardHide: 'Modo tarjetas (ocultar sentido)',
    flashcardShow: 'Mostrar traducciones',
    tapToReveal: 'Toca para ver la traducción',
    listenNormal: 'Escuchar',
    listenSlow: 'Lento',
    exampleLabel: 'En frase:',
    flagBtn: 'Repasar',
    flaggedBtn: 'Marcado',
    levelShort: (lvl) => `Nv. ${lvl}`,
    noFlaggedYet: 'Todavía no has marcado ninguna tarjeta para repasar.',
  },
  it: {
    title: 'Ripasso personalizzato',
    subtitleUpTo: (lvl, lessons, count) =>
      `Ripassa le ${count} parole e frasi imparate nelle tue ${lessons} lezioni (Livello 1 al Livello ${lvl}).`,
    emptyTitle: 'Il tuo ripasso cresce con te!',
    emptyDesc:
      'Ogni volta che completi una lezione, le sue parole e frasi vengono aggiunte qui automaticamente per ripassare fino al tuo livello attuale.',
    emptyCta: 'Inizia Livello 1',
    starterPreviewLabel: 'Anteprima delle prime 5 parole del Livello 1:',
    startQuizBtn: (lvl) => `Avvia ripasso (Lv. 1 → ${lvl})`,
    modeMix: 'Quiz misto',
    modeMatch: 'Abbina coppie',
    modeSpeak: 'Parla al microfono',
    modeBuild: 'Costruisci',
    scopeAll: (lvl) => `Tutto fino al Lv. ${lvl}`,
    scopeRecent: 'Ultime lezioni',
    scopeFlagged: (c) => `Da ripassare (${c})`,
    lessonFilterAll: 'Tutte le mie lezioni',
    flashcardHide: 'Modalità flashcard (nascondi)',
    flashcardShow: 'Mostra tutte le traduzioni',
    tapToReveal: 'Tocca per mostrare la traduzione',
    listenNormal: 'Ascolta',
    listenSlow: 'Lento',
    exampleLabel: 'In frase:',
    flagBtn: 'Da ripassare',
    flaggedBtn: 'Segnato',
    levelShort: (lvl) => `Lv. ${lvl}`,
    noFlaggedYet: 'Nessuna carta segnata al momento.',
  },
  de: {
    title: 'Persönliche Wiederholung',
    subtitleUpTo: (lvl, lessons, count) =>
      `Wiederhole alle ${count} Wörter & Sätze aus deinen ${lessons} Lektion(en) (Level 1 bis Level ${lvl}).`,
    emptyTitle: 'Deine Wiederholung wächst mit dir!',
    emptyDesc:
      'Jede abgeschlossene Lektion fügt ihre Wörter und Sätze automatisch hier hinzu, damit du bis zu deinem aktuellen Level wiederholen kannst.',
    emptyCta: 'Level 1 starten',
    starterPreviewLabel: 'Vorschau auf die ersten 5 Wörter aus Level 1:',
    startQuizBtn: (lvl) => `Wiederholung starten (Lv. 1 → ${lvl})`,
    modeMix: 'Komplett-Quiz',
    modeMatch: 'Paare zuordnen',
    modeSpeak: 'Sprechen',
    modeBuild: 'Satzbau',
    scopeAll: (lvl) => `Alles bis Lv. ${lvl}`,
    scopeRecent: 'Letzte Lektionen',
    scopeFlagged: (c) => `Merken (${c})`,
    lessonFilterAll: 'Alle freigeschalteten Lektionen',
    flashcardHide: 'Karteikarten-Modus',
    flashcardShow: 'Übersetzungen anzeigen',
    tapToReveal: 'Tippen zum Aufdecken',
    listenNormal: 'Anhören',
    listenSlow: 'Langsam',
    exampleLabel: 'Im Satz:',
    flagBtn: 'Wiederholen',
    flaggedBtn: 'Gemerkt',
    levelShort: (lvl) => `Lv. ${lvl}`,
    noFlaggedYet: 'Noch keine Karten markiert.',
  },
  nl: {
    title: 'Persoonlijke herhaling',
    subtitleUpTo: (lvl, lessons, count) =>
      `Herhaal alle ${count} geleerde woorden en zinnen uit ${lessons} les(sen) (Niveau 1 t/m Niveau ${lvl}).`,
    emptyTitle: 'Je herhaling groeit met je mee!',
    emptyDesc:
      'Zodra je een les voltooit, verschijnen alle woorden en zinnen hier automatisch zodat je tot je huidige niveau kunt herhalen.',
    emptyCta: 'Start Niveau 1',
    starterPreviewLabel: 'Voorbeeld van de eerste 5 woorden van Niveau 1:',
    startQuizBtn: (lvl) => `Start herhaling (Niv. 1 → ${lvl})`,
    modeMix: 'Volledige quiz',
    modeMatch: 'Paren koppelen',
    modeSpeak: 'Uitspreken',
    modeBuild: 'Zinnen bouwen',
    scopeAll: (lvl) => `Alles t/m Niv. ${lvl}`,
    scopeRecent: 'Laatste lessen',
    scopeFlagged: (c) => `Extra oefenen (${c})`,
    lessonFilterAll: 'Alle behaalde lessen',
    flashcardHide: 'Flashcard-modus',
    flashcardShow: 'Toon vertalingen',
    tapToReveal: 'Tik om vertaling te tonen',
    listenNormal: 'Luister',
    listenSlow: 'Langzaam',
    exampleLabel: 'In een zin:',
    flagBtn: 'Herhalen',
    flaggedBtn: 'Gemarkeerd',
    levelShort: (lvl) => `Niv. ${lvl}`,
    noFlaggedYet: 'Nog geen kaarten gemarkeerd.',
  },
};

export function RevisionView({
  profile,
  progress,
  onLaunchRevisionQuiz,
  onGoToPath,
}: RevisionViewProps) {
  const lang = profile.language;
  const copy = REVISION_COPY[lang];
  const tts = useDarijaTtsState();

  const snapshot = useMemo(
    () => getRevisionSnapshot(progress.completedLessonIds),
    [progress.completedLessonIds]
  );

  const [scopeTab, setScopeTab] = useState<'all_reached' | 'recent' | 'flagged'>('all_reached');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('all');
  const [flashcardMode, setFlashcardMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [flaggedIds, setFlaggedIds] = useState<string[]>(() => loadFlaggedIds());

  function toggleFlagged(itemId: string) {
    setFlaggedIds((prev) => {
      const next = prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      try {
        localStorage.setItem(FLAGGED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }

  function toggleRevealed(itemId: string) {
    setRevealedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  }

  const flaggedInSnapshotCount = useMemo(
    () => snapshot.items.filter((item) => flaggedIds.includes(item.id)).length,
    [snapshot.items, flaggedIds]
  );

  const visibleItems: RevisionItem[] = useMemo(() => {
    if (!snapshot.hasProgress) return snapshot.starterPreviewItems;

    let base = snapshot.items;
    if (scopeTab === 'recent') {
      const recentLessonIds = new Set(snapshot.reachedLessons.slice(-3).map((l) => l.lessonId));
      base = snapshot.items.filter((item) => recentLessonIds.has(item.lessonId));
    } else if (scopeTab === 'flagged') {
      base = snapshot.items.filter((item) => flaggedIds.includes(item.id));
    }

    if (selectedLessonId !== 'all') {
      base = base.filter((item) => item.lessonId === selectedLessonId);
    }

    return base;
  }, [snapshot, scopeTab, selectedLessonId, flaggedIds]);

  const effectiveQuizScope: RevisionScope =
    selectedLessonId !== 'all'
      ? 'lesson'
      : scopeTab === 'recent'
        ? 'recent'
        : 'all_reached';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* En-tête Révision avec Asad */}
      <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="welcome" className="w-28 h-28 shrink-0" alt="Asad" />

        <div className="flex-1 text-center sm:text-left space-y-2 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8] bg-[#EBF8F2] dark:bg-[#0D2E22] border border-[#B7E6D3] dark:border-[#1E6B4F] rounded-xl px-3 py-1">
            <MoroccanLanternIcon className="w-4 h-4" />
            <RotateCcw className="w-3.5 h-3.5" />
            <span>
              {snapshot.hasProgress
                ? `${copy.levelShort(1)} → ${copy.levelShort(snapshot.reachedLevelNumber)}`
                : copy.levelShort(1)}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {snapshot.hasProgress ? copy.title : copy.emptyTitle}
          </h1>

          <p className="text-sm sm:text-base text-[#6E6A63] dark:text-[#9BA8B8] leading-relaxed">
            {snapshot.hasProgress
              ? copy.subtitleUpTo(
                  snapshot.reachedLevelNumber,
                  snapshot.completedLessonsCount,
                  snapshot.items.length
                )
              : copy.emptyDesc}
          </p>

          {snapshot.hasProgress ? (
            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onLaunchRevisionQuiz({
                    scope: effectiveQuizScope,
                    focusLessonId: selectedLessonId !== 'all' ? selectedLessonId : undefined,
                    preferredMode: 'mix',
                  })
                }
                className="min-h-[48px] px-5 duo-btn duo-btn-emerald text-sm sm:text-base"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{copy.startQuizBtn(snapshot.reachedLevelNumber)}</span>
              </button>
            </div>
          ) : (
            <div className="pt-2">
              <button
                type="button"
                onClick={onGoToPath}
                className="min-h-[48px] px-6 duo-btn duo-btn-emerald text-sm sm:text-base"
              >
                <Sparkles className="w-4 h-4" />
                <span>{copy.emptyCta}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modes rapides de révision (uniquement sur les niveaux déjà atteints) */}
      {snapshot.hasProgress && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            {
              mode: 'mix' as const,
              label: copy.modeMix,
              icon: <Shuffle className="w-4 h-4" />,
              cls: 'duo-btn-emerald',
            },
            {
              mode: 'match' as const,
              label: copy.modeMatch,
              icon: <Puzzle className="w-4 h-4" />,
              cls: 'duo-btn-majorelle',
            },
            {
              mode: 'speak' as const,
              label: copy.modeSpeak,
              icon: <Mic className="w-4 h-4" />,
              cls: 'duo-btn-terracotta',
            },
            {
              mode: 'build' as const,
              label: copy.modeBuild,
              icon: <Blocks className="w-4 h-4" />,
              cls: 'duo-btn-saffron',
            },
          ].map((item) => (
            <button
              key={item.mode}
              type="button"
              onClick={() =>
                onLaunchRevisionQuiz({
                  scope: effectiveQuizScope,
                  focusLessonId: selectedLessonId !== 'all' ? selectedLessonId : undefined,
                  preferredMode: item.mode,
                })
              }
              className={`min-h-[46px] px-3 duo-btn text-xs sm:text-sm ${item.cls}`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Filtres de révision (selon l'avancement + mode flashcard) */}
      {snapshot.hasProgress ? (
        <div className="duo-card p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setScopeTab('all_reached');
                  setSelectedLessonId('all');
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  scopeTab === 'all_reached'
                    ? 'bg-[#009966] text-white'
                    : 'bg-[#FAF6EE] dark:bg-[#1E2A38] text-[#4F4B45] dark:text-[#C8D1DC] border border-[#E5DDD0] dark:border-[#2B3849] hover:bg-[#F3ECE0] dark:hover:bg-[#253344]'
                }`}
              >
                {copy.scopeAll(snapshot.reachedLevelNumber)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScopeTab('recent');
                  setSelectedLessonId('all');
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  scopeTab === 'recent'
                    ? 'bg-[#1E60D5] text-white'
                    : 'bg-[#FAF6EE] dark:bg-[#1E2A38] text-[#4F4B45] dark:text-[#C8D1DC] border border-[#E5DDD0] dark:border-[#2B3849] hover:bg-[#F3ECE0] dark:hover:bg-[#253344]'
                }`}
              >
                {copy.scopeRecent}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScopeTab('flagged');
                  setSelectedLessonId('all');
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                  scopeTab === 'flagged'
                    ? 'bg-[#E05A33] text-white'
                    : 'bg-[#FAF6EE] dark:bg-[#1E2A38] text-[#4F4B45] dark:text-[#C8D1DC] border border-[#E5DDD0] dark:border-[#2B3849] hover:bg-[#F3ECE0] dark:hover:bg-[#253344]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{copy.scopeFlagged(flaggedInSnapshotCount)}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setFlashcardMode((v) => !v);
                setRevealedIds([]);
              }}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border-2 transition-colors ${
                flashcardMode
                  ? 'bg-[#FFF6DF] dark:bg-[#33270A] border-[#F2A900] text-[#9A6700] dark:text-[#F2A900]'
                  : 'bg-white dark:bg-[#1E2A38] border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
              }`}
            >
              {flashcardMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{flashcardMode ? copy.flashcardShow : copy.flashcardHide}</span>
            </button>
          </div>

          {snapshot.reachedLessons.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
              <button
                type="button"
                onClick={() => setSelectedLessonId('all')}
                className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  selectedLessonId === 'all'
                    ? 'bg-[#2B2926] dark:bg-[#F3F1EC] text-white dark:text-[#0F141A]'
                    : 'bg-[#FAF6EE] dark:bg-[#1E2A38] text-[#6E6A63] dark:text-[#9BA8B8] hover:bg-[#F3ECE0] dark:hover:bg-[#253344]'
                }`}
              >
                {copy.lessonFilterAll}
              </button>
              {snapshot.reachedLessons.map((les) => (
                <button
                  key={les.lessonId}
                  type="button"
                  onClick={() => setSelectedLessonId(les.lessonId)}
                  className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    selectedLessonId === les.lessonId
                      ? 'bg-[#2B2926] dark:bg-[#F3F1EC] text-white dark:text-[#0F141A]'
                      : 'bg-[#FAF6EE] dark:bg-[#1E2A38] text-[#6E6A63] dark:text-[#9BA8B8] hover:bg-[#F3ECE0] dark:hover:bg-[#253344]'
                  }`}
                >
                  {copy.levelShort(les.levelNumber)} · {les.lessonTitle[lang]}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="text-sm font-bold text-[#6E6A63] dark:text-[#9BA8B8] px-1">
          {copy.starterPreviewLabel}
        </div>
      )}

      {/* Liste des cartes de révision */}
      {visibleItems.length === 0 ? (
        <div className="duo-card p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#009966] mx-auto" />
          <p className="text-sm font-semibold text-[#4F4B45] dark:text-[#C8D1DC] max-w-md mx-auto">
            {copy.noFlaggedYet}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleItems.map((item) => {
            const isHidden = flashcardMode && !revealedIds.includes(item.id);
            const isFlagged = flaggedIds.includes(item.id);
            const wordClipKey = `rev_word_${item.id}`;
            const slowClipKey = `rev_slow_${item.id}`;
            const sentClipKey = `rev_sent_${item.id}`;

            return (
              <div
                key={item.id}
                className={`duo-card p-4 sm:p-5 flex flex-col justify-between gap-3.5 ${
                  isFlagged ? 'border-[#E05A33]' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#006E49] dark:text-[#4AE0A8] bg-[#EBF8F2] dark:bg-[#0D2E22] px-2.5 py-0.5 rounded-lg">
                      {copy.levelShort(item.levelNumber)} · {item.lessonTitle[lang]}
                    </span>
                    {snapshot.hasProgress && (
                      <button
                        type="button"
                        onClick={() => toggleFlagged(item.id)}
                        className={`min-h-[32px] px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                          isFlagged
                            ? 'bg-[#FDF0EB] dark:bg-[#361A12] text-[#B03D1C] dark:text-[#FF8D6B] border border-[#E05A33]'
                            : 'text-[#6E6A63] dark:text-[#9BA8B8] hover:bg-[#FAF6EE] dark:hover:bg-[#1E2A38]'
                        }`}
                      >
                        <Flag className="w-3 h-3" />
                        <span>{isFlagged ? copy.flaggedBtn : copy.flagBtn}</span>
                      </button>
                    )}
                  </div>

                  <div>
                    <div className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                      {item.darijaLatin}
                    </div>
                    <div dir="rtl" className="font-arabic text-base text-[#006E49] dark:text-[#4AE0A8] mt-0.5">
                      {item.darijaArabic}
                    </div>
                  </div>

                  {isHidden ? (
                    <button
                      type="button"
                      onClick={() => toggleRevealed(item.id)}
                      className="w-full min-h-[44px] rounded-xl border-2 border-dashed border-[#D3C6B2] dark:border-[#3A4A5E] bg-[#FAF6EE] dark:bg-[#1E2A38] hover:bg-[#F3ECE0] dark:hover:bg-[#253344] text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{copy.tapToReveal}</span>
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-sm sm:text-base font-bold text-[#1E60D5] dark:text-[#68A2FF]">
                        {item.tr[lang]}
                      </div>

                      <div className="rounded-xl bg-[#FAF6EE] dark:bg-[#1E2A38] border border-[#EAE1D3] dark:border-[#2B3849] p-3 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#6E6A63] dark:text-[#9BA8B8]">
                            {copy.exampleLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              void playDarijaTts({
                                textArabic: item.sentenceArabic,
                                slow: false,
                                clipKey: sentClipKey,
                              })
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E60D5] dark:text-[#68A2FF] hover:underline cursor-pointer"
                          >
                            {tts.status === 'loading' && tts.activeKey === sentClipKey ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                            <span>{copy.listenNormal}</span>
                          </button>
                        </div>
                        <div className="font-display text-sm font-bold text-[#2B2926] dark:text-[#F3F1EC]">
                          {item.sentenceLatin}
                        </div>
                        <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8]">{item.sentenceTr[lang]}</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
                  <button
                    type="button"
                    onClick={() =>
                      void playDarijaTts({
                        textArabic: item.darijaArabic,
                        slow: false,
                        clipKey: wordClipKey,
                      })
                    }
                    className="flex-1 min-h-[40px] px-3 duo-btn duo-btn-majorelle text-xs"
                  >
                    {tts.status === 'loading' && tts.activeKey === wordClipKey ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                    <span>{copy.listenNormal}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void playDarijaTts({
                        textArabic: item.darijaArabic,
                        slow: true,
                        clipKey: slowClipKey,
                      })
                    }
                    className="min-h-[40px] px-3.5 duo-btn duo-btn-outline text-xs"
                  >
                    {tts.status === 'loading' && tts.activeKey === slowClipKey ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : null}
                    <span>{copy.listenSlow}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
