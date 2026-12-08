import type { CurriculumEntry, CurriculumUnitSpec } from './progressiveCurriculum.ts';
import type { SpokenLanguage } from './learningPath.ts';

type T6 = Record<SpokenLanguage, string>;

const t = (fr: string, en: string, es: string, it: string, de: string, nl: string): T6 => ({
  fr,
  en,
  es,
  it,
  de,
  nl,
});

function e(
  id: string,
  darijaLatin: string,
  darijaArabic: string,
  tr: T6,
  sentenceLatin: string,
  sentenceArabic: string,
  sentenceTr: T6,
  tip: T6,
  prompt?: { latin: string; arabic: string; tr: T6 }
): CurriculumEntry {
  return {
    id,
    darijaLatin,
    darijaArabic,
    tr,
    sentenceLatin,
    sentenceArabic,
    sentenceTr,
    ...(prompt ? { promptLatin: prompt.latin, promptArabic: prompt.arabic, promptTr: prompt.tr } : {}),
    tip,
  };
}

/**
 * ACTE V — NIVEAUX 401 → 500 : MAÎTRISE ABSOLUE DE LA DARIJA
 * Unités 26 à 30 : Variations régionales, Débat & Société, Art du récit, Idiomes rares, Grands proverbes (Niveau 500).
 */
