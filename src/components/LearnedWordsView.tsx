import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookOpen,
  Check,
  Headphones,
  Loader2,
  Plus,
  Search,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { playDarijaTts, stopDarijaTts, useDarijaTtsState } from '../lib/darijaTts.ts';
import {
  buildUnifiedLearnedWords,
  type CustomLearnedWord,
  type NewCustomWordDraft,
} from '../shared/learnedWords.ts';
import type { LearnerProfile, SpokenLanguage } from '../shared/learningPath.ts';
import { playTapSound, playWordMasteredSound } from '../lib/soundEffects.ts';
import { HderMascot } from './MoroccanMotifs.tsx';

interface LearnedWordsViewProps {
  profile: LearnerProfile;
  masteredWordIds: string[];
  customLearnedWords: CustomLearnedWord[];
  onAddCustomWord: (draft: NewCustomWordDraft) => void;
  onRemoveCustomWord: (wordId: string) => void;
  onToggleCatalogMastered: (wordId: string) => void;
  onOpenNewWords: () => void;
  onLaunchListenModeLearned: () => void;
}

const LEARNED_UI: Record<
  SpokenLanguage,
  {
    title: string;
    subtitle: string;
    autoSavedNote: string;
    countLabel: (n: number) => string;
    addBtn: string;
    listenAllBtn: string;
    formTitle: string;
    darijaLatinLabel: string;
    darijaLatinPlaceholder: string;
    meaningLabel: string;
    meaningPlaceholder: string;
    arabicLabel: string;
    arabicPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    saveBtn: string;
    cancelBtn: string;
    savedToast: string;
    searchPlaceholder: string;
    filterAll: string;
    filterPersonal: string;
    filterCatalog: string;
    slowBtn: string;
    removeAria: string;
    emptyTitle: string;
    emptyDesc: string;
    browseWordsBtn: string;
  }
