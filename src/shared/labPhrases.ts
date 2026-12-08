import type { LabPhrase } from './types.ts';

/**
 * 20 phrases de test en vraie darija marocaine du quotidien,
 * progressant des salutations simples jusqu'au mélange darija-français
 * parlé naturellement en famille au Maroc et dans la diaspora.
 */
export const DEFAULT_LAB_PHRASES: LabPhrase[] = [
  // 1-5 : Simple
  {
    id: 1,
    tier: 'Simple',
    darijaLatin: 'Salam, labas 3lik?',
    darijaArabic: 'سلام، لاباس عليك؟',
    francais: 'Salut, comment vas-tu ?',
  },
  {
    id: 2,
    tier: 'Simple',
    darijaLatin: 'Lhamdoullah, kolchi bikhir.',
    darijaArabic: 'الحمد لله، كلشي بخير.',
    francais: 'Dieu merci, tout va bien.',
  },
  {
    id: 3,
    tier: 'Simple',
    darijaLatin: 'Chokran bezzaf, lah y3tik sa7a.',
    darijaArabic: 'شكراً بزاف، الله يعطيك الصحة.',
    francais: 'Merci beaucoup, que Dieu te donne la santé.',
  },
  {
    id: 4,
    tier: 'Simple',
    darijaLatin: 'Sma7 liya, ma fhemtch mezyan.',
    darijaArabic: 'سمح ليا، ما فهمتش مزيان.',
    francais: 'Excuse-moi, je n’ai pas bien compris.',
  },
  {
    id: 5,
    tier: 'Simple',
    darijaLatin: '3afak, 3awed b chwiya.',
    darijaArabic: 'عافاك، عاود بشوية.',
    francais: 'S’il te plaît, répète doucement.',
  },

  // 6-10 : Quotidien
  {
    id: 6,
    tier: 'Quotidien',
    darijaLatin: 'Kif dayra a jadda? Twahachtek bezzaf.',
    darijaArabic: 'كيف دايرة أ جدة؟ توحشتك بزاف.',
    francais: 'Comment vas-tu grand-mère ? Tu m’as beaucoup manqué.',
  },
  {
    id: 7,
    tier: 'Quotidien',
    darijaLatin: 'Ach katdiri lyoum f dar?',
    darijaArabic: 'أش كاديري اليوم فالدار؟',
    francais: 'Qu’est-ce que tu fais aujourd’hui à la maison ?',
  },
  {
    id: 8,
    tier: 'Quotidien',
    darijaLatin: 'Klit wahd tajine bnin bezzaf.',
    darijaArabic: 'كليت واحد الطاجين بنين بزاف.',
    francais: 'J’ai mangé un tajine très bon.',
  },
  {
    id: 9,
    tier: 'Quotidien',
    darijaLatin: 'Ghadi nji l Maghrib f sayf inchaallah.',
    darijaArabic: 'غادي نجي للمغرب فالصيف إن شاء الله.',
    francais: 'Je vais venir au Maroc cet été si Dieu le veut.',
  },
  {
    id: 10,
    tier: 'Quotidien',
    darijaLatin: 'Bghit nachreb chi kas dial atay b na3na3.',
    darijaArabic: 'بغيت نشرب شي كاس ديال أتاي بالنعناع.',
    francais: 'Je veux boire un verre de thé à la menthe.',
  },

  // 11-15 : Souk & famille
  {
    id: 11,
    tier: 'Souk & famille',
    darijaLatin: 'Bch7al had l-kilo dial l-limoun a khouya?',
    darijaArabic: 'بشحال هاد الكيلو ديال الليمون أ خويا؟',
    francais: 'Combien coûte ce kilo d’oranges mon frère ?',
  },
  {
    id: 12,
    tier: 'Souk & famille',
    darijaLatin: 'Ghali chwiya, n9ess liya chi haja lah y7afdek.',
    darijaArabic: 'غالي شوية، نقص ليا شي حاجة الله يحفظك.',
    francais: 'C’est un peu cher, fais-moi un petit prix s’il te plaît.',
  },
  {
    id: 13,
    tier: 'Souk & famille',
    darijaLatin: 'Mer7ba bikoum, dar darkoum, glesou terta7ou.',
    darijaArabic: 'مرحبا بيكم، الدار داركم، جلسو ترتاحو.',
    francais: 'Soyez les bienvenus, faites comme chez vous, asseyez-vous pour vous reposer.',
  },
  {
    id: 14,
    tier: 'Souk & famille',
    darijaLatin: 'L-walida katsellem 3likoum kamlin.',
    darijaArabic: 'الواليدة كاتسلم عليكم كاملين.',
    francais: 'Maman vous passe le bonjour à tous.',
  },
  {
    id: 15,
    tier: 'Souk & famille',
    darijaLatin: 'Ma 3andich sarf, wach t9bel khamsin derhem?',
    darijaArabic: 'ما عنديش الصرف، واش تقبل خمسين درهم؟',
    francais: 'Je n’ai pas de monnaie, est-ce que tu acceptes cinquante dirhams ?',
  },

  // 16-20 : Darija + français (code-switching authentique)
  {
    id: 16,
    tier: 'Darija + français',
    darijaLatin: 'Sma7 liya, rani f l-métro, ghadi n3ayyet lik men be3d.',
    darijaArabic: 'سمح ليا، راني فالميترو، غادي نعيط ليك من بعد.',
    francais: 'Excuse-moi, je suis dans le métro, je te rappelle après.',
  },
  {
    id: 17,
    tier: 'Darija + français',
    darijaLatin: 'Kan3ref nefhem darija walakin kan7chem nhder.',
    darijaArabic: 'كانعرف نفهم الدارجة ولكن كانحشم نهضر.',
    francais: 'Je comprends la darija mais j’ai honte / j’ose pas parler.',
  },
  {
    id: 18,
    tier: 'Darija + français',
    darijaLatin: 'L-khdma f Paris mzyana, mais le week-end kaydouz deghya.',
    darijaArabic: 'الخدمة فباري مزيانة، ولكن الويكاند كايدوز دغيا.',
    francais: 'Le travail à Paris est bien, mais le week-end passe vite.',
  },
  {
    id: 19,
    tier: 'Darija + français',
    darijaLatin: 'Khassni nréservi l-billet d’avion 9bel ma yghla.',
    darijaArabic: 'خاصني نريزيرفي البيي دافيون قبل ما يغلى.',
    francais: 'Il faut que je réserve le billet d’avion avant qu’il devienne cher.',
  },
  {
    id: 20,
    tier: 'Darija + français',
    darijaLatin: 'Tbarkellah 3lik a khalti, had l-couscous c’est le meilleur!',
    darijaArabic: 'تبارك الله عليك أ خالتي، هاد الكسكسو واعر بزاف!',
    francais: 'Bravo tata, ce couscous est le meilleur !',
  },
];

export const LAB_PASS_THRESHOLD = 16;
export const LAB_TOTAL_PHRASES = 20;
export const TARGET_LATENCY_MS = 4000;
export const MAX_UTTERANCE_SECONDS = 20;
