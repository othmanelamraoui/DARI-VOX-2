import { VOCABULARY_DECK } from '../shared/extraContent.ts';
import type { SpokenLanguage } from '../shared/learningPath.ts';

export interface LocalSosTranslation {
  detectedLanguage: string;
  originalText: string;
  darijaLatin: string;
  darijaArabic: string;
  pronunciationGuide: string;
  contextNote: string;
}

interface PresetTranslation {
  keywords: string[];
  darijaLatin: string;
  darijaArabic: string;
  pronunciationGuide: string;
  contextNote: string;
}

const EMERGENCY_PHRASEBOOK: PresetTranslation[] = [
  {
    keywords: ['taxi', 'compteur', 'meter', 'gare', 'station', 'taximetro'],
    darijaLatin: 'Salam, 3afak khddem l-compteur w ddini l-la gare.',
    darijaArabic: 'السلام، عافاك خدم الكونتور و ديني للاكار.',
    pronunciationGuide: 'sa-lam, a-fak khed-dem l-kon-tour ou di-ni l-la gar',
    contextNote: 'Phrase polie et directe pour demander le compteur dans un petit taxi.',
  },
  {
    keywords: ['pharmacie', 'pharmacy', 'farmacia', 'apotheke', 'apotheek', 'medicament'],
    darijaLatin: 'Sma7 liya, fin kayna aqrab pharmacie 3afak?',
    darijaArabic: 'سمح ليا، فين كاينة أقرب فرماسي عافاك؟',
    pronunciationGuide: 'smah li-ya, fin kay-na aq-rab far-ma-si a-fak?',
    contextNote: 'Utilisable partout au Maroc, tout le monde comprend « pharmacie ».',
  },
  {
    keywords: ['allergie', 'allergy', 'arachide', 'cacahuete', 'peanut', 'nut', 'alergia'],
    darijaLatin: '3afak 3andi hassasiya men kawkaw, bla kawkaw 3afak.',
    darijaArabic: 'عافاك عندي حساسية من كاوكاو، بلا كاوكاو عافاك.',
    pronunciationGuide: 'a-fak an-di ha-sa-si-ya men kaw-kaw, bla kaw-kaw a-fak',
    contextNote: '« Kawkaw » désigne les cacahuètes/arachides en darija marocaine.',
  },
  {
    keywords: ['perdu', 'lost', 'chemin', 'medina', 'perdido', 'verloren', 'verdwaald'],
    darijaLatin: 'Sma7 liya, tleft. Fin triq dyal l-mdina l-qdima 3afak?',
    darijaArabic: 'سمح ليا، تلفت. فين الطريق ديال المدينة القديمة عافاك؟',
    pronunciationGuide: 'smah li-ya, tleft. fin triq dyal l-mdi-na l-qdi-ma a-fak?',
    contextNote: '« Tleft » veut dire « je me suis perdu(e) ».',
  },
  {
    keywords: ['combien', 'prix', 'cher', 'negocier', 'much', 'price', 'cuanto', 'kosten', 'quanto'],
    darijaLatin: 'Ch7al hada 3afak? Naqqes chi chwiya!',
    darijaArabic: 'شحال هادا عافاك؟ نقص شي شوية!',
    pronunciationGuide: 'ch-hal ha-da a-fak? naq-qes chi chwi-ya!',
    contextNote: 'Formule souriante et naturelle pour négocier au souk.',
  },
  {
    keywords: ['medecin', 'hopital', 'urgence', 'doctor', 'hospital', 'emergency', 'arzt', 'ziekenhuis'],
    darijaLatin: '3afak khassni tbib wla sbitar deghya, rah urgent!',
    darijaArabic: 'عافاك خصني طبيب ولا سبيطار دغيا، راه عاجل!',
    pronunciationGuide: 'a-fak khas-ni t-bib ou-la sbi-tar degh-ya!',
    contextNote: '« Tbib » = médecin, « Sbitar » = hôpital, « Deghya » = vite.',
  },
  {
    keywords: ['the', 'menthe', 'atay', 'tea', 'mint', 'boire', 'cafe', 'eau', 'water'],
    darijaLatin: '3afak bghit kas dyal atay b na3na3.',
    darijaArabic: 'عافاك بغيت كاس ديال أتاي بالنعناع.',
    pronunciationGuide: 'a-fak bghit kas dyal a-tay b na-na',
    contextNote: 'Classique au café ou à la maison au Maroc.',
  },
  {
    keywords: ['manger', 'faim', 'eat', 'hungry', 'restaurant', 'tajine', 'couscous'],
    darijaLatin: 'Fiya jou3, bghit nakol chi haja bnina.',
    darijaArabic: 'فيا الجوع، بغيت ناكل شي حاجة بنينة.',
    pronunciationGuide: 'fi-ya jou3, bghit na-kol chi ha-ja bni-na',
    contextNote: '« Fiya jou3 » = j’ai faim, « bnina » = délicieuse.',
  },
  {
    keywords: ['merci', 'thanks', 'gracias', 'grazie', 'danke', 'bedankt'],
    darijaLatin: 'Choukran bzzaf, Allah y7afdek!',
    darijaArabic: 'شكرا بزاف، الله يحفظك!',
    pronunciationGuide: 'chouk-ran bez-zaf, al-lah yhaf-dek',
    contextNote: 'Remerciement très chaleureux apprécié par tous les Marocains.',
  },
  {
    keywords: ['bonjour', 'salut', 'hello', 'hola', 'ciao', 'hallo', 'comment ca va'],
    darijaLatin: 'Salam! Kidayr, labas 3lik?',
    darijaArabic: 'السلام! كيداير، لاباس عليك؟',
    pronunciationGuide: 'sa-lam! ki-dayr, la-bas a-lik?',
    contextNote: 'Salutation universelle en darija marocaine.',
  },
  {
    keywords: ['malade', 'sick', 'douleur', 'mal', 'enfermo', 'krank'],
    darijaLatin: 'Ana mrid chwiya, khassni nertah.',
    darijaArabic: 'أنا مريض شوية، خصني نرتاح.',
    pronunciationGuide: 'a-na mrid chwi-ya, khas-ni ner-tah',
    contextNote: 'Dire simplement qu’on ne se sent pas bien et qu’on doit se reposer.',
  },
  {
    keywords: ['dormir', 'sleep', 'fatigue', 'tired', 'dormir', 'schlafen'],
    darijaLatin: 'Ana 3eyyan, bghit n3as.',
    darijaArabic: 'أنا عيان، بغيت نعس.',
    pronunciationGuide: 'a-na ey-yan, bghit n-as',
    contextNote: '« 3eyyan » = fatigué, « bghit n3as » = je veux dormir.',
  },
];

function normalizeSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const LANG_NAMES: Record<SpokenLanguage, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
  de: 'Deutsch',
  nl: 'Nederlands',
};

/**
 * Traducteur SOS Darija 100% local (fonctionne même en déploiement statique Hostinger sans API serveur).
 */
export function translateSosLocally(
  rawText: string,
  uiLanguage: SpokenLanguage
): LocalSosTranslation {
  const originalText = rawText.trim();
  const norm = normalizeSearch(originalText);
  const tokens = norm.split(' ').filter((w) => w.length >= 2);

  // 1) Correspondance directe dans les phrases d'urgence SOS
  let bestPreset: { item: PresetTranslation; score: number } | null = null;
  for (const preset of EMERGENCY_PHRASEBOOK) {
    let score = 0;
    for (const kw of preset.keywords) {
      if (norm.includes(kw)) score += kw.length >= 5 ? 3 : 2;
    }
    if (score > 0 && (!bestPreset || score > bestPreset.score)) {
      bestPreset = { item: preset, score };
    }
  }
  if (bestPreset && bestPreset.score >= 2) {
    return {
      detectedLanguage: LANG_NAMES[uiLanguage],
      originalText,
      darijaLatin: bestPreset.item.darijaLatin,
      darijaArabic: bestPreset.item.darijaArabic,
      pronunciationGuide: bestPreset.item.pronunciationGuide,
      contextNote: bestPreset.item.contextNote,
    };
  }

  // 2) Recherche intelligente dans le dictionnaire complet de 1 832 mots/phrases Darivox
  let bestWord: { latin: string; arabic: string; meaning: string; score: number } | null = null;
  for (const item of VOCABULARY_DECK) {
    const meaning = item.meaning[uiLanguage] || item.meaning.fr;
    const normMeaning = normalizeSearch(meaning);
    const normLatin = normalizeSearch(item.darijaLatin);
    let score = 0;

    if (normMeaning === norm || normLatin === norm) {
      score = 100;
    } else if (normMeaning.includes(norm) && norm.length >= 3) {
      score = 45;
    } else if (norm.includes(normMeaning) && normMeaning.length >= 4) {
      score = 35;
    } else {
      for (const tok of tokens) {
        if (tok.length < 3) continue;
        if (normMeaning.split(' ').includes(tok)) score += 10;
        else if (normMeaning.includes(tok)) score += 4;
      }
    }

    if (score > 0 && (!bestWord || score > bestWord.score)) {
      bestWord = {
        latin: item.exampleDarija || item.darijaLatin,
        arabic: item.exampleArabic || item.darijaArabic,
        meaning,
        score,
      };
    }
  }

  if (bestWord && bestWord.score >= 10) {
    return {
      detectedLanguage: LANG_NAMES[uiLanguage],
      originalText,
      darijaLatin: bestWord.latin,
      darijaArabic: bestWord.arabic,
      pronunciationGuide: bestWord.latin.replace(/3/g, 'a').replace(/7/g, 'h').replace(/9/g, 'q'),
      contextNote: `Expression darija correspondante : « ${bestWord.meaning} ».`,
    };
  }

  // 3) Repli poli en darija marocaine pour demander de l'aide sur place
  return {
    detectedLanguage: LANG_NAMES[uiLanguage],
    originalText,
    darijaLatin: 'Sma7 liya 3afak, wash tqder t3awenni?',
    darijaArabic: 'سمح ليا عافاك، واش تقدر تعاونني؟',
    pronunciationGuide: 'smah li-ya a-fak, wach t-qder t-a-wen-ni?',
    contextNote:
      'Formule polie universelle (« Excusez-moi s’il vous plaît, pouvez-vous m’aider ? ») pour engager la conversation au Maroc.',
  };
}
