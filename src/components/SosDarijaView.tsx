import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  Clock,
  Languages,
  LifeBuoy,
  Loader2,
  Maximize2,
  Mic,
  Send,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { VoiceRecorder, playBase64Audio, stopAudioPlayback, unlockAudioPlayback } from '../lib/audio.ts';
import { playDarijaTts, stopDarijaTts, useDarijaTtsState } from '../lib/darijaTts.ts';
import { translateSosLocally } from '../lib/localSosTranslator.ts';
import { SOS_HISTORY_STORAGE_KEY, type NewCustomWordDraft } from '../shared/learnedWords.ts';
import type { LearnerProfile, SpokenLanguage } from '../shared/learningPath.ts';
import type { TtsResult } from '../shared/types.ts';
import { HderMascot } from './MoroccanMotifs.tsx';

interface SosDarijaViewProps {
  profile: LearnerProfile;
  onSaveToLearned: (draft: NewCustomWordDraft) => void;
}

interface SosEntry {
  id: string;
  detectedLanguage: string;
  originalText: string;
  darijaLatin: string;
  darijaArabic: string;
  pronunciationGuide: string;
  contextNote: string;
  createdAt: string;
}

const SOS_UI: Record<
  SpokenLanguage,
  {
    badge: string;
    title: string;
    subtitle: string;
    micStart: string;
    micStop: string;
    micHint: string;
    inputPlaceholder: string;
    translateBtn: string;
    translating: string;
    presetsLabel: string;
    resultLabel: string;
    detectedPrefix: string;
    pronunciationLabel: string;
    listenNormal: string;
    listenSlow: string;
    fullscreenBtn: string;
    saveWordBtn: string;
    savedWordBtn: string;
    historyTitle: string;
    clearHistory: string;
    closeFullscreen: string;
    presets: Array<{ label: string; phrase: string }>;
  }
