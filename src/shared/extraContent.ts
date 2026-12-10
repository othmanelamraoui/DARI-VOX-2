import { getTranslations } from './i18n.ts';
import type { DifficultyTier, SpokenLanguage } from './learningPath.ts';
import { PROGRESSIVE_UNITS } from './progressiveCurriculum.ts';
import { CSV_VOCAB_DOMAINS, CSV_VOCAB_ROWS, type CsvVocabDomain } from './csvVocabularyData.ts';
import { SITUATIONS_BATCH_A } from './situationsBatchA.ts';
import { SITUATIONS_BATCH_B } from './situationsBatchB.ts';

export type VocabCategory = 'essentials' | 'travel' | 'family' | 'daily' | 'level100';

export interface VocabWordItem {
  id: string;
  category: VocabCategory;
  domain: string;
  levelHint: number;
  darijaLatin: string;
  darijaArabic: string;
  meaning: Record<SpokenLanguage, string>;
  presentJe?: string;
  exampleDarija?: string;
  exampleArabic?: string;
  exampleTranslation?: Record<SpokenLanguage, string>;
}

const UNIT_TO_VOCAB_CATEGORY: Record<string, VocabCategory> = {
  u1_basics: 'essentials',
  u2_family: 'family',
  u3_food: 'daily',
  u4_vehicles_travel: 'travel',
  u5_foot_leisure: 'travel',
  u6_home_weather: 'daily',
  u7_souk_work: 'travel',
  u8_feelings_health: 'daily',
  u9_stories_nuances: 'level100',
  u10_proverbs_100: 'level100',
  u11_negation: 'essentials',
  u12_verb_tenses: 'essentials',
  u13_pronouns: 'essentials',
  u14_plurals_diminutives: 'daily',
  u15_connectors: 'daily',
  u16_blessings: 'family',
  u17_souk_realestate: 'travel',
  u18_admin_business: 'daily',
  u19_marriage_codes: 'family',
  u20_health_emergencies: 'daily',
  u21_particles: 'level100',
  u22_polysemous_verbs: 'level100',
  u23_humor_banter: 'level100',
  u24_urban_slang: 'level100',
  u25_codeswitching: 'level100',
  u26_regional_dialects: 'travel',
  u27_debate_society: 'level100',
  u28_storytelling: 'level100',
  u29_rare_idioms: 'level100',
  u30_mastery_500: 'level100',
};

const CSV_DOMAIN_TO_CATEGORY: Record<CsvVocabDomain, VocabCategory> = {
  'Salutations et politesse': 'essentials',
  'Pronoms et petits mots': 'essentials',
  'Poser des questions': 'essentials',
  'Nombres et quantités': 'essentials',
  'Couleurs et formes': 'essentials',
  'Décrire': 'essentials',
  'Verbes essentiels': 'essentials',
  'Expressions de tous les jours': 'essentials',
  'Famille': 'family',
  'Personnes et relations': 'family',
  'Émotions et caractère': 'family',
  'Fêtes et religion': 'family',
  'Voyage et transport': 'travel',
  'Ville et directions': 'travel',
  'Souk et achats': 'travel',
  'Au restaurant et au café': 'travel',
  'Argent et banque': 'travel',
  'Nature et météo': 'travel',
  'Loisirs et sport': 'travel',
  'Temps et calendrier': 'daily',
  'Maison': 'daily',
  'Cuisine et ustensiles': 'daily',
  'Aliments': 'daily',
  'Fruits et légumes': 'daily',
  'Épices et herbes': 'daily',
  'Plats et boissons': 'daily',
  'Corps humain': 'daily',
  'Santé': 'daily',
  'Vêtements et beauté': 'daily',
  'Animaux': 'daily',
  'École et études': 'daily',
  'Travail et métiers': 'daily',
  'Téléphone et technologie': 'daily',
  'Papiers et administration': 'daily',
  'Objets du quotidien': 'daily',
  'Autres verbes utiles': 'daily',
};

export const ALL_VOCAB_DOMAINS: readonly string[] = [
  'Parcours 1→500 & Maîtrise',
  ...CSV_VOCAB_DOMAINS,
];

const CURRICULUM_VOCAB_ITEMS: VocabWordItem[] = PROGRESSIVE_UNITS.flatMap((unit) => {
  const category: VocabCategory = UNIT_TO_VOCAB_CATEGORY[unit.id] ?? 'daily';
  return unit.lessons.flatMap((lesson) =>
    lesson.entries.map((entry, idx) => ({
      id: `v_${entry.id}`,
      category,
      domain: 'Parcours 1→500 & Maîtrise',
      levelHint: Math.min(500, Math.max(1, lesson.levelNumber + (idx === 0 ? 0 : Math.min(2, idx)))),
      darijaLatin: entry.darijaLatin,
      darijaArabic: entry.darijaArabic,
      meaning: entry.tr,
      exampleDarija: entry.sentenceLatin,
      exampleArabic: entry.sentenceArabic,
      exampleTranslation: entry.sentenceTr,
    }))
  );
});

const CSV_VOCAB_ITEMS: VocabWordItem[] = CSV_VOCAB_ROWS.map(
  ([id, domainIdx, francais, darijaLatin, darijaArabic, presentJe, niveau]) => {
    const domain = CSV_VOCAB_DOMAINS[domainIdx] ?? 'Expressions de tous les jours';
    const category = CSV_DOMAIN_TO_CATEGORY[domain] ?? 'daily';
    return {
      id,
      category,
      domain,
      levelHint: niveau === 1 ? 15 : 55,
      darijaLatin,
      darijaArabic,
      meaning: {
        fr: francais,
        en: francais,
        es: francais,
        it: francais,
        de: francais,
        nl: francais,
      },
      presentJe: presentJe || undefined,
    };
  }
);

/**
 * Deck « Apprends de nouveaux mots » — 1 532 mots, verbes, expressions et proverbes :
 * 150 entrées du parcours 1→100 + 1 382 mots du lexique marocain complet répartis en 36 domaines.
 */
export const VOCABULARY_DECK: VocabWordItem[] = [
  ...CURRICULUM_VOCAB_ITEMS,
  ...CSV_VOCAB_ITEMS,
];

export type SituationTheme =
  | 'food'
  | 'shopping'
  | 'travel'
  | 'family'
  | 'health'
  | 'work_home'
  | 'practical'
  | 'culture_100';

export const SITUATION_THEMES: readonly SituationTheme[] = [
  'food',
  'shopping',
  'travel',
  'family',
  'health',
  'work_home',
  'practical',
  'culture_100',
];

