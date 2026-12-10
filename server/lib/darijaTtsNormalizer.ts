import { DARIJA_CORPUS_VOCALIZATION } from './darijaCorpusVocalization.ts';

/**
 * Moteur de vocalisation Darija Marocaine Authentique (v15 — Sukun & Chedda pour FasihTTS Sami).
 *
 * Philosophie marocaine réelle (ex: « مسمن بالعسل » -> « مْسَمَّنْ بْلْعْسَلْ ») :
 * 1) Remplacement lexical strict Fusha -> Darija marocaine courante.
 * 2) Vrais clusters consonantiques marocains avec SUKUN (ْ) dès la 1ère lettre
 *    (مْسَمَّنْ، بْلْعْسَلْ، بْغِيتْ، بْزَّافْ، مْزْيَانْ، زْوِينْ، شْحَالْ، شْوِيَّا، كْبِيرْ، صْغِيرْ، نْتَا، حْنَا، عْلِيكْ)
 *    — ZÉRO voyelle parasite d'arabe classique (jamais mi-samman, bi-ghit, chi-hal, ni-ta).
 * 3) Vraies géminations marocaines avec CHEDDA (ّ) (مْسَمَّنْ، بْزَّافْ، وَاخَّا، غَدَّا، حَتَّى، بْصَّحَّا،
 *    بْنَّعْنَاعْ، فْدَّارْ، بْدَّارِيجَا، الشَّمْسْ، الزِّيتْ، الطَّاجِينْ).
 * 4) Contractions marocaines naturelles des articles et prépositions :
 *    - بالـ / فالـ + lettre lunaire -> بْلْـ / فْلْـ (بْلْعْسَلْ، بْلْخُبْزْ، فْلْمَغْرِبْ),
 *    - بالـ / فالـ + lettre solaire -> بْـ / فْـ + شَدَّة (بْنَّعْنَاعْ، فْدَّارْ، بْدَّارِيجَا، بْصَّحَّا),
 *    - الـ + lettre lunaire -> لْـ (لْعْسَلْ، لْخُبْزْ، لْمَا، لْيُومْ، لْخِيرْ، لْفْلُوسْ).
 * 5) Couverture 100 % : lexique d'or + dictionnaire complet des 3 146 mots uniques de Darivox
 *    + vocaliseur morphologique pour tout mot dynamique (SOS Darija / Asad Pro).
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
  // Particule marocaine isolée "د" (de) -> "ديال"
  [/(^|[\s،؟.])د(?=$|[\s،؟.])/g, '$1ديال'],
];

const MULTI_WORD_DARIJA_PHONETICS: Array<[RegExp, string]> = [
  [/(^|[\s،؟.])السلام عليكم(?=$|[\s،؟.])/g, '$1السَّلَامْ عْلِيكُمْ'],
  [/(^|[\s،؟.])وعليكم السلام(?=$|[\s،؟.])/g, '$1وَعْلِيكُمْ السَّلَامْ'],
  [/(^|[\s،؟.])صباح الخير(?=$|[\s،؟.])/g, '$1صْبَاحْ لْخِيرْ'],
  [/(^|[\s،؟.])مساء الخير(?=$|[\s،؟.])/g, '$1مْسَا لْخِيرْ'],
  [/(^|[\s،؟.])مسا الخير(?=$|[\s،؟.])/g, '$1مْسَا لْخِيرْ'],
  [/(^|[\s،؟.])تصبح على خير(?=$|[\s،؟.])/g, '$1تْصْبَحْ عْلَا خِيرْ'],
  [/(^|[\s،؟.])تصبحي على خير(?=$|[\s،؟.])/g, '$1تْصَبْحِي عْلَا خِيرْ'],
  [/(^|[\s،؟.])إن شاء الله(?=$|[\s،؟.])/g, '$1إِنْ شَاءْ اللَّاهْ'],
  [/(^|[\s،؟.])ان شاء الله(?=$|[\s،؟.])/g, '$1إِنْ شَاءْ اللَّاهْ'],
  [/(^|[\s،؟.])تبارك الله(?=$|[\s،؟.])/g, '$1تْبَارَكْ اللَّاهْ'],
  [/(^|[\s،؟.])الحمد لله(?=$|[\s،؟.])/g, '$1لْحَمْدُ لِلَّاهْ'],
  [/(^|[\s،؟.])كي داير(?=$|[\s،؟.])/g, '$1كِيدَايْرْ'],
  [/(^|[\s،؟.])كيف داير(?=$|[\s،؟.])/g, '$1كِيدَايْرْ'],
  [/(^|[\s،؟.])كي دايرة(?=$|[\s،؟.])/g, '$1كِيدَايْرَا'],
  [/(^|[\s،؟.])كي دايرين(?=$|[\s،؟.])/g, '$1كِيدَايْرِينْ'],
  [/(^|[\s،؟.])سمح ليا(?=$|[\s،؟.])/g, '$1سْمَحْ لِيَّا'],
  [/(^|[\s،؟.])سمحي ليا(?=$|[\s،؟.])/g, '$1سْمْحِي لِيَّا'],
  [/(^|[\s،؟.])الله يعطيك الصحة(?=$|[\s،؟.])/g, '$1اللَّاهْ يْعْطِيكْ الصَّحَّا'],
  [/(^|[\s،؟.])الله يحفظك(?=$|[\s،؟.])/g, '$1اللَّاهْ يْحْفَظَكْ'],
  [/(^|[\s،؟.])الله يرحم الوالدين(?=$|[\s،؟.])/g, '$1اللَّاهْ يْرْحَمْ لْوَالِدِينْ'],
  [/(^|[\s،؟.])بارك الله فيك(?=$|[\s،؟.])/g, '$1بَارَكْ اللَّاهْ فِيكْ'],
  [/(^|[\s،؟.])بسلامة عليك(?=$|[\s،؟.])/g, '$1بْسْلَامَا عْلِيكْ'],
  [/(^|[\s،؟.])بسلامة عليكم(?=$|[\s،؟.])/g, '$1بْسْلَامَا عْلِيكُمْ'],
  [/(^|[\s،؟.])مسمن بالعسل(?=$|[\s،؟.])/g, '$1مْسَمَّنْ بْلْعْسَلْ'],
  [/(^|[\s،؟.])مسمن بلعسل(?=$|[\s،؟.])/g, '$1مْسَمَّنْ بْلْعْسَلْ'],
];

/**
 * Lexique d'or phonétique darija marocaine authentique (vrais sukuns + cheddas marocaines).
 */