export const MASTERY_ACT_5_UNITS: CurriculumUnitSpec[] = [
  // ============================================================================
  // UNITÉ 26 (NIV. 401–420) : VARIATIONS RÉGIONALES COMPARÉES DU MAROC
  // ============================================================================
  {
    id: 'u26_regional_dialects',
    order: 26,
    minLevel: 401,
    maxLevel: 420,
    targetTier: 5,
    accent: 'majorelle',
    title: t(
      'Variations Régionales du Maroc',
      'Regional Dialects Across Morocco',
      'Variaciones regionales de Marruecos',
      'Dialetti regionali del Marocco',
      'Regionale Dialekte Marokkos',
      'Regionale dialecten in Marokko'
    ),
    subtitle: t(
      'Tanger-Tétouan (Shamali), Fès, Marrakech, Oujda (Oriental) et Sahara (Hassaniya)',
      'Tangier-Tetouan (Shamali), Fez, Marrakech, Oujda & Sahara (Hassaniya)',
      'Tánger-Tetuán (Shamali), Fez, Marrakech, Uchda y Sáhara (Hassaniya)',
      'Tangeri-Tetouan, Fes, Marrakech, Oujda e Sahara (Hassaniya)',
      'Tanger-Tétouan, Fès, Marrakesch, Oujda & Sahara (Hassaniya)',
      'Tanger-Tétouan, Fez, Marrakesh, Oujda & Sahara (Hassaniya)'
    ),
    lessons: [
      {
        id: 'u26_l1',
        levelNumber: 406,
        title: t('Le Parler du Nord (Shamali)', 'Northern Speech (Shamali)', 'El habla del Norte (Shamali)', 'Il parlato del Nord (Shamali)', 'Der Norden (Shamali)', 'Het Noorden (Shamali)'),
        subtitle: t('Ntina, 3ayel, f-7al, 7ayda, chni : Tanger, Tétouan, Chefchaouen', 'Ntina, 3ayel, f-7al, 7ayda, chni: Tangier, Tetouan, Chefchaouen', 'Ntina, 3ayel, f-7al, 7ayda, chni', 'Ntina, 3ayel, f-7al, 7ayda, chni', 'Ntina, 3ayel, f-7al, 7ayda, chni', 'Ntina, 3ayel, f-7al, 7ayda, chni'),
        entries: [
          e(
            'u26_l1_e1',
            'Ntina / Chni',
            'نْتِينا / شْنِي',
            t('Toi (m./f.) / Quoi ? (accent du Nord)', 'You (m./f.) / What? (Northern Shamali)', 'Tú / ¿Qué? (habla del Norte)', 'Tu / Cosa? (parlata del Nord)', 'Du / Was? (Nordmarokko)', 'Jij / Wat? (Noord-Marokko)'),
            'Ntina men Tanja? Chni ismek?',
            'نْتِينا مْن طَنْجَة؟ شْنِي اسْمْكْ؟',
            t('Tu es de Tanger ? Comment tu t’appelles ?', 'Are you from Tangier? What is your name?', '¿Eres de Tánger? ¿Cómo te llamas?', 'Sei di Tangeri? Come ti chiami?', 'Bist du aus Tanger? Wie heißt du?', 'Kom je uit Tanger? Hoe heet je?'),
            t('Dans le Nord (Tanger, Tétouan, Chefchaouen), « nta/nti » devient « ntina », et « chno » devient « chni » !', 'In Tangier/Tetouan, "nta/nti" becomes "ntina", and "chno" becomes "chni"!', 'En el Norte, "nta/nti" es "ntina" y "chno" es "chni".', 'Nel Nord "nta/nti" diventa "ntina" e "chno" diventa "chni".', 'Im Norden sagt man „ntina“ (du) und „chni“ (was)!', 'In het noorden zegt men "ntina" (jij) en "chni" (wat)!'),
            {
              latin: 'Mar7ba bik f-Tanja l-3aliya!',
              arabic: 'مَرْحْبا بِيكْ فطَنْجَة العالْية!',
              tr: t('Bienvenue à Tanger la Haute !', 'Welcome to Tangier!', '¡Bienvenido a Tánger!', 'Benvenuto a Tangeri!', 'Willkommen in Tanger!', 'Welkom in Tanger!'),
            }
          ),
          e(
            'u26_l1_e2',
            '3ayel / 3ayla',
            'عايْلْ / عايْلة',
            t('Garçon / Fille (Nord Shamali)', 'Boy / Girl (Northern Shamali)', 'Chico / Chica (Norte)', 'Ragazzo / Ragazza (Nord)', 'Junge / Mädchen (Norden)', 'Jongen / Meisje (Noorden)'),
            'Dak l-3ayel w dik l-3ayla kay-9raw f-Tetouan',
            'داكْ العايْلْ وْ دِيكْ العايْلة كايْقْراوْ فتِطْوانْ',
            t('Ce garçon et cette fille étudient à Tétouan', 'That boy and that girl study in Tetouan', 'Ese chico y esa chica estudian en Tetuán', 'Quel ragazzo e quella ragazza studiano a Tetouan', 'Dieser Junge und das Mädchen studieren in Tétouan', 'Die jongen en dat meisje studeren in Tétouan'),
            t('À Casa/Rabat on dit « derri / derriya » ; à Tanger/Tétouan on dit « 3ayel / 3ayla » (pl. « 3wawel ») !', 'Casa says "derri/derriya"; Tangier/Tetouan says "3ayel/3ayla"!', 'Casa dice "derri"; el Norte dice "3ayel / 3ayla".', 'Casa dice "derri"; il Nord dice "3ayel / 3ayla".', 'Casa sagt „derri“; der Norden „3ayel / 3ayla“!', 'Casa zegt "derri"; het noorden zegt "3ayel / 3ayla"!')
          ),
          e(
            'u26_l1_e3',
            '7ayda',
            'هايْدَة',
            t('Comme ça (équivalent nordiste de « hakka »)', 'Like this (Northern version of "hakka")', 'Así (versión norteña de "hakka")', 'Così (versione del Nord di "hakka")', 'So (Nordvariante von „hakka“)', 'Zo (Noordelijke versie van "hakka")'),
            'Ayyeh, 7ayda nit kan-dirouha f-Chawn',
            'أيّيهْ، هايْدَة نِيتْ كانْدِيرُوها فْشاوْنْ',
            t('Oui, c’est exactement comme ça qu’on la prépare à Chefchaouen', 'Yes, that’s exactly how we make it in Chefchaouen', 'Sí, así mismito lo hacemos en Chaouen', 'Sì, è proprio così che la facciamo a Chefchaouen', 'Ja, genau so machen wir es in Chefchaouen', 'Ja, precies zo maken we het in Chefchaouen'),
            t('« Hakka » au Centre/Sud ↔ « 7ayda » ou « hayda » dans le Nord ! Et « b7al » devient souvent « f-7al ».', '"Hakka" (Center) ↔ "hayda" (North); "b7al" ↔ "f-7al"!', '"Hakka" ↔ "hayda"; "b7al" ↔ "f-7al" en el Norte.', '"Hakka" ↔ "hayda"; "b7al" ↔ "f-7al" al Nord.', '„Hakka“ ↔ „hayda“; „b7al“ ↔ „f-7al“ im Norden.', '"Hakka" ↔ "hayda"; "b7al" ↔ "f-7al" in het noorden.')
          ),
          e(
            'u26_l1_e4',
            'Mziwen / Mziwna',
            'مْزِيوْنْ / مْزِيوْنة',
            t('Beau / Belle (équivalent nordiste de « zwin »)', 'Beautiful (Northern version of "zwin")', 'Bonito / Bonita (del Norte)', 'Bello / Bella (del Nord)', 'Schön (Nordmarokko)', 'Mooi (Noord-Marokko)'),
            'L-b7er f-Martil mziwen bezzaf f-s-sif',
            'البْحَرْ فمارْتِيلْ مْزِيوْنْ بْزّافْ فالصّيفْ',
            t('La mer à Martil est magnifique en été', 'The sea in Martil is gorgeous in summer', 'El mar en Martil es precioso en verano', 'Il mare a Martil è splendido d’estate', 'Das Meer in Martil ist im Sommer traumhaft', 'De zee bij Martil is prachtig in de zomer'),
            t('Diminutif chantant typique du Nord : « mziwen » au lieu de « zwin » !', 'Melodic Northern favorite: "mziwen" instead of "zwin"!', 'Típico del Norte: "mziwen" en lugar de "zwin".', 'Tipico del Nord: "mziwen" invece di "zwin".', 'Typisch für den Norden: „mziwen“ statt „zwin“!', 'Typisch noordelijk: "mziwen" in plaats van "zwin"!')
          ),
          e(
            'u26_l1_e5',
            'F-7al f-7al',
            'فْحالْ فْحالْ',
            t('Pareil (Nord) — équivalent de « b7al b7al »', 'The same (North) — like "b7al b7al"', 'Igual (Norte) — como "b7al b7al"', 'Uguale (Nord) — come "b7al b7al"', 'Gleich (Norden) — wie „b7al b7al“', 'Hetzelfde (Noorden) — zoals "b7al b7al"'),
            'L-Maghrib kamel f-7al f-7al f-l-karam',
            'المَغْرِبْ كامْلْ فْحالْ فْحالْ فالكَرَمْ',
            t('Tout le Maroc se ressemble dans sa générosité', 'All of Morocco is alike in its generosity', 'Todo Marruecos es igual en generosidad', 'Tutto il Marocco è unito nella generosità', 'Ganz Marokko teilt dieselbe Großzügigkeit', 'Heel Marokko deelt dezelfde gastvrijheid'),
            t('Reconnaître ces 5 marqueurs du Nord te permet de comprendre immédiatement tout locuteur de Tanger à Al Hoceima !', 'Knowing these 5 markers lets you understand Tangier to Tetouan effortlessly!', 'Dominar estos 5 rasgos te abre todo el norte de Marruecos.', 'Conoscere questi 5 tratti ti fa capire subito tutto il Nord.', 'Mit diesen 5 Merkmalen verstehst du sofort ganz Nordmarokko!', 'Met deze 5 kenmerken versta je meteen heel Noord-Marokko!')
          ),
        ],
      },
      {
        id: 'u26_l2',
        levelNumber: 413,
        title: t('Oriental (Oujda) & Marrakech', 'Eastern (Oujda) & Marrakech', 'Oriental (Uchda) y Marrakech', 'Orientale (Oujda) e Marrakech', 'Osten (Oujda) & Marrakesch', 'Oosten (Oujda) & Marrakesh'),
        subtitle: t('Wach rak, mli7, rani ghaya (Oujda) vs bahja, ta-ngoul (Marrakech)', 'Wach rak, mli7 (Oujda) vs bahja, ta-ngoul (Marrakech)', 'Wach rak, mli7 (Uchda) vs bahja (Marrakech)', 'Wach rak, mli7 (Oujda) vs bahja (Marrakech)', 'Wach rak, mli7 (Oujda) vs bahja (Marrakesch)', 'Wach rak, mli7 (Oujda) vs bahja (Marrakesh)'),
        entries: [
          e(
            'u26_l2_e1',
            'Wach rak? Rani mli7',
            'واشْ راكْ؟ رانِي مْلِيحْ',
            t('Comment vas-tu ? Je vais bien (Oriental · Oujda)', 'How are you? I’m good (Eastern Morocco · Oujda)', '¿Cómo estás? Estoy bien (Uchda / Oriental)', 'Come stai? Sto bene (Oujda / Orientale)', 'Wie geht’s? Mir geht’s gut (Oujda / Osten)', 'Hoe gaat het? Het gaat goed (Oujda / Oosten)'),
            'Wach rak a khouya? — Rani mli7 lhamdoulillah!',
            'واشْ راكْ أ خُويا؟ — رانِي مْلِيحْ الحَمْدُ للّه!',
            t('Comment vas-tu mon frère ? — Je vais super bien Dieu merci !', 'How are you brother? — Doing great thank God!', '¿Qué tal hermano? — ¡Muy bien gracias a Dios!', 'Come stai fratello? — Benissimo grazie a Dio!', 'Wie geht’s Bruder? — Super, Gott sei Dank!', 'Hoe gaat het broer? — Heel goed, gelukkig!'),
            t('À Oujda et Berkane (l’Oriental), on dit « wach rak ? » (comment vas-tu ?), « mli7 » (bien/bon) et « rani ghaya » !', 'In Oujda/Berkane (East), people say "wach rak?", "mli7", and "rani ghaya"!', 'En Uchda/Berkán se dice "wach rak?" y "mli7".', 'A Oujda e Berkane si dice "wach rak?" e "mli7".', 'In Oujda/Berkane sagt man „wach rak?“ und „mli7“!', 'In Oujda/Berkane zegt men "wach rak?" en "mli7"!'),
            {
              latin: 'Ahlan b-nas Oujda w Berkane!',
              arabic: 'أهْلاً بْناسْ وَجْدة وْ بَرْكانْ!',
              tr: t('Salut aux gens d’Oujda et Berkane !', 'Welcome people of Oujda and Berkane!', '¡Saludos a la gente de Uchda y Berkán!', 'Saluti alla gente di Oujda e Berkane!', 'Grüße an die Leute aus Oujda und Berkane!', 'Groeten aan de mensen van Oujda en Berkane!'),
            }
          ),
          e(
            'u26_l2_e2',
            'L-bahja',
            'البَهْجة',
            t('La joie rayonnante (surnom de Marrakech)', 'Radiant joy (nickname of Marrakech)', 'La alegría radiante (apodo de Marrakech)', 'La gioia luminosa (soprannome di Marrakech)', 'Strahlende Lebensfreude (Marrakesch)', 'Stralende vreugde (bijnaam van Marrakesh)'),
            'Nas Marrakech ma3roufin b-l-bahja w d-da7k',
            'ناسْ مَرّاكْشْ مَعْرُوفِينْ بالبَهْجة وْ الضّْحْكْ',
            t('Les gens de Marrakech sont célèbres pour leur joie de vivre et leur humour', 'People of Marrakech are famous for their joy and humor', 'La gente de Marrakech es famosa por su alegría y humor', 'La gente di Marrakech è famosa per la gioia e l’umorismo', 'Die Menschen in Marrakesch sind berühmt für ihren Humor', 'Mensen uit Marrakesh staan bekend om hun humor en vrolijkheid'),
            t('Marrakech est appelée « L-Bahja » (la Joyeuse), et ses habitants « l-Bahjawa » !', 'Marrakech is affectionately called "L-Bahja" (the Joyful)!', 'A Marrakech se le llama "L-Bahja" (la Alegre).', 'Marrakech è chiamata "L-Bahja" (la Gioiosa).', 'Marrakesch nennt man liebevoll „L-Bahja“ (die Fröhliche)!', 'Marrakesh wordt liefkozend "L-Bahja" (de Vrolijke) genoemd!')
          ),
          e(
            'u26_l2_e3',
            'Ta-ngoul lik',
            'تانْگُولْ ليكْ',
            t('Je te dis (préfixe « ta- » au lieu de « ka- »)', 'I tell you (prefix "ta-" instead of "ka-")', 'Te digo (prefijo "ta-" en vez de "ka-")', 'Ti dico (prefisso "ta-" invece di "ka-")', 'Ich sage dir (Präfix „ta-“ statt „ka-“)', 'Ik zeg je (voorvoegsel "ta-" i.p.v. "ka-")'),
            'Ta-ngoul lik, had t-tanjiya ma-kaynch b7alha!',
            'تانْگُولْ ليكْ، هاد الطّنْجِيّة ما كايْنْشْ بْحالْها!',
            t('Je te le dis, cette tanjia est incomparable !', 'I’m telling you, this tanjia has no equal!', 'Te lo digo, ¡esta tanjia es inigualable!', 'Te lo dico, questa tanjia non ha eguali!', 'Ich sag dir, diese Tanjia ist unvergleichlich!', 'Ik zeg het je, deze tanjia is ongeëvenaard!'),
            t('À Marrakech, Fès et dans de nombreuses villes, « ta- » remplace « ka- » : ta-nemchi = ka-nemchi !', 'In Marrakech, Fez and beyond, "ta-" replaces "ka-": ta-nemchi = ka-nemchi!', 'En Marrakech y Fez, "ta-" sustituye a "ka-".', 'A Marrakech e Fes "ta-" sostituisce "ka-".', 'In Marrakesch & Fès ersetzt „ta-“ oft „ka-“!', 'In Marrakesh & Fez vervangt "ta-" vaak "ka-"!')
          ),
          e(
            'u26_l2_e4',
            'Gallek / Galet',
            'گالّكْ / گالْتْ',
            t('Il paraît que / On dit que (G dur du centre & sud)', 'They say that / Apparently (hard G)', 'Dicen que / Se cuenta que (G dura)', 'Dicono che / Pare che (G dura)', 'Man sagt / Angeblich (hartes G)', 'Men zegt / Naar verluidt (harde G)'),
            'Gallek had l-3am ghadi tkoun s-saba mezyana',
            'گالّكْ هاد العامْ غادِي تْكُونْ الصّابَة مَزْيانَة',
            t('On dit que cette année la récolte sera excellente', 'They say this year’s harvest will be great', 'Dicen que este año la cosecha será excelente', 'Dicono che quest’anno il raccolto sarà ottimo', 'Man sagt, die Ernte wird dieses Jahr super', 'Men zegt dat de oogst dit jaar geweldig wordt'),
            t('À Fès on prononce souvent le Q (« 9al »), à Casa/Marrakech le G dur (« gal ») — les deux sont 100% marocains !', 'Fez often uses Q ("9al"), Casa/Marrakech uses hard G ("gal") — both 100% Moroccan!', 'Fez usa Q ("9al"), Casa/Marrakech usa G ("gal").', 'Fes usa spesso Q ("9al"), Casa/Marrakech G ("gal").', 'Fès nutzt oft Q („9al“), Casa/Marrakesch G („gal“)!', 'Fez gebruikt vaak Q ("9al"), Casa/Marrakesh G ("gal")!')
          ),
          e(
            'u26_l2_e5',
            'N-gessrou chwiya',
            'نْگَسّْرو شْوِيّا',
            t('On papote / On passe un bon moment ensemble', 'Let’s hang out and chat warmly', 'Charlemos y pasemos un buen rato', 'Chiacchieriamo un po’ insieme', 'Plaudern wir gemütlich zusammen', 'Laten we gezellig bijkletsen'),
            'Aji n-glesou f-s-stah n-gessrou chwiya',
            'أجِي نْگْلْسو فالسّْطاحْ نْگَسّْرو شْوِيّا',
            t('Viens on s’assoit sur la terrasse pour discuter tranquille', 'Come sit on the rooftop to chat and chill', 'Ven a la terraza a charlar un rato', 'Vieni in terrazza a fare due chiacchiere', 'Komm auf die Dachterrasse zum Plaudern', 'Kom op het dakterras even gezellig praten'),
            t('« Gesser » (papoter autour d’un thé jusqu’à tard) est le cœur de la convivialité de Marrakech à Rabat !', '"Gesser" (chatting warmly over tea) is pure Moroccan conviviality!', '"Gesser" (charlar tomando té) es pura vida marroquí.', '"Gesser" (chiacchierare davanti al tè) è convivialità pura.', '„Gesser“ (gemütlich bei Tee plaudern) ist Lebensart!', '"Gesser" (gezellig kletsen bij thee) is pure gezelligheid!')
          ),
        ],
      },
      {
        id: 'u26_l3',
        levelNumber: 420,
        title: t('Sahara & Hassaniya (Laâyoune → Dakhla)', 'Sahara & Hassaniya (Laayoune–Dakhla)', 'Sáhara y Hassaniya (El Aaiún–Dajla)', 'Sahara e Hassaniya (Laayoune–Dakhla)', 'Sahara & Hassaniya (Laâyoune–Dakhla)', 'Sahara & Hassaniya (Laâyoune–Dakhla)'),
        subtitle: t('Yak labas, l-khayma, d-derrâa, l-mel7fa, z-zrig', 'Yak labas, l-khayma, d-derrâa, l-mel7fa, z-zrig', 'Yak labas, l-khayma, d-derrâa, l-mel7fa', 'Yak labas, l-khayma, d-derrâa, l-mel7fa', 'Yak labas, l-khayma, d-derrâa, l-mel7fa', 'Yak labas, l-khayma, d-derrâa, l-mel7fa'),
        entries: [
          e(
            'u26_l3_e1',
            'Yak labas? — Labas l-kheir',
            'ياكْ لاباسْ؟ — لاباسْ الخِيرْ',
            t('Tout va bien ? — Tout va très bien (accueil sahraoui)', 'Is all well? — All is great (Sahrawi greeting)', '¿Todo bien? — Todo muy bien (saludo saharaui)', 'Tutto bene? — Tutto benissimo (saluto saharawi)', 'Alles gut? — Bestens (Sahara-Gruß)', 'Alles goed? — Heel goed (Sahara-groet)'),
            'Yak labas 3likoum? — Labas l-kheir, mar7ba b-d-dif!',
            'ياكْ لاباسْ عْلِيكُمْ؟ — لاباسْ الخِيرْ، مَرْحْبا بالضّيفْ!',
            t('Tout va bien pour vous ? — Très bien, bienvenue à l’invité !', 'Is all well with you? — Great, welcome guest!', '¿Todo bien? — ¡Muy bien, bienvenido invitado!', 'Tutto bene? — Tutto bene, benvenuto ospite!', 'Alles gut bei euch? — Bestens, willkommen Gast!', 'Alles goed met jullie? — Prima, welkom gast!'),
            t('Dans les provinces du Sud (Laâyoune, Dakhla, Smara), le hassaniya brille par sa poésie et ses salutations musicales.', 'In Laayoune and Dakhla, Hassaniya is famous for its musical greetings and poetry.', 'En El Aaiún y Dajla, el hassaniya destaca por su poesía.', 'A Laayoune e Dakhla l’hassaniya brilla per poesia e ospitalità.', 'In Laâyoune und Dakhla besticht Hassaniya durch poetische Grüße.', 'In Laâyoune en Dakhla schittert het Hassaniya door poëtische groeten.'),
            {
              latin: 'Chno ahamm 7aja f-d-diyafa s-sa7rawiya?',
              arabic: 'شْنو أهَمّْ حاجَة فالضّيافَة الصّْحْراوِيّة؟',
              tr: t('Quelle est la chose la plus importante dans l’hospitalité sahraouie ?', 'What is the heart of Sahrawi hospitality?', '¿Qué es lo más importante en la hospitalidad saharaui?', 'Qual è il cuore dell’ospitalità saharawi?', 'Was ist das Herzstück der Sahara-Gastfreundschaft?', 'Wat is de kern van gastvrijheid in de Sahara?'),
            }
          ),
          e(
            'u26_l3_e2',
            'L-khayma',
            'الخَيْمة',
            t('La tente saharienne (symbole d’accueil)', 'The Saharan tent (symbol of welcome)', 'La jaima / tienda sahariana', 'La tenda sahariana', 'Das Saharazelt (Symbol der Gastfreundschaft)', 'De Saharatent (symbool van welkom)'),
            'Jme3na ta7t l-khayma w chrebna tlata d-l-kissan d-atay',
            'جْمَعْنا تَحْتْ الخَيْمة وْ شْرَبْنا تْلاتة دْالكِيسانْ دْأتايْ',
            t('On s’est réunis sous la tente et on a bu les trois verres de thé', 'We gathered under the tent and drank the three glasses of tea', 'Nos reunimos bajo la jaima a tomar los tres vasos de té', 'Ci siamo riuniti sotto la tenda per i tre bicchieri di tè', 'Wir saßen unter dem Zelt bei den drei Gläsern Tee', 'We kwamen samen onder de tent voor de drie glazen thee'),
            t('Dans le Sud, le rituel du thé sahraoui se sert en 3 verres (« j-jm3a ») avec une mousse généreuse (« r-rezza ») !', 'Sahrawi tea follows the sacred 3-glass ritual topped with rich foam ("r-rezza")!', 'El té saharaui sigue el ritual de los 3 vasos con espuma.', 'Il tè saharawi segue il rito sacro dei 3 bicchieri.', 'Der Sahara-Tee folgt dem heiligen 3-Gläser-Ritual!', 'Sahara-thee volgt het ritueel van drie glazen met schuim!')
          ),
          e(
            'u26_l3_e3',
            'D-derra3a w l-mel7fa',
            'الدّرّاعَة وْ المَلْحْفة',
            t('La derraâ (homme) et la melhfa (femme) du Sahara', 'Traditional Sahrawi men’s robe & women’s wrap', 'La derraa y la melhfa saharauis', 'La derraa e la melhfa del Sahara', 'Derraâ und Melhfa (Sahara-Tracht)', 'Derraâ en melhfa (Sahara-dracht)'),
            'F-l-3id, r-rjal kay-lbsou d-derra3a w l-3yalat l-mel7fa',
            'فالعِيدْ، الرّْجالْ كايْلْبْسو الدّرّاعَة وْ العْيالاتْ المَلْحْفة',
            t('Pour l’Aïd, les hommes portent la derraâ et les femmes la melhfa', 'On Eid, men wear the derraâ and women wear the melhfa', 'En el Eid, los hombres llevan derraa y las mujeres melhfa', 'All’Eid gli uomini indossano la derraa e le donne la melhfa', 'Am Fest tragen Männer die Derraâ und Frauen die Melhfa', 'Op het feest dragen mannen de derraâ en vrouwen de melhfa'),
            t('Vêtements emblématiques du Sud marocain, amples et légers, parfaits contre la brise du désert !', 'Iconic breezy attire of southern Morocco, crafted for desert elegance!', 'Trajes icónicos del sur marroquí, ligeros y elegantes.', 'Abiti iconici del sud marocchino, leggeri ed eleganti.', 'Ikonische, luftige Kleidung des marokkanischen Südens.', 'Iconische, luchtige kledij uit Zuid-Marokko.')
          ),
          e(
            'u26_l3_e4',
            'B-l-7el',
            'بالحَيْلْ',
            t('Beaucoup / Très (équivalent hassani de « bezzaf »)', 'Very / A lot (Hassaniya equivalent of "bezzaf")', 'Mucho / Muy (en hassaniya)', 'Molto (equivalente hassaniya di "bezzaf")', 'Sehr / Viel (Hassaniya für „bezzaf“)', 'Heel veel / Erg (Hassaniya voor "bezzaf")'),
            'Dakhla zwina b-l-7el, l-b7er w s-sa7ra mla9yin',
            'الدّاخْلة زْوِينة بالحَيْلْ، البْحَرْ وْ الصّْحْرا مْلاقْيِينْ',
            t('Dakhla est magnifique, l’océan et le désert s’y rencontrent', 'Dakhla is super gorgeous, where ocean and desert meet', 'Dajla es preciosa, donde se juntan mar y desierto', 'Dakhla è stupenda, dove oceano e deserto si incontrano', 'Dakhla ist wunderschön, wo Ozean und Wüste sich treffen', 'Dakhla is prachtig, waar oceaan en woestijn samenkomen'),
            t('Tu sais maintenant dire « beaucoup » dans tout le pays : bezzaf (national), b-l-7el (Sahara), yasser (Oriental) !', 'You now know "a lot" nationwide: bezzaf, b-l-7el (Sahara), yasser (East)!', 'Ya sabes decir "mucho" en todo el país: bezzaf, b-l-7el, yasser.', 'Ora sai dire "molto" in tutto il Marocco: bezzaf, b-l-7el, yasser.', 'Du kennst „viel“ im ganzen Land: bezzaf, b-l-7el, yasser!', 'Je kent "veel" in heel Marokko: bezzaf, b-l-7el, yasser!')
          ),
          e(
            'u26_l3_e5',
            'Z-zrig',
            'الزّْرِيگْ',
            t('Boisson fraîche sahraouie au lait de chamelle / caillé', 'Refreshing Saharan chilled milk drink', 'Bebida fría saharaui de leche batida', 'Bevanda fresca sahariana di latte', 'Erfrischendes Sahara-Milchgetränk', 'Verfrissende Sahara-melkdrank'),
            'Melli kat-koun s-skhana, ma-kayn ma b7al kas d-z-zrig',
            'مَلّي كاتْكُونْ السّْخانَة، ما كايْنْ ما بْحالْ كاسْ دْالزّْرِيگْ',
            t('Quand il fait chaud, rien ne vaut un verre de zrig frais', 'When it is hot, nothing beats a cold glass of zrig', 'Con calor, nada supera un vaso frío de zrig', 'Col caldo niente batte un bicchiere di zrig fresco', 'Bei Hitze geht nichts über ein kühles Glas Zrig', 'Bij hitte gaat er niets boven een koel glas zrig'),
            t('Découvrir le « zrig » à Laâyoune ou Dakhla montre que tu connais la culture marocaine du Nord au Grand Sud !', 'Knowing "zrig" proves you know Morocco from Tangier all the way to Dakhla!', 'Conocer el "zrig" demuestra dominio cultural de norte a sur.', 'Conoscere lo "zrig" dimostra padronanza da nord a sud.', 'Wer „Zrig“ kennt, kennt Marokko von Tanger bis Dakhla!', 'Wie "zrig" kent, kent Marokko van Tanger tot Dakhla!')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 27 (NIV. 421–440) : DÉBAT, SOCIÉTÉ, CULTURE & ESPRIT CRITIQUE
  // ============================================================================
  {
    id: 'u27_debate_society',
    order: 27,
    minLevel: 421,
    maxLevel: 440,
    targetTier: 5,
    accent: 'emerald',
    title: t(
      'Débat, Société & Esprit Critique',
      'Debate, Society & Critical Thought',
      'Debate, sociedad y pensamiento crítico',
      'Dibattito, società e spirito critico',
      'Debatte, Gesellschaft & Kultur',
      'Debat, maatschappij & cultuur'
    ),
    subtitle: t(
      'Argumenter avec tact, parler culture, jeunesse, patrimoine et avenir',
      'Argue tactfully about culture, youth, heritage, environment & the future',
      'Argumentar con tacto sobre cultura, juventud, patrimonio y futuro',
      'Argomentare con tatto su cultura, giovani, patrimonio e futuro',
      'Über Kultur, Jugend, Umwelt und Zukunft gewandt diskutieren',
      'Tactvol discussiëren over cultuur, jeugd, erfgoed en toekomst'
    ),
    lessons: [
      {
        id: 'u27_l1',
        levelNumber: 426,
        title: t('Débattre & Nuancer avec Tact', 'Debating & Disagreement with Grace', 'Debatir con respeto', 'Dibattere con garbo', 'Höflich debattieren', 'Respectvol debatteren'),
        subtitle: t('Ra2yi, mtafe9 m3ak, 3endek l-7a9 walakin, wijhat nadar', 'Ra2yi, mtafe9 m3ak, wijhat nadar', 'Ra2yi, mtafe9 m3ak, wijhat nadar', 'Ra2yi, mtafe9 m3ak, wijhat nadar', 'Ra2yi, mtafe9 m3ak, wijhat nadar', 'Ra2yi, mtafe9 m3ak, wijhat nadar'),
        entries: [
          e(
            'u27_l1_e1',
            'Wijhat nadar',
            'وِجْهَة نَظَرْ',
            t('Un point de vue', 'A point of view / perspective', 'Un punto de vista', 'Un punto di vista', 'Ein Standpunkt / Blickwinkel', 'Een standpunt / gezichtspunt'),
            'Kan-7tarem wijhat nadarek, wakha ana kan-choufha b-tari9a okhra',
            'كانْحْتارْمْ وِجْهَة نَظَرْكْ، واخّا أنا كانْشُوفْها بْطَرِيقَة أُخْرى',
            t('Je respecte ton point de vue, même si je le vois autrement', 'I respect your perspective, even though I see it another way', 'Respeto tu punto de vista, aunque yo lo veo de otra forma', 'Rispetto il tuo punto di vista, anche se la vedo diversamente', 'Ich respektiere deinen Standpunkt, auch wenn ich es anders sehe', 'Ik respecteer je standpunt, ook al zie ik het anders'),
            t('La marque d’un grand orateur en darija : nuancer sans jamais blesser son interlocuteur.', 'The hallmark of an eloquent Darija speaker: disagree with warmth and grace.', 'Sello de un gran hablante: discrepar con elegancia.', 'Il tratto di un grande oratore: dissentire con garbo.', 'Zeichen echter Eloquenz: höflich widersprechen.', 'Kenmerk van welsprekendheid: respectvol van mening verschillen.'),
            {
              latin: 'Wach mtafe9 m3a had l-9arar j-jdid?',
              arabic: 'واشْ مْتّافَقْ مْعا هاد القَرارْ الجْدِيدْ؟',
              tr: t('Es-tu d’accord avec cette nouvelle décision ?', 'Do you agree with this new decision?', '¿Estás de acuerdo con esta nueva decisión?', 'Sei d’accordo con questa nuova decisione?', 'Stimmst du dieser neuen Entscheidung zu?', 'Ben je het eens met dit nieuwe besluit?'),
            }
          ),
          e(
            'u27_l1_e2',
            'Mtafe9 m3ak f-wa7ed n-no9ta',
            'مْتّافَقْ مَعاكْ فْواحْدْ النّقْطَة',
            t('Je suis d’accord avec toi sur un point', 'I agree with you on one point', 'Estoy de acuerdo contigo en un punto', 'Sono d’accordo con te su un punto', 'In einem Punkt gebe ich dir recht', 'Op één punt ben ik het met je eens'),
            'Mtafe9 m3ak f-had n-no9ta, walakin khassna n-fekrou f-l-7el',
            'مْتّافَقْ مَعاكْ فهاد النّقْطَة، وَلٰكِنْ خاصّْنا نْفَكّْرو فالحَلّ',
            t('Je suis d’accord sur ce point, mais il faut penser à la solution', 'I agree on this point, yet we need to think of the solution', 'Coincido en este punto, pero hay que buscar solución', 'Concordo su questo punto, ma pensiamo alla soluzione', 'Da stimme ich zu, aber wir brauchen eine Lösung', 'Daar ben ik het eens, maar we moeten een oplossing zoeken'),
            t('« N-no9ta » = le point (d’un débat, d’une note scolaire) ; « l-7el » = la solution.', '"N-no9ta" = point/grade; "l-7el" = solution.', '"N-no9ta" = punto/nota; "l-7el" = solución.', '"N-no9ta" = punto/voto; "l-7el" = soluzione.', '„N-no9ta“ = Punkt/Note; „l-7el“ = Lösung.', '"N-no9ta" = punt/cijfer; "l-7el" = oplossing.')
          ),
          e(
            'u27_l1_e3',
            'Men na7iya okhra',
            'مْن ناحِيَة أُخْرى',
            t('D’un autre côté / Par ailleurs', 'On the other hand', 'Por otro lado', 'D’altra parte', 'Andererseits', 'Aan de andere kant'),
            'Men na7iya okhra, had t-taghyir 3endou ijabiyat',
            'مْن ناحِيَة أُخْرى، هاد التّغْيِيرْ عَنْدو إيجابِيّاتْ',
            t('D’un autre côté, ce changement a des aspects positifs', 'On the other hand, this change has real positives', 'Por otro lado, este cambio tiene ventajas', 'D’altro canto, questo cambiamento ha lati positivi', 'Andererseits hat dieser Wandel Vorteile', 'Aan de andere kant heeft deze verandering voordelen'),
            t('« Ijabiyat » (les points positifs) ↔ « silbiyat » (les points négatifs) — duo imparable pour débattre !', '"Ijabiyat" (pros) ↔ "silbiyat" (cons) — essential debate pair!', '"Ijabiyat" (ventajas) ↔ "silbiyat" (desventajas).', '"Ijabiyat" (pro) ↔ "silbiyat" (contro).', '„Ijabiyat“ (Vorteile) ↔ „silbiyat“ (Nachteile).', '"Ijabiyat" (voordelen) ↔ "silbiyat" (nadelen).')
          ),
          e(
            'u27_l1_e4',
            'T-ta3ayoch w l-i7tiram',
            'التّعايُشْ وْ الاحْتِرامْ',
            t('Le vivre-ensemble et le respect', 'Coexistence and mutual respect', 'La convivencia y el respeto', 'La convivenza e il rispetto', 'Zusammenleben und Respekt', 'Samenleven en respect'),
            'T-ta3ayoch w l-i7tiram houma asas l-mojtama3',
            'التّعايُشْ وْ الاحْتِرامْ هُما أساسْ المُجْتَمَعْ',
            t('Le vivre-ensemble et le respect sont le socle de la société', 'Coexistence and respect are the foundation of society', 'La convivencia y el respeto son la base de la sociedad', 'Convivenza e rispetto sono la base della società', 'Zusammenleben und Respekt sind das Fundament der Gesellschaft', 'Samenleven en respect vormen de basis van de samenleving'),
            t('« Asas » = fondement/base ; « l-mojtama3 » = la société.', '"Asas" = foundation; "l-mojtama3" = society.', '"Asas" = base; "l-mojtama3" = sociedad.', '"Asas" = fondamento; "l-mojtama3" = società.', '„Asas“ = Fundament; „l-mojtama3“ = Gesellschaft.', '"Asas" = fundament; "l-mojtama3" = samenleving.')
          ),
          e(
            'u27_l1_e5',
            'L-wa3y',
            'الوَعْيْ',
            t('La conscience / prise de conscience', 'Awareness / consciousness', 'La conciencia', 'La consapevolezza', 'Das Bewusstsein', 'Het bewustzijn'),
            'L-wa3y b-l-bi2a wella darouri l-l-ajyal j-jaya',
            'الوَعْيْ بالبِيئة وَلّا ضَرُورِي للأجْيالْ الجايّة',
            t('La conscience écologique est devenue vitale pour les générations futures', 'Environmental awareness has become vital for future generations', 'La conciencia ecológica es vital para el futuro', 'La coscienza ambientale è vitale per le generazioni future', 'Umweltbewusstsein ist lebenswichtig für kommende Generationen', 'Milieubewustzijn is cruciaal voor toekomstige generaties'),
            t('« L-bi2a » = l’environnement ; « l-ajyal j-jaya » = les générations futures.', '"L-bi2a" = environment; "l-ajyal j-jaya" = future generations.', '"L-bi2a" = medioambiente; "l-ajyal" = generaciones.', '"L-bi2a" = ambiente; "l-ajyal" = generazioni.', '„L-bi2a“ = Umwelt; „l-ajyal“ = Generationen.', '"L-bi2a" = milieu; "l-ajyal" = generaties.')
          ),
        ],
      },
      {
        id: 'u27_l2',
        levelNumber: 433,
        title: t('Culture, Art & Patrimoine Marocain', 'Culture, Art & Moroccan Heritage', 'Cultura, arte y patrimonio', 'Cultura, arte e patrimonio', 'Kultur, Kunst & Erbe', 'Cultuur, kunst & erfgoed'),
        subtitle: t('T-torat, l-ibda3, l-fenn, s-sena3a t-ta9lidiya, l-ma3rid', 'T-torat, l-ibda3, l-fenn, s-sena3a t-ta9lidiya', 'T-torat, l-ibda3, l-fenn, s-sena3a', 'T-torat, l-ibda3, l-fenn, s-sena3a', 'T-torat, l-ibda3, l-fenn, s-sena3a', 'T-torat, l-ibda3, l-fenn, s-sena3a'),
        entries: [
          e(
            'u27_l2_e1',
            'T-torat l-maghribi',
            'التّراثْ المَغْرِبِي',
            t('Le patrimoine marocain', 'Moroccan heritage', 'El patrimonio marroquí', 'Il patrimonio marocchino', 'Das marokkanische Kulturerbe', 'Het Marokkaanse erfgoed'),
            'T-torat l-maghribi ghani b-l-founoun w t-ta9alid',
            'التّراثْ المَغْرِبِي غَنِي بالفُنُونْ وْ التّقالِيدْ',
            t('Le patrimoine marocain est riche en arts et traditions', 'Moroccan heritage is rich in arts and traditions', 'El patrimonio marroquí es rico en artes y tradiciones', 'Il patrimonio marocchino è ricco di arti e tradizioni', 'Das marokkanische Erbe ist reich an Kunst und Tradition', 'Het Marokkaanse erfgoed is rijk aan kunst en tradities'),
            t('« T-torat » = patrimoine ; « t-ta9alid » = traditions ; « l-founoun » = les arts.', '"T-torat" = heritage; "t-ta9alid" = traditions; "l-founoun" = arts.', '"T-torat" = patrimonio; "t-ta9alid" = tradiciones.', '"T-torat" = patrimonio; "t-ta9alid" = tradizioni.', '„T-torat“ = Kulturerbe; „t-ta9alid“ = Traditionen.', '"T-torat" = erfgoed; "t-ta9alid" = tradities.'),
            {
              latin: 'Chno li kay-3ejbek ktar f-t-ta9afa l-maghribiya?',
              arabic: 'شْنو لّي كايْعَجْبْكْ كْتَرْ فالثّقافة المَغْرِبِيّة؟',
              tr: t('Qu’est-ce qui te plaît le plus dans la culture marocaine ?', 'What do you love most about Moroccan culture?', '¿Qué es lo que más te gusta de la cultura marroquí?', 'Cosa ami di più della cultura marocchina?', 'Was gefällt dir an der marokkanischen Kultur am meisten?', 'Wat vind je het mooist aan de Marokkaanse cultuur?'),
            }
          ),
          e(
            'u27_l2_e2',
            'S-sena3a t-ta9lidiya',
            'الصّْناعَة التّقْلِيدِيّة',
            t('L’artisanat traditionnel (zellige, cuir, bois, cuivre)', 'Traditional craftsmanship (zellige, leather, wood)', 'La artesanía tradicional', 'L’artigianato tradizionale', 'Traditionelles Kunsthandwerk', 'Traditioneel ambacht'),
            'S-sena3a t-ta9lidiya f-Fes kat-beher l-3alam kamel',
            'الصّْناعَة التّقْلِيدِيّة ففاسْ كاتْبْهَرْ العالَمْ كامْلْ',
            t('L’artisanat traditionnel de Fès émerveille le monde entier', 'Fez craftsmanship amazes the whole world', 'La artesanía de Fez maravilla al mundo entero', 'L’artigianato di Fes incanta tutto il mondo', 'Das Kunsthandwerk von Fès begeistert die ganze Welt', 'Het ambacht van Fez verwondert de hele wereld'),
            t('« S-sena3i » = l’artisan. « Kat-beher » = émerveille / fascine !', '"S-sena3i" = artisan; "kat-beher" = amazes!', '"S-sena3i" = artesano; "kat-beher" = maravilla.', '"S-sena3i" = artigiano; "kat-beher" = incanta.', '„S-sena3i“ = Handwerker; „kat-beher“ = fasziniert.', '"S-sena3i" = ambachtsman; "kat-beher" = betovert.')
          ),
          e(
            'u27_l2_e3',
            'L-ibda3',
            'الإبْداعْ',
            t('La créativité / L’innovation artistique', 'Creativity / Innovation', 'La creatividad', 'La creatività', 'Die Kreativität', 'De creativiteit'),
            'Ch-chabab l-maghribi 3endou ta9a kbira d-l-ibda3',
            'الشّْبابْ المَغْرِبِي عَنْدو طاقَة كْبِيرَة دْالإبْداعْ',
            t('La jeunesse marocaine a une immense énergie créative', 'Moroccan youth has huge creative energy', 'La juventud marroquí tiene enorme energía creativa', 'I giovani marocchini hanno una grande energia creativa', 'Marokkos Jugend steckt voller kreativer Energie', 'Marokkaanse jongeren hebben een enorme creatieve energie'),
            t('« Ta9a » = énergie ; « mobdi3 / mobdi3a » = créateur/créatrice de talent.', '"Ta9a" = energy; "mobdi3" = gifted creator.', '"Ta9a" = energía; "mobdi3" = creador.', '"Ta9a" = energia; "mobdi3" = creativo.', '„Ta9a“ = Energie; „mobdi3“ = kreativ.', '"Ta9a" = energie; "mobdi3" = creatief.')
          ),
          e(
            'u27_l2_e4',
            'L-mihrajane',
            'المِهْرَجانْ',
            t('Le festival (Gnaoua, Mawazine, Fès, cinéma…)', 'The festival (Gnaoua, Mawazine, cinema…)', 'El festival', 'Il festival', 'Das Festival', 'Het festival'),
            'Koul 3am kan-mchi l-mihrajane Gnaoua f-Essaouira',
            'كُلّ عامْ كانْمْشِي لمِهْرَجانْ گْناوة فالصّْوِيرَة',
            t('Chaque année je vais au festival Gnaoua d’Essaouira', 'Every year I go to the Gnaoua festival in Essaouira', 'Cada año voy al festival Gnaoua de Esauira', 'Ogni anno vado al festival Gnaoua di Essaouira', 'Jedes Jahr gehe ich zum Gnaoua-Festival in Essaouira', 'Elk jaar ga ik naar het Gnaoua-festival in Essaouira'),
            t('Le Maroc rayonne par ses festivals : Gnaoua (Essaouira), Musiques Sacrées (Fès), Cinéma (Marrakech) !', 'Morocco shines with festivals: Gnaoua (Essaouira), Sacred Music (Fez), Film (Marrakech)!', 'Marruecos brilla por sus festivales culturales.', 'Il Marocco brilla per i suoi festival internazionali.', 'Marokko glänzt mit Festivals in Essaouira, Fès & Marrakesch!', 'Marokko schittert met festivals in Essaouira, Fez & Marrakesh!')
          ),
          e(
            'u27_l2_e5',
            'T-tadamon',
            'التّضامُنْ',
            t('La solidarité / L’entraide collective', 'Solidarity / Standing together', 'La solidaridad', 'La solidarietà', 'Die Solidarität', 'De solidariteit'),
            'F-l-aw9at s-s3iba, kat-ban 9owwet t-tadamon d-l-maghariba',
            'فالأوْقاتْ الصّْعِيبة، كاتْبانْ قُوّة التّضامُنْ دْالمَغارِبة',
            t('Dans les moments difficiles, la force de la solidarité marocaine brille', 'In hard times, the strength of Moroccan solidarity shines', 'En los momentos duros brilla la solidaridad marroquí', 'Nei momenti difficili brilla la solidarietà marocchina', 'In schweren Zeiten zeigt sich marokkanische Solidarität', 'In moeilijke tijden straalt Marokkaanse solidariteit'),
            t('« Twiza » (mot amazigh) désigne aussi cette entraide collective ancestrale dans les villages !', '"Twiza" (Amazigh) also describes this ancestral community solidarity!', '"Twiza" (amazigh) designa esta ayuda comunitaria ancestral.', '"Twiza" (amazigh) indica anche l’aiuto collettivo tradizionale.', '„Twiza“ (Amazigh) nennt man die traditionelle Nachbarschaftshilfe!', '"Twiza" (Amazigh) is ook de eeuwenoude gemeenschapshulp!')
          ),
        ],
      },
      {
        id: 'u27_l3',
        levelNumber: 440,
        title: t('Projets, Rêves & Ambition', 'Projects, Dreams & Ambition', 'Proyectos, sueños y ambición', 'Progetti, sogni e ambizione', 'Projekte, Träume & Ehrgeiz', 'Projecten, dromen & ambitie'),
        subtitle: t('L-hadaf, t-tomou7, t-ta7addi, s-sber, n-naja7', 'L-hadaf, t-tomou7, t-ta7addi, n-naja7', 'L-hadaf, t-tomou7, t-ta7addi, n-naja7', 'L-hadaf, t-tomou7, t-ta7addi, n-naja7', 'L-hadaf, t-tomou7, t-ta7addi, n-naja7', 'L-hadaf, t-tomou7, t-ta7addi, n-naja7'),
        entries: [
          e(
            'u27_l3_e1',
            'T-tomou7',
            'الطّْمُوحْ',
            t('L’ambition / L’aspiration', 'Ambition / Aspiration', 'La ambición', 'L’ambizione', 'Der Ehrgeiz', 'De ambitie'),
            'Ila kan 3endek t-tomou7 w l-khedma, ghadi t-wsel',
            'إلا كانْ عَنْدْكْ الطّْمُوحْ وْ الخْدْمة، غادِي تْوْصَلْ',
            t('Si tu as l’ambition et le travail, tu y arriveras', 'If you have ambition and hard work, you will make it', 'Si tienes ambición y trabajo, llegarás lejos', 'Se hai ambizione e impegno, arriverai lontano', 'Mit Ehrgeiz und Fleiß erreichst du dein Ziel', 'Met ambitie en inzet bereik je je doel'),
            t('« T-wsel » (tu arriveras) s’emploie au sens propre (voyage) comme au figuré (réussir dans la vie).', '"T-wsel" means both physically arriving AND succeeding in life.', '"T-wsel" significa llegar físicamente y triunfar.', '"T-wsel" significa arrivare e avere successo.', '„T-wsel“ bedeutet ankommen und Erfolg haben.', '"T-wsel" betekent aankomen én slagen.'),
            {
              latin: 'Chno houwa l-7olm l-kbir dyalek f-l-mosta9bal?',
              arabic: 'شْنو هُوَ الحُلْمْ الكْبِيرْ دْيالْكْ فالمُسْتَقْبَلْ؟',
              tr: t('Quel est ton grand rêve pour l’avenir ?', 'What is your big dream for the future?', '¿Cuál es tu gran sueño para el futuro?', 'Qual è il tuo grande sogno per il futuro?', 'Was ist dein großer Traum für die Zukunft?', 'Wat is je grote droom voor de toekomst?'),
            }
          ),
          e(
            'u27_l3_e2',
            'T-ta7addi',
            'التّحَدّي',
            t('Le défi / Le challenge', 'The challenge', 'El reto / desafío', 'La sfida', 'Die Herausforderung', 'De uitdaging'),
            'T-te3lim dyal logha jdida ta7addi zwin bezzaf',
            'التّعْلِيمْ دْيالْ لُغة جْدِيدة تَحَدّي زْوِينْ بْزّافْ',
            t('Apprendre une nouvelle langue est un magnifique défi', 'Learning a new language is a wonderful challenge', 'Aprender un idioma nuevo es un gran reto', 'Imparare una nuova lingua è una splendida sfida', 'Eine neue Sprache zu lernen ist eine tolle Herausforderung', 'Een nieuwe taal leren is een prachtige uitdaging'),
            t('« T-7edda rasou » = se dépasser soi-même.', '"T-7edda rasou" = challenge/push oneself.', '"T-7edda rasou" = superarse a sí mismo.', '"T-7edda rasou" = sfidare sé stessi.', '„T-7edda rasou“ = über sich hinauswachsen.', '"T-7edda rasou" = jezelf uitdagen.')
          ),
          e(
            'u27_l3_e3',
            'L-hadaf',
            'الهَدَفْ',
            t('L’objectif (et le but au foot !)', 'The goal (in life AND football!)', 'El objetivo (y el gol)', 'L’obiettivo (e il gol)', 'Das Ziel (und das Tor!)', 'Het doel (in het leven én voetbal!)'),
            'L-hadaf dyali n-hder darija bla 7etta so3ouba',
            'الهَدَفْ دْيالِي نْهْدَرْ الدّارِجة بْلا حْتّى صُعُوبة',
            t('Mon objectif est de parler darija sans la moindre difficulté', 'My goal is to speak Darija without any difficulty', 'Mi objetivo es hablar dariya sin ninguna dificultad', 'Il mio obiettivo è parlare darija senza difficoltà', 'Mein Ziel ist es, Darija mühelos zu sprechen', 'Mijn doel is om moeiteloos Darija te spreken'),
            t('« Bla 7etta so3ouba » = sans aucune difficulté.', '"Bla 7etta so3ouba" = without the slightest difficulty.', '"Bla 7etta so3ouba" = sin dificultad alguna.', '"Bla 7etta so3ouba" = senza alcuna difficoltà.', '„Bla 7etta so3ouba“ = völlig mühelos.', '"Bla 7etta so3ouba" = zonder enige moeite.')
          ),
          e(
            'u27_l3_e4',
            'T-ti9a f-n-nefs',
            'الثّقة فالنّفْسْ',
            t('La confiance en soi', 'Self-confidence', 'La confianza en uno mismo', 'La fiducia in sé stessi', 'Das Selbstvertrauen', 'Het zelfvertrouwen'),
            'Hder bla khouf, t-ti9a f-n-nefs hiyya s-sarout',
            'هْدَرْ بْلا خُوفْ، الثّقة فالنّفْسْ هِيّ السّارُوتْ',
            t('Parle sans peur, la confiance en soi est la clé', 'Speak without fear, self-confidence is the key', 'Habla sin miedo, la confianza es la clave', 'Parla senza paura, la fiducia è la chiave', 'Sprich ohne Angst, Selbstvertrauen ist der Schlüssel', 'Spreek zonder angst, zelfvertrouwen is de sleutel'),
            t('« T-ti9a » = confiance ; « mol t-ti9a » = personne digne de confiance.', '"T-ti9a" = trust/confidence.', '"T-ti9a" = confianza.', '"T-ti9a" = fiducia.', '„T-ti9a“ = Vertrauen.', '"T-ti9a" = vertrouwen.')
          ),
          e(
            'u27_l3_e5',
            'L-istimrariya',
            'الاسْتِمْرارِيّة',
            t('La régularité / La persévérance', 'Consistency / Perseverance', 'La constancia', 'La costanza', 'Die Beständigkeit', 'De volharding'),
            'L-istimrariya koul nhar kat-3ti natija kbira',
            'الاسْتِمْرارِيّة كُلّ نْهارْ كاتْعْطِي نَتِيجة كْبِيرَة',
            t('La régularité chaque jour donne de grands résultats', 'Daily consistency delivers huge results', 'La constancia diaria da grandes resultados', 'La costanza quotidiana porta grandi risultati', 'Tägliche Beständigkeit bringt große Ergebnisse', 'Dagelijkse volharding geeft grote resultaten'),
            t('« Natija » = résultat. 5 minutes par jour valent mieux que 3 heures une fois par mois !', '"Natija" = result. Daily momentum is unbeatable!', '"Natija" = resultado.', '"Natija" = risultato.', '„Natija“ = Ergebnis.', '"Natija" = resultaat.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 28 (NIV. 441–460) : ART DU RÉCIT, SUSPENSE & MÉTAPHORES
  // ============================================================================
  {
    id: 'u28_storytelling',
    order: 28,
    minLevel: 441,
    maxLevel: 460,
    targetTier: 5,
    accent: 'terracotta',
    title: t(
      'L’Art du Récit & du Suspense',
      'Storytelling, Suspense & Metaphors',
      'El arte de contar historias',
      'L’arte del racconto e della suspense',
      'Erzählkunst, Spannung & Metaphern',
      'Verhalen vertellen & metaforen'
    ),
    subtitle: t(
      'Raconter une anecdote captivante comme un conteur de Jemaa el-Fna',
      'Tell captivating stories like a storyteller on Jemaa el-Fna square',
      'Contar anécdotas fascinantes como un narrador de Jemaa el-Fna',
      'Raccontare storie avvincenti come un cantastorie di Jemaa el-Fna',
      'Geschichten fesselnd erzählen wie auf dem Platz Jemaa el-Fna',
      'Meeslepende verhalen vertellen zoals op het Jemaa el-Fna-plein'
    ),
    lessons: [
      {
        id: 'u28_l1',
        levelNumber: 446,
        title: t('Ouvrir une Histoire & Créer le Suspense', 'Opening Stories & Suspense', 'Abrir una historia con suspense', 'Aprire un racconto con suspense', 'Geschichten spannend eröffnen', 'Verhalen spannend beginnen'),
        subtitle: t('Kan ya ma kan, f-wa7ed nhar, 3la ghafla, t-khayel', 'Kan ya ma kan, f-wa7ed nhar, 3la ghafla, t-khayel', 'Kan ya ma kan, 3la ghafla, t-khayel', 'Kan ya ma kan, 3la ghafla, t-khayel', 'Kan ya ma kan, 3la ghafla, t-khayel', 'Kan ya ma kan, 3la ghafla, t-khayel'),
        entries: [
          e(
            'u28_l1_e1',
            'Kan ya ma kan',
            'كانْ يا ما كانْ',
            t('Il était une fois...', 'Once upon a time...', 'Érase una vez...', 'C’era una volta...', 'Es war einmal...', 'Er was eens...'),
            'Kan ya ma kan, f-9adim z-zaman, wa7ed s-sultan 7akim',
            'كانْ يا ما كانْ، فْقَدِيمْ الزّْمانْ، واحْدْ السّْلْطانْ حَكِيمْ',
            t('Il était une fois, dans les temps anciens, un sultan sage', 'Once upon a time, in ancient days, a wise sultan', 'Érase una vez, hace mucho tiempo, un sultán sabio', 'C’era una volta, tanto tempo fa, un sultano saggio', 'Es war einmal vor langer Zeit ein weiser Sultan', 'Er was eens, heel lang geleden, een wijze sultan'),
            t('La formule magique qui ouvre tous les contes marocains (« 7kayet ») depuis des siècles !', 'The timeless opening of Moroccan folktales ("7kayet")!', 'La fórmula mágica de todos los cuentos marroquíes.', 'La formula magica che apre tutte le fiabe marocchine.', 'Die zeitlose Eröffnung aller marokkanischen Märchen!', 'De magische opening van alle Marokkaanse sprookjes!'),
            {
              latin: '3awed lina chi 9issa zwina a khouya!',
              arabic: 'عاوْدْ لِينا شِي قِصّة زْوِينة أ خُويا!',
              tr: t('Raconte-nous une belle histoire mon frère !', 'Tell us a great story brother!', '¡Cuéntanos una buena historia hermano!', 'Raccontaci una bella storia fratello!', 'Erzähl uns eine schöne Geschichte, Bruder!', 'Vertel ons een mooi verhaal, broer!'),
            }
          ),
          e(
            'u28_l1_e2',
            '3la ghafla',
            'عْلى غَفْلة',
            t('Soudain / Tout à coup / Par surprise', 'Suddenly / Out of nowhere', 'De repente / Por sorpresa', 'All’improvviso / Di sorpresa', 'Plötzlich / Aus heiterem Himmel', 'Plotseling / Onverwachts'),
            'Konna ghadyin f-t-tri9 w 3la ghafla banet ghezala!',
            'كُنّا غادْيِينْ فالطّْرِيقْ وْ عْلى غَفْلة بانْتْ غْزالة!',
            t('Nous avancions sur la route et soudain une gazelle est apparue !', 'We were driving along and suddenly a gazelle appeared!', 'Íbamos por el camino y de pronto apareció una gacela', 'Eravamo in strada e all’improvviso è apparsa una gazzella!', 'Wir waren unterwegs und plötzlich tauchte eine Gazelle auf!', 'We reden over de weg en ineens verscheen een gazelle!'),
            t('Parfait pour créer un rebondissement dramatique ou drôle dans ton récit !', 'Perfect for introducing a sudden twist in any story!', 'Ideal para introducir un giro inesperado.', 'Perfetto per creare un colpo di scena.', 'Perfekt für eine plötzliche Wendung in der Geschichte!', 'Perfect voor een plotselinge wending in je verhaal!')
          ),
          e(
            'u28_l1_e3',
            'T-khayel m3aya!',
            'تْخايْلْ مَعايا!',
            t('Imagine un peu ! (accroche du conteur)', 'Picture this! / Just imagine!', '¡Imagínate conmigo!', 'Immagina un po’!', 'Stell dir das mal vor!', 'Stel je eens voor!'),
            'T-khayel m3aya, tla9it sa7bi d-t-tofola f-l-matar!',
            'تْخايْلْ مَعايا، تْلاقِيتْ صاحْبِي دْالطّفُولة فالمَطارْ!',
            t('Imagine un peu, j’ai croisé mon ami d’enfance à l’aéroport !', 'Imagine this, I ran into my childhood friend at the airport!', '¡Imagínate, me crucé con mi amigo de infancia en el aeropuerto!', 'Immagina, ho incontrato il mio amico d’infanzia in aeroporto!', 'Stell dir vor, ich traf meinen Kindheitsfreund am Flughafen!', 'Stel je voor, ik kwam mijn jeugdvriend tegen op het vliegveld!'),
            t('« T-khayel » (imagine) capte immédiatement toute l’attention de la table !', '"T-khayel" immediately hooks everyone around the table!', '"T-khayel" atrapa al instante la atención de todos.', '"T-khayel" cattura subito l’attenzione di tutti.', '„T-khayel“ fesselt sofort alle Zuhörer!', '"T-khayel" grijpt meteen ieders aandacht!')
          ),
          e(
            'u28_l1_e4',
            'Ma-sedde9tch 3eyni',
            'ما صَدّقْتْشْ عَيْنِي',
            t('Je n’en ai pas cru mes yeux', 'I could not believe my eyes', 'No podía creer lo que veía', 'Non credevo ai miei occhi', 'Ich traute meinen Augen nicht', 'Ik geloofde mijn ogen niet'),
            'Melli 7ellit l-bab, ma-sedde9tch 3eyni!',
            'مَلّي حَلّيتْ البابْ، ما صَدّقْتْشْ عَيْنِي!',
            t('Quand j’ai ouvert la porte, je n’en ai pas cru mes yeux !', 'When I opened the door, I could not believe my eyes!', '¡Cuando abrí la puerta no daba crédito!', 'Quando ho aperto la porta non credevo ai miei occhi!', 'Als ich die Tür öffnete, traute ich meinen Augen nicht!', 'Toen ik de deur opende, geloofde ik mijn ogen niet!'),
            t('« Sedde9 » = croire ; « ma-sedde9tch wedni » = je n’en ai pas cru mes oreilles !', '"Sedde9" = believe; "ma-sedde9tch wedni" = couldn’t believe my ears!', '"Ma-sedde9tch 3eyni / wedni" = no creí mis ojos / oídos.', '"Ma-sedde9tch 3eyni / wedni" = non credevo ai miei occhi / orecchie.', '„Ma-sedde9tch 3eyni“ = traute meinen Augen nicht!', '"Ma-sedde9tch 3eyni" = geloofde mijn ogen niet!')
          ),
          e(
            'u28_l1_e5',
            'B9it msdoum',
            'بْقِيتْ مَصْدُومْ',
            t('Je suis resté bouche bée / stupéfait', 'I was left speechless / stunned', 'Me quedé boquiabierto / en shock', 'Sono rimasto sbalordito', 'Ich war völlig sprachlos', 'Ik stond met mijn mond vol tanden'),
            'Sme3t l-khabar w b9it msdoum d9i9a kamla',
            'سْمَعْتْ الخَبَرْ وْ بْقِيتْ مَصْدُومْ دْقِيقة كامْلة',
            t('J’ai entendu la nouvelle et je suis resté scotché une minute entière', 'I heard the news and stood stunned for a whole minute', 'Oí la noticia y me quedé de piedra un minuto entero', 'Ho sentito la notizia e sono rimasto di stucco', 'Ich hörte die Nachricht und war eine Minute sprachlos', 'Ik hoorde het nieuws en was een minuut lang sprakeloos'),
            t('« B9it + participe » (je suis resté...) exprime une réaction qui dure : b9it kan-chouf, b9it msdoum, b9it fer7an !', '"B9it + state" expresses a lingering reaction: stunned, staring, delighted!', '"B9it + estado" expresa una reacción prolongada.', '"B9it + stato" esprime una reazione che dura.', '„B9it + Zustand“ schildert eine anhaltende Reaktion.', '"B9it + toestand" drukt een blijvende reactie uit.')
          ),
        ],
      },
      {
        id: 'u28_l2',
        levelNumber: 453,
        title: t('Souvenirs, Nostalgie & Destin', 'Memories, Nostalgia & Fate', 'Recuerdos, nostalgia y destino', 'Ricordi, nostalgia e destino', 'Erinnerungen, Sehnsucht & Schicksal', 'Herinneringen, heimwee & lot'),
        subtitle: t('D-dikrayat, l-7anin, s-sodfa, l-mektoub, t-tajarib', 'D-dikrayat, l-7anin, s-sodfa, l-mektoub', 'D-dikrayat, l-7anin, s-sodfa, l-mektoub', 'D-dikrayat, l-7anin, s-sodfa, l-mektoub', 'D-dikrayat, l-7anin, s-sodfa, l-mektoub', 'D-dikrayat, l-7anin, s-sodfa, l-mektoub'),
        entries: [
          e(
            'u28_l2_e1',
            'D-dikrayat',
            'الدّكْرَياتْ',
            t('Les souvenirs', 'Memories', 'Los recuerdos', 'I ricordi', 'Die Erinnerungen', 'De herinneringen'),
            '3endna dikrayat ma-kat-tnssach f-had l-mdina',
            'عَنْدْنا دِكْرَياتْ ما كاتّْنْساشْ فهاد المْدِينة',
            t('Nous avons des souvenirs inoubliables dans cette ville', 'We have unforgettable memories in this city', 'Tenemos recuerdos inolvidables en esta ciudad', 'Abbiamo ricordi indimenticabili in questa città', 'Wir haben unvergessliche Erinnerungen an diese Stadt', 'We hebben onvergetelijke herinneringen aan deze stad'),
            t('« Ma-kat-tnssach » = inoubliable (litt. qui ne s’oublie pas).', '"Ma-kat-tnssach" = unforgettable (lit. cannot be forgotten).', '"Ma-kat-tnssach" = inolvidable.', '"Ma-kat-tnssach" = indimenticabile.', '„Ma-kat-tnssach“ = unvergesslich.', '"Ma-kat-tnssach" = onvergetelijk.'),
            {
              latin: 'Chno a7sen dikra 3endek men s-safar l-l-Maghrib?',
              arabic: 'شْنو أحْسَنْ دِكْرى عَنْدْكْ مْن السّْفَرْ للْمَغْرِبْ؟',
              tr: t('Quel est ton plus beau souvenir de voyage au Maroc ?', 'What is your fondest memory of Morocco?', '¿Cuál es tu mejor recuerdo de Marruecos?', 'Qual è il tuo ricordo più bello del Marocco?', 'Was ist deine schönste Erinnerung an Marokko?', 'Wat is je mooiste herinnering aan Marokko?'),
            }
          ),
          e(
            'u28_l2_e2',
            'S-sodfa',
            'الصّْدْفة',
            t('La coïncidence / Le hasard', 'Coincidence / Chance encounter', 'La casualidad', 'La coincidenza / il caso', 'Der Zufall', 'Het toeval'),
            'Sub7an Allah, ch7al zwina had s-sodfa!',
            'سُبْحانَ اللّه، شْحالْ زْوِينة هاد الصّْدْفة!',
            t('Incroyable, quelle belle coïncidence !', 'Amazing, what a lovely coincidence!', '¡Qué bonita casualidad!', 'Che splendida coincidenza!', 'Unglaublich, was für ein schöner Zufall!', 'Ongelooflijk, wat een mooi toeval!'),
            t('« B-s-sodfa » = par hasard (« tla9ina b-s-sodfa » = on s’est croisés par hasard).', '"B-s-sodfa" = by chance.', '"B-s-sodfa" = por casualidad.', '"B-s-sodfa" = per caso.', '„B-s-sodfa“ = zufällig.', '"B-s-sodfa" = bij toeval.')
          ),
          e(
            'u28_l2_e3',
            'L-mektoub',
            'المَكْتُوبْ',
            t('Le destin (litt. ce qui est écrit)', 'Destiny / Fate (lit. what is written)', 'El destino (lo escrito)', 'Il destino (ciò che è scritto)', 'Das Schicksal (das Geschriebene)', 'Het lot (wat geschreven staat)'),
            'Koulchi b-l-mektoub, l-kheir f-ma khtarou Allah',
            'كُلْشِي بالمَكْتُوبْ، الخِيرْ فْما خْتارو اللّه',
            t('Tout suit son destin, le bien est dans ce qui nous est réservé', 'Everything follows destiny, good lies in what is meant for us', 'Todo es destino, lo bueno llega a su tiempo', 'Tutto segue il destino, il bene è in ciò che è scritto', 'Alles hat sein Schicksal, das Gute findet seinen Weg', 'Alles heeft zijn lot, het goede komt op zijn tijd'),
            t('Concept philosophique profond au Maghreb : sérénité face aux imprévus de la vie.', 'A deep Maghrebi concept of calm trust in life’s path.', 'Concepto profundo de serenidad ante la vida.', 'Concetto profondo di serenità davanti alla vita.', 'Tiefes Konzept für Gelassenheit im Leben.', 'Diep concept van rust en vertrouwen in het leven.')
          ),
          e(
            'u28_l2_e4',
            'L-ghorba',
            'الغُرْبة',
            t('L’exil / Le mal du pays loin des siens', 'Living abroad / Longing for homeland', 'Vivir lejos de casa / morriña', 'La lontananza da casa / nostalgia', 'Das Leben in der Ferne / Heimweh', 'Het leven ver van huis / heimwee'),
            'L-ghorba s3iba walakin kat-3ellem l-insan s-sber',
            'الغُرْبة صْعِيبة وَلٰكِنْ كاتْعَلّمْ الإنْسانْ الصّْبَرْ',
            t('Vivre loin des siens est dur mais apprend la patience', 'Living far from home is hard but teaches resilience', 'Vivir lejos cuesta, pero enseña paciencia', 'Stare lontano da casa è duro ma insegna pazienza', 'In der Ferne zu leben ist schwer, lehrt aber Stärke', 'Ver van huis wonen is zwaar maar leert geduld'),
            t('Mot chargé d’émotion dans la chanson marocaine et au cœur de toute la diaspora marocaine.', 'A deeply moving word across Moroccan music and the diaspora.', 'Palabra muy emotiva en la música y la diáspora marroquí.', 'Parola carica di emozione nella musica marocchina.', 'Emotionales Schlüsselwort in marokkanischer Musik.', 'Ontroerend kernwoord in de Marokkaanse muziek.')
          ),
          e(
            'u28_l2_e5',
            'L-7anin',
            'الحَنِينْ',
            t('La nostalgie tendre / Le doux manque', 'Tender nostalgia / longing', 'Nostalgia dulce / añoranza', 'Dolce nostalgia', 'Sanfte Sehnsucht / Nostalgie', 'Zachte weemoed / verlangen'),
            'R-ri7a d-l-khobz d-d-dar kat-fekkerni b-l-7anin',
            'الرّيحَة دْالخُبْزْ دْالدّارْ كاتْفَكّْرْنِي بالحَنِينْ',
            t('L’odeur du pain maison réveille en moi une douce nostalgie', 'The smell of homemade bread fills me with sweet nostalgia', 'El olor a pan casero despierta una dulce nostalgia', 'Il profumo del pane fatto in casa mi riempie di nostalgia', 'Der Duft von Hausbrot weckt sanfte Sehnsucht in mir', 'De geur van thuisgebakken brood wekt zachte nostalgie'),
            t('« Fekker » = rappeler ; « kat-fekkerni b-... » = ça me rappelle... — magnifique tournure !', '"Kat-fekkerni b-..." = it reminds me of... — poetic and fluent!', '"Kat-fekkerni b-..." = me recuerda a...', '"Kat-fekkerni b-..." = mi ricorda...', '„Kat-fekkerni b-...“ = es erinnert mich an...', '"Kat-fekkerni b-..." = het doet me denken aan...')
          ),
        ],
      },
      {
        id: 'u28_l3',
        levelNumber: 460,
        title: t('Conclure un Récit & Tirer la Morale', 'Ending Stories & Moral Lessons', 'Cerrar el relato y moraleja', 'Chiudere un racconto e morale', 'Geschichten abrunden & Moral', 'Verhalen afronden & moraal'),
        subtitle: t('F-akher l-mataf, l-3ibra, mcha l-7al, l-khatima', 'F-akher l-mataf, l-3ibra, l-khatima', 'F-akher l-mataf, l-3ibra, l-khatima', 'F-akher l-mataf, l-3ibra, l-khatima', 'F-akher l-mataf, l-3ibra, l-khatima', 'F-akher l-mataf, l-3ibra, l-khatima'),
        entries: [
          e(
            'u28_l3_e1',
            'F-akher l-mataf',
            'فآخِرْ المَطافْ',
            t('Au bout du compte / Finalement', 'In the end / Ultimately', 'Al final de todo', 'Alla fine dei conti', 'Letztendlich / Am Ende', 'Uiteindelijk / Per saldo'),
            'F-akher l-mataf, s-sid9 houwa li kay-rbe7',
            'فآخِرْ المَطافْ، الصّْدْقْ هُوَ لّي كايْرْبَحْ',
            t('Au bout du compte, c’est toujours la sincérité qui gagne', 'In the end, honesty always wins', 'Al final siempre vence la sinceridad', 'Alla fine vince sempre la sincerità', 'Am Ende gewinnt immer die Ehrlichkeit', 'Uiteindelijk wint eerlijkheid altijd'),
            t('« S-sid9 » = la sincérité, la loyauté. Très belle conclusion d’une histoire ou d’un débat !', '"S-sid9" = truthfulness/integrity. Elegant wrap-up phrase!', '"S-sid9" = sinceridad. Gran cierre para un debate.', '"S-sid9" = sincerità. Chiusura elegante.', '„S-sid9“ = Aufrichtigkeit. Starker Abschluss!', '"S-sid9" = oprechtheid. Sterke afsluiter!'),
            {
              latin: 'W chno w9e3 f-l-lekher dyal l-9issa?',
              arabic: 'وْ شْنو وْقَعْ فاللّخّرْ دْيالْ القِصّة؟',
              tr: t('Et qu’est-ce qui s’est passé à la fin de l’histoire ?', 'And what happened at the end of the story?', '¿Y qué pasó al final de la historia?', 'E cos’è successo alla fine della storia?', 'Und was passierte am Ende der Geschichte?', 'En wat gebeurde er aan het einde van het verhaal?'),
            }
          ),
          e(
            'u28_l3_e2',
            'L-3ibra',
            'العِبْرَة',
            t('La leçon / La morale de l’histoire', 'The moral / lesson learned', 'La moraleja / lección', 'La morale / l’insegnamento', 'Die Moral / Lehre', 'De moraal / les'),
            'L-3ibra men had l-9issa hiyya ma-t-7kemch 3la n-nas b-zerba',
            'العِبْرَة مْن هاد القِصّة هِيّ ما تْحْكَمْشْ عْلى النّاسْ بْزَرْبة',
            t('La morale de cette histoire est de ne pas juger les gens trop vite', 'The moral of this story is not to judge people too quickly', 'La moraleja es no juzgar a la gente deprisa', 'La morale è non giudicare le persone in fretta', 'Die Moral lautet: Urteile nicht vorschnell über Menschen', 'De moraal is om mensen niet te snel te beoordelen'),
            t('« 7kem 3la » = juger quelqu’un. « L-3ibra » est le mot noble pour la leçon tirée d’une expérience.', '"7kem 3la" = judge; "l-3ibra" = wisdom gained from an experience.', '"7kem 3la" = juzgar; "l-3ibra" = moraleja.', '"7kem 3la" = giudicare; "l-3ibra" = morale.', '„7kem 3la“ = urteilen; „l-3ibra“ = Lehre.', '"7kem 3la" = oordelen; "l-3ibra" = les.')
          ),
          e(
            'u28_l3_e3',
            'T-tebdlet n-nadra dyali',
            'تْبَدّلاتْ النّظْرَة دْيالِي',
            t('Ma vision des choses a changé', 'My outlook changed', 'Cambió mi forma de ver las cosas', 'È cambiato il mio sguardo sulle cose', 'Meine Sichtweise hat sich verändert', 'Mijn kijk op dingen is veranderd'),
            'Men ba3d dak s-safar, t-tebdlet n-nadra dyali l-l-7ayat',
            'مْن بَعْدْ داكْ السّْفَرْ، تْبَدّلاتْ النّظْرَة دْيالِي للْحَياة',
            t('Après ce voyage, ma vision de la vie a changé', 'After that journey, my outlook on life changed', 'Tras aquel viaje cambió mi visión de la vida', 'Dopo quel viaggio è cambiato il mio modo di vedere la vita', 'Nach dieser Reise änderte sich mein Blick aufs Leben', 'Na die reis veranderde mijn kijk op het leven'),
            t('« N-nadra » = le regard / la vision des choses.', '"N-nadra" = gaze / perspective on life.', '"N-nadra" = mirada / visión.', '"N-nadra" = sguardo / prospettiva.', '„N-nadra“ = Blick / Perspektive.', '"N-nadra" = blik / perspectief.')
          ),
          e(
            'u28_l3_e4',
            'B-d-dabt',
            'بالضّبْطْ',
            t('Précisément / Exactement', 'Precisely / Exactly', 'Exactamente / Precisamente', 'Esattamente / Precisamente', 'Genau / Präzise', 'Precies / Exact'),
            'B-d-dabt, had chi li bghit n-wessel lik!',
            'بالضّبْطْ، هاد الشّي لّي بْغِيتْ نْوَصّلْ ليكْ!',
            t('Exactement, c’est précisément ce que je voulais te transmettre !', 'Exactly, that is precisely what I wanted to convey!', '¡Exactamente, eso mismo quería transmitirte!', 'Esattamente, è proprio ciò che volevo trasmetterti!', 'Genau, genau das wollte ich dir vermitteln!', 'Precies, dat is exact wat ik je wilde meegeven!'),
            t('« Wessel l-fikra » = faire passer une idée / transmettre un message.', '"Wessel l-fikra" = get an idea across.', '"Wessel l-fikra" = transmitir una idea.', '"Wessel l-fikra" = trasmettere un’idea.', '„Wessel l-fikra“ = eine Idee vermitteln.', '"Wessel l-fikra" = een idee overbrengen.')
          ),
          e(
            'u28_l3_e5',
            '3achou f-l-hna w s-s3ada',
            'عاشو فالهْنا وْ السّْعادَة',
            t('Ils vécurent dans la paix et le bonheur', 'They lived in peace and happiness', 'Vivieron en paz y felicidad', 'Vissero in pace e felicità', 'Sie lebten in Frieden und Glück', 'Ze leefden in vrede en geluk'),
            'W hakda salet l-7kaya, w 3achou f-l-hna w s-s3ada',
            'وْ هاكْدا سالاتْ الحْكايَة، وْ عاشو فالهْنا وْ السّْعادَة',
            t('Et ainsi finit le conte, et ils vécurent dans la paix et le bonheur', 'And so the tale ended, and they lived in peace and joy', 'Y así acabó el cuento, y vivieron felices', 'E così finì la storia, e vissero felici', 'Und so endete das Märchen in Frieden und Glück', 'En zo eindigde het verhaal in vrede en geluk'),
            t('Les conteurs marocains concluent souvent par la rime joyeuse : « 7kayti mchat men wad l-wad, w b9it ana m3a n-nas l-jwad ! »', 'Storytellers close with a rhyme: "My tale flowed from river to river, and I stayed with noble friends!"', 'Cierre poético clásico de los narradores marroquíes.', 'Chiusura poetica classica dei cantastorie marocchini.', 'Klassischer poetischer Abschluss marokkanischer Märchen.', 'Klassieke poëtische afsluiting van Marokkaanse vertellers.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 29 (NIV. 461–480) : EXPRESSIONS IDIOMATIQUES RARES & POÉSIE ORALE
  // ============================================================================
  {
    id: 'u29_rare_idioms',
    order: 29,
    minLevel: 461,
    maxLevel: 480,
    targetTier: 5,
    accent: 'saffron',
    title: t(
      'Idiomes Rares & Poésie Orale',
      'Rare Idioms & Oral Poetry',
      'Modismos raros y poesía oral',
      'Idiomi rari e poesia orale',
      'Seltene Idiome & Mündliche Poesie',
      'Zeldzame idiomen & orale poëzie'
    ),
    subtitle: t(
      'Des images savoureuses que seuls les vrais amoureux de la darija connaissent',
      'Vivid Moroccan metaphors known only to true Darija connoisseurs',
      'Metáforas marroquíes que solo los verdaderos conocedores dominan',
      'Metafore marocchine note solo ai veri conoscitori della darija',
      'Bildhafte Wendungen für echte Darija-Kenner',
      'Kleurrijke uitdrukkingen voor echte Darija-kenners'
    ),
    lessons: [
      {
        id: 'u29_l1',
        levelNumber: 466,
        title: t('Portraits & Caractères en Images', 'Vivid Portraits of Character', 'Retratos en metáforas', 'Ritratti e caratteri in immagini', 'Charakterbilder in Metaphern', 'Karakters in beeldspraak'),
        subtitle: t('Qelb byed, yeddou meftou7a, rassou 9asse7, 7lawet l-lisan', 'Qelb byed, yeddou meftou7a, rassou 9asse7, 7lawet l-lisan', 'Qelb byed, yeddou meftou7a, rassou 9asse7', 'Qelb byed, yeddou meftou7a, rassou 9asse7', 'Qelb byed, yeddou meftou7a, rassou 9asse7', 'Qelb byed, yeddou meftou7a, rassou 9asse7'),
        entries: [
          e(
            'u29_l1_e1',
            'Qelbou byed',
            'قَلْبو بْيَضْ',
            t('Il a le cœur pur / sans malice (litt. cœur blanc)', 'Pure-hearted / zero malice (lit. white heart)', 'Tiene el corazón puro (corazón blanco)', 'Ha il cuore puro (cuore bianco)', 'Er hat ein reines Herz (weißes Herz)', 'Hij heeft een zuiver hart (wit hart)'),
            'Dak r-rajel qelbou byed, ma-kay-3refch l-7sed',
            'داكْ الرّاجْلْ قَلْبو بْيَضْ، ما كايْعْرَفْشْ الحْسَدْ',
            t('Cet homme a un cœur pur, il ne connaît pas la jalousie', 'That man has a pure heart, he knows no envy', 'Ese hombre tiene corazón puro, no conoce la envidia', 'Quell’uomo ha un cuore puro, non conosce l’invidia', 'Dieser Mann hat ein reines Herz ohne Neid', 'Die man heeft een puur hart, zonder jaloezie'),
            t('« Qelb byed » (cœur blanc) est l’un des plus beaux portraits moraux en darija.', '"Qelb byed" (white heart) is one of the highest character praises in Darija.', '"Qelb byed" es uno de los elogios más nobles.', '"Qelb byed" è uno degli elogi più belli.', '„Qelb byed“ (reines Herz) ist höchstes Lob.', '"Qelb byed" (zuiver hart) is een groot compliment.'),
            {
              latin: 'Kifach kat-chouf dak s-sayed l-jdid f-l-7ouma?',
              arabic: 'كِيفاشْ كاتْشُوفْ داكْ السّيّدْ الجْدِيدْ فالحُومَة؟',
              tr: t('Comment trouves-tu le nouveau voisin du quartier ?', 'What do you think of the new neighbor?', '¿Qué te parece el nuevo vecino?', 'Che te ne pare del nuovo vicino?', 'Wie findest du den neuen Nachbarn?', 'Wat vind je van de nieuwe buurman?'),
            }
          ),
          e(
            'u29_l1_e2',
            'Yeddou meftou7a',
            'يَدّو مَفْتُوحَة',
            t('Il a le cœur sur la main / Très généreux (main ouverte)', 'Open-handed / Super generous', 'Es muy generoso (mano abierta)', 'Ha le mani bucate per generosità (mano aperta)', 'Er ist sehr großzügig (offene Hand)', 'Hij is heel gul (open hand)'),
            '3emmi yeddou meftou7a, dima kay-3awen l-mo7taj',
            'عَمّي يَدّو مَفْتُوحَة، دِيما كايْعاوْنْ المُحْتاجْ',
            t('Mon oncle a le cœur sur la main, il aide toujours ceux qui en ont besoin', 'My uncle is super generous, always helping those in need', 'Mi tío es muy generoso, siempre ayuda al necesitado', 'Mio zio è generosissimo, aiuta sempre chi ha bisogno', 'Mein Onkel ist sehr großzügig und hilft stets Bedürftigen', 'Mijn oom is heel gul en helpt altijd wie het nodig heeft'),
            t('Image opposée : « yeddou me9bouda » (main fermée) = quelqu’un de radin !', 'Opposite: "yeddou me9bouda" (closed hand) = stingy!', 'Lo opuesto: "yeddou me9bouda" (mano cerrada) = tacaño.', 'Opposto: "yeddou me9bouda" (mano chiusa) = avaro.', 'Gegenteil: „yeddou me9bouda“ (verschlossene Hand) = geizig.', 'Tegenovergestelde: "yeddou me9bouda" = gierig.')
          ),
          e(
            'u29_l1_e3',
            'Rassou 9asse7',
            'راسو قاصْحْ',
            t('Il a la tête dure / Têtu comme une mule', 'Stubborn / Hard-headed', 'Cabezota / Testarudo', 'Testardo / Testa dura', 'Dickköpfig / Stur', 'Koppig / Hardleers'),
            'Khouya rassou 9asse7, ma-kay-sme3ch n-nassi7a',
            'خُويا راسو قاصْحْ، ما كايْسْمَعْشْ النّصِيحَة',
            t('Mon frère a la tête dure, il n’écoute pas les conseils', 'My brother is stubborn, he never listens to advice', 'Mi hermano es cabezota, no escucha consejos', 'Mio fratello ha la testa dura, non ascolta consigli', 'Mein Bruder ist stur, er hört auf keinen Rat', 'Mijn broer is koppig, hij luistert niet naar advies'),
            t('« Ras 9asse7 » = tête dure ; « n-nassi7a » = le conseil sage.', '"Ras 9asse7" = hard-headed; "n-nassi7a" = wise advice.', '"Ras 9asse7" = terco; "n-nassi7a" = consejo.', '"Ras 9asse7" = testardo; "n-nassi7a" = consiglio.', '„Ras 9asse7“ = Dickkopf; „n-nassi7a“ = Rat.', '"Ras 9asse7" = koppig; "n-nassi7a" = raad.')
          ),
          e(
            'u29_l1_e4',
            '7lawet l-lisan',
            'حْلاوة اللّسانْ',
            t('La douceur des paroles / L’éloquence aimable', 'Sweetness of speech / Silver-tongued grace', 'Dulzura al hablar / Elocuencia', 'Dolcezza delle parole / Eloquenza', 'Sanfte Beredsamkeit', 'Welsprekendheid / Zoete woorden'),
            '7lawet l-lisan kat-7ell l-biban l-mesdoudin',
            'حْلاوة اللّسانْ كاتْحَلّ البِيبانْ المَسْدُودِينْ',
            t('La douceur de la parole ouvre les portes fermées', 'Gentle eloquence opens closed doors', 'Las palabras dulces abren puertas cerradas', 'La dolcezza delle parole apre le porte chiuse', 'Freundliche Worte öffnen verschlossene Türen', 'Vriendelijke woorden openen gesloten deuren'),
            t('Un bijou de sagesse marocaine : savoir parler avec douceur vaut plus que la force.', 'A gem of Moroccan wisdom: kind speech opens doors force cannot.', 'Joya de sabiduría marroquí sobre el poder de la cortesía.', 'Perla di saggezza sul potere della gentilezza.', 'Marokkanische Weisheit über die Kraft sanfter Worte.', 'Parel van Marokkaanse wijsheid over vriendelijke taal.')
          ),
          e(
            'u29_l1_e5',
            'Dar l-3a9l',
            'دارْ العْقَلْ',
            t('Il s’est assagi / Il a gagné en maturité', 'He matured / Wise up / Settled down', 'Sentó la cabeza / Maduró', 'Ha messo la testa a posto', 'Er ist vernünftig/reif geworden', 'Hij is verstandig/volwassen geworden'),
            'Men ba3d ma t-zewwej, dar l-3a9l w wella mes2oul',
            'مْن بَعْدْ ما تْزَوّجْ، دارْ العْقَلْ وْ وَلّا مَسْؤُولْ',
            t('Après son mariage, il s’est assagi et est devenu responsable', 'After getting married, he matured and became responsible', 'Tras casarse sentó la cabeza y se volvió responsable', 'Dopo il matrimonio ha messo la testa a posto', 'Nach der Hochzeit wurde er reif und verantwortungsvoll', 'Na zijn huwelijk werd hij volwassen en verantwoordelijk'),
            t('Littéralement « il a mis la raison » — « dir l-3a9l ! » = sois raisonnable / calme-toi !', 'Lit. "put on reason" — "dir l-3a9l!" = be reasonable/wise!', '"Dir l-3a9l!" = sé sensato / haz caso a la razón.', '"Dir l-3a9l!" = sii ragionevole!', '„Dir l-3a9l!“ = sei vernünftig!', '"Dir l-3a9l!" = wees verstandig!')
          ),
        ],
      },
      {
        id: 'u29_l2',
        levelNumber: 473,
        title: t('Images Savoureuses du Quotidien', 'Colorful Everyday Metaphors', 'Metáforas sabrosas del día a día', 'Metafore gustose del quotidiano', 'Farbenfrohe Alltagsmetaphern', 'Kleurrijke metaforen'),
        subtitle: t('B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb, chaf n-njoum', 'B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb', 'B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb', 'B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb', 'B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb', 'B7al l-ma w z-zit, l-mel7a w t-t3am, klam d-dheb'),
        entries: [
          e(
            'u29_l2_e1',
            'B7al l-ma w z-zit',
            'بْحالْ الما وْ الزّيتْ',
            t('Comme l’eau et l’huile (incompatibles)', 'Like water and oil (opposites that never mix)', 'Como el agua y el aceite', 'Come l’acqua e l’olio', 'Wie Wasser und Öl', 'Als water en olie'),
            'Houma b-jouj b7al l-ma w z-zit, ma-kay-tla9awch!',
            'هُما بْجُوجْ بْحالْ الما وْ الزّيتْ، ما كايْتْلاقاوْشْ!',
            t('Eux deux c’est comme l’eau et l’huile, ils ne s’accordent jamais !', 'Those two are like water and oil, they never blend!', 'Esos dos son como el agua y el aceite', 'Quei due sono come acqua e olio', 'Die beiden sind wie Wasser und Öl', 'Die twee zijn als water en olie'),
            t('À l’inverse, deux inséparables sont « b7al l-3sel w s-smen » (comme le miel et le beurre) !', 'By contrast, inseparable friends are "like honey and butter"!', 'Al contrario, dos inseparables son "miel y mantequilla".', 'Al contrario, due inseparabili sono "miele e burro".', 'Unzertrennliche sind dagegen „wie Honig und Butter“!', 'Onafscheidelijke vrienden zijn juist "als honing en boter"!')
          ),
          e(
            'u29_l2_e2',
            'Binatna l-mel7a w t-t3am',
            'بِيناتْنا المَلْحَة وْ الطّْعامْ',
            t('Nous avons partagé le pain et le sel (lien sacré)', 'We shared bread and salt (sacred bond of loyalty)', 'Hemos compartido el pan y la sal (lazo sagrado)', 'Abbiamo condiviso pane e sale (legame sacro)', 'Wir haben Brot und Salz geteilt (heiliges Band)', 'We deelden brood en zout (heilige band)'),
            'Ma-n9derch n-khedlek, binatna l-mel7a w t-t3am',
            'ما نْقْدَرْشْ نْخَذْلْكْ، بِيناتْنا المَلْحَة وْ الطّْعامْ',
            t('Je ne peux pas te laisser tomber, on a partagé le sel et le couscous', 'I could never let you down, we shared salt and meals together', 'No puedo fallarte, compartimos el pan y la sal', 'Non posso deluderti, abbiamo condiviso il pane e il sale', 'Ich lasse dich nie im Stich, wir haben Brot und Salz geteilt', 'Ik laat je nooit in de steek, we deelden brood en zout'),
            t('Partager un repas (« t-t3am » = le couscous / la nourriture) scelle une loyauté éternelle au Maroc !', 'Sharing a meal ("t-t3am") seals lifelong loyalty in Morocco!', 'Compartir mesa sella una lealtad sagrada en Marruecos.', 'Condividere un pasto suggella lealtà eterna in Marocco.', 'Gemeinsames Essen besiegelt lebenslange Treue!', 'Samen eten bezegelt levenslange trouw!'),
            {
              latin: 'Wach ghadi t-nsa s7abek melli t-safer?',
              arabic: 'واشْ غادِي تْنْسى صْحابْكْ مَلّي تْسافْرْ؟',
              tr: t('Est-ce que tu vas oublier tes amis quand tu voyageras ?', 'Will you forget your friends when you travel?', '¿Olvidarás a tus amigos al viajar?', 'Dimenticherai gli amici quando partirai?', 'Wirst du deine Freunde auf Reisen vergessen?', 'Ga je je vrienden vergeten als je op reis gaat?'),
            }
          ),
          e(
            'u29_l2_e3',
            'Klamek men dheb',
            'كْلامْكْ مْن ذْهَبْ',
            t('Tes paroles valent de l’or !', 'Your words are pure gold!', '¡Tus palabras valen oro!', 'Le tue parole sono oro!', 'Deine Worte sind pures Gold!', 'Je woorden zijn goud waard!'),
            'Wllahila klamek men dheb a l-hajj',
            'واللّهِيلا كْلامْكْ مْن ذْهَبْ أ الحاجّ',
            t('Franchement tes paroles sont en or, Monsieur le doyen', 'Truly your words are pure gold, elder', 'De verdad tus palabras valen oro', 'Davvero le tue parole sono d’oro', 'Deine Worte sind wirklich pures Gold', 'Echt waar, je woorden zijn van goud'),
            t('« L-hajj / L-hajja » est un titre d’immense respect pour s’adresser à un aîné.', '"L-hajj / L-hajja" is a respectful title for elders.', '"L-hajj / L-hajja" es un trato de gran respeto a mayores.', '"L-hajj / L-hajja" è un titolo di grande rispetto.', '„L-hajj / L-hajja“ ist eine respektvolle Anrede für Ältere.', '"L-hajj / L-hajja" is een respectvolle aanspreekvorm.')
          ),
          e(
            'u29_l2_e4',
            'L-3in bssira w l-yed 9ssira',
            'العَيْنْ بْصِيرَة وْ اليَدّ قْصِيرَة',
            t('L’œil voit loin mais la main est trop courte (vouloir sans pouvoir)', 'The eye sees it but the hand cannot reach (willing yet unable)', 'El ojo ve pero la mano no alcanza', 'L’occhio vede ma la mano non arriva', 'Das Auge sieht es, doch die Hand ist zu kurz', 'Het oog ziet het, maar de hand reikt niet ver genoeg'),
            'Bghit n-3awnek ktar, walakin l-3in bssira w l-yed 9ssira',
            'بْغِيتْ نْعاوْنْكْ كْتَرْ، وَلٰكِنْ العَيْنْ بْصِيرَة وْ اليَدّ قْصِيرَة',
            t('Je voudrais t’aider davantage, mais mes moyens sont limités', 'I wish I could help more, yet my means fall short', 'Quisiera ayudarte más, pero mis medios no alcanzan', 'Vorrei aiutarti di più, ma i miei mezzi sono limitati', 'Ich würde gern mehr helfen, doch mir sind die Hände gebunden', 'Ik zou graag meer helpen, maar mijn middelen reiken niet verder'),
            t('Tournure poétique et humble pour exprimer qu’on aimerait faire plus malgré des moyens limités.', 'Poetic, humble way to say your heart wants to help more than you can.', 'Manera poética y humilde de expresar límites.', 'Modo poetico e umile per esprimere un limite.', 'Poetische, bescheidene Art, Grenzen auszudrücken.', 'Poëtische, bescheiden manier om beperkingen uit te drukken.')
          ),
          e(
            'u29_l2_e5',
            'Chaf n-njoum f-l-9ayla',
            'شافْ النّْجُومْ فالقَايْلة',
            t('Il a vu trente-six chandelles (litt. les étoiles en plein midi)', 'He saw stars in broad daylight (tough ordeal)', 'Vio las estrellas a mediodía', 'Ha visto le stelle in pieno giorno', 'Er sah Sterne am helllichten Tag', 'Hij zag sterretjes op klaarlichte dag'),
            'F-dak s-sba9 d-l-marathon, cheft n-njoum f-l-9ayla!',
            'فداكْ السّْباقْ دْالماراطُونْ، شْفْتْ النّْجُومْ فالقَايْلة!',
            t('Dans ce marathon, j’en ai vu trente-six chandelles !', 'During that marathon, I saw stars in broad daylight!', '¡En aquel maratón vi las estrellas a mediodía!', 'In quella maratona ho visto le stelle!', 'Bei diesem Marathon habe ich Sterne gesehen!', 'Tijdens die marathon zag ik sterretjes!'),
            t('« L-9ayla » = la chaleur écrasante de midi. Expression imagée super drôle !', '"L-9ayla" = scorching midday heat — hilarious and vivid!', '"L-9ayla" = el calor del mediodía. ¡Muy gráfico!', '"L-9ayla" = il caldo di mezzogiorno. Espressione vivissima!', '„L-9ayla“ = Mittagshitze — herrlich bildhaft!', '"L-9ayla" = middaghitte — heerlijk beeldend!')
          ),
        ],
      },
      {
        id: 'u29_l3',
        levelNumber: 480,
        title: t('Poésie du Malhoun & Éloquence Populaire', 'Malhoun Poetry & Folk Eloquence', 'Poesía malhoun y elocuencia', 'Poesia malhoun ed eloquenza', 'Malhoun-Poesie & Redekunst', 'Malhoun-poëzie & welsprekendheid'),
        subtitle: t('L-malhoun, l-9assida, ch-chaw9, l-jamal, s-salam d-l-9elb', 'L-malhoun, l-9assida, ch-chaw9, s-salam d-l-9elb', 'L-malhoun, l-9assida, ch-chaw9', 'L-malhoun, l-9assida, ch-chaw9', 'L-malhoun, l-9assida, ch-chaw9', 'L-malhoun, l-9assida, ch-chaw9'),
        entries: [
          e(
            'u29_l3_e1',
            'Fenn l-malhoun',
            'فَنّْ المَلْحُونْ',
            t('L’art poétique du Malhoun (patrimoine UNESCO)', 'The poetic art of Malhoun (UNESCO heritage)', 'El arte poético del Malhoun', 'L’arte poetica del Malhoun', 'Die Dichtkunst des Malhoun', 'De dichtkunst van Malhoun'),
            'Fenn l-malhoun kay-ghanni l-7obb w l-jamal b-darija ra9iya',
            'فَنّْ المَلْحُونْ كايْغَنّي الحُبّ وْ الجَمالْ بْدارِجة راقِية',
            t('L’art du Malhoun chante l’amour et la beauté dans une darija raffinée', 'Malhoun sings of love and beauty in elevated Darija', 'El Malhoun canta al amor en un dariya refinado', 'Il Malhoun canta l’amore in una darija raffinata', 'Malhoun besingt Liebe und Schönheit in edlem Darija', 'Malhoun bezingt liefde en schoonheid in verfijnd Darija'),
            t('Né au Tafilalet puis sublimé à Meknès, Fès et Marrakech, le Malhoun prouve que la darija est une grande langue poétique !', 'Born in Tafilalet and cherished in Meknes, Fez & Marrakech, Malhoun proves Darija’s poetic grandeur!', 'Nacido en Tafilalet, el Malhoun demuestra la riqueza poética del dariya.', 'Nato nel Tafilalet, il Malhoun mostra la nobiltà poetica della darija.', 'Malhoun (UNESCO-Erbe) beweist die poetische Größe des Darija!', 'Malhoun (UNESCO-erfgoed) toont de poëtische rijkdom van Darija!'),
            {
              latin: 'Wach fayt lik sme3ti chi 9assida d-l-malhoun?',
              arabic: 'واشْ فايْتْ ليكْ سْمَعْتِي شِي قَصِيدة دْالمَلْحُونْ؟',
              tr: t('As-tu déjà écouté un poème chanté du Malhoun ?', 'Have you ever listened to a Malhoun sung poem?', '¿Has escuchado alguna vez un poema de Malhoun?', 'Hai mai ascoltato una poesia Malhoun?', 'Hast du schon einmal ein Malhoun-Gedicht gehört?', 'Heb je ooit naar een Malhoun-gedicht geluisterd?'),
            }
          ),
          e(
            'u29_l3_e2',
            'Darija ra9iya',
            'دارِجة راقِية',
            t('Une darija élégante / raffinée', 'Refined / eloquent Darija', 'Dariya elegante y refinado', 'Darija elegante e raffinata', 'Gehobenes, elegantes Darija', 'Verfijnd, elegant Darija'),
            'L-insan kay-t-3ref b-adabou w b-darija ra9iya',
            'الإنْسانْ كايْتْعْرَفْ بْأدَبو وْ بْدارِجة راقِية',
            t('On reconnaît une personne à sa courtoisie et son parler raffiné', 'A person is known by their grace and refined speech', 'Se reconoce a alguien por su cortesía y habla cuidada', 'Si riconosce una persona dal garbo e dal parlare raffinato', 'Man erkennt Menschen an ihrer Höflichkeit und edlen Sprache', 'Je herkent iemand aan beleefdheid en verfijnde taal'),
            t('« Ra9i / Ra9iya » = raffiné, noble, de haute tenue.', '"Ra9i / Ra9iya" = refined, noble, classy.', '"Ra9i / Ra9iya" = refinado, elegante.', '"Ra9i / Ra9iya" = raffinato, nobile.', '„Ra9i / Ra9iya“ = edel, stilvoll.', '"Ra9i / Ra9iya" = verfijnd, stijlvol.')
          ),
          e(
            'u29_l3_e3',
            'Nour 3la nour',
            'نُورْ عْلى نُورْ',
            t('Lumière sur lumière (merveilleux / parfait)', 'Light upon light (radiant perfection)', 'Luz sobre luz (maravilloso)', 'Luce su luce (meraviglioso)', 'Licht über Licht (wunderbar)', 'Licht op licht (stralend mooi)'),
            'Jiti w jebti m3ak l-far7a, nour 3la nour!',
            'جِيتِي وْ جَبْتِي مَعاكْ الفَرْحَة، نُورْ عْلى نُورْ!',
            t('Tu es venu et tu as apporté la joie, lumière sur lumière !', 'You came and brought joy, light upon light!', '¡Viniste y trajiste alegría, luz sobre luz!', 'Sei arrivato portando gioia, luce su luce!', 'Du kamst und brachtest Freude, Licht über Licht!', 'Je kwam en bracht vreugde, licht op licht!'),
            t('Expression lumineuse pour célébrer une double bonne nouvelle ou un moment de grâce.', 'Luminous phrase celebrating a double blessing or radiant moment.', 'Expresión luminosa para celebrar una doble alegría.', 'Espressione luminosa per una doppia gioia.', 'Strahlender Ausdruck für doppeltes Glück.', 'Stralende uitdrukking voor dubbel geluk.')
          ),
          e(
            'u29_l3_e4',
            'L-lisan l-7lou',
            'اللّسانْ الحْلو',
            t('La parole douce et diplomate', 'Gentle, diplomatic words', 'Palabra dulce y diplomática', 'Parola dolce e diplomatica', 'Sanfte, diplomatische Worte', 'Zachte, diplomatieke woorden'),
            'B-l-lisan l-7lou t-rbe7 l-9loub dyal n-nas',
            'باللّسانْ الحْلو تْرْبَحْ القْلُوبْ دْيالْ النّاسْ',
            t('Avec des paroles douces tu gagnes le cœur des gens', 'With gentle words you win people’s hearts', 'Con palabras dulces ganas los corazones', 'Con parole gentili conquisti i cuori', 'Mit sanften Worten gewinnst du die Herzen', 'Met zachte woorden win je de harten van mensen'),
            t('« Rbe7 l-9loub » = gagner les cœurs.', '"Rbe7 l-9loub" = win people’s hearts.', '"Rbe7 l-9loub" = ganarse los corazones.', '"Rbe7 l-9loub" = conquistare i cuori.', '„Rbe7 l-9loub“ = Herzen gewinnen.', '"Rbe7 l-9loub" = harten winnen.')
          ),
          e(
            'u29_l3_e5',
            'L-kheir kay-rje3 l-moulah',
            'الخِيرْ كايْرْجَعْ لمُولاهْ',
            t('Le bien revient toujours à celui qui le fait', 'Kindness always returns to its giver', 'El bien siempre vuelve a quien lo hace', 'Il bene torna sempre a chi lo fa', 'Gutes kehrt stets zu dem zurück, der es tut', 'Goedheid keert altijd terug naar de gever'),
            'Dir l-kheir w nsah, l-kheir kay-rje3 l-moulah',
            'دِيرْ الخِيرْ وْ نْساهْ، الخِيرْ كايْرْجَعْ لمُولاهْ',
            t('Fais le bien et oublie-le, le bien revient toujours à son auteur', 'Do good and forget it; goodness always returns to its giver', 'Haz el bien sin mirar, siempre vuelve a ti', 'Fai il bene e dimenticalo: torna sempre indietro', 'Tu Gutes und vergiss es — es kehrt immer zurück', 'Doe goed en vergeet het — het keert altijd terug'),
            t('« Moulah » = son propriétaire / son auteur (de « moul » = maître/propriétaire).', '"Moulah" = its owner/author (from "moul").', '"Moulah" = su dueño/autor.', '"Moulah" = il suo padrone/autore.', '„Moulah“ = sein Urheber/Besitzer.', '"Moulah" = de eigenaar/gever.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 30 (NIV. 481–500 FINAL) : GRANDS PROVERBES & MAÎTRISE ABSOLUE (NIV. 500)
  // ============================================================================
  {
    id: 'u30_mastery_500',
    order: 30,
    minLevel: 481,
    maxLevel: 500,
    targetTier: 5,
    accent: 'terracotta',
    isFinal100: true,
    title: t(
      'Grands Proverbes & Maîtrise Absolue',
      'Grand Proverbs & Complete Mastery',
      'Grandes refranes y maestría absoluta',
      'Grandi proverbi e padronanza totale',
      'Große Sprichwörter & Meisterschaft',
      'Grote spreekwoorden & meesterschap'
    ),
    subtitle: t(
      'Sommet ultime du parcours : sagesse ancestrale, éloquence et couronne Niveau 500',
      'The ultimate summit: ancestral wisdom, eloquence & Level 500 crown',
      'La cumbre final: sabiduría ancestral, elocuencia y corona Nivel 500',
      'La vetta finale: saggezza ancestrale, eloquenza e corona Livello 500',
      'Der Gipfel: marokkanische Weisheit & Krone Level 500',
      'De eindtop: voorouderlijke wijsheid & kroon Niveau 500'
    ),
    lessons: [
      {
        id: 'u30_l1',
        levelNumber: 486,
        title: t('Proverbes de Prudence & Lucidité', 'Proverbs of Prudence & Insight', 'Refranes de prudencia', 'Proverbi di prudenza', 'Sprichwörter der Klugheit', 'Spreekwoorden van wijsheid'),
        subtitle: t('5 grands dictons classiques des anciens du Maroc', '5 timeless Moroccan elders’ proverbs', '5 grandes refranes de los mayores', '5 grandi detti degli anziani', '5 zeitlose Weisheiten der Ältesten', '5 tijdloze spreekwoorden'),
        entries: [
          e(
            'u30_l1_e1',
            'Li bgha l-3sel y-sber l-9ris n-n7el',
            'لّي بْغى العْسَلْ يْصْبَرْ لْقْرِيصْ النّْحَلْ',
            t('Qui veut le miel doit supporter la piqûre des abeilles', 'Who wants honey must endure the bee sting', 'Quien quiere miel aguanta la picadura', 'Chi vuole il miele sopporta le punture d’api', 'Wer Honig will, erträgt den Bienenstich', 'Wie honing wil, moet de bijensteek verdragen'),
            'T-te3lim khassou majhoud : li bgha l-3sel y-sber l-9ris n-n7el',
            'التّعْلِيمْ خاصّو مَجْهُودْ: لّي بْغى العْسَلْ يْصْبَرْ لْقْرِيصْ النّْحَلْ',
            t('Apprendre demande des efforts : qui veut le miel supporte les abeilles', 'Learning takes effort: who wants honey endures the bees', 'Aprender cuesta esfuerzo: quien quiere miel aguanta las abejas', 'Imparare richiede impegno: chi vuole il miele sopporta le api', 'Lernen braucht Mühe: Wer Honig will, erträgt Bienenstiche', 'Leren kost moeite: wie honing wil, verdraagt de bijen'),
            t('Un des proverbes marocains les plus célèbres : toute grande réussite demande persévérance !', 'One of Morocco’s most iconic proverbs: great rewards require perseverance!', 'Uno de los refranes marroquíes más famosos.', 'Uno dei proverbi marocchini più celebri.', 'Eines der berühmtesten marokkanischen Sprichwörter!', 'Een van de beroemdste Marokkaanse spreekwoorden!'),
            {
              latin: 'Had l-machrou3 s3ib chwiya, wach n-kemmlou?',
              arabic: 'هاد المَشْرُوعْ صْعِيبْ شْوِيّا، واشْ نْكَمّْلو؟',
              tr: t('Ce projet est un peu difficile, on continue ?', 'This project is tough, should we keep going?', 'Este proyecto cuesta, ¿seguimos?', 'Questo progetto è duro, continuiamo?', 'Dieses Projekt ist schwer, machen wir weiter?', 'Dit project is pittig, gaan we door?'),
            }
          ),
          e(
            'u30_l1_e2',
            'Li fatou l-klam y-goul sme3t',
            'لّي فاتو الكْلامْ يْگُولْ سْمَعْتْ',
            t('Qui manque l’occasion de parler sagement choisit d’écouter', 'He who misses his cue wisely chooses to listen', 'Quien llega tarde al habla sabe escuchar', 'Chi perde il turno di parola sceglie l’ascolto', 'Wer zu spät spricht, hört weise zu', 'Wie te laat spreekt, kiest wijs voor luisteren'),
            'S-sekta f-wa9tha 7ikma : li fatou l-klam y-goul sme3t',
            'السّْكْتة فْوَقْتْها حِكْمة: لّي فاتو الكْلامْ يْگُولْ سْمَعْتْ',
            t('Le silence au bon moment est une sagesse', 'Timely silence is true wisdom', 'El silencio a tiempo es sabiduría', 'Il silenzio al momento giusto è saggezza', 'Schweigen zur rechten Zeit ist Weisheit', 'Zwijgen op het juiste moment is wijsheid'),
            t('« L-7ikma » = la sagesse ; « s-sekta » = le silence choisi.', '"L-7ikma" = wisdom; "s-sekta" = calm silence.', '"L-7ikma" = sabiduría.', '"L-7ikma" = saggezza.', '„L-7ikma“ = Weisheit.', '"L-7ikma" = wijsheid.')
          ),
          e(
            'u30_l1_e3',
            'Sowel l-mjerreb la t-sowel t-tbib',
            'سَوّلْ المْجَرّبْ لا تْسَوّلْ الطّْبِيبْ',
            t('Demande à celui qui a vécu l’expérience plutôt qu’au théoricien', 'Ask the experienced one rather than just the doctor', 'Pregunta al experimentado más que al médico', 'Chiedi a chi ci è passato più che al medico', 'Frag den Erfahrenen, nicht nur den Arzt', 'Vraag het aan de ervaringsdeskundige'),
            'Khoud rayou, rah sowel l-mjerreb la t-sowel t-tbib',
            'خُودْ رايو، راهْ سَوّلْ المْجَرّبْ لا تْسَوّلْ الطّْبِيبْ',
            t('Écoute son avis, l’expérience vécue est le meilleur maître', 'Take his advice, lived experience is the finest teacher', 'Escucha su consejo, la experiencia es la mejor maestra', 'Ascolta il suo consiglio, l’esperienza insegna più di tutto', 'Hör auf seinen Rat, Erfahrung ist der beste Lehrer', 'Luister naar zijn raad, ervaring is de beste leermeester'),
            t('Proverbe incontournable au Maroc : « l-mjerreb » = celui qui a déjà vécu l’épreuve !', 'A classic proverb honoring real-world experience ("l-mjerreb")!', 'Refrán clásico que honra la experiencia vivida.', 'Proverbio celebre che onora l’esperienza vissuta.', 'Klassiker, der echte Lebenserfahrung ehrt!', 'Klassieker die echte levenservaring eert!')
          ),
          e(
            'u30_l1_e4',
            'Ma-t-bi3ch l-7out f-l-b7er',
            'ما تْبِيعْشْ الحُوتْ فالبْحَرْ',
            t('Ne vends pas le poisson tant qu’il est encore dans la mer', 'Do not sell the fish while it is still in the sea', 'No vendas el pescado mientras siga en el mar', 'Non vendere il pesce finché è ancora in mare', 'Verkaufe den Fisch nicht, solange er noch im Meer schwimmt', 'Verkoop de vis niet zolang hij nog in zee zwemt'),
            'Tsenna 7etta t-sini l-3a9d : ma-t-bi3ch l-7out f-l-b7er',
            'تْسَنّى حْتّى تْسِينِي العَقْدْ: ما تْبِيعْشْ الحُوتْ فالبْحَرْ',
            t('Attends d’avoir signé le contrat : ne vends pas le poisson dans la mer', 'Wait until you sign the deal: don’t count chickens before they hatch', 'Espera a firmar el contrato antes de celebrarlo', 'Aspetta di firmare prima di vendere la pelle dell’orso', 'Warte die Unterschrift ab, bevor du feierst', 'Wacht tot het contract getekend is voor je juicht'),
            t('Équivalent marocain parfait de « ne pas vendre la peau de l’ours avant de l’avoir tué » !', 'Morocco’s maritime twin of "don’t count your chickens before they hatch"!', 'Equivalente marroquí de no vender la piel del oso antes de cazarlo.', 'Equivalente marocchino di non vendere la pelle dell’orso.', 'Das marokkanische Pendant zu „den Tag nicht vor dem Abend loben“!', 'Het Marokkaanse equivalent van "de huid niet verkopen voor de beer geschoten is"!')
          ),
          e(
            'u30_l1_e5',
            'D-dar l-kbira ma-kat-khlach men l-kheir',
            'الدّارْ الكْبِيرَة ما كاتْخْلاشْ مْن الخِيرْ',
            t('Une maison généreuse ne manque jamais de bénédiction', 'A generous house is never empty of blessing', 'Una casa generosa nunca carece de bendición', 'Una casa generosa non manca mai di grazia', 'Ein großzügiges Haus bleibt stets gesegnet', 'Een gastvrij huis ontbeert nooit zegen'),
            'Mar7ba b-koulchi, d-dar l-kbira ma-kat-khlach men l-kheir',
            'مَرْحْبا بْكُلْشِي، الدّارْ الكْبِيرَة ما كاتْخْلاشْ مْن الخِيرْ',
            t('Bienvenue à tous, une grande maison ne manque jamais d’abondance', 'Welcome everyone, a generous home never lacks abundance', 'Bienvenidos todos, en casa generosa siempre hay abundancia', 'Benvenuti tutti, una casa generosa ha sempre abbondanza', 'Willkommen alle, ein großes Herz hat immer Fülle', 'Welkom iedereen, een gul huis heeft altijd overvloed'),
            t('Célèbre l’hospitalité marocaine : plus on partage, plus la baraka grandit !', 'Celebrates Moroccan hospitality: the more you share, the more blessing grows!', 'Celebra la hospitalidad marroquí: cuanto más compartes, más abundancia.', 'Celebra l’ospitalità: più condividi, più cresce la grazia.', 'Feiert marokkanische Großzügigkeit: Teilen mehrt den Segen!', 'Viert Marokkaanse gastvrijheid: delen vermeerdert de zegen!')
          ),
        ],
      },
      {
        id: 'u30_l2',
        levelNumber: 493,
        title: t('Proverbes d’Union & de Grandeur', 'Proverbs of Unity & Nobility', 'Refranes de unión y grandeza', 'Proverbi di unione e nobiltà', 'Sprichwörter der Einigkeit', 'Spreekwoorden van eenheid'),
        subtitle: t('Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta, t-ta3awon', 'Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta', 'Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta', 'Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta', 'Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta', 'Yed we7da ma-kat-seff9ch, n-n9ta b-n-n9ta'),
        entries: [
          e(
            'u30_l2_e1',
            'Yed we7da ma-kat-seff9ch',
            'يَدّ وَحْدة ما كاتْصَفّقْشْ',
            t('Une seule main ne peut pas applaudir (l’union fait la force)', 'One hand alone cannot clap (unity is strength)', 'Una sola mano no puede aplaudir', 'Una mano sola non può applaudire', 'Eine Hand allein kann nicht klatschen', 'Eén hand alleen kan niet klappen'),
            'Khassna n-t3awnou kamlin, yed we7da ma-kat-seff9ch',
            'خاصّْنا نْتْعاوْنو كامْلِينْ، يَدّ وَحْدة ما كاتْصَفّقْشْ',
            t('Nous devons tous nous entraider, une seule main ne peut pas applaudir', 'We must all help one another; one hand alone cannot clap', 'Debemos ayudarnos todos, una sola mano no aplaude', 'Dobbiamo aiutarci tutti, una mano sola non applaude', 'Wir müssen zusammenhalten, eine Hand allein klatscht nicht', 'We moeten samenwerken, één hand alleen klapt niet'),
            t('Image simple, lumineuse et universelle célébrant le travail d’équipe et la fraternité !', 'Simple, radiant proverb celebrating teamwork and brotherhood!', 'Imagen luminosa sobre la fuerza de la unión.', 'Immagine splendida sul valore dell’unione.', 'Schlichtes, starkes Bild für Zusammenhalt!', 'Prachtig beeld voor samenwerking en eenheid!'),
            {
              latin: 'Wach n9der n-nejje7 had l-7afla bo7di?',
              arabic: 'واشْ نْقْدَرْ نّْجّحْ هاد الحَفْلة بُوحْدِي؟',
              tr: t('Est-ce que je peux réussir cette fête tout seul ?', 'Can I pull off this whole party alone?', '¿Puedo organizar esta fiesta solo?', 'Posso organizzare questa festa da solo?', 'Schaffe ich dieses Fest ganz allein?', 'Kan ik dit feest helemaal alleen organiseren?'),
            }
          ),
          e(
            'u30_l2_e2',
            'No9ta b-no9ta kay-7mel l-wad',
            'نُقْطة بْنُقْطة كايْحْمَلْ الوادْ',
            t('Goutte à goutte, la rivière se remplit', 'Drop by drop, the river swells', 'Gota a gota se llena el río', 'Goccia dopo goccia si riempie il fiume', 'Tropfen für Tropfen schwillt der Fluss an', 'Druppel voor druppel zwelt de rivier aan'),
            'T3ellemti darija koul nhar : no9ta b-no9ta kay-7mel l-wad!',
            'تْعَلّمْتِي الدّارِجة كُلّ نْهارْ: نُقْطة بْنُقْطة كايْحْمَلْ الوادْ!',
            t('Tu as appris la darija jour après jour : goutte à goutte la rivière se remplit !', 'You learned Darija day by day: drop by drop the river fills!', 'Aprendiste cada día: gota a gota se llena el río', 'Hai imparato giorno dopo giorno: goccia a goccia cresce il fiume', 'Du hast jeden Tag gelernt: Tropfen für Tropfen füllt sich der Fluss!', 'Je leerde elke dag: druppel voor druppel zwelt de rivier aan!'),
            t('La plus belle métaphore de ton parcours du Niveau 1 jusqu’ici au Niveau 493 !', 'The finest metaphor for your journey from Level 1 to Level 493!', 'La mejor metáfora de tu camino desde el Nivel 1.', 'La metafora perfetta del tuo percorso dal Livello 1.', 'Die schönste Metapher für deinen Weg von Level 1 bis hierher!', 'De mooiste metafoor voor jouw reis vanaf Niveau 1!')
          ),
          e(
            'u30_l2_e3',
            'R-rajel kay-t-rbet men l-lisanou',
            'الرّاجْلْ كايْتْرْبَطْ مْن لْسانو',
            t('L’être humain est lié par sa parole (honneur et promesse)', 'A person is bound by their word', 'A la persona la ata su palabra', 'Una persona è legata dalla propria parola', 'Ein Mensch steht zu seinem Wort', 'Een mens is gebonden aan zijn woord'),
            'Melli t-3ti l-kelma, wfi biha : r-rajel kay-t-rbet men l-lisanou',
            'مَلّي تْعْطِي الكَلْمة، وْفِي بِيها: الرّاجْلْ كايْتْرْبَطْ مْن لْسانو',
            t('Quand tu donnes ta parole, tiens-la : on est lié par sa parole', 'When you give your word, honor it: a person is bound by their word', 'Cuando des tu palabra, cúmplela', 'Quando dai la tua parola, mantienila', 'Wenn du dein Wort gibst, halte es', 'Als je je woord geeft, kom het na'),
            t('« 3ta l-kelma » = donner sa parole d’honneur ; « wfa b-l-kelma » = tenir sa promesse.', '"3ta l-kelma" = give one’s word; "wfa b-l-kelma" = keep a promise.', '"3ta l-kelma" = dar la palabra.', '"3ta l-kelma" = dare la propria parola.', '„3ta l-kelma“ = sein Wort geben.', '"3ta l-kelma" = zijn woord geven.')
          ),
          e(
            'u30_l2_e4',
            'L-3elm nour',
            'العِلْمْ نُورْ',
            t('Le savoir est une lumière', 'Knowledge is light', 'El saber es luz', 'La conoscenza è luce', 'Wissen ist Licht', 'Kennis is licht'),
            '9ra w t3ellem koul nhar, l-3elm nour w l-jahl dalam',
            'قْرا وْ تْعَلّمْ كُلّ نْهارْ، العِلْمْ نُورْ وْ الجَهْلْ ظَلامْ',
            t('Lis et apprends chaque jour, le savoir est lumière et l’ignorance obscurité', 'Read and learn daily, knowledge is light and ignorance darkness', 'Lee y aprende cada día: el saber es luz', 'Leggi e impara ogni giorno: il sapere è luce', 'Lies und lerne täglich: Wissen ist Licht', 'Lees en leer elke dag: kennis is licht'),
            t('Proverbe chéri par toutes les générations d’étudiants et de maîtres au Maroc.', 'A cherished proverb across generations of Moroccan scholars and families.', 'Proverbio querido por generaciones en Marruecos.', 'Proverbio amato da tutte le generazioni in Marocco.', 'Ein geschätztes Sprichwort vieler Generationen.', 'Een gekoesterd spreekwoord voor alle generaties.')
          ),
          e(
            'u30_l2_e5',
            'Li zre3 l-kheir y-7sed l-kheir',
            'لّي زْرَعْ الخِيرْ يْحْصَدْ الخِيرْ',
            t('Qui sème le bien récolte le bien', 'He who sows kindness reaps kindness', 'Quien siembra el bien, cosecha el bien', 'Chi semina il bene raccoglie il bene', 'Wer Gutes sät, wird Gutes ernten', 'Wie goed zaait, zal goed oogsten'),
            'T-3amel b-l-i7san dima : li zre3 l-kheir y-7sed l-kheir',
            'تْعامْلْ بالإحْسانْ دِيما: لّي زْرَعْ الخِيرْ يْحْصَدْ الخِيرْ',
            t('Agis toujours avec bienveillance : qui sème le bien récolte le bien', 'Always act with kindness: what you sow is what you reap', 'Actúa siempre con bondad: quien siembra el bien lo cosecha', 'Agisci sempre con bontà: chi semina bene raccoglie bene', 'Handle stets gütig: Wer Gutes sät, erntet Gutes', 'Handel altijd met goedheid: wie goed zaait, oogst goed'),
            t('« Zre3 » = semer ; « 7sed » = moissonner / récolter ; « l-i7san » = la bienveillance.', '"Zre3" = sow; "7sed" = harvest; "l-i7san" = benevolence.', '"Zre3" = sembrar; "7sed" = cosechar.', '"Zre3" = seminare; "7sed" = raccogliere.', '„Zre3“ = säen; „7sed“ = ernten.', '"Zre3" = zaaien; "7sed" = oogsten.')
          ),
        ],
      },
      {
        id: 'u30_l3',
        levelNumber: 500,
        title: t('Couronne Niveau 500 · Maître de la Darija', 'Level 500 Crown · Master of Darija', 'Corona Nivel 500 · Maestro de Dariya', 'Corona Livello 500 · Maestro di Darija', 'Krone Level 500 · Meister des Darija', 'Kroon Niveau 500 · Meester in Darija'),
        subtitle: t('L’épreuve royale finale : 5 joyaux d’éloquence marocaine', 'The final royal summit: 5 jewels of Moroccan eloquence', 'La cumbre real final: 5 joyas de elocuencia marroquí', 'La vetta reale finale: 5 gioielli di eloquenza marocchina', 'Der königliche Gipfel: 5 Juwelen der Eloquenz', 'De koninklijke eindtop: 5 juwelen van welsprekendheid'),
        entries: [
          e(
            'u30_l3_e1',
            'Li 3endou bab wa7ed Allah yseddou 3lih',
            'لّي عَنْدو بابْ واحْدْ اللّه يْسَدّو عْلِيهْ',
            t('Malheur à qui ne compte que sur une seule porte (avoir toujours un plan B)', 'Never rely on a single door (always keep horizons open)', 'Nunca dependas de una sola puerta', 'Non contare mai su una sola porta', 'Verlasse dich nie auf nur eine einzige Tür', 'Vertrouw nooit op slechts één deur'),
            'Khelli 3endek dima badil, li 3endou bab wa7ed ma-kay-rta7ch',
            'خَلّي عَنْدْكْ دِيما بَدِيلْ، لّي عَنْدو بابْ واحْدْ ما كايْرْتاحْشْ',
            t('Garde toujours une alternative, qui n’a qu’une seule porte ne dort jamais tranquille', 'Always keep a backup plan; one door alone brings no peace', 'Ten siempre un plan B para vivir tranquilo', 'Tieni sempre un’alternativa per stare sereno', 'Habe immer einen Plan B für innere Ruhe', 'Houd altijd een alternatief achter de hand'),
            t('Sagesse stratégique célèbre au Maroc : cultiver plusieurs talents et plusieurs voies.', 'Strategic Moroccan wisdom: cultivate multiple skills and open paths.', 'Sabiduría estratégica marroquí sobre abrir caminos.', 'Saggezza strategica marocchina sull’aprire più strade.', 'Strategische Weisheit über Vielseitigkeit.', 'Strategische wijsheid over veelzijdigheid.'),
            {
              latin: 'Tbarkellah wselti l-l-mostawa khamsmiya! Kifach kat-7ess?',
              arabic: 'تْبارْكْ اللّه وْصَلْتِي للْمُسْتَوى خَمْسْمِيّة! كِيفاشْ كاتْحَسّْ؟',
              tr: t('Bravo tu as atteint le Niveau 500 ! Qu’est-ce que tu ressens ?', 'Bravo you reached Level 500! How do you feel?', '¡Bravo, llegaste al Nivel 500! ¿Cómo te sientes?', 'Bravo hai raggiunto il Livello 500! Come ti senti?', 'Bravo, du hast Level 500 erreicht! Wie fühlst du dich?', 'Bravo, je hebt Niveau 500 bereikt! Hoe voel je je?'),
            }
          ),
          e(
            'u30_l3_e2',
            'Zin l-fi3l 9bel zin l-9awl',
            'زِينْ الفِعْلْ قْبَلْ زِينْ القَوْلْ',
            t('La beauté des actes passe avant la beauté des paroles', 'Noble deeds come before beautiful words', 'La belleza de los hechos vale más que las palabras', 'La bellezza dei fatti vale più delle parole', 'Schöne Taten zählen mehr als schöne Worte', 'Mooie daden gaan vóór mooie woorden'),
            'Ma-t-7kemch b-l-hedra, zin l-fi3l 9bel zin l-9awl',
            'ما تْحْكَمْشْ بالهَضْرَة، زِينْ الفِعْلْ قْبَلْ زِينْ القَوْلْ',
            t('Ne juge pas aux discours, la beauté des actes précède celle des mots', 'Do not judge by speech alone: noble deeds outweigh words', 'No juzgues por palabras: los hechos hablan primero', 'Non giudicare dalle parole: i fatti contano prima', 'Urteile nicht nach Worten: Taten sprechen lauter', 'Oordeel niet op woorden: daden spreken eerst'),
            t('« L-fi3l » (l’acte) vs « l-9awl » (la parole) — éloquence marocaine de très haut vol !', '"L-fi3l" (deed) vs "l-9awl" (word) — peak Moroccan eloquence!', '"L-fi3l" (hecho) frente a "l-9awl" (palabra).', '"L-fi3l" (atto) contro "l-9awl" (parola).', '„L-fi3l“ (Tat) vor „l-9awl“ (Wort).', '"L-fi3l" (daad) vóór "l-9awl" (woord).')
          ),
          e(
            'u30_l3_e3',
            'L-logha mefta7 l-9loub',
            'اللّغة مِفْتاحْ القْلُوبْ',
            t('La langue est la clé des cœurs', 'Language is the key to hearts', 'El idioma es la llave de los corazones', 'La lingua è la chiave dei cuori', 'Sprache ist der Schlüssel zu den Herzen', 'Taal is de sleutel tot harten'),
            'Melli kat-hder b-darija, kat-3ref belli l-logha mefta7 l-9loub',
            'مَلّي كاتْهْدَرْ بالدّارِجة، كاتْعْرَفْ بَلّي اللّغة مِفْتاحْ القْلُوبْ',
            t('Quand tu parles en darija, tu découvres que la langue est la clé des cœurs', 'When you speak Darija, you discover that language unlocks hearts', 'Al hablar dariya descubres que el idioma abre corazones', 'Parlando darija scopri che la lingua apre ogni cuore', 'Wenn du Darija sprichst, merkst du: Sprache öffnet Herzen', 'Als je Darija spreekt, ontdek je dat taal harten opent'),
            t('Au Maroc, quelques mots sincères en darija illuminent instantanément tous les visages !', 'In Morocco, genuine Darija instantly lights up every room!', 'Hablar dariya ilumina cualquier encuentro en Marruecos.', 'Parlare darija illumina subito ogni incontro in Marocco.', 'Echtes Darija zaubert in Marokko sofort ein Strahlen ins Gesicht!', 'Echt Darija verlicht meteen elk gesprek in Marokko!')
          ),
          e(
            'u30_l3_e4',
            'S-safar kay-7ell l-3o9oul',
            'السّْفَرْ كايْحَلّ العُقُولْ',
            t('Le voyage ouvre l’esprit', 'Travel opens the mind', 'Viajar abre la mente', 'Viaggiare apre la mente', 'Reisen öffnet den Geist', 'Reizen verruimt de geest'),
            'Men Tanja l-Dakhla, s-safar kay-7ell l-3o9oul w l-9loub',
            'مْن طَنْجَة للدّاخْلة، السّْفَرْ كايْحَلّ العُقُولْ وْ القْلُوبْ',
            t('De Tanger à Dakhla, le voyage ouvre les esprits et les cœurs', 'From Tangier to Dakhla, travel opens both minds and hearts', 'De Tánger a Dajla, viajar abre mentes y corazones', 'Da Tangeri a Dakhla, viaggiare apre menti e cuori', 'Von Tanger bis Dakhla öffnet Reisen Geist und Herz', 'Van Tanger tot Dakhla opent reizen geest en hart'),
            t('« L-3o9oul » = pluriel brisé de « l-39el » (l’esprit) ; « l-9loub » = pluriel de « l-9elb » (le cœur).', '"L-3o9oul" (minds) + "l-9loub" (hearts) — classic Arabic-Darija rhythm!', '"L-3o9oul" (mentes) y "l-9loub" (corazones).', '"L-3o9oul" (menti) e "l-9loub" (cuori).', '„L-3o9oul“ (Geister) und „l-9loub“ (Herzen).', '"L-3o9oul" (geesten) en "l-9loub" (harten).')
          ),
          e(
            'u30_l3_e5',
            'Dima l-Maghrib f-l-9elb!',
            'دِيما المَغْرِبْ فالقَلْبْ!',
            t('Le Maroc pour toujours dans le cœur ! (Couronne Niveau 500)', 'Morocco forever in the heart! (Level 500 Crown)', '¡Marruecos siempre en el corazón! (Nivel 500)', 'Il Marocco per sempre nel cuore! (Livello 500)', 'Marokko für immer im Herzen! (Level 500)', 'Marokko voor altijd in het hart! (Niveau 500)'),
            'Tbarkellah 3lik, wselti l-l-mostawa 500 : dima l-Maghrib f-l-9elb!',
            'تْبارْكْ اللّه عْلِيكْ، وْصَلْتِي للْمُسْتَوى خَمْسْمِيّة: دِيما المَغْرِبْ فالقَلْبْ!',
            t('Bravo à toi, tu as atteint le Niveau 500 : le Maroc pour toujours dans le cœur !', 'Well done, you reached Level 500: Morocco forever in your heart!', '¡Bravo, llegaste al Nivel 500: Marruecos siempre en el corazón!', 'Bravo, hai raggiunto il Livello 500: il Marocco per sempre nel cuore!', 'Bravo, du hast Level 500 gemeistert: Marokko für immer im Herzen!', 'Bravo, je bereikte Niveau 500: Marokko voor altijd in het hart!'),
            t('Mabrouk ! Du premier « Salam » (Niveau 1) aux grands proverbes (Niveau 500), tu maîtrises la darija avec âme et subtilité !', 'Mabrouk! From your first "Salam" (Lv. 1) to grand proverbs (Lv. 500), you speak Darija with soul!', '¡Mabrouk! De tu primer "Salam" al Nivel 500, ¡ya dominas el dariya!', 'Mabrouk! Dal primo "Salam" al Livello 500, padroneggi la darija con anima!', 'Mabrouk! Vom ersten „Salam“ bis Level 500 beherrschst du Darija mit Seele!', 'Mabrouk! Van je eerste "Salam" tot Niveau 500 spreek je Darija met ziel!')
          ),
        ],
      },
    ],
  },
];