export const SITUATION_THEME_LABELS: Record<SituationTheme, Record<SpokenLanguage, string>> = {
  food: { fr: 'Café & Cuisine', en: 'Café & Food', es: 'Café y Cocina', it: 'Bar e Cucina', de: 'Café & Küche', nl: 'Café & Eten' },
  shopping: { fr: 'Souk & Achats', en: 'Souk & Shopping', es: 'Zoco y Compras', it: 'Souk e Acquisti', de: 'Souk & Einkaufen', nl: 'Soek & Winkelen' },
  travel: { fr: 'Transport & Voyage', en: 'Travel & Transit', es: 'Viaje y Transporte', it: 'Viaggio e Trasporti', de: 'Reise & Verkehr', nl: 'Reizen & Vervoer' },
  family: { fr: 'Famille & Fêtes', en: 'Family & Feasts', es: 'Familia y Fiestas', it: 'Famiglia e Feste', de: 'Familie & Feste', nl: 'Familie & Feesten' },
  health: { fr: 'Santé & Bien-être', en: 'Health & Care', es: 'Salud y Bienestar', it: 'Salute e Benessere', de: 'Gesundheit & Pflege', nl: 'Gezondheid & Zorg' },
  work_home: { fr: 'Maison & Travail', en: 'Home & Work', es: 'Casa y Trabajo', it: 'Casa e Lavoro', de: 'Zuhause & Arbeit', nl: 'Huis & Werk' },
  practical: { fr: 'Vie pratique & Tech', en: 'Daily & Tech', es: 'Vida práctica', it: 'Vita pratica', de: 'Alltag & Technik', nl: 'Praktisch & Tech' },
  culture_100: { fr: 'Loisirs & Niv. 100', en: 'Leisure & Lv. 100', es: 'Ocio y Nv. 100', it: 'Svago e Lv. 100', de: 'Freizeit & Lv. 100', nl: 'Vrije tijd & Lv. 100' },
};

export interface SituationLine {
  speaker: string;
  darijaLatin: string;
  darijaArabic: string;
  translations: Record<SpokenLanguage, string>;
}

export interface SituationQuestion {
  id: string;
  question: Record<SpokenLanguage, string>;
  options: Record<SpokenLanguage, string[]>;
  correctIndex: number;
  explanation: Record<SpokenLanguage, string>;
}

export interface ListeningSituation {
  id: string;
  theme: SituationTheme;
  levelTag: number;
  accent: 'emerald' | 'majorelle' | 'terracotta' | 'saffron';
  title: Record<SpokenLanguage, string>;
  setting: Record<SpokenLanguage, string>;
  dialogue: SituationLine[];
  questions: SituationQuestion[]; // Toujours exactement 4 questions !
}

/**
 * 55 situations immersives du quotidien marocain — chacune avec conversation audio + 4 questions exactes.
 */
