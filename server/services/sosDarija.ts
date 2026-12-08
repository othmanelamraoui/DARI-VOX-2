import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { SpokenLanguage } from '../../src/shared/learningPath.ts';

export interface SosTranslateInput {
  text?: string;
  audioBase64?: string;
  uiLanguage: SpokenLanguage;
}

export interface SosTranslateResult {
  detectedLanguage: string;
  originalText: string;
  darijaLatin: string;
  darijaArabic: string;
  pronunciationGuide: string;
  contextNote: string;
  usedFallback?: boolean;
}

let sharedSosAi: GoogleGenAI | null = null;
let sharedSosKey: string | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return null;
  if (!sharedSosAi || sharedSosKey !== key) {
    sharedSosKey = key;
    sharedSosAi = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });
  }
  return sharedSosAi;
}

const UI_LANG_NAMES: Record<SpokenLanguage, string> = {
  fr: 'French',
  en: 'English',
  es: 'Spanish',
  it: 'Italian',
  de: 'German',
  nl: 'Dutch',
};

const SOS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedLanguage: {
      type: Type.STRING,
      description: 'Detected source language name (e.g. Français, English, Español, Deutsch, العربية).',
    },
    originalText: {
      type: Type.STRING,
      description: 'The exact user sentence (or faithful transcription if audio was provided).',
    },
    darijaLatin: {
      type: Type.STRING,
      description:
        'Natural, polite everyday Moroccan Darija translation written in Moroccan Latin chat script (using 3, 7, 9, kh, gh where natural).',
    },
    darijaArabic: {
      type: Type.STRING,
      description:
        'Exact same Moroccan Darija translation in clear Moroccan Arabic script (NOT Fusha/MSA), ready for Moroccan TTS pronunciation.',
    },
    pronunciationGuide: {
      type: Type.STRING,
      description:
        'Very short phonetic pronunciation breakdown to help the user say it aloud immediately.',
    },
    contextNote: {
      type: Type.STRING,
      description:
        'One short helpful Moroccan politeness or real-life usage tip in the requested UI language.',
    },
  },
  required: [
    'detectedLanguage',
    'originalText',
    'darijaLatin',
    'darijaArabic',
    'pronunciationGuide',
    'contextNote',
  ],
};