> = {
  fr: {
    title: 'Mots appris',
    subtitle: 'Tous les mots que tu enregistres ou marques comme appris sont sauvegardés automatiquement ici.',
    autoSavedNote: 'Sauvegarde automatique active',
    countLabel: (n) => `${n} mot${n > 1 ? 's' : ''} sauvegardé${n > 1 ? 's' : ''}`,
    addBtn: 'Enregistrer un mot',
    listenAllBtn: 'Écouter en Mode Écoute',
    formTitle: 'Enregistrer un nouveau mot appris',
    darijaLatinLabel: 'Mot ou expression en darija *',
    darijaLatinPlaceholder: 'Ex : Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Sens / traduction *',
    meaningPlaceholder: 'Ex : Excuse-moi / Beaucoup / Maintenant',
    arabicLabel: 'En arabe (facultatif, améliore l’accent audio)',
    arabicPlaceholder: 'Ex : سمح ليا',
    noteLabel: 'Note ou exemple personnel (facultatif)',
    notePlaceholder: 'Ex : Entendu au souk de Marrakech',
    saveBtn: 'Enregistrer automatiquement',
    cancelBtn: 'Annuler',
    savedToast: 'Mot enregistré dans tes Mots appris !',
    searchPlaceholder: 'Rechercher dans tes mots appris…',
    filterAll: 'Tous',
    filterPersonal: 'Enregistrés par moi',
    filterCatalog: 'Du vocabulaire',
    slowBtn: 'Lent',
    removeAria: 'Retirer ce mot',
    emptyTitle: 'Tu n’as pas encore enregistré de mot',
    emptyDesc:
      'Ajoute tes propres mots rencontrés au quotidien, ou marque des mots depuis Nouveaux mots et tes leçons.',
    browseWordsBtn: 'Explorer Nouveaux mots',
  },
  en: {
    title: 'Learned Words',
    subtitle: 'Every word you save or mark as learned is automatically stored here for easy review.',
    autoSavedNote: 'Auto-save enabled',
    countLabel: (n) => `${n} saved word${n === 1 ? '' : 's'}`,
    addBtn: 'Save a word',
    listenAllBtn: 'Play in Listen Mode',
    formTitle: 'Save a new word you learned',
    darijaLatinLabel: 'Darija word or phrase *',
    darijaLatinPlaceholder: 'e.g. Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Meaning / translation *',
    meaningPlaceholder: 'e.g. Excuse me / A lot / Now',
    arabicLabel: 'Arabic script (optional, improves audio accent)',
    arabicPlaceholder: 'e.g. سمح ليا',
    noteLabel: 'Personal note or example (optional)',
    notePlaceholder: 'e.g. Heard at the Marrakech souk',
    saveBtn: 'Save word',
    cancelBtn: 'Cancel',
    savedToast: 'Word saved to Learned Words!',
    searchPlaceholder: 'Search your learned words…',
    filterAll: 'All',
    filterPersonal: 'Added by me',
    filterCatalog: 'From vocabulary',
    slowBtn: 'Slow',
    removeAria: 'Remove word',
    emptyTitle: 'No saved words yet',
    emptyDesc: 'Record your own newly learned words or save words from New Words and your lessons.',
    browseWordsBtn: 'Browse New Words',
  },
  es: {
    title: 'Palabras aprendidas',
    subtitle: 'Todas las palabras que guardas o marcas como aprendidas se guardan automáticamente aquí.',
    autoSavedNote: 'Guardado automático activo',
    countLabel: (n) => `${n} palabra${n === 1 ? '' : 's'} guardada${n === 1 ? '' : 's'}`,
    addBtn: 'Guardar una palabra',
    listenAllBtn: 'Escuchar en Modo Escucha',
    formTitle: 'Guardar nueva palabra aprendida',
    darijaLatinLabel: 'Palabra o frase en dariya *',
    darijaLatinPlaceholder: 'Ej: Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Significado *',
    meaningPlaceholder: 'Ej: Perdona / Mucho / Ahora',
    arabicLabel: 'En árabe (opcional)',
    arabicPlaceholder: 'Ej: سمح ليا',
    noteLabel: 'Nota personal (opcional)',
    notePlaceholder: 'Ej: Escuchada en el zoco',
    saveBtn: 'Guardar',
    cancelBtn: 'Cancelar',
    savedToast: '¡Palabra guardada!',
    searchPlaceholder: 'Buscar en tus palabras aprendidas…',
    filterAll: 'Todas',
    filterPersonal: 'Añadidas por mí',
    filterCatalog: 'Del vocabulario',
    slowBtn: 'Lento',
    removeAria: 'Eliminar',
    emptyTitle: 'Aún no tienes palabras guardadas',
    emptyDesc: 'Añade tus propias palabras aprendidas o guárdalas desde Palabras y tus lecciones.',
    browseWordsBtn: 'Ver Nuevas palabras',
  },
  it: {
    title: 'Parole imparate',
    subtitle: 'Tutte le parole che salvi o segni come imparate vengono salvate automaticamente qui.',
    autoSavedNote: 'Salvataggio automatico attivo',
    countLabel: (n) => `${n} parol${n === 1 ? 'a salvata' : 'e salvate'}`,
    addBtn: 'Salva una parola',
    listenAllBtn: 'Ascolta in Modalità Ascolto',
    formTitle: 'Salva una nuova parola imparata',
    darijaLatinLabel: 'Parola o frase in darija *',
    darijaLatinPlaceholder: 'Es: Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Significato *',
    meaningPlaceholder: 'Es: Scusa / Molto / Adesso',
    arabicLabel: 'In arabo (facoltativo)',
    arabicPlaceholder: 'Es: سمح ليا',
    noteLabel: 'Nota personale (facoltativa)',
    notePlaceholder: 'Es: Sentita al souk',
    saveBtn: 'Salva',
    cancelBtn: 'Annulla',
    savedToast: 'Parola salvata!',
    searchPlaceholder: 'Cerca nelle parole imparate…',
    filterAll: 'Tutte',
    filterPersonal: 'Aggiunte da me',
    filterCatalog: 'Dal vocabolario',
    slowBtn: 'Lento',
    removeAria: 'Rimuovi',
    emptyTitle: 'Nessuna parola salvata',
    emptyDesc: 'Registra le tue parole o salvale da Nuove parole e dalle tue lezioni.',
    browseWordsBtn: 'Esplora Nuove parole',
  },
  de: {
    title: 'Gelernte Wörter',
    subtitle: 'Alle Wörter, die du speicherst oder als gelernt markierst, werden hier automatisch gesichert.',
    autoSavedNote: 'Automatisches Speichern aktiv',
    countLabel: (n) => `${n} gespeicherte${n === 1 ? 's Wort' : ' Wörter'}`,
    addBtn: 'Wort speichern',
    listenAllBtn: 'Im Hörmodus anhören',
    formTitle: 'Neues gelerntes Wort speichern',
    darijaLatinLabel: 'Wort oder Satz auf Darija *',
    darijaLatinPlaceholder: 'z. B. Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Bedeutung *',
    meaningPlaceholder: 'z. B. Entschuldigung / Viel / Jetzt',
    arabicLabel: 'Arabische Schrift (optional)',
    arabicPlaceholder: 'z. B. سمح ليا',
    noteLabel: 'Persönliche Notiz (optional)',
    notePlaceholder: 'z. B. Im Souk gehört',
    saveBtn: 'Speichern',
    cancelBtn: 'Abbrechen',
    savedToast: 'Wort gespeichert!',
    searchPlaceholder: 'In gelernten Wörtern suchen…',
    filterAll: 'Alle',
    filterPersonal: 'Selbst hinzugefügt',
    filterCatalog: 'Aus dem Wortschatz',
    slowBtn: 'Langsam',
    removeAria: 'Entfernen',
    emptyTitle: 'Noch keine Wörter gespeichert',
    emptyDesc: 'Speichere eigene Wörter oder markiere Wörter aus Neue Wörter und deinen Lektionen.',
    browseWordsBtn: 'Neue Wörter entdecken',
  },
  nl: {
    title: 'Geleerde woorden',
    subtitle: 'Alle woorden die je opslaat of als geleerd markeert worden hier automatisch bewaard.',
    autoSavedNote: 'Automatisch opslaan actief',
    countLabel: (n) => `${n} opgeslagen woord${n === 1 ? '' : 'en'}`,
    addBtn: 'Woord opslaan',
    listenAllBtn: 'Afspelen in Luistermodus',
    formTitle: 'Nieuw geleerd woord opslaan',
    darijaLatinLabel: 'Woord of zin in Darija *',
    darijaLatinPlaceholder: 'Bijv: Sma7 liya / Bzaf / Daba',
    meaningLabel: 'Betekenis *',
    meaningPlaceholder: 'Bijv: Pardon / Veel / Nu',
    arabicLabel: 'Arabisch schrift (optioneel)',
    arabicPlaceholder: 'Bijv: سمح ليا',
    noteLabel: 'Persoonlijke notitie (optioneel)',
    notePlaceholder: 'Bijv: Gehoord in de souk',
    saveBtn: 'Opslaan',
    cancelBtn: 'Annuleren',
    savedToast: 'Woord opgeslagen!',
    searchPlaceholder: 'Zoek in geleerde woorden…',
    filterAll: 'Alle',
    filterPersonal: 'Zelf toegevoegd',
    filterCatalog: 'Uit woordenlijst',
    slowBtn: 'Langzaam',
    removeAria: 'Verwijderen',
    emptyTitle: 'Nog geen opgeslagen woorden',
    emptyDesc: 'Voeg je eigen woorden toe of bewaar woorden via Nieuwe woorden en je lessen.',
    browseWordsBtn: 'Bekijk Nieuwe woorden',
  },
};

