/**
 * Moteur phonétique Darija Marocaine Authentique (v11 — Anti-Fusha).
 *
 * Problème résolu : les voix neuronales `ar-MA` (utilisées en base pour le clonage vocal
 * OpenVoice v2 d'Othmane) appliquent par défaut un diacritiseur d'arabe classique (Fusha)
 * qui ajoute des terminaisons grammaticales (-un, -in, -an, -u) et fait sauter les consonnes
 * lorsqu'un sukun (ْ) est placé sur la première lettre d'un mot.
 *
 * Règles validées à l'écoute :
 * 1) Remplacement lexical strict Fusha -> Darija marocaine courante.
 * 2) Lexique phonétique marocain SANS aucun sukun en début de mot (attaque légère ِ / َ)
 *    + voyelles marocaines explicites + arrêt consonantique final (ْ) ou finale ouverte (َا).
 * 3) Règle automatique anti-Fusha sur TOUS les autres mots du dictionnaire (1 832+ entrées) :
 *    - ta marbuta finale (ة) -> finale ouverte marocaine (َا) (jamais -atun / -atin),
 *    - consonne finale nue -> sukun final (ْ) (bloque 100 % des terminaisons Fusha).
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
  [/(^|[\s،؟.])نعم(?=$|[\s،؟.])/g, '$1آه'],
  // Particule marocaine isolée "د" (de) -> "ديال" pour éviter la lecture Fusha "din"
  [/(^|[\s،؟.])د(?=$|[\s،؟.])/g, '$1ديال'],
];

const MULTI_WORD_DARIJA_PHONETICS: Array<[RegExp, string]> = [
  [/(^|[\s،؟.])السلام عليكم(?=$|[\s،؟.])/g, '$1السَّلَامْ عِلِيكُمْ'],
  [/(^|[\s،؟.])وعليكم السلام(?=$|[\s،؟.])/g, '$1وَعِلِيكُمْ السَّلَامْ'],
  [/(^|[\s،؟.])صباح الخير(?=$|[\s،؟.])/g, '$1صِبَاحْ الْخِيرْ'],
  [/(^|[\s،؟.])مساء الخير(?=$|[\s،؟.])/g, '$1مِسَاءْ الْخِيرْ'],
  [/(^|[\s،؟.])إن شاء الله(?=$|[\s،؟.])/g, '$1إِنْ شَاءْ اللَّاهْ'],
  [/(^|[\s،؟.])ان شاء الله(?=$|[\s،؟.])/g, '$1إِنْ شَاءْ اللَّاهْ'],
  [/(^|[\s،؟.])تبارك الله(?=$|[\s،؟.])/g, '$1تِبَارَكْ اللَّاهْ'],
  [/(^|[\s،؟.])الحمد لله(?=$|[\s،؟.])/g, '$1الْحَمْدُ لِلَّاهْ'],
  [/(^|[\s،؟.])كي داير(?=$|[\s،؟.])/g, '$1كِيدَايْرْ'],
  [/(^|[\s،؟.])كيف داير(?=$|[\s،؟.])/g, '$1كِيدَايْرْ'],
  [/(^|[\s،؟.])كي دايرة(?=$|[\s،؟.])/g, '$1كِيدَايْرَا'],
  [/(^|[\s،؟.])سمح ليا(?=$|[\s،؟.])/g, '$1سِمَحْ لِيَّا'],
  [/(^|[\s،؟.])سمحي ليا(?=$|[\s،؟.])/g, '$1سِمَحِي لِيَّا'],
  [/(^|[\s،؟.])الله يعطيك الصحة(?=$|[\s،؟.])/g, '$1اللَّاهْ يِعْطِيكْ الصَّحَّا'],
  [/(^|[\s،؟.])الله يحفظك(?=$|[\s،؟.])/g, '$1اللَّاهْ يِحْفَظَكْ'],
  [/(^|[\s،؟.])بارك الله فيك(?=$|[\s،؟.])/g, '$1بَارَكْ اللَّاهُ فِيكْ'],
];

/**
 * Dictionnaire phonétique darija marocaine (mot normalisé sans diacritiques -> forme phonétique
 * sans sukun initial et avec finale marocaine bloquée contre la Fusha).
 */
