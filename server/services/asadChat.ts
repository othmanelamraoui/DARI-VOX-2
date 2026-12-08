import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { getAsadPremiumReply } from '../../src/shared/extraContent.ts';
import type { DifficultyTier, SpokenLanguage } from '../../src/shared/learningPath.ts';

export interface AsadChatInput {
  userText: string;
  userMessageNumber: number; // 1..5
  language: SpokenLanguage;
  tier: DifficultyTier;
  history: Array<{ sender: 'user' | 'asad'; text: string }>;
}

export interface AsadChatOutput {
  darijaLatin: string;
  darijaArabic: string;
  translation: string;
  ended: boolean;
  isClosingTea: boolean;
  quickReplies: string[];
}

const CLOSING_TEA_BY_LANG: Record<SpokenLanguage, string> = {
  fr: "C'est l'heure de boire un thé au ne3na3, bslama 3lik !",
  en: "It's time to drink a ne3na3 mint tea, bslama 3lik!",
  es: 'Es hora de tomar un té con ne3na3, ¡bslama 3lik!',
  it: "È l'ora di bere un tè al ne3na3, bslama 3lik!",
  de: 'Es ist Zeit für einen Ne3na3-Minztee, bslama 3lik!',
  nl: 'Het is tijd voor een kop ne3na3-muntthee, bslama 3lik!',
};

const LANG_NAME: Record<SpokenLanguage, string> = {
  fr: 'French',
  en: 'English',
  es: 'Spanish',
  it: 'Italian',
  de: 'German',
  nl: 'Dutch',
};

let sharedAsadAi: GoogleGenAI | null = null;
let sharedAsadKey: string | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return null;
  if (!sharedAsadAi || sharedAsadKey !== key) {
    sharedAsadKey = key;
    sharedAsadAi = new GoogleGenAI({
      apiKey: key,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return sharedAsadAi;
}

const ASAD_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    darijaLatin: {
      type: Type.STRING,
      description: 'Asad reply in natural spoken Moroccan Darija (Latin chat script with 3, 7, 9).',
    },
    darijaArabic: {
      type: Type.STRING,
      description: 'Same Asad reply in natural Moroccan Darija Arabic script for Moroccan TTS.',
    },
    translation: {
      type: Type.STRING,
      description: 'Natural translation of Asad reply in the learner UI language.',
    },
    quickReplies: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '3 short natural Darija reply ideas the learner can tap next.',
    },
  },
  required: ['darijaLatin', 'darijaArabic', 'translation', 'quickReplies'],
};

export async function generateAsadProReply(input: AsadChatInput): Promise<AsadChatOutput> {
  const { userText, userMessageNumber, language, tier, history } = input;
  const isFifth = userMessageNumber >= 5;

  // Au 5e message, Asad conclut TOUJOURS avec le thé au ne3na3 et bslama 3lik !
  if (isFifth) {
    const closingLine = CLOSING_TEA_BY_LANG[language];
    return {
      darijaLatin: `Tbarkellah 3lik ! ${closingLine}`,
      darijaArabic: 'تبارك الله عليك! دابا وقت أتاي بالنعناع، بسلامة عليك!',
      translation: closingLine,
      ended: true,
      isClosingTea: true,
      quickReplies: [],
    };
  }

  const ai = getGeminiClient();
  if (!ai) {
    const fallback = getAsadPremiumReply({
      userMessageNumber,
      userText,
      language,
      tier,
    });
    return {
      darijaLatin: fallback.reply.darijaLatin,
      darijaArabic: fallback.reply.darijaArabic || 'مرحبا بك! تبارك الله عليك.',
      translation: fallback.reply.translation,
      ended: fallback.ended,
      isClosingTea: Boolean(fallback.reply.isClosingTea),
      quickReplies: fallback.quickReplies,
    };
  }

  const historyLines = history
    .slice(-8)
    .map((m) => `${m.sender === 'user' ? 'Learner' : 'Asad'}: ${m.text}`)
    .join('\n');

  const prompt = `You are Asad, a warm, charismatic Atlas Lion wearing a red Moroccan tarbouche and fassi djellaba, chatting in authentic Moroccan Darija with a learner who initiated the conversation!
- Learner UI language: ${LANG_NAME[language]}
- Learner level tier: ${tier}/5 (1=very simple short words, 3=everyday conversation, 5=idiomatic rich Darija)
- This is exchange ${userMessageNumber} of 5. (Keep it warm, natural, 1–2 short sentences max, ending with a natural follow-up question so the learner keeps practicing!)
- Respond DIRECTLY to what the learner just said (even if they wrote in ${LANG_NAME[language]} or mixed Darija).
- NEVER use Modern Standard Arabic (Fusha) — ONLY natural Moroccan Darija.
- Provide 3 short Darija quickReplies ideas the learner could answer next.

Conversation so far:
${historyLines || '(Learner just started the chat)'}
Learner now says: "${userText}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: ASAD_SCHEMA,
      },
    });
    const raw = (response.text || '').trim();
    const parsed = JSON.parse(raw) as Partial<AsadChatOutput>;
    if (!parsed.darijaLatin || !parsed.darijaArabic) {
      throw new Error('Réponse Asad incomplète');
    }
    return {
      darijaLatin: parsed.darijaLatin.trim(),
      darijaArabic: parsed.darijaArabic.trim(),
      translation: (parsed.translation || parsed.darijaLatin).trim(),
      ended: false,
      isClosingTea: false,
      quickReplies: Array.isArray(parsed.quickReplies) ? parsed.quickReplies.slice(0, 3) : [],
    };
  } catch (err) {
    console.warn('[Asad Pro] fallback triggered:', err instanceof Error ? err.message : err);
    const fallback = getAsadPremiumReply({
      userMessageNumber,
      userText,
      language,
      tier,
    });
    return {
      darijaLatin: fallback.reply.darijaLatin,
      darijaArabic: fallback.reply.darijaArabic || 'مرحبا بك! تبارك الله عليك.',
      translation: fallback.reply.translation,
      ended: fallback.ended,
      isClosingTea: Boolean(fallback.reply.isClosingTea),
      quickReplies: fallback.quickReplies,
    };
  }
}