> = {
  fr: {
    badge: 'AIDE INSTANTANÉE EN CAS DE PANNE',
    title: 'SOS Darija',
    subtitle:
      'Écris ou dis ta phrase au micro dans n’importe quelle langue : Darivox la traduit immédiatement en texte et en audio darija marocaine.',
    micStart: 'Parler dans n’importe quelle langue',
    micStop: 'Arrêter et traduire',
    micHint: 'Appuie sur le micro, parle naturellement puis appuie pour traduire en darija.',
    inputPlaceholder: 'Ex : Excusez-moi, je suis allergique aux arachides / Où est la pharmacie la plus proche ?',
    translateBtn: 'Traduire en Darija',
    translating: 'Traduction en darija + audio…',
    presetsLabel: 'Urgences rapides (1 clic) :',
    resultLabel: 'En darija marocaine',
    detectedPrefix: 'Langue détectée :',
    pronunciationLabel: 'Comment le prononcer :',
    listenNormal: 'Écouter en darija',
    listenSlow: 'Lent',
    fullscreenBtn: 'Montrer en grand',
    saveWordBtn: 'Enregistrer dans Mots appris',
    savedWordBtn: 'Enregistré dans Mots appris',
    historyTitle: 'Dernières phrases SOS sauvegardées',
    clearHistory: 'Effacer',
    closeFullscreen: 'Fermer',
    presets: [
      { label: 'Taxi & compteur', phrase: 'Bonjour, pouvez-vous mettre le compteur et m’emmener à la gare s’il vous plaît ?' },
      { label: 'Pharmacie', phrase: 'Excusez-moi, où se trouve la pharmacie la plus proche ?' },
      { label: 'Allergie', phrase: 'Attention, j’ai une allergie alimentaire, pas d’arachides s’il vous plaît.' },
      { label: 'Perdu', phrase: 'Je suis perdu, pouvez-vous m’indiquer le chemin vers la médina ?' },
      { label: 'Prix / Négocier', phrase: 'Combien coûte ceci ? Pouvez-vous faire un petit prix ?' },
      { label: 'Médecin / Urgence', phrase: 'J’ai besoin d’un médecin ou d’un hôpital rapidement s’il vous plaît.' },
    ],
  },
  en: {
    badge: 'INSTANT REAL-LIFE TRANSLATOR',
    title: 'SOS Darija',
    subtitle:
      'Type or speak in ANY language and get an instant Moroccan Darija text + native audio translation right when you need it.',
    micStart: 'Speak in any language',
    micStop: 'Stop & translate',
    micHint: 'Tap the mic, speak naturally in any language, then tap again to translate.',
    inputPlaceholder: 'e.g. Excuse me, where is the nearest pharmacy? / I have a nut allergy…',
    translateBtn: 'Translate to Darija',
    translating: 'Translating to Darija + audio…',
    presetsLabel: 'Quick SOS phrases (1 tap):',
    resultLabel: 'In Moroccan Darija',
    detectedPrefix: 'Detected language:',
    pronunciationLabel: 'How to say it:',
    listenNormal: 'Play Darija audio',
    listenSlow: 'Slow',
    fullscreenBtn: 'Show full screen',
    saveWordBtn: 'Save to Learned Words',
    savedWordBtn: 'Saved to Learned Words',
    historyTitle: 'Recent saved SOS phrases',
    clearHistory: 'Clear',
    closeFullscreen: 'Close',
    presets: [
      { label: 'Taxi & meter', phrase: 'Hello, can you turn on the meter and take me to the train station please?' },
      { label: 'Pharmacy', phrase: 'Excuse me, where is the closest pharmacy?' },
      { label: 'Allergy', phrase: 'Please note I have a food allergy, no peanuts please.' },
      { label: 'Lost', phrase: 'I am lost, can you show me the way to the medina?' },
      { label: 'Price', phrase: 'How much is this? Can you give me a better price?' },
      { label: 'Doctor / Urgent', phrase: 'I need a doctor or a hospital quickly please.' },
    ],
  },
  es: {
    badge: 'AYUDA INSTANTÁNEA EN CUALQUIER IDIOMA',
    title: 'SOS Dariya',
    subtitle:
      'Escribe o habla en cualquier idioma: tradúcelo al instante a texto y audio en dariya marroquí.',
    micStart: 'Hablar en cualquier idioma',
    micStop: 'Detener y traducir',
    micHint: 'Toca el micrófono, habla normalmente y vuelve a tocar para traducir.',
    inputPlaceholder: 'Ej: Disculpe, ¿dónde está la farmacia más cercana?',
    translateBtn: 'Traducir a Dariya',
    translating: 'Traduciendo a dariya + audio…',
    presetsLabel: 'Urgencias rápidas (1 toque):',
    resultLabel: 'En dariya marroquí',
    detectedPrefix: 'Idioma detectado:',
    pronunciationLabel: 'Pronunciación:',
    listenNormal: 'Escuchar en dariya',
    listenSlow: 'Lento',
    fullscreenBtn: 'Pantalla completa',
    saveWordBtn: 'Guardar en Palabras aprendidas',
    savedWordBtn: 'Guardado',
    historyTitle: 'Últimas frases SOS guardadas',
    clearHistory: 'Borrar',
    closeFullscreen: 'Cerrar',
    presets: [
      { label: 'Taxi', phrase: 'Hola, ¿puede poner el taxímetro y llevarme a la estación por favor?' },
      { label: 'Farmacia', phrase: 'Disculpe, ¿dónde está la farmacia más cercana?' },
      { label: 'Alergia', phrase: 'Tengo alergia alimentaria, sin cacahuetes por favor.' },
      { label: 'Perdido', phrase: 'Estoy perdido, ¿puede indicarme el camino a la medina?' },
      { label: 'Precio', phrase: '¿Cuánto cuesta esto? ¿Puede rebajar un poco?' },
      { label: 'Médico', phrase: 'Necesito un médico o un hospital urgentemente por favor.' },
    ],
  },
  it: {
    badge: 'TRADUTTORE D’EMERGENZA ISTANTANEO',
    title: 'SOS Darija',
    subtitle:
      'Scrivi o parla in qualsiasi lingua: traduci subito in testo e audio in darija marocchino.',
    micStart: 'Parla in qualsiasi lingua',
    micStop: 'Ferma e traduci',
    micHint: 'Tocca il microfono, parla normalmente e tocca di nuovo per tradurre.',
    inputPlaceholder: 'Es: Mi scusi, dov’è la farmacia più vicina?',
    translateBtn: 'Traduci in Darija',
    translating: 'Traduzione in darija + audio…',
    presetsLabel: 'Frasi rapide SOS:',
    resultLabel: 'In darija marocchino',
    detectedPrefix: 'Lingua rilevata:',
    pronunciationLabel: 'Come pronunciarlo:',
    listenNormal: 'Ascolta in darija',
    listenSlow: 'Lento',
    fullscreenBtn: 'Mostra a schermo intero',
    saveWordBtn: 'Salva in Parole imparate',
    savedWordBtn: 'Salvato',
    historyTitle: 'Ultime frasi SOS salvate',
    clearHistory: 'Cancella',
    closeFullscreen: 'Chiudi',
    presets: [
      { label: 'Taxi', phrase: 'Buongiorno, può accendere il tassametro e portarmi in stazione per favore?' },
      { label: 'Farmacia', phrase: 'Mi scusi, dov’è la farmacia più vicina?' },
      { label: 'Allergia', phrase: 'Ho un’allergia alimentare, niente arachidi per favore.' },
      { label: 'Perso', phrase: 'Mi sono perso, può indicarmi la strada per la medina?' },
      { label: 'Prezzo', phrase: 'Quanto costa questo? Può fare un piccolo sconto?' },
      { label: 'Medico', phrase: 'Ho bisogno di un medico o di un ospedale subito per favore.' },
    ],
  },
  de: {
    badge: 'SOFORT-ÜBERSETZER FÜR NOTFÄLLE',
    title: 'SOS Darija',
    subtitle:
      'Schreib oder sprich in jeder beliebigen Sprache – sofortige Übersetzung als marokkanisches Darija in Text & Audio.',
    micStart: 'In jeder Sprache sprechen',
    micStop: 'Stoppen & übersetzen',
    micHint: 'Tippe auf das Mikrofon, sprich klar und tippe erneut zum Übersetzen.',
    inputPlaceholder: 'z. B. Entschuldigung, wo ist die nächste Apotheke?',
    translateBtn: 'Auf Darija übersetzen',
    translating: 'Übersetze auf Darija + Audio…',
    presetsLabel: 'Schnelle SOS-Sätze:',
    resultLabel: 'Auf marokkanischem Darija',
    detectedPrefix: 'Erkannte Sprache:',
    pronunciationLabel: 'Aussprache:',
    listenNormal: 'Auf Darija anhören',
    listenSlow: 'Langsam',
    fullscreenBtn: 'Groß anzeigen',
    saveWordBtn: 'In Gelernte Wörter speichern',
    savedWordBtn: 'Gespeichert',
    historyTitle: 'Zuletzt gespeicherte SOS-Sätze',
    clearHistory: 'Löschen',
    closeFullscreen: 'Schließen',
    presets: [
      { label: 'Taxi', phrase: 'Hallo, können Sie das Taxameter einschalten und mich zum Bahnhof bringen?' },
      { label: 'Apotheke', phrase: 'Entschuldigung, wo ist die nächste Apotheke?' },
      { label: 'Allergie', phrase: 'Ich habe eine Lebensmittelallergie, bitte keine Erdnüsse.' },
      { label: 'Verlaufen', phrase: 'Ich habe mich verlaufen, wie komme ich zur Medina?' },
      { label: 'Preis', phrase: 'Wie viel kostet das? Können Sie einen guten Preis machen?' },
      { label: 'Arzt', phrase: 'Ich brauche bitte schnell einen Arzt oder ein Krankenhaus.' },
    ],
  },
  nl: {
    badge: 'DIRECTE HULP IN ELKE TAAL',
    title: 'SOS Darija',
    subtitle:
      'Typ of spreek in elke taal en krijg direct een Marokkaans Darija-tekst en gesproken audio.',
    micStart: 'Spreek in elke taal',
    micStop: 'Stoppen & vertalen',
    micHint: 'Tik op de microfoon, spreek duidelijk en tik opnieuw om te vertalen.',
    inputPlaceholder: 'Bijv: Pardon, waar is de dichtstbijzijnde apotheek?',
    translateBtn: 'Vertaal naar Darija',
    translating: 'Vertalen naar Darija + audio…',
    presetsLabel: 'Snelle SOS-zinnen:',
    resultLabel: 'In Marokkaans Darija',
    detectedPrefix: 'Gedetecteerde taal:',
    pronunciationLabel: 'Uitspraak:',
    listenNormal: 'Beluister in Darija',
    listenSlow: 'Langzaam',
    fullscreenBtn: 'Volledig scherm',
    saveWordBtn: 'Opslaan in Geleerde woorden',
    savedWordBtn: 'Opgeslagen',
    historyTitle: 'Recente SOS-zinnen',
    clearHistory: 'Wissen',
    closeFullscreen: 'Sluiten',
    presets: [
      { label: 'Taxi', phrase: 'Hallo, kunt u de meter aanzetten en mij naar het station brengen alstublieft?' },
      { label: 'Apotheek', phrase: 'Pardon, waar is de dichtstbijzijnde apotheek?' },
      { label: 'Allergie', phrase: 'Ik heb een voedselallergie, geen pinda’s alstublieft.' },
      { label: 'Verdwaald', phrase: 'Ik ben verdwaald, kunt u mij de weg naar de medina wijzen?' },
      { label: 'Prijs', phrase: 'Hoeveel kost dit? Kunt u een betere prijs geven?' },
      { label: 'Dokter', phrase: 'Ik heb snel een dokter of ziekenhuis nodig alstublieft.' },
    ],
  },
};