const DARIJA_WORD_PHONETICS: Record<string, string> = {
  // Salutations & politesse
  السلام: 'السَّلَامْ',
  سلام: 'سَلَامْ',
  مرحبا: 'مَرْحْبَا',
  بيك: 'بِيكْ',
  بيكم: 'بِيكُمْ',
  لاباس: 'لَابَاسْ',
  عليك: 'عِلِيكْ',
  عليكم: 'عِلِيكُمْ',
  كيداير: 'كِيدَايْرْ',
  كيدايرة: 'كِيدَايْرَا',
  كيدايرين: 'كِيدَايْرِينْ',
  عافاك: 'عَافَاكْ',
  عافاكم: 'عَافَاكُمْ',
  شكرا: 'شُكْرَانْ',
  بسلامة: 'بِسْلَامَا',
  بالسلامة: 'بِسْلَامَا',
  سمح: 'سِمَحْ',
  ليا: 'لِيَّا',
  بصحة: 'بِالصَّحَّا',
  بالصحة: 'بِالصَّحَّا',
  بخير: 'بِخِيرْ',
  الله: 'اللَّاهْ',
  انشاءالله: 'إِنْ شَاءْ اللَّاهْ',
  // Mots-outils & expressions darija clés
  بغيت: 'بِغِيتْ',
  بغيتي: 'بِغِيتِي',
  بغا: 'بِغَا',
  بغات: 'بِغَاتْ',
  بغينا: 'بِغِينَا',
  بغيتو: 'بِغِيتُو',
  مابغيتش: 'مَابْغِيتْشْ',
  بزاف: 'بِزَّافْ',
  شوية: 'شِوِيَّا',
  بشوية: 'بِشْوِيَّا',
  شحال: 'شِحَالْ',
  شنو: 'شِنُو',
  شكون: 'شِكُونْ',
  علاش: 'عِلَاشْ',
  كيفاش: 'كِيفَاشْ',
  فوقاش: 'فُوقَاشْ',
  فين: 'فِينْ',
  واش: 'وَاشْ',
  واخا: 'وَاخَّا',
  دابا: 'دَابَا',
  هادا: 'هَادَا',
  هادي: 'هَادِي',
  هادو: 'هَادُو',
  هاد: 'هَادْ',
  ديال: 'دِيَالْ',
  ديالي: 'دِيَالِي',
  ديالك: 'دِيَالَكْ',
  ديالو: 'دِيَالُو',
  ديالها: 'دِيَالْهَا',
  ديالنا: 'دِيَالْنَا',
  مزيان: 'مِزْيَانْ',
  مزيانة: 'مِزْيَانَا',
  مزيانين: 'مِزْيَانِينْ',
  زوين: 'زِوِينْ',
  زوينة: 'زِوِينَا',
  زوينين: 'زِوِينِينْ',
  واعر: 'وَاعَرْ',
  واعرة: 'وَاعْرَا',
  ماشي: 'مَاشِي',
  مشكل: 'مُشْكِيلْ',
  مشكيل: 'مُشْكِيلْ',
  كلشي: 'كُلْشِي',
  والو: 'وَالُو',
  غير: 'غِيرْ',
  باش: 'بَاشْ',
  حيت: 'حِيتْ',
  يلاه: 'يَالَّاهْ',
  يالله: 'يَالَّاهْ',
  دغيا: 'دَغْيَا',
  بكري: 'بِكْرِي',
  معطل: 'مِعَطَّلْ',
  شي: 'شِي',
  حاجة: 'حَاجَا',
  واحد: 'وَاحَدْ',
  وحدة: 'وَحْدَا',
  كاين: 'كَايْنْ',
  كاينة: 'كَايْنَا',
  ماكاينش: 'مَاكَايْنْشْ',
  غادي: 'غَادِي',
  غادة: 'غَادَا',
  غادين: 'غَادِينْ',
  عندي: 'عَنْدِي',
  عندك: 'عَنْدَكْ',
  عندو: 'عَنْدُو',
  عندها: 'عَنْدْهَا',
  عندنا: 'عَنْدْنَا',
  ماعنديش: 'مَاعَنْدِيشْ',
  خصني: 'خَصْنِي',
  خصك: 'خَصَّكْ',
  خاصني: 'خَاصْنِي',
  ماعرفتش: 'مَاعْرَفْتْشْ',
  عرفت: 'عَرَفْتْ',
  فهمت: 'فِهَمْتْ',
  مافهمتش: 'مَافْهَمْتْشْ',
  توحشتك: 'تِوَحَّشْتَكْ',
  توحشتكم: 'تِوَحَّشْتْكُمْ',
  سميتي: 'سِمِيتِي',
  سميتك: 'سِمِيتَكْ',
  سميتو: 'سِمِيتُو',
  // Pronoms & famille
  أنا: 'أَنَا',
  انا: 'أَنَا',
  نتا: 'نِتَا',
  انت: 'نِتَا',
  ونتا: 'وَنِتَا',
  نتي: 'نِتِي',
  هو: 'هُوَا',
  هي: 'هِيَّا',
  حنا: 'حِنَا',
  نتوما: 'نِتُومَا',
  هوما: 'هُومَا',
  خويا: 'خُويَا',
  ختي: 'خِتِي',
  صاحبي: 'صَاحْبِي',
  صاحبتي: 'صَاحْبْتِي',
  ماما: 'مَامَا',
  بابا: 'بَابَا',
  الوالدة: 'الْوَالِدَا',
  الوالد: 'الْوَالِدْ',
  // Nourriture, lieux & quotidien marocain
  أتاي: 'أَتَايْ',
  اتاي: 'أَتَايْ',
  النعناع: 'النَّعْنَاعْ',
  بالنعناع: 'بَالنَّعْنَاعْ',
  بنعناع: 'بَالنَّعْنَاعْ',
  كاس: 'كَاسْ',
  قهوة: 'قَهْوَا',
  الخبز: 'الْخُبْزْ',
  خبز: 'خُبْزْ',
  طاجين: 'طَاجِينْ',
  كسكس: 'كُسْكُسْ',
  مسمن: 'مِسَمَّنْ',
  حريرة: 'حِرِيرَا',
  الماء: 'الْمَا',
  الما: 'الْمَا',
  بنين: 'بِنِينْ',
  بنينة: 'بِنِينَا',
  فالمغرب: 'فَالْمَغْرِبْ',
  المغرب: 'الْمَغْرِبْ',
  الدارجة: 'الدَّارِيجَا',
  دارجة: 'دَارِيجَا',
  بالدارجة: 'بَالدَّارِيجَا',
  الدار: 'الدَّارْ',
  دار: 'دَارْ',
  السوق: 'السُّوقْ',
  الحانوت: 'الْحَانُوتْ',
  الطريق: 'الطِّرِيقْ',
  الكورة: 'الْكُورَا',
  كورة: 'كُورَا',
  بيضة: 'بِيضَا',
  فرماجة: 'فُرْمَاجَا',
  فرماج: 'فُرْمَاجْ',
  // Verbes & adjectifs fréquents
  قول: 'قُولْ',
  شوف: 'شُوفْ',
  أجي: 'أَجِي',
  اجي: 'أَجِي',
  سير: 'سِيرْ',
  جلس: 'جِلَسْ',
  ناكل: 'نَاكُلْ',
  نشرب: 'نِشْرَبْ',
  نعس: 'نِعَسْ',
  ننعس: 'نِنْعَسْ',
  نهضرو: 'نِهَضْرُو',
  نهضر: 'نِهْضَرْ',
  كنهضر: 'كَنِهْضَرْ',
  كنبغي: 'كَنِبْغِي',
  كيعجبني: 'كَيِعْجَبْنِي',
  كيعجبك: 'كَيِعْجَبَكْ',
  كيسلمو: 'كَيِسَلْمُو',
  مريض: 'مَرِيضْ',
  مريضة: 'مَرِيضَا',
  عيان: 'عِيَّانْ',
  عيانة: 'عِيَّانَا',
  فرحان: 'فَرْحَانْ',
  فرحانة: 'فَرْحَانَا',
  جيعان: 'جِيعَانْ',
  عطشان: 'عَطْشَانْ',
  سخون: 'سِخُونْ',
  بارد: 'بَارَدْ',
  كبير: 'كِبِيرْ',
  كبيرة: 'كِبِيرَا',
  صغير: 'صِغِيرْ',
  صغيرة: 'صِغِيرَا',
  قريب: 'قِرِيبْ',
  بعيد: 'بِعِيدْ',
  حشومة: 'حِشُومَا',
  فلوس: 'فِلُوسْ',
  الفلوس: 'الْفِلُوسْ',
  درهم: 'دِرْهَمْ',
  على: 'عَلَا',
  معا: 'مَعَا',
  مع: 'مَعَا',
  راه: 'رَاهْ',
  راني: 'رَانِي',
  أه: 'آهْ',
  آه: 'آهْ',
  لا: 'لَا',
  و: 'وْ',
};