const CORE_LISTENING_SITUATIONS: ListeningSituation[] = [
  {
    id: 'sit_cafe_fes',
    theme: 'food',
    levelTag: 15,
    accent: 'emerald',
    title: {
      fr: 'Au café de la médina à Fès',
      en: 'At a medina café in Fez',
      es: 'En un café de la medina de Fez',
      it: 'Al bar nella medina di Fès',
      de: 'Im Café in der Medina von Fès',
      nl: 'In een café in de medina van Fez',
    },
    setting: {
      fr: 'Youssef commande un thé à la menthe peu sucré et un msemen pour le petit-déjeuner.',
      en: 'Youssef orders a lightly sweetened mint tea and a warm msemen for breakfast.',
      es: 'Youssef pide un té con menta poco dulce y un msemen para desayunar.',
      it: 'Youssef ordina un tè alla menta poco dolce e un msemen per colazione.',
      de: 'Youssef bestellt einen leicht süßen Minztee und ein warmes Msemen zum Frühstück.',
      nl: 'Youssef bestelt muntthee met weinig suiker en een msemen als ontbijt.',
    },
    dialogue: [
      {
        speaker: 'Serveur',
        darijaLatin: 'Sba7 l-khir a khouya, mar7ba bik! Chnou bghiti t-chreb?',
        darijaArabic: 'صباح الخير أخويا، مرحبا بيك! شنو بغيتي تشرب؟',
        translations: { fr: 'Bonjour mon frère, bienvenue ! Que veux-tu boire ?', en: 'Good morning brother, welcome! What would you like to drink?', es: '¡Buenos días hermano, bienvenido! ¿Qué quieres beber?', it: 'Buongiorno fratello, benvenuto! Cosa vuoi bere?', de: 'Guten Morgen mein Freund, willkommen! Was möchtest du trinken?', nl: 'Goedemorgen broeder, welkom! Wat wil je drinken?' },
      },
      {
        speaker: 'Youssef',
        darijaLatin: 'Sba7 n-nour! Bghit wahd berrad d atay b na3na3, walakin naqes soukkar 3afak.',
        darijaArabic: 'صباح النور! بغيت واحد البراد د أتاي بالنعناع، ولكن ناقص سكر عافاك.',
        translations: { fr: 'Bonjour ! Je voudrais une théière de thé à la menthe, mais peu sucré s’il te plaît.', en: 'Good morning! I would like a pot of mint tea, with less sugar please.', es: '¡Buenos días! Quiero una tetera de té con menta, con poco azúcar por favor.', it: 'Buongiorno! Vorrei una teiera di tè alla menta, con poco zucchero per favore.', de: 'Guten Morgen! Ich möchte eine Kanne Minztee, bitte mit wenig Zucker.', nl: 'Goedemorgen! Ik wil graag een pot muntthee, met weinig suiker alstublieft.' },
      },
      {
        speaker: 'Serveur',
        darijaLatin: '3la rassi w 3iniya! Wash bghiti chi 7aja takoulha m3ah?',
        darijaArabic: 'على راسي وعينيا! واش بغيتي شي حاجة تاكلها معاه؟',
        translations: { fr: 'Avec grand plaisir ! Tu veux manger quelque chose avec ?', en: 'With pleasure! Do you want something to eat with it?', es: '¡Con mucho gusto! ¿Quieres comer algo con el té?', it: 'Con piacere! Vuoi mangiare qualcosa insieme?', de: 'Sehr gerne! Möchtest du etwas dazu essen?', nl: 'Met plezier! Wil je er iets bij eten?' },
      },
      {
        speaker: 'Youssef',
        darijaLatin: 'Iyyeh, 3tini jouj msemen skhounin b l-3ssel. Ch7al koulchi 3afak?',
        darijaArabic: 'إيه، عطيني جوج مسمن سخونين بالعسل. شحال كلشي عافاك؟',
        translations: { fr: 'Oui, donne-moi deux msemen chauds au miel. Combien coûte le tout s’il te plaît ?', en: 'Yes, give me two hot msemen with honey. How much is everything please?', es: 'Sí, dame dos msemen calientes con miel. ¿Cuánto es todo por favor?', it: 'Sì, dammi due msemen caldi col miele. Quanto viene tutto per favore?', de: 'Ja, gib mir zwei warme Msemen mit Honig. Wie viel kostet alles zusammen?', nl: 'Ja, geef me twee warme msemen met honing. Hoeveel is alles samen?' },
      },
      {
        speaker: 'Serveur',
        darijaLatin: 'Koulchi b 3achrin dirham. Bssa7a w ra7a!',
        darijaArabic: 'كلشي بعشرين درهم. بالصحة والراحة!',
        translations: { fr: 'Le tout fait 20 dirhams. Bon appétit !', en: 'Everything is 20 dirhams. Enjoy!', es: 'Todo cuesta 20 dírhams. ¡Buen provecho!', it: 'Tutto viene 20 dirham. Buon appetito!', de: 'Alles zusammen 20 Dirham. Guten Appetit!', nl: 'Alles samen is 20 dirham. Eet smakelijk!' },
      },
    ],
    questions: [
      {
        id: 'q1',
        question: { fr: 'Quelle boisson commande Youssef ?', en: 'What drink does Youssef order?', es: '¿Qué bebida pide Youssef?', it: 'Che bevanda ordina Youssef?', de: 'Welches Getränk bestellt Youssef?', nl: 'Welk drankje bestelt Youssef?' },
        options: {
          fr: ['Un café noir très fort', 'Une théière de thé à la menthe', 'Un jus d’orange frais'],
          en: ['A strong black coffee', 'A pot of mint tea', 'A fresh orange juice'],
          es: ['Un café negro fuerte', 'Una tetera de té con menta', 'Un zumo de naranja'],
          it: ['Un caffè nero forte', 'Una teiera di tè alla menta', 'Una spremuta d’arancia'],
          de: ['Einen starken schwarzen Kaffee', 'Eine Kanne Minztee', 'Einen Orangensaft'],
          nl: ['Een sterke zwarte koffie', 'Een pot muntthee', 'Een verse sinaasappelsap'],
        },
        correctIndex: 1,
        explanation: { fr: 'Il demande « wahd berrad d atay b na3na3 ».', en: 'He asks for "wahd berrad d atay b na3na3".', es: 'Pide "wahd berrad d atay b na3na3".', it: 'Chiede "wahd berrad d atay b na3na3".', de: 'Er bestellt „wahd berrad d atay b na3na3“.', nl: 'Hij vraagt om "wahd berrad d atay b na3na3".' },
      },
      {
        id: 'q2',
        question: { fr: 'Quelle précision donne-t-il sur le sucre ?', en: 'What detail does he specify about sugar?', es: '¿Qué pide respecto al azúcar?', it: 'Cosa specifica sullo zucchero?', de: 'Was sagt er zum Zucker?', nl: 'Wat vraagt hij over de suiker?' },
        options: {
          fr: ['Peu sucré (naqes soukkar)', 'Très sucré', 'Avec du lait'],
          en: ['Less sugar (naqes soukkar)', 'Extra sweet', 'With milk'],
          es: ['Poco azúcar (naqes soukkar)', 'Muy dulce', 'Con leche'],
          it: ['Poco zucchero (naqes soukkar)', 'Molto dolce', 'Con latte'],
          de: ['Wenig Zucker (naqes soukkar)', 'Sehr süß', 'Mit Milch'],
          nl: ['Weinig suiker (naqes soukkar)', 'Heel zoet', 'Met melk'],
        },
        correctIndex: 0,
        explanation: { fr: '« Naqes soukkar » = moins de sucre.', en: '"Naqes soukkar" = less sugar.', es: '"Naqes soukkar" = menos azúcar.', it: '"Naqes soukkar" = meno zucchero.', de: '„Naqes soukkar“ = weniger Zucker.', nl: '"Naqes soukkar" = minder suiker.' },
      },
      {
        id: 'q3',
        question: { fr: 'Que choisit-il à manger ?', en: 'What does he choose to eat?', es: '¿Qué elige para comer?', it: 'Cosa sceglie da mangiare?', de: 'Was bestellt er zu essen?', nl: 'Wat kiest hij om te eten?' },
        options: {
          fr: ['Un tajine au poulet', 'Deux msemen chauds au miel', 'Des olives noires'],
          en: ['Chicken tagine', 'Two warm msemen with honey', 'Black olives'],
          es: ['Tayín de pollo', 'Dos msemen calientes con miel', 'Aceitunas negras'],
          it: ['Tajine di pollo', 'Due msemen caldi col miele', 'Olive nere'],
          de: ['Hähnchen-Tajine', 'Zwei warme Msemen mit Honig', 'Schwarze Oliven'],
          nl: ['Kiptajine', 'Twee warme msemen met honing', 'Zwarte olijven'],
        },
        correctIndex: 1,
        explanation: { fr: '« Jouj msemen skhounin b l-3ssel » = deux msemen chauds au miel.', en: '"Jouj msemen skhounin b l-3ssel" = two warm msemen with honey.', es: '"Jouj" = dos, "l-3ssel" = miel.', it: '"Jouj" = due, "l-3ssel" = miele.', de: '„Jouj“ = zwei, „l-3ssel“ = Honig.', nl: '"Jouj" = twee, "l-3ssel" = honing.' },
      },
      {
        id: 'q4',
        question: { fr: 'Quel est le prix total annoncé par le serveur ?', en: 'What total price does the waiter announce?', es: '¿Cuál es el precio total?', it: 'Qual è il prezzo totale?', de: 'Wie hoch ist der Gesamtpreis?', nl: 'Wat is de totale prijs?' },
        options: {
          fr: ['10 dirhams', '20 dirhams (3achrin dirham)', '50 dirhams'],
          en: ['10 dirhams', '20 dirhams (3achrin dirham)', '50 dirhams'],
          es: ['10 dírhams', '20 dírhams (3achrin dirham)', '50 dírhams'],
          it: ['10 dirham', '20 dirham (3achrin dirham)', '50 dirham'],
          de: ['10 Dirham', '20 Dirham (3achrin dirham)', '50 Dirham'],
          nl: ['10 dirham', '20 dirham (3achrin dirham)', '50 dirham'],
        },
        correctIndex: 1,
        explanation: { fr: '« 3achrin dirham » = 20 dirhams.', en: '"3achrin dirham" = 20 dirhams.', es: '"3achrin" = veinte.', it: '"3achrin" = venti.', de: '„3achrin“ = zwanzig.', nl: '"3achrin" = twintig.' },
      },
    ],
  },
  {
    id: 'sit_taxi_marrakech',
    theme: 'travel',
    levelTag: 45,
    accent: 'terracotta',
    title: {
      fr: 'Dans le petit taxi à Marrakech',
      en: 'In a petit taxi in Marrakech',
      es: 'En un petit taxi en Marrakech',
      it: 'Nel petit taxi a Marrakech',
      de: 'Im Petit Taxi in Marrakesch',
      nl: 'In de petit taxi in Marrakech',
    },
    setting: {
      fr: 'Salma prend un taxi vers la gare et vérifie le compteur et le trajet.',
      en: 'Salma takes a taxi to the train station and checks the meter and travel time.',
      es: 'Salma toma un taxi a la estación y pregunta por el taxímetro y la duración.',
      it: 'Salma prende un taxi per la stazione e controlla tassametro e durata.',
      de: 'Salma fährt mit dem Taxi zum Bahnhof und fragt nach Taxameter und Fahrzeit.',
      nl: 'Salma neemt een taxi naar het station en vraagt naar de meter en reistijd.',
    },
    dialogue: [
      {
        speaker: 'Salma',
        darijaLatin: 'Salam 3alikoum! Wash ghadi l-mahatta dial t-train 3afak?',
        darijaArabic: 'السلام عليكم! واش غادي للمحطة ديال التران عافاك؟',
        translations: { fr: 'Bonjour ! Vous allez à la gare ferroviaire s’il vous plaît ?', en: 'Hello! Are you heading to the train station please?', es: '¡Hola! ¿Va a la estación de tren por favor?', it: 'Salve! Va alla stazione dei treni per favore?', de: 'Hallo! Fahren Sie bitte zum Bahnhof?', nl: 'Hallo! Gaat u naar het treinstation alstublieft?' },
      },
      {
        speaker: 'Chauffeur',
        darijaLatin: 'Iyyeh a benti, tel3i mar7ba!',
        darijaArabic: 'إيه أبنتي، طلعي مرحبا!',
        translations: { fr: 'Oui ma fille, monte bienvenue !', en: 'Yes my daughter, hop in welcome!', es: '¡Sí hija, sube bienvenida!', it: 'Sì cara, sali pure benvenuta!', de: 'Ja gern, steig ein willkommen!', nl: 'Ja hoor, stap maar in welkom!' },
      },
      {
        speaker: 'Salma',
        darijaLatin: 'Choukran! 3afak dir l-compteur, w ch7al dial l-weqt bach nousslo?',
        darijaArabic: 'شكرا! عافاك دير الكونتور، وشحال ديال الوقت باش نوصلو؟',
        translations: { fr: 'Merci ! Mettez le compteur s’il vous plaît, et combien de temps pour arriver ?', en: 'Thanks! Please turn on the meter, and how long to get there?', es: '¡Gracias! Pon el taxímetro por favor, ¿cuánto tardaremos?', it: 'Grazie! Accenda il tassametro per favore, quanto ci vuole?', de: 'Danke! Bitte das Taxameter an, wie lange brauchen wir?', nl: 'Bedankt! Zet de meter aan alstublieft, hoelang duurt het?' },
      },
      {
        speaker: 'Chauffeur',
        darijaLatin: 'Ha houwa khddam! Ma kaynch z-z7am l-youm, 3achra d-dqayeq w nkounou temma.',
        darijaArabic: 'ها هو خدام! ما كاينش الزحام اليوم، عشرة الدقايق ونكونو تما.',
        translations: { fr: 'Le voilà allumé ! Il n’y a pas de bouchons aujourd’hui, 10 minutes et on y est.', en: 'It is on! There is no traffic today, 10 minutes and we will be there.', es: '¡Ya está puesto! Hoy no hay tráfico, en 10 minutos llegamos.', it: 'Ecco fatto! Oggi non c’è traffico, in 10 minuti siamo lì.', de: 'Läuft schon! Heute kein Stau, in 10 Minuten sind wir da.', nl: 'Hij staat aan! Geen file vandaag, over 10 minuten zijn we er.' },
      },
    ],
    questions: [
      {
        id: 't1',
        question: { fr: 'Où veut aller Salma ?', en: 'Where does Salma want to go?', es: '¿A dónde quiere ir Salma?', it: 'Dove vuole andare Salma?', de: 'Wohin möchte Salma fahren?', nl: 'Waar wil Salma naartoe?' },
        options: {
          fr: ['À l’aéroport', 'À la gare de train', 'À la plage'],
          en: ['To the airport', 'To the train station', 'To the beach'],
          es: ['Al aeropuerto', 'A la estación de tren', 'A la playa'],
          it: ['All’aeroporto', 'Alla stazione dei treni', 'Alla spiaggia'],
          de: ['Zum Flughafen', 'Zum Bahnhof', 'Zum Strand'],
          nl: ['Naar de luchthaven', 'Naar het treinstation', 'Naar het strand'],
        },
        correctIndex: 1,
        explanation: { fr: '« L-mahatta dial t-train » = la gare ferroviaire.', en: '"L-mahatta dial t-train" = the train station.', es: '"L-mahatta dial t-train" = la estación de tren.', it: '"L-mahatta dial t-train" = la stazione dei treni.', de: '„L-mahatta dial t-train“ = der Bahnhof.', nl: '"L-mahatta dial t-train" = het treinstation.' },
      },
      {
        id: 't2',
        question: { fr: 'Que demande poliment Salma au chauffeur ?', en: 'What does Salma politely ask the driver?', es: '¿Qué pide Salma educadamente?', it: 'Cosa chiede gentilmente Salma?', de: 'Worum bittet Salma höflich?', nl: 'Wat vraagt Salma beleefd?' },
        options: {
          fr: ['D’allumer le compteur', 'D’ouvrir la radio', 'De s’arrêter à la pharmacie'],
          en: ['To turn on the meter', 'To turn on the radio', 'To stop at a pharmacy'],
          es: ['Que ponga el taxímetro', 'Que encienda la radio', 'Que pare en la farmacia'],
          it: ['Di accendere il tassametro', 'Di accendere la radio', 'Di fermarsi in farmacia'],
          de: ['Das Taxameter einzuschalten', 'Das Radio anzumachen', 'An der Apotheke zu halten'],
          nl: ['De meter aan te zetten', 'De radio aan te zetten', 'Bij de apotheek te stoppen'],
        },
        correctIndex: 0,
        explanation: { fr: '« Dir l-compteur » = mets le compteur.', en: '"Dir l-compteur" = turn on the meter.', es: '"Dir l-compteur" = pon el taxímetro.', it: '"Dir l-compteur" = accendi il tassametro.', de: '„Dir l-compteur“ = Taxameter an.', nl: '"Dir l-compteur" = zet de meter aan.' },
      },
      {
        id: 't3',
        question: { fr: 'Comment est la circulation aujourd’hui ?', en: 'How is the traffic today?', es: '¿Cómo está el tráfico hoy?', it: 'Com’è il traffico oggi?', de: 'Wie ist der Verkehr heute?', nl: 'Hoe is het verkeer vandaag?' },
        options: {
          fr: ['Il y a d’énormes embouteillages', 'Il n’y a pas de bouchons (ma kaynch z-z7am)', 'La route est fermée'],
          en: ['Heavy traffic jam', 'No traffic (ma kaynch z-z7am)', 'The road is closed'],
          es: ['Mucho atasco', 'No hay tráfico (ma kaynch z-z7am)', 'La calle está cerrada'],
          it: ['Traffico bloccato', 'Nessun traffico (ma kaynch z-z7am)', 'Strada chiusa'],
          de: ['Starker Stau', 'Kein Stau (ma kaynch z-z7am)', 'Straße gesperrt'],
          nl: ['Zware file', 'Geen file (ma kaynch z-z7am)', 'De weg is dicht'],
        },
        correctIndex: 1,
        explanation: { fr: '« Ma kaynch z-z7am » = il n’y a pas de foule / bouchons.', en: '"Z-z7am" means traffic/crowd; "ma kaynch" means there is none.', es: '"Z-z7am" = tráfico/multitud.', it: '"Z-z7am" = traffico/folla.', de: '„Z-z7am“ = Stau/Gedränge.', nl: '"Z-z7am" = file/drukte.' },
      },
      {
        id: 't4',
        question: { fr: 'Combien de temps dure le trajet ?', en: 'How long will the ride take?', es: '¿Cuánto durará el trayecto?', it: 'Quanto dura il tragitto?', de: 'Wie lange dauert die Fahrt?', nl: 'Hoelang duurt de rit?' },
        options: {
          fr: ['10 minutes (3achra d-dqayeq)', '45 minutes', '1 heure'],
          en: ['10 minutes (3achra d-dqayeq)', '45 minutes', '1 hour'],
          es: ['10 minutos (3achra d-dqayeq)', '45 minutos', '1 hora'],
          it: ['10 minuti (3achra d-dqayeq)', '45 minuti', '1 ora'],
          de: ['10 Minuten (3achra d-dqayeq)', '45 Minuten', '1 Stunde'],
          nl: ['10 minuten (3achra d-dqayeq)', '45 minuten', '1 uur'],
        },
        correctIndex: 0,
        explanation: { fr: '« 3achra d-dqayeq » = 10 minutes.', en: '"3achra d-dqayeq" = 10 minutes.', es: '"3achra d-dqayeq" = 10 minutos.', it: '"3achra d-dqayeq" = 10 minuti.', de: '„3achra d-dqayeq“ = 10 Minuten.', nl: '"3achra d-dqayeq" = 10 minuten.' },
      },
    ],
  },
  {
    id: 'sit_proverbe_n100',
    theme: 'culture_100',
    levelTag: 95,
    accent: 'majorelle',
    title: {
      fr: 'Débat entre amis · Niveau 100',
      en: 'Friends’ debate · Level 100',
      es: 'Debate entre amigos · Nivel 100',
      it: 'Dibattito tra amici · Livello 100',
      de: 'Gespräch unter Freunden · Level 100',
      nl: 'Gesprek tussen vrienden · Niveau 100',
    },
    setting: {
      fr: 'Amine hésite à lancer son atelier artisanal ; Nadia l’encourage avec de la darija soutenue.',
      en: 'Amine hesitates to launch his craft workshop; Nadia encourages him in nuanced Level 100 Darija.',
      es: 'Amine duda si abrir su taller artesanal; Nadia le anima con dariya avanzado.',
      it: 'Amine esita ad aprire la sua bottega; Nadia lo incoraggia in darija avanzato.',
      de: 'Amine zögert mit seiner Werkstatt; Nadia ermutigt ihn in anspruchsvollem Darija.',
      nl: 'Amine twijfelt over zijn atelier; Nadia moedigt hem aan in gevorderd Darija.',
    },
    dialogue: [
      {
        speaker: 'Amine',
        darijaLatin: 'Ssa7a a Nadia, bghit n-bda machrou3i, walakin khayef la ma y-nje7ch men l-lwel.',
        darijaArabic: 'الصراحة أ نادية، بغيت نبدا مشروعي، ولكن خايف لا ما ينجحش من اللول.',
        translations: { fr: 'Franchement Nadia, je veux lancer mon projet, mais j’ai peur qu’il ne réussisse pas dès le début.', en: 'Honestly Nadia, I want to start my project, but I fear it won’t succeed right away.', es: 'Sinceramente Nadia, quiero lanzar mi proyecto, pero temo que no funcione al principio.', it: 'Sinceramente Nadia, voglio avviare il mio progetto, ma temo non riesca subito.', de: 'Ehrlich gesagt Nadia, ich will mein Projekt starten, habe aber Angst, dass es nicht sofort klappt.', nl: 'Eerlijk Nadia, ik wil mijn project starten, maar ik ben bang dat het niet meteen lukt.' },
      },
      {
        speaker: 'Nadia',
        darijaLatin: 'Lli bgha l-3ssel yssber l qris n-n7el! Koulchi kay-bda sghir w kay-kber b s-sber.',
        darijaArabic: 'اللي بغا العسل يصبر لقريص النحل! كلشي كيبدا صغير وكيكبر بالصبر.',
        translations: { fr: 'Qui veut le miel doit supporter la piqûre des abeilles ! Tout commence petit et grandit avec patience.', en: 'Who wants honey must endure the bee sting! Everything starts small and grows with patience.', es: '¡Quien quiere miel aguanta la picadura! Todo empieza pequeño y crece con paciencia.', it: 'Chi vuole il miele sopporta la puntura! Tutto inizia piccolo e cresce con pazienza.', de: 'Wer Honig will, erträgt den Bienenstich! Alles fängt klein an und wächst mit Geduld.', nl: 'Wie honing wil, verdraagt de bijensteek! Alles begint klein en groeit met geduld.' },
      },
      {
        speaker: 'Amine',
        darijaLatin: '3endek l-7eqq… koun ghir bdit l-3am lli fat bla ma n-tsenna.',
        darijaArabic: 'عندك الحق… كون غير بديت العام اللي فات بلا ما نتسنى.',
        translations: { fr: 'Tu as raison… si seulement j’avais commencé l’an dernier sans attendre.', en: 'You are right… if only I had started last year without waiting.', es: 'Tienes razón… ojalá hubiera empezado el año pasado sin esperar.', it: 'Hai ragione… se solo avessi iniziato l’anno scorso senza aspettare.', de: 'Du hast recht… hätte ich doch letztes Jahr einfach angefangen.', nl: 'Je hebt gelijk… was ik vorig jaar maar begonnen zonder te wachten.' },
      },
      {
        speaker: 'Nadia',
        darijaLatin: 'Lli fat mat! Ana m3ak, l-yedd l-we7da ma katseffeqch.',
        darijaArabic: 'اللي فات مات! أنا معاك، اليد الوحدة ما كتصفقش.',
        translations: { fr: 'Ce qui est passé est passé ! Je suis avec toi, une seule main ne peut applaudir.', en: 'What is past is past! I am with you — one hand alone cannot clap.', es: '¡Lo pasado, pasado está! Estoy contigo, una sola mano no aplaude.', it: 'Quel che è stato è stato! Sono con te, una mano sola non applaude.', de: 'Vergangen ist vergangen! Ich helfe dir — eine Hand allein klatscht nicht.', nl: 'Wat voorbij is, is voorbij! Ik sta achter je, één hand alleen klapt niet.' },
      },
    ],
    questions: [
      {
        id: 'n1',
        question: { fr: 'Pourquoi Amine hésite-t-il ?', en: 'Why is Amine hesitating?', es: '¿Por qué duda Amine?', it: 'Perché Amine esita?', de: 'Warum zögert Amine?', nl: 'Waarom twijfelt Amine?' },
        options: {
          fr: ['Il a peur que son projet ne marche pas tout de suite', 'Il veut déménager à l’étranger', 'Il n’a pas trouvé de local'],
          en: ['He fears his project might not succeed right away', 'He wants to move abroad', 'He could not find a shop'],
          es: ['Teme que su proyecto no triunfe al inicio', 'Quiere mudarse al extranjero', 'No encontró local'],
          it: ['Teme che il progetto non riesca subito', 'Vuole trasferirsi all’estero', 'Non ha trovato un locale'],
          de: ['Er fürchtet, sein Projekt klappt nicht sofort', 'Er will ins Ausland ziehen', 'Er findet keinen Laden'],
          nl: ['Hij is bang dat zijn project niet meteen slaagt', 'Hij wil emigreren', 'Hij vond geen pand'],
        },
        correctIndex: 0,
        explanation: { fr: '« Khayef la ma y-nje7ch men l-lwel » = peur qu’il ne réussisse pas dès le début.', en: '"Khayef la ma y-nje7ch men l-lwel".', es: '"Khayef la ma y-nje7ch men l-lwel".', it: '"Khayef la ma y-nje7ch men l-lwel".', de: '„Khayef la ma y-nje7ch men l-lwel“.', nl: '"Khayef la ma y-nje7ch men l-lwel".' },
      },
      {
        id: 'n2',
        question: { fr: 'Quel conseil donne Nadia avec son premier proverbe ?', en: 'What advice does Nadia give with her first proverb?', es: '¿Qué aconseja Nadia con su primer refrán?', it: 'Cosa consiglia Nadia col primo proverbio?', de: 'Welchen Rat gibt Nadia mit ihrem ersten Sprichwort?', nl: 'Welk advies geeft Nadia met haar eerste spreekwoord?' },
        options: {
          fr: ['Il faut abandonner si c’est difficile', 'Il faut accepter l’effort et la patience pour réussir', 'Il faut acheter du miel avant de travailler'],
          en: ['Give up if it gets hard', 'Accept effort and patience to earn rewards', 'Buy honey before working'],
          es: ['Rendirse si es difícil', 'Aceptar esfuerzo y paciencia para lograrlo', 'Comprar miel antes'],
          it: ['Arrendersi se è difficile', 'Accettare impegno e pazienza per riuscire', 'Comprare miele prima'],
          de: ['Aufgeben wenn es schwer wird', 'Anstrengung und Geduld für Erfolg akzeptieren', 'Vorher Honig kaufen'],
          nl: ['Opgeven als het lastig wordt', 'Inzet en geduld accepteren voor succes', 'Eerst honing kopen'],
        },
        correctIndex: 1,
        explanation: { fr: 'Le proverbe du miel et des abeilles encourage la persévérance.', en: 'The honey & bees proverb champions perseverance.', es: 'El refrán anima a perseverar.', it: 'Il proverbio incoraggia la costanza.', de: 'Das Sprichwort ermutigt zur Ausdauer.', nl: 'Het spreekwoord moedigt doorzettingsvermogen aan.' },
      },
      {
        id: 'n3',
        question: { fr: 'Que regrette Amine ?', en: 'What does Amine regret?', es: '¿De qué se arrepiente Amine?', it: 'Di cosa si rammarica Amine?', de: 'Was bedauert Amine?', nl: 'Waar heeft Amine spijt van?' },
        options: {
          fr: ['De ne pas avoir commencé l’an dernier', 'D’avoir trop dépensé', 'De ne pas avoir appelé sa famille'],
          en: ['Not starting last year', 'Spending too much', 'Not calling his family'],
          es: ['No haber empezado el año pasado', 'Haber gastado demasiado', 'No llamar a su familia'],
          it: ['Non aver iniziato l’anno scorso', 'Aver speso troppo', 'Non aver chiamato la famiglia'],
          de: ['Nicht letztes Jahr begonnen zu haben', 'Zu viel ausgegeben zu haben', 'Nicht angerufen zu haben'],
          nl: ['Niet vorig jaar begonnen te zijn', 'Te veel uitgegeven te hebben', 'Zijn familie niet gebeld te hebben'],
        },
        correctIndex: 0,
        explanation: { fr: '« Koun ghir bdit l-3am lli fat » = si seulement j’avais commencé l’an dernier.', en: '"Koun ghir bdit l-3am lli fat".', es: '"L-3am lli fat" = el año pasado.', it: '"L-3am lli fat" = l’anno scorso.', de: '„L-3am lli fat“ = letztes Jahr.', nl: '"L-3am lli fat" = vorig jaar.' },
      },
      {
        id: 'n4',
        question: { fr: 'Que propose Nadia à la fin avec « L-yedd l-we7da ma katseffeqch » ?', en: 'What does Nadia offer at the end with "L-yedd l-we7da ma katseffeqch"?', es: '¿Qué ofrece Nadia al final?', it: 'Cosa propone Nadia alla fine?', de: 'Was bietet Nadia am Ende an?', nl: 'Wat biedt Nadia aan het einde aan?' },
        options: {
          fr: ['De travailler ensemble pour l’aider', 'De partir en vacances', 'D’attendre encore un an'],
          en: ['To team up and help him', 'To go on vacation', 'To wait another year'],
          es: ['Trabajar juntos y ayudarle', 'Irse de vacaciones', 'Esperar un año más'],
          it: ['Collaborare e aiutarlo', 'Andare in vacanza', 'Aspettare un altro anno'],
          de: ['Zusammenzuarbeiten und ihm zu helfen', 'In den Urlaub zu fahren', 'Noch ein Jahr zu warten'],
          nl: ['Samen te werken en hem te helpen', 'Op vakantie te gaan', 'Nog een jaar te wachten'],
        },
        correctIndex: 0,
        explanation: { fr: '« Une seule main ne peut applaudir » = on réussit mieux ensemble.', en: '"One hand cannot clap alone" = teamwork wins.', es: '"Una sola mano no aplaude" = juntos se logra.', it: '"Una mano sola non applaude" = insieme è meglio.', de: '„Eine Hand allein klatscht nicht“ = gemeinsam stark.', nl: '"Eén hand alleen klapt niet" = samen sterk.' },
      },
    ],
  },
];