// Filet de secours local si GEMINI_API_KEY est absente ou saturée : couvre les urgences fréquentes
const EMERGENCY_FALLBACK_PHRASES: Array<{
  keywords: string[];
  darijaLatin: string;
  darijaArabic: string;
  pronunciationGuide: string;
  noteFr: string;
}> = [
  {
    keywords: ['pharmacie', 'pharmacy', 'farmacia', 'apotheke', 'apotheek', 'médicament', 'medicine'],
    darijaLatin: '3afak, fin kayna a9rab farmaciya ?',
    darijaArabic: 'عافاك، فين كاينة أقرب فرماسيان؟',
    pronunciationGuide: 'Aa-fak, fin kay-na aq-rab far-ma-syan ?',
    noteFr: 'Commence toujours par « 3afak » (s’il te plaît) pour un accueil chaleureux.',
  },
  {
    keywords: ['hôpital', 'hospital', 'médecin', 'doctor', 'urgence', 'emergency', 'malade', 'sick', 'douleur'],
    darijaLatin: '3afak, bghit tbib wlla sbitar degya !',
    darijaArabic: 'عافاك، بغيت طبيب ولا سبيطار دغيا!',
    pronunciationGuide: 'Aa-fak, bghit t-bib w-la sbi-tar degh-ya !',
    noteFr: '« Sbitar » désigne l’hôpital et « tbib » le médecin partout au Maroc.',
  },
  {
    keywords: ['taxi', 'gare', 'aéroport', 'airport', 'hôtel', 'hotel', 'riad', 'aller', 'go to', 'emmène'],
    darijaLatin: '3afak, bghit nemchi l-had l-blassa. Bch7al ?',
    darijaArabic: 'عافاك، بغيت نمشي لهاد البلاصة. بشحال؟',
    pronunciationGuide: 'Aa-fak, bghit nem-chi l-had l-bla-ssa. Bch-hal ?',
    noteFr: 'En petit taxi en ville, demande toujours « Dir l-compteur 3afak » (mets le compteur).',
  },
  {
    keywords: ['perdu', 'lost', 'perdido', 'chemin', 'direction', 'où est', 'where is', 'donde'],
    darijaLatin: 'Sma7 liya, rani tlebt tri9. Fin jat had l-blassa 3afak ?',
    darijaArabic: 'سمح ليا، راني تلفت الطريق. فين جات هاد البلاصة عافاك؟',
    pronunciationGuide: 'Smah li-ya, ra-ni tleft t-triq. Fin jat had l-bla-ssa aa-fak ?',
    noteFr: '« Sma7 liya » attire poliment l’attention avant de montrer l’adresse.',
  },
  {
    keywords: ['prix', 'combien', 'how much', 'cuanto', 'cher', 'expensive', 'payer', 'pay', 'addition', 'bill'],
    darijaLatin: 'Bch7al hadchi 3afak ? Wash t9der tna9es chi chwiya ?',
    darijaArabic: 'بشحال هادشي عافاك؟ واش تقدر تنقص شي شوية؟',
    pronunciationGuide: 'Bch-hal had-chi aa-fak ? Wach tq-der tnaq-qes chi chwi-ya ?',
    noteFr: 'Au souk, négocier avec le sourire fait partie de la culture !',
  },
  {
    keywords: ['allergie', 'allergy', 'alergia', 'sans', 'without', 'cacahuète', 'gluten', 'viande', 'végétarien'],
    darijaLatin: '3afak, 3andi 7assassiya. Ma tdirch hadchi f l-makla.',
    darijaArabic: 'عافاك، عندي حساسية. ما ديرش هادشي ف الماكلة.',
    pronunciationGuide: 'Aa-fak, aan-di ha-ssa-ssiya. Ma dirch had-chi f l-mak-la.',
    noteFr: '« 7assassiya » signifie allergie — très bien compris dans les restaurants et pharmacies.',
  },
  {
    keywords: ['eau', 'water', 'agua', 'boire', 'drink', 'faim', 'hungry', 'manger', 'thé', 'café'],
    darijaLatin: '3afak, bghit 9ar3a dial l-ma bared.',
    darijaArabic: 'عافاك، بغيت قرعة ديال الما بارد.',
    pronunciationGuide: 'Aa-fak, bghit qar-aa dyal l-ma ba-red.',
    noteFr: 'Dis « l-ma bared » pour de l’eau fraîche ou « bla gaz » pour de l’eau plate.',
  },
  {
    keywords: ['toilette', 'wc', 'bathroom', 'baño', 'restroom'],
    darijaLatin: 'Sma7 liya, fin kaynin t-twalitat 3afak ?',
    darijaArabic: 'سمح ليا، فين كاينين الطواليطات عافاك؟',
    pronunciationGuide: 'Smah li-ya, fin kay-nin t-twa-li-tat aa-fak ?',
    noteFr: '« T-twalitat » est compris partout au Maroc (cafés, riads, restaurants).',
  },
  {
    keywords: ['aide', 'help', 'ayuda', 'secours', 'police', 'vol', 'problème', 'problem', 'panne'],
    darijaLatin: '3afak 3awenni ! 3andi mochkil w m7taj l-mossa3ada.',
    darijaArabic: 'عافاك عاوني! عندي مشكل ومحتاج المساعدة.',
    pronunciationGuide: 'Aa-fak aa-wen-ni ! Aan-di moch-kil w m-htaj l-mo-ssa-aa-da.',
    noteFr: 'Au Maroc, les gens accourent volontiers quand tu dis « 3afak 3awenni ! ».',
  },
  {
    keywords: ['wifi', 'internet', 'téléphone', 'phone', 'batterie', 'charger', 'chargeur'],
    darijaLatin: '3afak, wash 3andkom l-wifi wlla chi priz bach ncharji tilifon ?',
    darijaArabic: 'عافاك، واش عندكم الويفي ولا شي بريز باش نشارجي التيليفون؟',
    pronunciationGuide: 'Aa-fak, wach aan-dkom l-wifi w-la chi priz bach n-char-ji ti-li-fon ?',
    noteFr: 'Les mots « wifi », « priz » et « ncharji » sont utilisés quotidiennement en darija.',
  },
];