const ARABIC_DIACRITICS_RE = /[\u064B-\u0652\u0670]/g;
const ARABIC_WORD_RE = /[\u0621-\u064A\u0671-\u06D3\u064B-\u0652]+/g;
// Lettres voyelles longues / finales ouvertes qui ne doivent pas recevoir de sukun final
const OPEN_ENDING_LETTERS = new Set(['ا', 'ى', 'و', 'ي', 'ة', 'ه', 'آ', 'أ', 'إ', 'ء']);

function vocalizeDarijaWord(rawWord: string): string {
  // Ne pas toucher un mot déjà vocalisé par nos règles multi-mots
  if (/[\u064E-\u0652]/.test(rawWord)) {
    // Sécurité : retirer tout sukun illégal sur la 1ère lettre
    return rawWord.replace(/^([\u0621-\u064A\u0671-\u06D3])\u0652/, '$1\u0650');
  }

  const stripped = rawWord.replace(ARABIC_DIACRITICS_RE, '');
  if (!stripped) return rawWord;

  // 1) Correspondance directe dans le lexique phonétique marocain
  const direct = DARIJA_WORD_PHONETICS[stripped];
  if (direct) return direct;

  // 2) Préfixe "و" collé (ex: ولاباس -> وَ + لَابَاسْ)
  if (stripped.length >= 4 && stripped.startsWith('و')) {
    const rest = stripped.slice(1);
    const restHit = DARIJA_WORD_PHONETICS[rest];
    if (restHit) return `وَ${restHit}`;
  }

  // 3) Préfixe "ف" ("dans" en darija, ex: فالدار -> فَال + دَارْ)
  if (stripped.length >= 4 && stripped.startsWith('فال')) {
    const stem = stripped.slice(1); // ال...
    const stemHit = DARIJA_WORD_PHONETICS[stem];
    if (stemHit) return `فَ${stemHit}`;
  }

  // 4) Règle automatique anti-Fusha sur tout mot arabe restant :
  //    - ta marbuta finale (ة) -> َا (évite -atun/-atin Fusha et le "a" avalé en fin de phrase)
  if (stripped.length >= 3 && stripped.endsWith('ة')) {
    return `${stripped.slice(0, -1)}َا`;
  }

  //    - consonne finale nue -> sukun final (ْ) (bloque 100 % des désinences casuelles Fusha -u/-un/-in/-an)
  const lastChar = stripped[stripped.length - 1];
  if (stripped.length >= 2 && !OPEN_ENDING_LETTERS.has(lastChar)) {
    return `${stripped}\u0652`;
  }

  return stripped;
}