const DARIJA_WORD_PHONETICS: Record<string, string> = {
  // Salutations & politesse
  السلام: 'السَّلَامْ',
  سلام: 'سَلَامْ',
  مرحبا: 'مَرْحْبَا',
  بيك: 'بِيكْ',
  بيكم: 'بِيكُمْ',
  لاباس: 'لَابَاسْ',
  عليك: 'عْلِيكْ',
  عليكم: 'عْلِيكُمْ',
  كيداير: 'كِيدَايْرْ',
  كيدايرة: 'كِيدَايْرَا',
  كيدايرين: 'كِيدَايْرِينْ',
  عافاك: 'عَافَاكْ',
  عافاكم: 'عَافَاكُمْ',
  شكرا: 'شُكْرَانْ',
  بسلامة: 'بْسْلَامَا',
  بالسلامة: 'بْسْلَامَا',
  سمح: 'سْمَحْ',
  ليا: 'لِيَّا',
  ليك: 'لِيكْ',
  ليكم: 'لِيكُمْ',
  بصحة: 'بْصَّحَّا',
  بالصحة: 'بْصَّحَّا',
  بخير: 'بْخِيرْ',
  الخير: 'لْخِيرْ',
  خير: 'خِيرْ',
  الله: 'اللَّاهْ',
  والله: 'وَاللَّاهْ',
  انشاءالله: 'إِنْ شَاءْ اللَّاهْ',
  تبارك: 'تْبَارَكْ',
  // Nombres 0-20 & quantités
  زيرو: 'زِيرُو',
  صفر: 'صِفَرْ',
  واحد: 'وَاحَدْ',
  وحدة: 'وَحْدَا',
  جوج: 'جُوجْ',
  تلاتة: 'تْلَاتَا',
  ثلاثة: 'تْلَاتَا',
  ربعة: 'رَبْعَا',
  أربعة: 'رَبْعَا',
  خمسة: 'خَمْسَا',
  ستة: 'سِتَّا',
  سبعة: 'سَبْعَا',
  تمنية: 'تْمَنْيَا',
  تسعود: 'تْسْعُودْ',
  عشرة: 'عَشْرَا',
  حضاعش: 'حْضَاعَشْ',
  طناعش: 'طْنَاعَشْ',
  تلطاعش: 'تْلْطَاعَشْ',
  ربعطاعش: 'رْبَعْطَاعَشْ',
  خمسطاعش: 'خَمْسْطَاعَشْ',
  سطاعش: 'سْطَاعَشْ',
  سبعطاعش: 'سْبَعْطَاعَشْ',
  تمنطاعش: 'تْمَنْطَاعَشْ',
  تسعطاعش: 'تْسْعْطَاعَشْ',
  عشرين: 'عَشْرِينْ',
  تلاتين: 'تْلَاتِينْ',
  ربعين: 'رَبْعِينْ',
  خمسين: 'خَمْسِينْ',
  مية: 'مِيَّا',
  ألف: 'أَلْفْ',
  // Temps & jours
  اليوم: 'لْيُومْ',
  غدا: 'غَدَّا',
  البارح: 'لْبَارَحْ',
  دابا: 'دَابَا',
  دبا: 'دَابَا',
  ديما: 'دِيمَا',
  بكري: 'بْكْرِي',
  معطل: 'مْعَطَّلْ',
  قبل: 'قْبَلْ',
  بعد: 'بَعْدْ',
  الصباح: 'الصَّبَاحْ',
  صباح: 'صْبَاحْ',
  العشية: 'لْعْشِيَّا',
  الليل: 'اللِّيلْ',
  ساعة: 'سَاعَا',
  دقيقة: 'دْقِيقَا',
  التنين: 'التْنِينْ',
  التلات: 'التْلَاتْ',
  الاربع: 'لَارْبَعْ',
  الخميس: 'لْخْمِيسْ',
  الجمعة: 'لْجُمْعَا',
  السبت: 'السَّبْتْ',
  الحد: 'لْحَدْ',
  // Mots-outils & expressions darija clés
  بغيت: 'بْغِيتْ',
  بغيتي: 'بْغِيتِي',
  بغا: 'بْغَا',
  بغات: 'بْغَاتْ',
  بغينا: 'بْغِينَا',
  بغيتو: 'بْغِيتُو',
  مابغيتش: 'مَابْغِيتْشْ',
  بزاف: 'بْزَّافْ',
  شوية: 'شْوِيَّا',
  بشوية: 'بْشْوِيَّا',
  شحال: 'شْحَالْ',
  بشحال: 'بْشْحَالْ',
  شنو: 'شْنُو',
  شكون: 'شْكُونْ',
  علاش: 'عْلَاشْ',
  كيفاش: 'كِيفَاشْ',
  فوقاش: 'فُوقَاشْ',
  فين: 'فِينْ',
  واش: 'وَاشْ',
  واخا: 'وَاخَّا',
  إييه: 'إِيِّيهْ',
  اييه: 'إِيِّيهْ',
  ولكن: 'وَلَكِنْ',
  ولا: 'وَلَّا',
  حتى: 'حَتَّى',
  بلا: 'بْلَا',
  هنا: 'هْنَا',
  تما: 'تَمَّا',
  من: 'مِنْ',
  في: 'فِي',
  فهاد: 'فْهَادْ',
  هادا: 'هَادَا',
  هادي: 'هَادِي',
  هادو: 'هَادُو',
  هاد: 'هَادْ',
  ها: 'هَا',
  ديال: 'دْيَالْ',
  ديالي: 'دْيَالِي',
  ديالك: 'دْيَالَكْ',
  ديالو: 'دْيَالُو',
  ديالها: 'دْيَالْهَا',
  ديالنا: 'دْيَالْنَا',
  ديالكم: 'دْيَالْكُمْ',
  مزيان: 'مْزْيَانْ',
  مزيانة: 'مْزْيَانَا',
  مزيانين: 'مْزْيَانِينْ',
  زوين: 'زْوِينْ',
  زوينة: 'زْوِينَا',
  زوينين: 'زْوِينِينْ',
  واعر: 'وَاعَرْ',
  واعرة: 'وَاعْرَا',
  ماشي: 'مَاشِي',
  مشكل: 'مُشْكِيلْ',
  مشكيل: 'مُشْكِيلْ',
  كلشي: 'كُلْشِي',
  كولشي: 'كُلْشِي',
  والو: 'وَالُو',
  غير: 'غِيرْ',
  باش: 'بَاشْ',
  حيت: 'حِيتْ',
  يلاه: 'يَالَّاهْ',
  يالاه: 'يَالَّاهْ',
  يالله: 'يَالَّاهْ',
  دغيا: 'دَغْيَا',
  شي: 'شِي',
  حاجة: 'حَاجَا',
  كاين: 'كَايْنْ',
  كاينة: 'كَايْنَا',
  كاينين: 'كَايْنِينْ',
  ماكاينش: 'مَاكَايْنْشْ',
  غادي: 'غَادِي',
  غادة: 'غَادَا',
  غادين: 'غَادِينْ',
  عندي: 'عَنْدِي',
  عندك: 'عَنْدَكْ',
  عندو: 'عَنْدُو',
  عندها: 'عَنْدْهَا',
  عندنا: 'عَنْدْنَا',
  عندكم: 'عَنْدْكُمْ',
  ماعنديش: 'مَاعَنْدِيشْ',
  خصني: 'خَصْنِي',
  خصك: 'خَصَّكْ',
  خاصني: 'خَاصْنِي',
  ماعرفتش: 'مَاعْرَفْتْشْ',
  عرفت: 'عْرَفْتْ',
  فهمت: 'فْهَمْتْ',
  مافهمتش: 'مَافْهَمْتْشْ',
  توحشتك: 'تْوَحَّشْتَكْ',
  توحشتكم: 'تْوَحَّشْتْكُمْ',
  سميتي: 'سْمِيتِي',
  سميتك: 'سْمِيتَكْ',
  سميتو: 'سْمِيتُو',
  // Pronoms & famille
  أنا: 'أَنَا',
  انا: 'أَنَا',
  نتا: 'نْتَا',
  انت: 'نْتَا',
  ونتا: 'وْنْتَا',
  نتي: 'نْتِي',
  نتينا: 'نْتِينَا',
  هو: 'هُوَا',
  هي: 'هِيَّا',
  حنا: 'حْنَا',
  نتوما: 'نْتُومَا',
  هوما: 'هُومَا',
  خويا: 'خُويَا',
  ختي: 'خْتِي',
  صاحبي: 'صَاحْبِي',
  صاحبتي: 'صَاحْبْتِي',
  ماما: 'مَامَا',
  بابا: 'بَابَا',
  الوالدة: 'لْوَالِدَا',
  الوالد: 'لْوَالِدْ',
  // Nourriture, lieux & quotidien marocain
  أتاي: 'أَتَايْ',
  اتاي: 'أَتَايْ',
  النعناع: 'النَّعْنَاعْ',
  بالنعناع: 'بْنَّعْنَاعْ',
  بنعناع: 'بْنَّعْنَاعْ',
  كاس: 'كَاسْ',
  قهوة: 'قَهْوَا',
  القهوة: 'لْقَهْوَا',
  الخبز: 'لْخُبْزْ',
  بالخبز: 'بْلْخُبْزْ',
  خبز: 'خُبْزْ',
  حليب: 'حْلِيبْ',
  الحليب: 'لْحْلِيبْ',
  بالحليب: 'بْلْحْلِيبْ',
  سكر: 'سُكَّرْ',
  السكر: 'السُّكَّرْ',
  بالسكر: 'بْسُّكَّرْ',
  زيت: 'زِيتْ',
  الزيت: 'الزِّيتْ',
  بالزيت: 'بْزِّيتْ',
  طاجين: 'طَاجِينْ',
  الطاجين: 'الطَّاجِينْ',
  كسكس: 'كُسْكُسْ',
  مسمن: 'مْسَمَّنْ',
  المسمن: 'لْمْسَمَّنْ',
  عسل: 'عْسَلْ',
  العسل: 'لْعْسَلْ',
  بالعسل: 'بْلْعْسَلْ',
  بلعسل: 'بْلْعْسَلْ',
  حريرة: 'حْرِيرَا',
  الحريرة: 'لْحْرِيرَا',
  دجاج: 'دْجَاجْ',
  الدجاج: 'الدَّجَاجْ',
  حوت: 'حُوتْ',
  الحوت: 'لْحُوتْ',
  الماء: 'لْمَا',
  الما: 'لْمَا',
  ما: 'مَا',
  بنين: 'بْنِينْ',
  بنينة: 'بْنِينَا',
  فالمغرب: 'فْلْمَغْرِبْ',
  المغرب: 'لْمَغْرِبْ',
  الدارجة: 'الدَّارِيجَا',
  دارجة: 'دَارِيجَا',
  بالدارجة: 'بْدَّارِيجَا',
  الدار: 'الدَّارْ',
  فالدار: 'فْدَّارْ',
  دار: 'دَارْ',
  البيت: 'لْبِيتْ',
  بيت: 'بِيتْ',
  السوق: 'السُّوقْ',
  فالسوق: 'فْسُّوقْ',
  الحانوت: 'لْحَانُوتْ',
  الطريق: 'الطِّرِيقْ',
  الخدمة: 'لْخَدْمَا',
  خدمة: 'خَدْمَا',
  مدرسة: 'مَدْرَسَا',
  المدرسة: 'لْمَدْرَسَا',
  سبيطار: 'سْبِيطَارْ',
  السبيطار: 'السْبِيطَارْ',
  الشمس: 'الشَّمْسْ',
  شمس: 'شَمْسْ',
  الكورة: 'لْكُورَا',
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
  جلس: 'جْلَسْ',
  ناكل: 'نَاكُلْ',
  نشرب: 'نْشْرَبْ',
  نعس: 'نْعَسْ',
  ننعس: 'نْنْعَسْ',
  نهضرو: 'نْهَضْرُو',
  نهضر: 'نْهْضَرْ',
  كنهضر: 'كَنْهْضَرْ',
  كنبغي: 'كَنْبْغِي',
  كيعجبني: 'كَيْعْجَبْنِي',
  كيعجبك: 'كَيْعْجَبَكْ',
  كيسلمو: 'كَيْسَلْمُو',
  مريض: 'مْرِيضْ',
  مريضة: 'مْرِيضَا',
  عيان: 'عَيَّانْ',
  عيانة: 'عَيَّانَا',
  فرحان: 'فَرْحَانْ',
  فرحانة: 'فَرْحَانَا',
  جيعان: 'جِيعَانْ',
  عطشان: 'عَطْشَانْ',
  سخون: 'سْخُونْ',
  سخونين: 'سْخُونِينْ',
  بارد: 'بَارَدْ',
  كبير: 'كْبِيرْ',
  كبيرة: 'كْبِيرَا',
  صغير: 'صْغِيرْ',
  صغيرة: 'صْغِيرَا',
  قريب: 'قْرِيبْ',
  بعيد: 'بْعِيدْ',
  حشومة: 'حْشُومَا',
  فلوس: 'فْلُوسْ',
  الفلوس: 'لْفْلُوسْ',
  درهم: 'دْرْهَمْ',
  على: 'عْلَا',
  معا: 'مْعَا',
  مع: 'مْعَا',
  معاك: 'مْعَاكْ',
  معايا: 'مْعَايَا',
  معانا: 'مْعَانَا',
  راه: 'رَاهْ',
  راني: 'رَانِي',
  أه: 'آهْ',
  آه: 'آهْ',
  لا: 'لَا',
  لي: 'لِي',
  أ: 'أَ',
  و: 'وْ',
};