function matchOfflineSosFallback(text: string): SosTranslateResult {
  const lower = text.toLowerCase();
  for (const item of EMERGENCY_FALLBACK_PHRASES) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return {
        detectedLanguage: 'Auto',
        originalText: text,
        darijaLatin: item.darijaLatin,
        darijaArabic: item.darijaArabic,
        pronunciationGuide: item.pronunciationGuide,
        contextNote: item.noteFr,
        usedFallback: true,
      };
    }
  }
  return {
    detectedLanguage: 'Auto',
    originalText: text,
    darijaLatin: 'Sma7 liya 3afak, wash t9der t3awenni ? Ma kanfhmech darija bezzaf.',
    darijaArabic: 'سمح ليا عافاك، واش تقدر تعاونّي؟ ما كنفهمش الدارجة بزاف.',
    pronunciationGuide: 'Smah li-ya aa-fak, wach tq-der t-aa-wen-ni ? Ma kan-fhemch darija bez-zaf.',
    contextNote: 'Phrase passe-partout polie pour demander de l’aide gentiment.',
    usedFallback: true,
  };
}

export async function translateSosToDarija(input: SosTranslateInput): Promise<SosTranslateResult> {
  const ai = getGeminiClient();
  const uiLangName = UI_LANG_NAMES[input.uiLanguage] || 'French';
  const trimmedText = input.text?.trim() || '';

  if (!ai) {
    if (trimmedText) return matchOfflineSosFallback(trimmedText);
    throw new Error('Clé serveur Gemini absente pour la traduction vocale SOS.');
  }

  const prompt = `You are a native Moroccan Darija real-time emergency & everyday interpreter ("SOS Darija").
The user is stuck in a real-life situation and speaks or writes in ANY language (French, English, Spanish, Italian, German, Dutch, Arabic, Portuguese, etc.).
Your job:
1. Understand the user's ${input.audioBase64 ? 'spoken audio (transcribe it faithfully in its original language)' : 'written text'}.
2. Translate it into the most natural, polite, immediately understandable everyday Moroccan Darija (Casablanca/Rabat/Marrakech standard spoken Darija — NEVER Modern Standard Arabic/Fusha, NEVER Egyptian).
3. Provide BOTH:
   - darijaLatin: natural Moroccan Latin chat spelling (3 for ع, 7 for ح, 9 for ق, kh for خ, gh for غ).
   - darijaArabic: exact same sentence in Moroccan Arabic script (natural Moroccan spelling like بغيت، عافاك، فين، شحال، واش) with NO emojis and NO exclamation-mark spam so Moroccan TTS reads it cleanly.
4. Provide a very short pronunciationGuide (easy syllable guide) and a 1-sentence contextNote written in ${uiLangName}.
${trimmedText ? `\nUser sentence to translate:\n"""${trimmedText}"""` : '\nListen carefully to the attached audio recording, transcribe it faithfully into originalText, and translate it directly into Moroccan Darija.'}`;

  const parts: Array<
    { text: string } | { inlineData: { mimeType: string; data: string } }
  > = [];

  if (input.audioBase64) {
    parts.push({
      inlineData: {
        mimeType: 'audio/wav',
        data: input.audioBase64,
      },
    });
  }
  parts.push({ text: prompt });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: SOS_RESPONSE_SCHEMA,
      },
    });

    const raw = (response.text || '').trim();
    if (!raw) {
      throw new Error('Réponse vide du traducteur SOS.');
    }
    const parsed = JSON.parse(raw) as Partial<SosTranslateResult>;
    if (!parsed.darijaLatin || !parsed.darijaArabic) {
      throw new Error('Traduction darija incomplète.');
    }
    return {
      detectedLanguage: (parsed.detectedLanguage || 'Auto').trim(),
      originalText: (parsed.originalText || trimmedText || 'Message vocal').trim(),
      darijaLatin: parsed.darijaLatin.trim(),
      darijaArabic: parsed.darijaArabic.trim(),
      pronunciationGuide: (parsed.pronunciationGuide || parsed.darijaLatin).trim(),
      contextNote: (parsed.contextNote || '').trim(),
      usedFallback: false,
    };
  } catch (err) {
    console.warn('[SOS Darija] Gemini fallback triggered:', err instanceof Error ? err.message : err);
    if (trimmedText) {
      return matchOfflineSosFallback(trimmedText);
    }
    throw new Error(
      'Impossible de comprendre l’audio SOS pour le moment. Réessaie en parlant plus près ou écris ta phrase.'
    );
  }
}