/**
 * Contexte dialectal marocain silencieux (`previous_text`) si ElevenLabs est sollicité manuellement.
 */
export const ELEVENLABS_DARIJA_CONTEXT_ANCHOR =
  'السلام خويا، كيداير لاباس عليك؟ كلشي مزيان، دابا غادي نهضرو بالدارجة المغربية الطبيعية.';

/**
 * Prépare un texte darija marocain phonétiquement calibré anti-Fusha :
 * - Remplacements lexicaux Fusha -> Darija
 * - Phonétique marocaine sans sukun initial + finales bloquées contre l'arabe classique
 * - Zéro گ persan, zéro tanwin Fusha.
 */
export function prepareDarijaForTts(rawText: string): string {
  let cleaned = rawText
    // Retirer emojis et pictogrammes
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
    // Retirer guillemets/crochets/symboles parasites
    .replace(/[«»"“”()[\]{}*_~`]/g, ' ')
    // Retirer tanwins fusha (ً ٌ ٍ) et dagger alif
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

  cleaned = cleaned.replace(/^[،.!؟\s]+/, '').trim();

  // 1) Remplacer les formes d'arabe standard (MSA) par leurs vrais équivalents darija
  for (const [pattern, replacement] of MSA_TO_DARIJA_LEXICAL_REPLACEMENTS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  // 2) Expressions multi-mots marocaines
  for (const [pattern, replacement] of MULTI_WORD_DARIJA_PHONETICS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  // 3) Phonétisation darija anti-Fusha mot par mot (zéro sukun initial, arrêt consonantique final)
  cleaned = cleaned.replace(ARABIC_WORD_RE, (word) => vocalizeDarijaWord(word));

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