export function LearnedWordsView({
  profile,
  masteredWordIds,
  customLearnedWords,
  onAddCustomWord,
  onRemoveCustomWord,
  onToggleCatalogMastered,
  onOpenNewWords,
  onLaunchListenModeLearned,
}: LearnedWordsViewProps) {
  const lang = profile.language;
  const ui = LEARNED_UI[lang];

  const [showAddForm, setShowAddForm] = useState(false);
  const [darijaLatin, setDarijaLatin] = useState('');
  const [meaning, setMeaning] = useState('');
  const [darijaArabic, setDarijaArabic] = useState('');
  const [note, setNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filterKind, setFilterKind] = useState<'all' | 'custom' | 'catalog'>('all');

  const tts = useDarijaTtsState();

  useEffect(() => {
    return () => stopDarijaTts();
  }, []);

  const allLearned = useMemo(
    () => buildUnifiedLearnedWords(masteredWordIds, customLearnedWords, lang),
    [masteredWordIds, customLearnedWords, lang]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLearned.filter((item) => {
      if (filterKind !== 'all' && item.kind !== filterKind) return false;
      if (!q) return true;
      return (
        item.darijaLatin.toLowerCase().includes(q) ||
        item.darijaArabic.includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        (item.note?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allLearned, filterKind, query]);

  function handleSubmitCustom(e: React.FormEvent) {
    e.preventDefault();
    if (!darijaLatin.trim() || !meaning.trim()) return;
    onAddCustomWord({
      darijaLatin: darijaLatin.trim(),
      darijaArabic: darijaArabic.trim(),
      meaning: meaning.trim(),
      note: note.trim() || undefined,
      source: 'manual',
    });
    playWordMasteredSound();
    setDarijaLatin('');
    setMeaning('');
    setDarijaArabic('');
    setNote('');
    setShowAddForm(false);
    setToast(ui.savedToast);
    setTimeout(() => setToast(null), 2600);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {tts.error && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] px-4 py-3 text-sm font-bold text-[#B03D1C] flex items-center justify-between gap-3"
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

      {toast && (
        <div
          role="status"
          className="darivox-pop-in rounded-2xl border-2 border-[#009966] bg-[#EBF8F2] dark:bg-[#0D2E22] px-4 py-3 text-sm font-bold text-[#006E49] dark:text-[#4AE0A8] flex items-center gap-2"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>{toast}</span>
        </div>
      )}

      {/* En-tête Mots appris */}
      <div className="duo-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="celebrate" className="w-24 h-24 shrink-0" alt="Asad" />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8]">
            <BookmarkCheck className="w-4 h-4" />
            <span>
              {ui.countLabel(allLearned.length)} · {ui.autoSavedNote}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">
            {ui.title}
          </h1>
          <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8]">{ui.subtitle}</p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="min-h-[46px] px-4 duo-btn duo-btn-emerald text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {ui.addBtn}
          </button>
          {allLearned.length > 0 && (
            <button
              type="button"
              onClick={onLaunchListenModeLearned}
              className="min-h-[46px] px-4 duo-btn duo-btn-majorelle text-sm whitespace-nowrap"
            >
              <Headphones className="w-4 h-4" />
              {ui.listenAllBtn}
            </button>
          )}
        </div>
      </div>

      {/* Formulaire "Enregistrer un mot appris" */}
      {showAddForm && (
        <form onSubmit={handleSubmitCustom} className="duo-card border-[#009966] bg-[#F6FCF9] dark:bg-[#0D2E22]/50 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#2B2926] dark:text-[#F3F1EC]">{ui.formTitle}</h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="p-1.5 rounded-lg text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#2B2926] dark:hover:text-[#F3F1EC] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC]">{ui.darijaLatinLabel}</span>
              <input
                type="text"
                required
                value={darijaLatin}
                onChange={(e) => setDarijaLatin(e.target.value)}
                placeholder={ui.darijaLatinPlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#161E29] text-sm font-semibold text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966]"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC]">{ui.meaningLabel}</span>
              <input
                type="text"
                required
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
                placeholder={ui.meaningPlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#161E29] text-sm font-semibold text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966]"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC]">{ui.arabicLabel}</span>
              <input
                type="text"
                dir="rtl"
                value={darijaArabic}
                onChange={(e) => setDarijaArabic(e.target.value)}
                placeholder={ui.arabicPlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#161E29] text-sm font-arabic text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966]"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[#4F4B45] dark:text-[#C8D1DC]">{ui.noteLabel}</span>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={ui.notePlaceholder}
                className="w-full min-h-[44px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#161E29] text-sm font-medium text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966]"
              />
            </label>
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="min-h-[44px] px-4 duo-btn duo-btn-outline text-sm"
            >
              {ui.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={!darijaLatin.trim() || !meaning.trim()}
              className="min-h-[44px] px-5 duo-btn duo-btn-emerald text-sm"
            >
              <Check className="w-4 h-4" />
              {ui.saveBtn}
            </button>
          </div>
        </form>
      )}

      {/* Recherche & filtres */}
      {allLearned.length > 0 && (
        <div className="duo-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[42px] pl-10 pr-8 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] text-sm font-medium text-[#2B2926] dark:text-[#F3F1EC] focus:outline-none focus:border-[#009966] focus:bg-white dark:focus:bg-[#161E29]"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {(
              [
                ['all', ui.filterAll],
                ['custom', ui.filterPersonal],
                ['catalog', ui.filterCatalog],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  playTapSound();
                  setFilterKind(k);
                }}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  filterKind === k
                    ? 'bg-[#009966] text-white'
                    : 'bg-white dark:bg-[#1E2A38] border-2 border-[#E5DDD0] dark:border-[#2B3849] text-[#4F4B45] dark:text-[#C8D1DC] hover:bg-[#FAF6EE] dark:hover:bg-[#253344]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Liste des mots appris */}
      {allLearned.length === 0 ? (
        <div className="duo-card p-8 text-center space-y-4">
          <HderMascot mood="welcome" className="w-24 h-24 mx-auto" alt="Asad" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#2B2926] dark:text-[#F3F1EC]">{ui.emptyTitle}</h2>
            <p className="text-sm text-[#6E6A63] dark:text-[#9BA8B8] max-w-md mx-auto">{ui.emptyDesc}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="min-h-[46px] px-5 duo-btn duo-btn-emerald text-sm"
            >
              <Plus className="w-4 h-4" />
              {ui.addBtn}
            </button>
            <button
              type="button"
              onClick={onOpenNewWords}
              className="min-h-[46px] px-5 duo-btn duo-btn-outline text-sm"
            >
              <BookOpen className="w-4 h-4" />
              {ui.browseWordsBtn}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const ttsTarget = item.darijaArabic || item.darijaLatin;
            return (
              <article
                key={`${item.kind}_${item.id}`}
                className="duo-card bg-[#F6FCF9] dark:bg-[#0D2E22]/40 border-[#B7E6D3] dark:border-[#1E6B4F] p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#006E49] dark:text-[#4AE0A8]">{item.domain}</div>
                      <h3 className="font-display text-2xl font-bold text-[#2B2926] dark:text-[#F3F1EC] break-words">
                        {item.darijaLatin}
                      </h3>
                      {item.darijaArabic && (
                        <div dir="rtl" className="font-arabic text-base text-[#006E49] dark:text-[#4AE0A8]">
                          {item.darijaArabic}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          void playDarijaTts({
                            textArabic: ttsTarget,
                            slow: false,
                            clipKey: `learned_${item.id}_n`,
                          })
                        }
                        aria-label="Play"
                        className="w-10 h-10 rounded-xl duo-btn duo-btn-majorelle"
                      >
                        {tts.status === 'loading' && tts.activeKey === `learned_${item.id}_n` ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void playDarijaTts({
                            textArabic: ttsTarget,
                            slow: true,
                            clipKey: `learned_${item.id}_s`,
                          })
                        }
                        className="min-h-[40px] px-2.5 rounded-xl duo-btn duo-btn-outline text-xs"
                      >
                        {ui.slowBtn}
                      </button>
                    </div>
                  </div>

                  <div className="text-base font-extrabold text-[#1E60D5] dark:text-[#68A2FF]">{item.meaning}</div>
                  {item.note && (
                    <p className="text-xs text-[#4F4B45] dark:text-[#C8D1DC] bg-white/80 dark:bg-[#161E29] rounded-xl px-3 py-2 border border-[#EAE1D3] dark:border-[#2B3849]">
                      {item.note}
                    </p>
                  )}
                </div>

                <div className="flex justify-end pt-1 border-t border-[#D7EFE4] dark:border-[#1E6B4F]">
                  <button
                    type="button"
                    onClick={() =>
                      item.kind === 'custom'
                        ? onRemoveCustomWord(item.id)
                        : onToggleCatalogMastered(item.id)
                    }
                    aria-label={ui.removeAria}
                    className="min-h-[36px] px-3 rounded-xl text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#B03D1C] dark:hover:text-[#FF8D6B] hover:bg-[#FDF0EB] dark:hover:bg-[#361A12] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {ui.removeAria}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
