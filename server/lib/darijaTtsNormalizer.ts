/**
 * Préparation phonétique marocaine authentique — Version 2 (`tts-v2`) restaurée à l'identique
 * pour les voix neuronales natives `ar-MA-JamalNeural` et `ar-MA-MounaNeural`.
 *
 * Équilibre exact de la v2 qui donne la meilleure prononciation darija :
 * - Remplace les formes fusha évidentes (MSA -> darija naturelle).
 * - Ajoute uniquement la vocalisation chirurgicale marocaine sur les mots clés qui dérapent
 *   en arabe standard (بْغيتْ, شُكْرانْ, مَرْحْبا, لاباسْ, عْليكْ, بْزّافْ, شْويّة, سْمَحْ, ليّا,
 *   شْنو, عَنْدي, عافاكْ, بْسْلامة, كُلْشي, تْوَحّشْتَكْ, واخّا, مَزْيانْ, شْحالْ, عْلاشْ).
 * - Ne sur-vocalise PAS les autres mots (السلام, الكورة, الحمد لله, قول, كيعجبك, كيسلمو restent
 *   naturels) et ne remplace PAS ق/ك par گ persan.
 */

const MSA_TO_DARIJA_LEXICAL_REPLACEMENTS: Array<[RegExp, string]> = [
  [/(^|[\s،؟.])كيف حالك(?=$|[\s،؟.])/g, '$1كيداير'],
  [/(^|[\s،؟.])لا بأس(?=$|[\s،؟.])/g, '$1لاباس'],
  [/(^|[\s،؟.])شكراً جزيلاً(?=$|[\s،؟.])/g, '$1شكرا بزاف'],
  [/(^|[\s،؟.])شكرا جزيلا(?=$|[\s،؟.])/g, '$1شكرا بزاف'],
  [/(^|[\s،؟.])إلى اللقاء(?=$|[\s،؟.])/g, '$1بسلامة'],
  [/(^|[\s،؟.])مع السلامة(?=$|[\s،؟.])/g, '$1بسلامة'],
  [/(^|[\s،؟.])من فضلك(?=$|[\s،؟.])/g, '$1عافاك'],
  [/(^|[\s،؟.])لو سمحت(?=$|[\s،؟.])/g, '$1عافاك'],
  [/(^|[\s،؟.])كم الثمن(?=$|[\s،؟.])/g, '$1شحال الثمن'],
  [/(^|[\s،؟.])لا أعرف(?=$|[\s،؟.])/g, '$1ماعرفتش'],
  [/(^|[\s،؟.])ما اسمك(?=$|[\s،؟.])/g, '$1شنو سميتك'],
  [/(^|[\s،؟.])حسنا(?=$|[\s،؟.])/g, '$1واخا'],
  [/(^|[\s،؟.])قليلا(?=$|[\s،؟.])/g, '$1شوية'],
  [/(^|[\s،؟.])هذا(?=$|[\s،؟.])/g, '$1هادا'],
  [/(^|[\s،؟.])هذه(?=$|[\s،؟.])/g, '$1هادي'],
  [/(^|[\s،؟.])هؤلاء(?=$|[\s،؟.])/g, '$1هادو'],
  [/(^|[\s،؟.])جدا(?=$|[\s،؟.])/g, '$1بزاف'],
  [/(^|[\s،؟.])كثيرا(?=$|[\s،؟.])/g, '$1بزاف'],
  [/(^|[\s،؟.])كثير(?=$|[\s،؟.])/g, '$1بزاف'],
  [/(^|[\s،؟.])الآن(?=$|[\s،؟.])/g, '$1دابا'],
  [/(^|[\s،؟.])لماذا(?=$|[\s،؟.])/g, '$1علاش'],
  [/(^|[\s،؟.])أين(?=$|[\s،؟.])/g, '$1فين'],
  [/(^|[\s،؟.])متى(?=$|[\s،؟.])/g, '$1فوقاش'],
  [/(^|[\s،؟.])ماذا(?=$|[\s،؟.])/g, '$1شنو'],
  [/(^|[\s،؟.])أريد(?=$|[\s،؟.])/g, '$1بغيت'],
  [/(^|[\s،؟.])ليس(?=$|[\s،؟.])/g, '$1ماشي'],
  [/(^|[\s،؟.])جيد(?=$|[\s،؟.])/g, '$1مزيان'],
  [/(^|[\s،؟.])جميل(?=$|[\s،؟.])/g, '$1زوين'],
];