export const LISTENING_SITUATIONS: ListeningSituation[] = [
  ...CORE_LISTENING_SITUATIONS,
  ...SITUATIONS_BATCH_A,
  ...SITUATIONS_BATCH_B,
].sort((a, b) => a.levelTag - b.levelTag);

export interface AsadChatMessage {
  id: string;
  sender: 'asad' | 'user';
  darijaLatin: string;
  darijaArabic?: string;
  translation: string;
  isClosingTea?: boolean;
}

export const PREMIUM_MAX_USER_MESSAGES = 5;

export function getAsadOpeningMessage(lang: SpokenLanguage, tier: DifficultyTier): AsadChatMessage {
  if (tier >= 4) {
    const translations: Record<SpokenLanguage, string> = {
      fr: 'Salam mon ami ! Content de te voir — raconte-moi comment se passe ta journée ou ce que tu prévois ce soir ?',
      en: 'Salam my friend! Great to see you — tell me how your day is going or what you have planned tonight?',
      es: '¡Salam amigo! Qué alegría verte — cuéntame cómo va tu día o qué planes tienes esta noche.',
      it: 'Salam amico! Che piacere vederti — raccontami com’è la tua giornata o cosa fai stasera.',
      de: 'Salam mein Freund! Schön dich zu sehen — erzähl mal, wie dein Tag läuft oder was du heute Abend vorhast.',
      nl: 'Salam vriend! Leuk je te zien — vertel eens hoe je dag gaat of wat je vanavond gaat doen.',
    };
    return {
      id: 'asad_open',
      sender: 'asad',
      darijaLatin: 'Salam a sa7bi! Fer7an bzzaf b choufatek — 3awed liya kifach daz nharek l-youm?',
      darijaArabic: 'السلام أ صاحبي! فرحان بزاف بشوفتك — عاود ليا كيفاش داز نهارك اليوم؟',
      translation: translations[lang],
    };
  }

  const translations: Record<SpokenLanguage, string> = {
    fr: 'Salam ! Je suis Asad. Comment vas-tu aujourd’hui ? (On a 5 échanges ensemble avant le thé !)',
    en: 'Salam! I am Asad. How are you today? (We have 5 messages together before tea!)',
    es: '¡Salam! Soy Asad. ¿Cómo estás hoy? (¡Tenemos 5 mensajes juntos antes del té!)',
    it: 'Salam! Sono Asad. Come stai oggi? (Abbiamo 5 messaggi insieme prima del tè!)',
    de: 'Salam! Ich bin Asad. Wie geht es dir heute? (Wir haben 5 Nachrichten vor dem Tee!)',
    nl: 'Salam! Ik ben Asad. Hoe gaat het vandaag? (We hebben 5 berichten samen voor de thee!)',
  };

  return {
    id: 'asad_open',
    sender: 'asad',
    darijaLatin: 'Salam! Ana Asad. Labas 3lik l-youm?',
    darijaArabic: 'السلام! أنا أسد. لاباس عليك اليوم؟',
    translation: translations[lang],
  };
}