const ARABIC_DIACRITICS_RE = /[\u064B-\u0652\u0670]/g;
const ARABIC_WORD_RE = /[\u0621-\u064A\u0671-\u06D3\u064B-\u0652]+/g;
const OPEN_ENDING_LETTERS = new Set(['ا', 'ى', 'و', 'ي', 'ة', 'آ', 'أ', 'إ', 'ء']);
const SUN_LETTERS = new Set(['ت', 'ث', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ل', 'ن']);
const LONG_VOWELS = new Set(['ا', 'ى', 'و', 'ي', 'أ', 'إ', 'آ']);

function lookupVocalizedDarija(word: string): string | undefined {
  return DARIJA_WORD_PHONETICS[word] ?? DARIJA_CORPUS_VOCALIZATION[word];
}

/**
 * Vocaliseur morphologique darija marocaine authentique (sukun + chedda + contractions بْلْـ/فْلْـ/لْـ)
 * pour tout mot nouveau ou dynamique (SOS Darija, Asad Pro, saisie libre).
 */
function vocalizeUnknownDarijaWord(rawStripped: string): string {
  let word = rawStripped.replace(/گ/g, 'ك');
  if (!word) return rawStripped;

  const hadTaMarbuta = word.length >= 3 && word.endsWith('ة');
  if (hadTaMarbuta) {
    word = `${word.slice(0, -1)}ا`;
  }

  let prefix = '';
  let sunShaddaOnFirst = false;

  if (
    word.length >= 5 &&
    (word.startsWith('فال') || word.startsWith('بال') || word.startsWith('وال') || word.startsWith('كال'))
  ) {
    const prep = word[0];
    const afterAl = word[3];
    if (SUN_LETTERS.has(afterAl)) {
      prefix = `${prep}\u0652`;
      sunShaddaOnFirst = true;
    } else {
      prefix = `${prep}\u0652ل\u0652`;
    }
    word = word.slice(3);
  } else if (word.length >= 4 && word.startsWith('ال')) {
    const afterAl = word[2];
    if (SUN_LETTERS.has(afterAl)) {
      prefix = 'ال';
      sunShaddaOnFirst = true;
    } else {
      prefix = 'ل\u0652';
    }
    word = word.slice(2);
  }

  const chars = [...word];
  const harakas = new Array<string>(chars.length).fill('');
  const shaddas = new Array<boolean>(chars.length).fill(false);
  if (sunShaddaOnFirst && chars.length > 0) {
    shaddas[0] = true;
  }

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const prev = i > 0 ? chars[i - 1] : '';
    const next = i + 1 < chars.length ? chars[i + 1] : '';

    if ((c === 'ا' || c === 'ى') && i > 0) {
      if (!LONG_VOWELS.has(prev)) harakas[i - 1] = '\u064E';
      continue;
    }
    if (i === 0 && (c === 'ا' || c === 'أ' || c === 'إ' || c === 'آ')) {
      if (c === 'إ') harakas[i] = '\u0650';
      else if (c === 'أ' || c === 'ا') harakas[i] = '\u064E';
      continue;
    }
    if (c === 'ي' && i > 0 && (next === 'ا' || next === 'ى')) {
      harakas[i] = '\u064E';
      if (hadTaMarbuta && i === chars.length - 2 && harakas[i - 1] === '\u0650') {
        shaddas[i] = true;
      }
      continue;
    }
    if (c === 'ي' && i > 0 && next !== 'ا' && next !== 'ى' && next !== 'و') {
      if (!LONG_VOWELS.has(prev)) harakas[i - 1] = '\u0650';
      continue;
    }
    if (c === 'و' && i > 0 && next !== 'ا' && next !== 'ى' && next !== 'ي') {
      if (!LONG_VOWELS.has(prev)) harakas[i - 1] = '\u064F';
      continue;
    }

    if (i === chars.length - 1) {
      if (!OPEN_ENDING_LETTERS.has(c)) {
        harakas[i] = '\u0652';
      }
    } else if (next === 'ا' || next === 'ى') {
      harakas[i] = '\u064E';
    } else if (next === 'ي') {
      harakas[i] = '\u0650';
    } else if (next === 'و') {
      harakas[i] = '\u064F';
    } else if (i === 0 && !prefix) {
      // Vrai sukun marocain en attaque de cluster
      harakas[i] = '\u0652';
    } else {
      const prevWasSukun = i > 0 && harakas[i - 1] === '\u0652';
      harakas[i] = prevWasSukun ? '\u064E' : '\u0652';
    }
  }

  let out = prefix;
  for (let i = 0; i < chars.length; i++) {
    let h = harakas[i];
    if (shaddas[i] && (h === '\u0652' || h === '')) h = '\u064E';
    out += chars[i] + (shaddas[i] ? '\u0651' : '') + h;
  }
  return out;
}

function vocalizeDarijaWord(rawWord: string): string {
  // Ne pas retoucher un mot déjà vocalisé par nos règles multi-mots
  if (/[\u064E-\u0652]/.test(rawWord)) {
    return rawWord;
  }

  const stripped = rawWord.replace(ARABIC_DIACRITICS_RE, '');
  if (!stripped) return rawWord;

  // 1) Correspondance directe (lexique d'or + dictionnaire complet des 3 146 mots Darivox)
  const direct = lookupVocalizedDarija(stripped);
  if (direct) return direct;

  // 2) Préfixe "و" collé (ex: والخبز -> وْلْخُبْزْ, ولاباس -> وْلَابَاسْ)
  if (stripped.length >= 4 && stripped.startsWith('و')) {
    const restHit = lookupVocalizedDarija(stripped.slice(1));
    if (restHit) return `وْ${restHit}`;
  }

  // 3) Préfixe "ف" ou "ب" devant "ال" (ex: بالعسل -> بْلْعْسَلْ, فالدار -> فْدَّارْ)
  if (stripped.length >= 5 && (stripped.startsWith('فال') || stripped.startsWith('بال'))) {
    const prep = stripped[0];
    const afterAl = stripped[3];
    const stemWithoutAl = stripped.slice(3);
    const stemHit = lookupVocalizedDarija(stemWithoutAl);
    if (stemHit) {
      if (SUN_LETTERS.has(afterAl)) {
        // Ajoute chedda sur la 1ère lettre solaire si absente
        const withShadda = stemHit.includes('\u0651')
          ? stemHit
          : `${stemHit[0]}\u0651${stemHit[1] === '\u0652' ? '\u064E' + stemHit.slice(2) : stemHit.slice(1)}`;
        return `${prep}\u0652${withShadda}`;
      }
      return `${prep}\u0652ل\u0652${stemHit}`;
    }
  }

  // 4) Préfixe simple "فـ" / "بـ" / "لـ" devant un mot connu (ex: بشوية -> بْشْوِيَّا, فدار -> فْدَارْ)
  if (stripped.length >= 4 && (stripped.startsWith('ف') || stripped.startsWith('ب') || stripped.startsWith('ل'))) {
    const restHit = lookupVocalizedDarija(stripped.slice(1));
    if (restHit) return `${stripped[0]}\u0652${restHit}`;
  }

  // 5) Vocalisation morphologique complète darija (sukun + chedda)
  return vocalizeUnknownDarijaWord(stripped);
}

/**
 * Contexte dialectal marocain silencieux (`previous_text`) si ElevenLabs est sollicité manuellement.
 */
export const ELEVENLABS_DARIJA_CONTEXT_ANCHOR =
  'السَّلَامْ خُويَا، كِيدَايْرْ لَابَاسْ عْلِيكْ؟ كُلْشِي مْزْيَانْ، دَابَا غَادِي نْهَضْرُو بْدَّارِيجَا لْمَغْرِبِيَّا الطَّبِيعِيَّا.';

/**
 * Prépare un texte darija marocain ENTIÈREMENT VOCALISÉ avec la vraie phonétique darija
 * (vrais sukuns en clusters consonantiques + chedda + contractions بْلْـ/فْلْـ/لْـ).
 * Ex : « مسمن بالعسل » -> « مْسَمَّنْ بْلْعْسَلْ ».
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

  // 3) Vocalisation darija complète mot par mot (vrais sukuns & cheddas marocains)
  cleaned = cleaned.replace(ARABIC_WORD_RE, (word) => vocalizeDarijaWord(word));

  return cleaned.trim();
}

/**
 * Prépare un texte darija marocain ENTIÈREMENT VOCALISÉ (sukun + chedda) pour FasihTTS Sami (ar-ma-sami-male-2).
 * Exemple : « مسمن بالعسل » -> « مْسَمَّنْ بْلْعْسَلْ », « بغيت كاس ديال أتاي بالنعناع » -> « بْغِيتْ كَاسْ دْيَالْ أَتَايْ بْنَّعْنَاعْ ».
 */
export function prepareDarijaForFasihTts(rawText: string): string {
  return prepareDarijaForTts(rawText).replace(/گ/g, 'ك').trim();
}

/**
 * Variante compatible Microsoft Edge Neural (secours uniquement) : remplace les sukuns en 1ère lettre
 * par un schwa léger car Edge ar-MA-JamalNeural saute parfois la consonne initiale sous sukun.
 */
export function prepareDarijaForEdgeTts(rawText: string): string {
  return prepareDarijaForTts(rawText).replace(
    /(^|[\s،؟.])([\u0621-\u064A\u0671-\u06D3])\u0652/g,
    '$1$2\u0650'
  );
}

/**
 * Consigne vocale dédiée à FasihTTS Sami (ar-ma-sami-male-2) pour lire les sukuns, cheddas et clusters darija
 * avec un accent 100 % marocain naturel.
 */
export function buildFasihDarijaStyleInstruction(options: { slow: boolean }): string {
  const pace = options.slow
    ? 'Speak slowly and clearly syllable by syllable for a beginner learner while keeping authentic Moroccan Darija consonant clusters and accent.'
    : 'Speak at a natural, relaxed everyday Casablanca/Rabat Moroccan Darija street and café pace with warm Moroccan intonation.';

  return [
    'Native Moroccan man (Sami) speaking authentic everyday Moroccan Darija (ar-MA).',
    'Read EVERY Arabic diacritic literally in Moroccan Darija: pronounce initial and medial sukun consonant clusters crisply without inserting extra vowels (e.g. msemmen, bl3sel, bghit, bzzaf, mzyan, chhal, zwin, kbir, sghir, lkhobz, fddar), emphasize shadda gemination strongly, keep open final -a and silent final consonant stops.',
    'NEVER pronounce Modern Standard Arabic (Fusha), NEVER insert classical short vowels before consonant clusters, NEVER add -un/-in/-an/-u endings, and NEVER use Egyptian, Levantine, or Gulf Arabic.',
    pace,
  ].join(' ');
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
    'Strict Moroccan Darija phonology: natural Moroccan consonant clusters and short-vowel elision (e.g. msemmen, bl3sel, mzyan, bzzaf, bghit, kidayr, wakha, bslama, 3afak), soft Moroccan jeem (ج), authentic Moroccan pharyngeal ع/ح/خ/غ/ق, and colloquial Moroccan rhythm.',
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