/**
 * Vocalisation légère et chirurgicale de la v2 (`tts-v2`) :
 * uniquement les mots clés marocains pour guider `ar-MA-JamalNeural` / `ar-MA-MounaNeural`
 * sans jamais hacher les phrases naturelles.
 */
const DARIJA_V2_SURGICAL_VOCALIZATIONS: Array<[RegExp, string]> = [
  [/(^|[\s،؟.])مرحبا(?=$|[\s،؟.])/g, '$1مَرْحْبا'],
  [/(^|[\s،؟.])لاباس(?=$|[\s،؟.])/g, '$1لاباسْ'],
  [/(^|[\s،؟.])عليك(?=$|[\s،؟.])/g, '$1عْليكْ'],
  [/(^|[\s،؟.])شكرا(?=$|[\s،؟.])/g, '$1شُكْرانْ'],
  [/(^|[\s،؟.])بغيت(?=$|[\s،؟.])/g, '$1بْغيتْ'],
  [/(^|[\s،؟.])بزاف(?=$|[\s،؟.])/g, '$1بْزّافْ'],
  [/(^|[\s،؟.])شوية(?=$|[\s،؟.])/g, '$1شْويّة'],
  [/(^|[\s،؟.])سمح(?=$|[\s،؟.])/g, '$1سْمَحْ'],
  [/(^|[\s،؟.])ليا(?=$|[\s،؟.])/g, '$1ليّا'],
  [/(^|[\s،؟.])شنو(?=$|[\s،؟.])/g, '$1شْنو'],
  [/(^|[\s،؟.])عندي(?=$|[\s،؟.])/g, '$1عَنْدي'],
  [/(^|[\s،؟.])عافاك(?=$|[\s،؟.])/g, '$1عافاكْ'],
  [/(^|[\s،؟.])بسلامة(?=$|[\s،؟.])/g, '$1بْسْلامة'],
  [/(^|[\s،؟.])كلشي(?=$|[\s،؟.])/g, '$1كُلْشي'],
  [/(^|[\s،؟.])توحشتك(?=$|[\s،؟.])/g, '$1تْوَحّشْتَكْ'],
  [/(^|[\s،؟.])واخا(?=$|[\s،؟.])/g, '$1واخّا'],
  [/(^|[\s،؟.])مزيان(?=$|[\s،؟.])/g, '$1مَزْيانْ'],
  [/(^|[\s،؟.])شحال(?=$|[\s،؟.])/g, '$1شْحالْ'],
  [/(^|[\s،؟.])علاش(?=$|[\s،؟.])/g, '$1عْلاشْ'],
];

/**
 * Contexte dialectal marocain silencieux (`previous_text`) si ElevenLabs est sollicité manuellement.
 */
export const ELEVENLABS_DARIJA_CONTEXT_ANCHOR =
  'السلام خويا، كيداير لاباس عليك؟ كلشي مزيان، دابا غادي نهضرو بالدارجة المغربية الطبيعية.';

/**
 * Prépare un texte darija marocain selon la v2 (`tts-v2`) :
 * arabe marocain naturel + vocalisation chirurgicale sur les mots clés, sans گ persan ni sur-diacritisation.
 */