/**
 * Réponse interactive d'Asad pour l'espace Premium (exactement 5 messages utilisateur).
 * Au 5e message, Asad conclut avec la phrase signature sur le thé au ne3na3 et bslama 3lik, et la conversation s'arrête.
 */
export function getAsadPremiumReply(params: {
  userMessageNumber: number; // 1..5
  userText: string;
  language: SpokenLanguage;
  tier: DifficultyTier;
}): { reply: AsadChatMessage; ended: boolean; quickReplies: string[] } {
  const { userMessageNumber, userText, language } = params;
  const t = getTranslations(language);
  const lower = userText.toLowerCase();

  // 5e message → clôture obligatoire avec le thé au ne3na3 + bslama 3lik !
  if (userMessageNumber >= PREMIUM_MAX_USER_MESSAGES) {
    return {
      ended: true,
      quickReplies: [],
      reply: {
        id: `asad_close_${Date.now()}`,
        sender: 'asad',
        darijaLatin: `Tbarkellah 3lik ! ${t.premium.teaClosingLine}`,
        darijaArabic: 'تبارك الله عليك! دابا وقت أتاي بالنعناع، بالسلامة عليك!',
        translation: t.premium.teaClosingLine,
        isClosingTea: true,
      },
    };
  }

  if (userMessageNumber === 1) {
    const mentionsGood = lower.includes('labas') || lower.includes('bien') || lower.includes('good') || lower.includes('hamd');
    const trans: Record<SpokenLanguage, string> = {
      fr: mentionsGood
        ? 'Dieu merci ! Moi aussi je vais super bien à Fès. Tu as déjà mangé ou bu un bon thé aujourd’hui ?'
        : 'Je suis content de discuter avec toi ! Dis-moi, qu’est-ce que tu aimes le plus au Maroc ?',
      en: mentionsGood
        ? 'Thank God! I am doing great here in Fez too. Have you had a good meal or mint tea today?'
        : 'So glad to chat with you! Tell me, what do you love most about Morocco?',
      es: mentionsGood
        ? '¡Gracias a Dios! Yo también estoy genial en Fez. ¿Ya comiste o tomaste un té hoy?'
        : '¡Qué alegría charlar contigo! Dime, ¿qué es lo que más te gusta de Marruecos?',
      it: mentionsGood
        ? 'Grazie a Dio! Anch’io sto benissimo a Fès. Hai già mangiato o bevuto un buon tè oggi?'
        : 'Che bello parlare con te! Dimmi, cosa ami di più del Marocco?',
      de: mentionsGood
        ? 'Gott sei Dank! Mir geht es in Fès auch super. Hast du heute schon gegessen oder Tee getrunken?'
        : 'Schön mit dir zu plaudern! Sag mal, was gefällt dir an Marokko am meisten?',
      nl: mentionsGood
        ? 'Godzijdank! Met mij gaat het ook geweldig in Fez. Heb je vandaag al gegeten of thee gedronken?'
        : 'Leuk om met je te kletsen! Vertel eens, wat vind je het mooist aan Marokko?',
    };
    return {
      ended: false,
      quickReplies: ['Bghit atay b na3na3!', 'Kan-bghi tajine w l-medina', 'Mazal ma klit'],
      reply: {
        id: `asad_r1_${Date.now()}`,
        sender: 'asad',
        darijaLatin: mentionsGood
          ? 'Lhamdoulillah! 7tta ana bikhir f Fes. Wash chrebti chi atay l-youm?'
          : 'Mar7ba bik! Goul liya, chnou kay-3ejbek bzzaf f l-Maghrib?',
        darijaArabic: mentionsGood
          ? 'الحمد لله! حتى أنا بخير ففاس. واش شربتي شي أتاي اليوم؟'
          : 'مرحبا بيك! قول ليا، شنو كيعجبك بزاف فالمغرب؟',
        translation: trans[language],
      },
    };
  }

  if (userMessageNumber === 2) {
    const trans: Record<SpokenLanguage, string> = {
      fr: 'Excellent choix ! En darija, on dit toujours « Bssa7a ». Quelle ville du Maroc aimerais-tu visiter : Fès, Marrakech ou Tanger ?',
      en: 'Great choice! In Darija we always say "Bssa7a". Which Moroccan city would you love to visit: Fez, Marrakech or Tangier?',
      es: '¡Gran elección! ¿Qué ciudad de Marruecos te gustaría visitar: Fez, Marrakech o Tánger?',
      it: 'Ottima scelta! Quale città del Marocco vorresti visitare: Fès, Marrakech o Tangeri?',
      de: 'Tolle Wahl! Welche Stadt in Marokko möchtest du besuchen: Fès, Marrakesch oder Tanger?',
      nl: 'Goede keuze! Welke stad in Marokko wil je graag bezoeken: Fez, Marrakech of Tanger?',
    };
    return {
      ended: false,
      quickReplies: ['Bghit n-zour Fes!', 'Marrakech wa3ra bzzaf', 'Tanja w l-bahr'],
      reply: {
        id: `asad_r2_${Date.now()}`,
        sender: 'asad',
        darijaLatin: 'Zwin bzzaf! Ina medina f l-Maghrib bghiti t-zour: Fes, Marrakech wella Tanja?',
        darijaArabic: 'زوين بزاف! إنا مدينة فالمغرب بغيتي تزور: فاس، مراكش ولا طنجة؟',
        translation: trans[language],
      },
    };
  }

  if (userMessageNumber === 3) {
    const trans: Record<SpokenLanguage, string> = {
      fr: 'Magnifique ! Tu te débrouilles vraiment bien. Avec qui as-tu le plus envie de parler darija dans la vraie vie ?',
      en: 'Wonderful! You are doing so well. Who are you most excited to speak Darija with in real life?',
      es: '¡Maravilloso! Lo haces genial. ¿Con quién tienes más ganas de hablar dariya?',
      it: 'Meraviglioso! Te la cavi benissimo. Con chi hai più voglia di parlare darija?',
      de: 'Wunderbar! Du machst das super. Mit wem möchtest du im echten Leben Darija sprechen?',
      nl: 'Prachtig! Je doet het geweldig. Met wie wil je het liefst Darija spreken?',
    };
    return {
      ended: false,
      quickReplies: ['M3a l-3a2ila diali', 'M3a s7abi', 'F s-safar f l-Maghrib'],
      reply: {
        id: `asad_r3_${Date.now()}`,
        sender: 'asad',
        darijaLatin: 'Wa3er! Tbarkellah 3lik. M3a men bghiti thder darija bzzaf?',
        darijaArabic: 'واعر! تبارك الله عليك. مع من بغيتي تهدر دارجة بزاف؟',
        translation: trans[language],
      },
    };
  }

  // userMessageNumber === 4 (avant-dernier message)
  const trans: Record<SpokenLanguage, string> = {
    fr: 'C’est une superbe motivation ! Dis-moi un dernier mot ou une phrase en darija avant qu’on fasse la pause thé !',
    en: 'What a wonderful motivation! Tell me one last Darija word or phrase before our mint tea break!',
    es: '¡Qué gran motivación! Dime una última frase en dariya antes de nuestra pausa para el té.',
    it: 'Bellissima motivazione! Dimmi un’ultima frase in darija prima della nostra pausa tè!',
    de: 'Was für eine tolle Motivation! Sag mir noch einen letzten Satz auf Darija vor unserer Teepause!',
    nl: 'Wat een mooie motivatie! Zeg nog één laatste zin in het Darija voor onze theepauze!',
  };
  return {
    ended: false,
    quickReplies: ['Choukran bzzaf a Asad!', 'Bssa7a atay!', '3la rassi w 3iniya'],
    reply: {
      id: `asad_r4_${Date.now()}`,
      sender: 'asad',
      darijaLatin: 'Moul n-niya kayrbe7! Goul liya akher jomla b darija qbel ma n-cherbo atay!',
      darijaArabic: 'مول النية كيربح! قول ليا آخر جملة بالدارجة قبل ما نشربو أتاي!',
      translation: trans[language],
    },
  };
}

/**
 * Lecture vocale serveur en darija marocaine (Azure ar-MA ou Gemini 3.8 Flash TTS).
 * N'utilise jamais window.speechSynthesis.
 */
export function speakDarijaAudio(
  arabicText: string,
  _latinText: string,
  rate = 0.92,
  onEnd?: () => void,
  voiceId?: 'fasihtts-sami' | 'othmane-official' | 'ar-MA-JamalNeural' | 'ar-MA-MounaNeural',
  clipKey?: string
) {
  void import('../lib/darijaTts.ts').then(({ playDarijaTts }) =>
    playDarijaTts({
      textArabic: arabicText,
      ...(voiceId ? { voiceId } : {}),
      slow: rate < 0.8,
      clipKey,
      onEnd,
    })
  );
}