function loadSosHistory(): SosEntry[] {
  try {
    const raw = localStorage.getItem(SOS_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
  } catch {
    return [];
  }
}

export function SosDarijaView({ profile, onSaveToLearned }: SosDarijaViewProps) {
  const lang = profile.language;
  const ui = SOS_UI[lang];

  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SosEntry | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [fullscreenCard, setFullscreenCard] = useState(false);
  const [history, setHistory] = useState<SosEntry[]>(() => loadSosHistory());

  const recorderRef = useRef<VoiceRecorder | null>(null);
  const tts = useDarijaTtsState();

  useEffect(() => {
    try {
      localStorage.setItem(SOS_HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 12)));
    } catch {
      // Ignore
    }
  }, [history]);

  useEffect(() => {
    return () => {
      recorderRef.current?.cancel();
      stopDarijaTts();
      stopAudioPlayback();
    };
  }, []);

  async function runTranslate(payload: { text?: string; audioBase64?: string }) {
    unlockAudioPlayback();
    setLoading(true);
    setError(null);
    stopDarijaTts();

    try {
      let translation: Omit<SosEntry, 'id' | 'createdAt'> | null = null;
      let audio: TtsResult | null = null;

      try {
        const res = await fetch('/api/sos/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            uiLanguage: lang,
            includeAudio: true,
          }),
        });
        const isJson = res.headers.get('content-type')?.includes('application/json');
        if (res.ok && isJson) {
          const data = (await res.json()) as {
            translation?: Omit<SosEntry, 'id' | 'createdAt'>;
            audio?: TtsResult | null;
          };
          if (data.translation) {
            translation = data.translation;
            audio = data.audio ?? null;
          }
        }
      } catch {
        // Repli local automatique si déployé en site statique sans backend
      }

      if (!translation) {
        if (payload.text && payload.text.trim()) {
          translation = translateSosLocally(payload.text, lang);
        } else {
          throw new Error(
            'Écris ta phrase ci-dessous ou clique sur un bouton d’urgence pour obtenir sa traduction darija.'
          );
        }
      }

      const entry: SosEntry = {
        ...translation,
        id: `sos_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setResult(entry);
      setHistory((prev) => [entry, ...prev.filter((h) => h.darijaLatin !== entry.darijaLatin)].slice(0, 12));

      if (audio?.audioBase64) {
        void playBase64Audio(audio.audioBase64, audio.mimeType || 'audio/mpeg').catch(() => {
          // Fallback via bouton lecture
        });
      } else if (entry.darijaArabic) {
        void playDarijaTts({
          textArabic: entry.darijaArabic,
          slow: false,
          clipKey: `sos_${entry.id}`,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de traduction SOS.');
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleRecording() {
    if (loading) return;
    if (isRecording) {
      setIsRecording(false);
      try {
        const rec = recorderRef.current;
        if (!rec) return;
        const wav = await rec.stop();
        await runTranslate({ audioBase64: wav.wavBase64 });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Impossible de lire ton enregistrement.');
      }
      return;
    }

    setError(null);
    stopDarijaTts();
    const rec = new VoiceRecorder();
    recorderRef.current = rec;
    setElapsedSec(0);
    try {
      await rec.start({
        maxSeconds: 18,
        onTick: (sec) => setElapsedSec(sec),
        onAutoStop: () => {
          void handleToggleRecording();
        },
      });
      setIsRecording(true);
    } catch (err) {
      setIsRecording(false);
      setError(err instanceof Error ? err.message : 'Micro indisponible.');
    }
  }

  function handleSaveEntry(entry: SosEntry) {
    onSaveToLearned({
      darijaLatin: entry.darijaLatin,
      darijaArabic: entry.darijaArabic,
      meaning: entry.originalText,
      note: entry.pronunciationGuide,
      source: 'sos',
    });
    setSavedIds((prev) => (prev.includes(entry.id) ? prev : [...prev, entry.id]));
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Bannière SOS Darija */}
      <div className="rounded-3xl bg-[#E05A33] border-b-[5px] border-[#B03D1C] p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center gap-5 moroccan-zellige-bg">
        <HderMascot mood="encourage" className="w-24 h-24 shrink-0" alt="Asad SOS" />
        <div className="flex-1 text-center sm:text-left space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-white/90">
            <LifeBuoy className="w-4 h-4" />
            <span>{ui.badge}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{ui.title}</h1>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed">{ui.subtitle}</p>
        </div>
      </div>

      {/* Zone micro + texte */}
      <div className="duo-card p-5 sm:p-6 space-y-5">
        {/* Gros bouton micro universel */}
        <div className="flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            disabled={loading}
            onClick={() => void handleToggleRecording()}
            className={`w-full sm:w-auto min-w-[260px] min-h-[60px] px-6 rounded-2xl duo-btn text-base ${
              isRecording ? 'duo-btn-saffron animate-pulse' : 'duo-btn-terracotta'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="w-5 h-5 fill-current" />
                <span>
                  {ui.micStop} ({elapsedSec}s)
                </span>
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                <span>{ui.micStart}</span>
              </>
            )}
          </button>
          <p className="text-xs font-semibold text-[#6E6A63] dark:text-[#9BA8B8]">{ui.micHint}</p>
        </div>

        {/* Saisie texte multi-langues */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!inputText.trim() || loading) return;
            void runTranslate({ text: inputText.trim() });
          }}
          className="space-y-3"
        >
          <textarea
            rows={3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={ui.inputPlaceholder}
            className="w-full rounded-2xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] px-4 py-3 text-base font-semibold text-[#2B2926] dark:text-[#F3F1EC] placeholder:text-[#8A837A] dark:placeholder:text-[#7E8C9C] focus:outline-none focus:border-[#009966] focus:bg-white dark:focus:bg-[#161E29] resize-none"
          />
          <button
            type="submit"
            disabled={loading || !inputText.trim()}
            className="w-full min-h-[52px] duo-btn duo-btn-emerald text-base"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{ui.translating}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{ui.translateBtn}</span>
              </>
            )}
          </button>
        </form>

        {/* Raccourcis d'urgence 1-clic */}
        <div className="space-y-2 pt-2 border-t border-[#EAE1D3] dark:border-[#2B3849]">
          <div className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8]">{ui.presetsLabel}</div>
          <div className="flex flex-wrap gap-2">
            {ui.presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                disabled={loading}
                onClick={() => {
                  setInputText(preset.phrase);
                  void runTranslate({ text: preset.phrase });
                }}
                className="min-h-[38px] px-3.5 rounded-xl border-2 border-[#E5DDD0] dark:border-[#2B3849] bg-white dark:bg-[#1E2A38] hover:bg-[#FAF6EE] dark:hover:bg-[#253344] text-xs font-bold text-[#2B2926] dark:text-[#F3F1EC] cursor-pointer transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(error || tts.error) && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#E05A33] bg-[#FDF0EB] dark:bg-[#361A12] px-4 py-3 text-sm font-bold text-[#B03D1C] dark:text-[#FF8D6B] flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error || tts.error}
          </span>
          <button
            type="button"
            onClick={() => {
              setError(null);
              tts.clearError();
            }}
            className="text-xs underline shrink-0 cursor-pointer"
          >
            OK
          </button>
        </div>
      )}

      {/* Carte résultat SOS immédiat */}
      {result && (
        <section className="duo-card border-[#009966] bg-[#F6FCF9] dark:bg-[#0D2E22]/50 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006E49] dark:text-[#4AE0A8]">
              <Languages className="w-4 h-4" />
              {ui.detectedPrefix} {result.detectedLanguage}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenCard(true)}
              className="min-h-[38px] px-3 rounded-xl border-2 border-[#B7E6D3] dark:border-[#1E6B4F] bg-white dark:bg-[#161E29] text-xs font-bold text-[#006E49] dark:text-[#4AE0A8] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#EBF8F2] dark:hover:bg-[#0D2E22]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              {ui.fullscreenBtn}
            </button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#161E29] border border-[#EAE1D3] dark:border-[#2B3849] px-4 py-3 text-sm font-semibold text-[#4F4B45] dark:text-[#C8D1DC]">
            « {result.originalText} »
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wide text-[#006E49] dark:text-[#4AE0A8]">
              {ui.resultLabel}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#2B2926] dark:text-[#F3F1EC] leading-snug">
              {result.darijaLatin}
            </div>
            <div dir="rtl" className="font-arabic text-xl sm:text-2xl text-[#006E49] dark:text-[#4AE0A8] pt-1">
              {result.darijaArabic}
            </div>
          </div>

          {result.pronunciationGuide && (
            <div className="rounded-xl bg-[#FFF6DF] dark:bg-[#33270A] border border-[#F2A900]/60 px-3.5 py-2.5 text-sm">
              <span className="font-bold text-[#9A6700] dark:text-[#F2A900]">{ui.pronunciationLabel} </span>
              <span className="font-semibold text-[#2B2926] dark:text-[#F3F1EC]">{result.pronunciationGuide}</span>
            </div>
          )}

          {result.contextNote && (
            <p className="text-xs sm:text-sm text-[#4F4B45] dark:text-[#C8D1DC] leading-relaxed">{result.contextNote}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() =>
                void playDarijaTts({
                  textArabic: result.darijaArabic || result.darijaLatin,
                  slow: false,
                  clipKey: `sos_res_${result.id}_normal`,
                })
              }
              className="min-h-[48px] duo-btn duo-btn-majorelle text-sm"
            >
              {tts.status === 'loading' && tts.activeKey === `sos_res_${result.id}_normal` ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              {ui.listenNormal}
            </button>

            <button
              type="button"
              onClick={() =>
                void playDarijaTts({
                  textArabic: result.darijaArabic || result.darijaLatin,
                  slow: true,
                  clipKey: `sos_res_${result.id}_slow`,
                })
              }
              className="min-h-[48px] duo-btn duo-btn-outline text-sm"
            >
              {tts.status === 'loading' && tts.activeKey === `sos_res_${result.id}_slow` ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              {ui.listenSlow}
            </button>

            <button
              type="button"
              onClick={() => handleSaveEntry(result)}
              className={`min-h-[48px] duo-btn text-sm ${
                savedIds.includes(result.id) ? 'duo-btn-emerald' : 'duo-btn-saffron'
              }`}
            >
              {savedIds.includes(result.id) ? (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  <span>{ui.savedWordBtn}</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  <span>{ui.saveWordBtn}</span>
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {/* Historique rapide SOS */}
      {history.length > 0 && (
        <section className="duo-card p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#6E6A63] dark:text-[#9BA8B8]" />
              {ui.historyTitle}
            </h2>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs font-bold text-[#6E6A63] dark:text-[#9BA8B8] hover:text-[#B03D1C] dark:hover:text-[#FF8D6B] inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {ui.clearHistory}
            </button>
          </div>
          <div className="space-y-2">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border-2 border-[#EAE1D3] dark:border-[#2B3849] bg-[#FAF6EE] dark:bg-[#1E2A38] p-3.5 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => setResult(item)}
                  className="min-w-0 flex-1 text-left cursor-pointer"
                >
                  <div className="font-display text-base font-bold text-[#2B2926] dark:text-[#F3F1EC] truncate">
                    {item.darijaLatin}
                  </div>
                  <div className="text-xs text-[#6E6A63] dark:text-[#9BA8B8] truncate">{item.originalText}</div>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void playDarijaTts({
                        textArabic: item.darijaArabic || item.darijaLatin,
                        slow: false,
                        clipKey: `sos_hist_${item.id}`,
                      })
                    }
                    aria-label={ui.listenNormal}
                    className="w-10 h-10 rounded-xl duo-btn duo-btn-majorelle"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveEntry(item)}
                    aria-label={ui.saveWordBtn}
                    className={`w-10 h-10 rounded-xl duo-btn ${
                      savedIds.includes(item.id) ? 'duo-btn-emerald' : 'duo-btn-outline'
                    }`}
                  >
                    {savedIds.includes(item.id) ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <BookmarkPlus className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Modale grand écran pour montrer la phrase à un interlocuteur au Maroc */}
      {fullscreenCard && result && (
        <div className="fixed inset-0 z-50 bg-[#006E49] text-white p-6 flex flex-col justify-between">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setFullscreenCard(false)}
              className="min-h-[46px] px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
              {ui.closeFullscreen}
            </button>
          </div>
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div dir="rtl" className="font-arabic text-4xl sm:text-5xl font-bold leading-relaxed">
              {result.darijaArabic}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#FFF6DF]">
              {result.darijaLatin}
            </div>
            <div className="text-base text-white/80">« {result.originalText} »</div>
          </div>
          <div className="flex justify-center pb-4">
            <button
              type="button"
              onClick={() =>
                void playDarijaTts({
                  textArabic: result.darijaArabic || result.darijaLatin,
                  slow: false,
                  clipKey: `sos_fs_${result.id}`,
                })
              }
              className="min-h-[56px] px-8 duo-btn duo-btn-saffron text-lg"
            >
              <Volume2 className="w-6 h-6" />
              {ui.listenNormal}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