export function prepareDarijaForTts(rawText: string): string {
  let cleaned = rawText
    // Retirer emojis et pictogrammes
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    // Retirer guillemets/crochets/symboles parasites
    .replace(/[«»"“”()[\]{}*_~`]/g, ' ')
    // Retirer uniquement les tanwins fusha (ً ٌ ٍ) et dagger alif
    .replace(/[\u064B-\u064D\u0670]/g, '')
    // Remplacer slash (ex: "تيران / ستاد") par une virgule arabe naturelle
    .replace(/\s*\/\s*/g, '، ')
    // Remplacer tirets cadratins et points de suspension par une pause douce
    .replace(/[—–]+/g, '، ')
    .replace(/\.{2,}|…/g, ' ')
    // Convertir le point d'interrogation ASCII en point d'interrogation arabe
    .replace(/\?/g, '؟')
    // Retirer les points d'exclamation pour éviter toute lecture littérale
    .replace(/!+/g, '.')
    // Normaliser la ponctuation arabe et les espaces
    .replace(/\s*,\s*/g, '، ')
    .replace(/\s*،\s*/g, '، ')
    .replace(/\s*؟\s*/g, '؟ ')
    .replace(/\s*\.\s*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();

  // Retirer une ponctuation solitaire en début de chaîne
  cleaned = cleaned.replace(/^[،.!؟\s]+/, '').trim();

  // 1) Remplacer les formes d'arabe standard (MSA) par leurs vrais équivalents darija
  for (const [pattern, replacement] of MSA_TO_DARIJA_LEXICAL_REPLACEMENTS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  // 2) Appliquer la vocalisation légère v2 sur les mots clés marocains
  for (const [pattern, replacement] of DARIJA_V2_SURGICAL_VOCALIZATIONS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  return cleaned.trim();
}

/**
 * Prépare un texte darija marocain calibré pour Gemini TTS (sans diacritiques).
 */
export function prepareDarijaForGeminiTts(rawText: string): string {
  return prepareDarijaForTts(rawText)
    .replace(/[\u064E-\u0652]/g, '')
    .replace(/گ/g, 'ك')
    .trim();
}

/**
 * Consigne de direction vocale (`speechMetadata.style`) si Gemini TTS est sollicité.
 */
export function buildGeminiDarijaStyleInstruction(options: {
  gender: 'male' | 'female';
  slow: boolean;
}): string {
  const persona =
    options.gender === 'female'
      ? 'Warm, friendly native Moroccan woman from Rabat and Casablanca (Salma) speaking authentic everyday Moroccan Darija (ar-MA / Maghrebi Moroccan Arabic).'
      : 'Warm, friendly native Moroccan man from Casablanca (Asad) speaking authentic everyday Moroccan Darija (ar-MA / Maghrebi Moroccan Arabic).';

  const pace = options.slow
    ? 'Speak slowly and clearly syllable by syllable for a beginner learner, while strictly keeping the natural Moroccan Darija accent (do NOT switch to Modern Standard Arabic when slowing down).'
    : 'Speak at a relaxed, natural everyday Moroccan street and café conversational pace with warm melodic Moroccan intonation.';

  return [
    persona,
    'Strict Moroccan Darija phonology: natural Moroccan consonant clusters and short-vowel elision (e.g. mzyan, bzaf, bghit, kidayr, wakha, bslama, 3afak), soft Moroccan jeem (ج), authentic Moroccan pharyngeal ع/ح/خ/غ/ق, and colloquial Moroccan rhythm.',
    'NEVER pronounce Modern Standard Arabic (Fusha), NEVER add grammatical case endings or tanwin, NEVER sound like a formal newsreader, and NEVER use Egyptian, Levantine, or Gulf Arabic pronunciation.',
    pace,
  ].join(' ');
}

/**
 * Prépare un texte darija marocain calibré pour ElevenLabs si sollicité manuellement.
 */
export function prepareDarijaForElevenLabs(rawText: string): string {
  const base = prepareDarijaForGeminiTts(rawText);
  if (!base) return '';
  return /[؟.!]$/.test(base) ? base : `${base}.`;
}

/**
 * Vérifie que le texte contient bien des caractères arabes (et pas uniquement de la ponctuation ou du latin SMS).
 */
export function hasArabicScript(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}
