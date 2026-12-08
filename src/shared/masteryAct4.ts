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
 * ACTE IV — NIVEAUX 301 → 400 : LES SUBTILITÉS DES NATIFS
 * Unités 21 à 25 : Particules magiques, Verbes-suisses, Humour & Taquinerie, Rue moderne & Réseaux, Code-switching.
 */
export const MASTERY_ACT_4_UNITS: CurriculumUnitSpec[] = [
  // ============================================================================
  // UNITÉ 21 (NIV. 301–320) : PARTICULES MAGIQUES & MOTS-CAMÉLÉONS
  // ============================================================================
  {
    id: 'u21_particles',
    order: 21,
    minLevel: 301,
    maxLevel: 320,
    targetTier: 4,
    accent: 'terracotta',
    title: t(
      'Particules Magiques & Mots-Caméléons',
      'Magic Particles & Chameleon Words',
      'Partículas mágicas y palabras camaleón',
      'Particelle magiche e parole camaleonte',
      'Zauberpartikeln & Chamäleon-Wörter',
      'Magische partikels & kameleonwoorden'
    ),
    subtitle: t(
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad : ce qui rend ta darija 100% vivante',
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad — the secret spice of fluent Darija',
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad — el alma del habla viva',
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad — il segreto dei nativi',
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad — das echte Sprachgefühl',
      'Safi, nit, yak, rah, ze3ma, wa9ila, 3ad — het geheim van vloeiend Darija'
    ),
    lessons: [
      {
        id: 'u21_l1',
        levelNumber: 306,
        title: t('Safi, Nit, Yak & Rah', 'Safi, Nit, Yak & Rah', 'Safi, Nit, Yak y Rah', 'Safi, Nit, Yak e Rah', 'Safi, Nit, Yak & Rah', 'Safi, Nit, Yak & Rah'),
        subtitle: t('4 micro-mots qui changent toute l’émotion d’une phrase', '4 tiny words that transform the tone of any sentence', '4 micropalabras que cambian el tono', '4 micro-parole che cambiano il tono', '4 kleine Wörter, die jeden Satz beleben', '4 kleine woorden die elke zin kleur geven'),
        entries: [
          e(
            'u21_l1_e1',
            'Safi',
            'صافِي',
            t('C’est bon / Ça suffit / C’est fini / D’accord', 'Done / Enough / Okay / That’s it', 'Vale / Basta / Listo / Ya está', 'Basta / Fatto / Va bene / Tutto qui', 'Fertig / Genug / Okay / Alles klar', 'Klaar / Genoeg / Oké / Dat is het'),
            'Safi a khouya, fhemt koulchi!',
            'صافِي أ خُويا، فْهَمْتْ كُلْشِي!',
            t('C’est bon mon frère, j’ai tout compris !', 'Got it brother, I understood everything!', '¡Vale hermano, lo entendí todo!', 'Perfetto fratello, ho capito tutto!', 'Alles klar Bruder, ich habe alles verstanden!', 'Top broer, ik heb alles begrepen!'),
            t('Le mot le plus polyvalent du Maroc ! Selon l’intonation : « d’accord », « stop ! », « terminé » ou « vraiment ? ».', 'Morocco’s ultimate Swiss-army word! Depending on tone: "okay", "stop!", "done", or "really?".', 'La palabra más versátil de Marruecos según la entonación.', 'La parola più versatile del Marocco a seconda del tono.', 'Das vielseitigste Wort Marokkos — je nach Tonfall!', 'Het veelzijdigste woord van Marokko — afhankelijk van toon!'),
            {
              latin: 'Wach n-zidek chi kas akhor d-atay?',
              arabic: 'واشْ نْزِيدْكْ شِي كاسْ آخُرْ دْأتايْ؟',
              tr: t('Je te ressers un autre verre de thé ?', 'Shall I pour you another glass of tea?', '¿Te sirvo otro vaso de té?', 'Ti verso un altro bicchiere di tè?', 'Darf ich dir noch ein Glas Tee einschenken?', 'Zal ik nog een glas thee voor je inschenken?'),
            }
          ),
          e(
            'u21_l1_e2',
            'Nit',
            'نِيتْ',
            t('Exactement / Justement / En plein dans le mille', 'Exactly / Precisely / Right indeed', 'Exactamente / Precisamente', 'Proprio così / Esattamente', 'Genau / Tatsächlich / Eben', 'Precies / Juist / Inderdaad'),
            'Had chi nit li kount baghi ngoul!',
            'هاد الشّي نِيتْ لّي كُنْتْ باغِي نْگُولْ!',
            t('C’est exactement ça que je voulais dire !', 'That is precisely what I wanted to say!', '¡Es exactamente lo que quería decir!', 'È proprio quello che volevo dire!', 'Genau das wollte ich sagen!', 'Dat is precies wat ik wilde zeggen!'),
            t('« Nit » (mot amazigh adopté par toute la darija !) renforce l’évidence : « bssa7 nit » = c’est tellement vrai !', '"Nit" (an Amazigh gem in Darija!) adds crisp emphasis: "precisely!".', '"Nit" (de origen amazigh) refuerza la idea: "¡justamente!".', '"Nit" (di origine amazigh) rafforza l’idea: "proprio!".', '„Nit“ (amazighischen Ursprungs) verstärkt „genau so!“.', '"Nit" (Amazigh-oorsprong) versterkt "precies!".')
          ),
          e(
            'u21_l1_e3',
            'Yak?',
            'ياكْ؟',
            t('N’est-ce pas ? / C’est vrai hein ?', 'Right? / Isn’t it?', '¿Verdad? / ¿A que sí?', 'Vero? / Non è così?', 'Oder? / Nicht wahr?', 'Toch? / Nietwaar?'),
            'Ghedda 3otla, yak?',
            'غَدّا عُطْلة، ياكْ؟',
            t('Demain c’est férié, n’est-ce pas ?', 'Tomorrow is a holiday, right?', 'Mañana es festivo, ¿verdad?', 'Domani è festa, vero?', 'Morgen ist Feiertag, oder?', 'Morgen is een feestdag, toch?'),
            t('« Yak » en fin de phrase cherche une confirmation ; en début (« Yak labas ? »), il veut dire « Tout va bien j’espère ? ».', '"Yak" at the end = "right?"; at the start ("Yak labas?") = "Everything okay?".', '"Yak" al final = "¿verdad?"; al inicio ("Yak labas?") = "¿todo bien?".', '"Yak" alla fine = "vero?"; all’inizio ("Yak labas?") = "tutto bene?".', '„Yak“ am Ende = „oder?“; am Anfang („Yak labas?“) = „Alles gut?“.', '"Yak" aan het eind = "toch?"; aan het begin ("Yak labas?") = "Alles oké?".')
          ),
          e(
            'u21_l1_e4',
            'Rah / Raha / Rahoum',
            'راهْ / راها / راهُمْ',
            t('Il est vraiment / Regarde, c’est que... (insistance)', 'Indeed he/she/they are (emphasis)', 'Es que él/ella está... (énfasis)', 'Guarda che è... / Davvero è...', 'Er/Sie ist ja... (Betonung)', 'Hij/Zij is echt... (nadruk)'),
            'Serbi, rah t-tran ghadi ymchi!',
            'سَرْبِي، راهْ الطّْرانْ غادِي يْمْشِي!',
            t('Dépêche-toi, le train va vraiment partir !', 'Hurry up, the train is about to leave!', '¡Date prisa, que el tren se va!', 'Sbrigati, il treno sta per partire!', 'Beeil dich, der Zug fährt gleich ab!', 'Schiet op, de trein vertrekt zo!'),
            t('« Rani » (je suis), « rak » (tu es), « rah » (il est), « raha » (elle est) — rend chaque affirmation vivante et urgente !', '"Rani/rak/rah/raha" adds vivid present immediacy to any statement!', '"Rani/rak/rah/raha" da fuerza e inmediatez a cualquier frase.', '"Rani/rak/rah/raha" rende viva e immediata ogni frase.', '„Rani/rak/rah/raha“ macht Aussagen lebendig und direkt!', '"Rani/rak/rah/raha" maakt elke uitspraak direct en levendig!')
          ),
          e(
            'u21_l1_e5',
            'Rak f-l-bal',
            'راكْ فالبالْ',
            t('Tu es dans mes pensées (je ne t’oublie pas)', 'You are on my mind', 'Estás en mi mente / te tengo presente', 'Sei nei miei pensieri', 'Ich denke an dich', 'Ik denk aan je'),
            'Wakha mchghoul, rak dima f-l-bal',
            'واخّا مَشْغُولْ، راكْ دِيما فالبالْ',
            t('Même si je suis occupé, tu es toujours dans mes pensées', 'Even when busy, you are always on my mind', 'Aunque esté ocupado, siempre te tengo presente', 'Anche se sono occupato, sei sempre nei miei pensieri', 'Auch wenn ich beschäftigt bin, denke ich immer an dich', 'Ook al heb ik het druk, ik denk altijd aan je'),
            t('« F-l-bal » (dans l’esprit) : « redd l-bal » = fais attention, « dir f-balek » = garde en tête !', '"F-l-bal" (in mind): "redd l-bal" = watch out, "dir f-balek" = keep in mind!', '"Redd l-bal" = ten cuidado; "dir f-balek" = ten en cuenta.', '"Redd l-bal" = fai attenzione; "dir f-balek" = tieni a mente.', '„Redd l-bal“ = pass auf; „dir f-balek“ = merk dir!', '"Redd l-bal" = pas op; "dir f-balek" = onthoud!')
          ),
        ],
      },
      {
        id: 'u21_l2',
        levelNumber: 313,
        title: t('Ze3ma, Wa9ila, Bssa7 & 3ad', 'Ze3ma, Wa9ila, Bssa7 & 3ad', 'Ze3ma, Wa9ila, Bssa7 y 3ad', 'Ze3ma, Wa9ila, Bssa7 e 3ad', 'Ze3ma, Wa9ila, Bssa7 & 3ad', 'Ze3ma, Wa9ila, Bssa7 & 3ad'),
        subtitle: t('Doute, ironie, surprise et timing précis', 'Doubt, irony, surprise, and exact timing', 'Duda, ironía, sorpresa y tiempo', 'Dubbio, ironia, sorpresa e tempo', 'Zweifel, Ironie, Überraschung & Timing', 'Twijfel, ironie, verbazing & timing'),
        entries: [
          e(
            'u21_l2_e1',
            'Ze3ma',
            'زَعْما',
            t('Genre / Soi-disant / C’est-à-dire / Vraiment ?', 'Like / Supposedly / I mean / Really?', 'O sea / Supuestamente / ¿En serio?', 'Tipo / Cioè / Davvero?', 'Also / Angeblich / Etwa?', 'Zeg maar / Zogenaamd / Echt?'),
            'Ze3ma ma-3reftich belli l-youm 3id miladi?',
            'زَعْما ما عْرَفْتِيشْ بَلّي اليُومْ عِيدْ مِيلادِي؟',
            t('Genre tu ne savais pas que c’est mon anniversaire aujourd’hui ?', 'Like you really did not know today is my birthday?', '¿O sea que no sabías que hoy es mi cumpleaños?', 'Cioè non sapevi che oggi è il mio compleanno?', 'Willst du mir etwa sagen, du wusstest nicht, dass ich Geburtstag habe?', 'Wist je zogenaamd niet dat ik vandaag jarig ben?'),
            t('Mot-caméléon culte : peut clarifier (« c’est-à-dire »), taquiner (« soi-disant ») ou marquer la surprise (« vraiment ? ») !', 'Iconic chameleon word: clarifies ("I mean"), teases ("supposedly"), or shows disbelief!', 'Palabra camaleón mítica: aclara, ironiza o sorprende.', 'Parola camaleonte mitica: chiarisce, ironizza o sorprende.', 'Kult-Wort: klärt auf, neckt oder drückt Staunen aus!', 'Cultwoord: verduidelijkt, plaagt of toont verbazing!'),
            {
              latin: 'Ghir kan-d7ek m3ak, ha l-kado dyalek!',
              arabic: 'غِيرْ كانْضْحَكْ مَعاكْ، ها الكادُو دْيالْكْ!',
              tr: t('Je rigole avec toi, tiens ton cadeau !', 'Just kidding with you, here is your gift!', '¡Solo bromeo, aquí tienes tu regalo!', 'Scherzavo, ecco il tuo regalo!', 'Ich mache nur Spaß, hier ist dein Geschenk!', 'Ik maak maar een grapje, hier is je cadeau!'),
            }
          ),
          e(
            'u21_l2_e2',
            'Wa9ila',
            'واقِيلة',
            t('Peut-être / Probablement / J’ai l’impression', 'Maybe / Probably / I think', 'Quizás / Probablemente', 'Forse / Probabilmente', 'Vielleicht / Wahrscheinlich', 'Misschien / Waarschijnlijk'),
            'Wa9ila ghadi t-ti7 ch-ta had l-3chiya',
            'واقِيلة غادِي تْطِيحْ الشّْتا هاد العْشِيّة',
            t('Il va probablement pleuvoir cet après-midi', 'It will probably rain this afternoon', 'Probablemente lloverá esta tarde', 'Probabilmente pioverà questo pomeriggio', 'Es wird heute Nachmittag wohl regnen', 'Het gaat vanmiddag waarschijnlijk regenen'),
            t('Beaucoup plus naturel à l’oral que le formel « robbama » : les Marocains disent « wa9ila » ou « yemken ».', 'Way more natural than formal "robbama": Moroccans use "wa9ila" or "yemken".', 'Mucho más natural que "robbama": se dice "wa9ila" o "yemken".', 'Molto più naturale di "robbama": si usa "wa9ila" o "yemken".', 'Viel natürlicher als „robbama“: „wa9ila“ oder „yemken“.', 'Veel natuurlijker dan "robbama": "wa9ila" of "yemken".')
          ),
          e(
            'u21_l2_e3',
            'Bssa7?!',
            'بْصّحّ؟!',
            t('Vraiment ?! / Sérieusement ?!', 'Really?! / For real?!', '¿De verdad?! / ¿En serio?!', 'Davvero?! / Sul serio?!', 'Echt jetzt?! / Wirklich?!', 'Echt waar?! / Serieus?!'),
            'Bssa7 rbe7ti t-tiskira l-Agadir?!',
            'بْصّحّ رْبَحْتِي التّسْكِيرة لأگادِيرْ؟!',
            t('Vraiment tu as gagné le billet pour Agadir ?!', 'For real you won the ticket to Agadir?!', '¿En serio ganaste el billete a Agadir?!', 'Davvero hai vinto il biglietto per Agadir?!', 'Hast du wirklich das Ticket nach Agadir gewonnen?!', 'Heb je echt het ticket naar Agadir gewonnen?!'),
            t('En affirmation : « bssa7 » = « en effet / c’est vrai ». En question : « Bssa7?! » = « Sans blague ?! ».', 'Statement: "bssa7" = "indeed". Question: "Bssa7?!" = "No way?!".', 'Afirmativo = "es verdad"; pregunta = "¿en serio?!".', 'Affermativo = "è vero"; domanda = "davvero?!".', 'Aussage = „stimmt“; Frage = „Echt?!“.', 'Bevestiging = "klopt"; vraag = "Echt?!"')
          ),
          e(
            'u21_l2_e4',
            '3ad daba',
            'عادْ دابا',
            t('À peine maintenant / Tout juste', 'Just now / Only now', 'Justo ahora / Recién ahora', 'Solo adesso / Appena ora', 'Gerade erst / Erst jetzt', 'Nu pas / Net pas'),
            '3ad daba fhemt 3lach kounti kat-d7ek',
            'عادْ دابا فْهَمْتْ عْلاشْ كُنْتِي كاتْضْحَكْ',
            t('C’est seulement maintenant que j’ai compris pourquoi tu riais', 'Only just now did I get why you were laughing', 'Recién ahora entendí por qué te reías', 'Solo adesso ho capito perché ridevi', 'Erst jetzt habe ich verstanden, warum du gelacht hast', 'Nu pas snap ik waarom je moest lachen'),
            t('« 3ad » indique quelque chose qui arrive tardivement ou juste à l’instant (« 3ad ja » = il vient seulement d’arriver).', '"3ad" highlights "only just now" or "finally".', '"3ad" marca "recién / por fin ahora".', '"3ad" indica "solo ora / finalmente".', '„3ad“ betont „gerade erst / endlich“.', '"3ad" benadrukt "net pas / eindelijk".')
          ),
          e(
            'u21_l2_e5',
            'Kif walou',
            'كِيفْ والُو',
            t('Comme si de rien n’était / Super facilement', 'Like nothing / Effortlessly', 'Como si nada / Facilísimo', 'Come niente fosse / Facilissimo', 'Wie nichts / Kinderleicht', 'Alsof het niets is / Heel makkelijk'),
            '3ellemni had l-wessfa w dertha kif walou',
            'عَلّمْني هاد الوَصْفة وْ دَرْتْها كِيفْ والُو',
            t('Il m’a appris cette recette et je l’ai réussie les doigts dans le nez', 'He taught me this recipe and I made it effortlessly', 'Me enseñó la receta y la hice facilísimo', 'Mi ha insegnato la ricetta e l’ho fatta senza sforzo', 'Er zeigte mir das Rezept und ich kochte es kinderleicht', 'Hij leerde me dit recept en ik maakte het moeiteloos'),
            t('Peut aussi signifier « en un rien de temps » : « dazet l-3otla kif walou » (les vacances ont filé en un éclair).', 'Can also mean "in a flash": the holiday flew by like nothing!', 'También significa "en un abrir y cerrar de ojos".', 'Significa anche "in un battibaleno".', 'Heißt auch „wie im Flug“.', 'Betekent ook "in een oogwenk".')
          ),
        ],
      },
      {
        id: 'u21_l3',
        levelNumber: 320,
        title: t('Nuances d’Insistance & Rythme', 'Emphasis & Conversational Flow', 'Énfasis y ritmo al hablar', 'Enfasi e ritmo del discorso', 'Betonung & Gesprächsfluss', 'Nadruk & spreekritme'),
        subtitle: t('Bach ma kan, 3la koul 7al, b-l-khossous, 7a99a, ayyeh', 'Bach ma kan, 3la koul 7al, b-l-khossous, 7a99a', 'Bach ma kan, 3la koul 7al, 7a99a', 'Bach ma kan, 3la koul 7al, 7a99a', 'Bach ma kan, 3la koul 7al, 7a99a', 'Bach ma kan, 3la koul 7al, 7a99a'),
        entries: [
          e(
            'u21_l3_e1',
            '7a99a!',
            'حَقّا!',
            t('Au fait ! / À propos ! (je viens d’y repenser)', 'By the way! / Oh right! (just remembered)', '¡Por cierto! / ¡A propósito!', 'A proposito! / Già, dimenticavo!', 'Übrigens! / Ach ja!', 'Trouwens! / O ja!'),
            '7a99a! Wach 3eyyetti l-khouk?',
            'حَقّا! واشْ عَيّطْتِي لْخُوكْ؟',
            t('Au fait ! Tu as appelé ton frère ?', 'By the way! Did you call your brother?', '¡Por cierto! ¿Llamaste a tu hermano?', 'A proposito! Hai chiamato tuo fratello?', 'Übrigens! Hast du deinen Bruder angerufen?', 'Trouwens! Heb je je broer gebeld?'),
            t('Le signal parfait pour changer de sujet ou rappeler une chose importante en pleine discussion.', 'The classic Darija bridge when something just pops into your head!', 'La palabra perfecta para cambiar de tema al vuelo.', 'La parola ideale per ricordare qualcosa al volo.', 'Perfekt, wenn dir mitten im Gespräch etwas einfällt!', 'Perfect als je midden in een gesprek iets te binnen schiet!'),
            {
              latin: 'Yallah n-mchiw, koulchi wajed?',
              arabic: 'يَالله نْمْشِيوْ، كُلْشِي واجْدْ؟',
              tr: t('Allez on y va, tout est prêt ?', 'Let’s go, is everything ready?', '¿Vamos, está todo listo?', 'Andiamo, è tutto pronto?', 'Gehen wir, ist alles bereit?', 'Laten we gaan, is alles klaar?'),
            }
          ),
          e(
            'u21_l3_e2',
            '3la koul 7al',
            'عْلى كُلّ حالْ',
            t('En tout cas / Quoi qu’il en soit', 'In any case / Anyway', 'En todo caso / De todos modos', 'In ogni caso / Comunque', 'Auf jeden Fall / Jedenfalls', 'In elk geval / Hoe dan ook'),
            '3la koul 7al, l-mohim houwa t-koun b-kheir',
            'عْلى كُلّ حالْ، المُهِمّ هُوَ تْكُونْ بْخِيرْ',
            t('En tout cas, l’essentiel c’est que tu ailles bien', 'Anyway, the main thing is that you are well', 'En todo caso, lo importante es que estés bien', 'Comunque, l’importante è che tu stia bene', 'Jedenfalls ist das Wichtigste, dass es dir gut geht', 'Hoe dan ook, het belangrijkste is dat het goed met je gaat'),
            t('Associe « 3la koul 7al » + « l-mohim » (l’essentiel) pour conclure avec aisance comme un natif !', 'Pair "3la koul 7al" + "l-mohim" to wrap up any thought smoothly!', 'Combina "3la koul 7al" + "l-mohim" para cerrar con soltura.', 'Unisci "3la koul 7al" + "l-mohim" per concludere da nativo.', 'Kombiniere „3la koul 7al“ + „l-mohim“ für flüssige Übergänge.', 'Combineer "3la koul 7al" + "l-mohim" om vloeiend af te ronden.')
          ),
          e(
            'u21_l3_e3',
            'Bach ma kan',
            'باشْ ما كانْ',
            t('Quoi qu’il arrive / Peu importe comment', 'No matter what / Whatever happens', 'Pase lo que pase / Como sea', 'Qualunque cosa accada / Comunque sia', 'Was auch immer / Egal wie', 'Wat er ook gebeurt / Hoe dan ook'),
            'Bach ma kan, 3lemni 9bel t-tmenya',
            'باشْ ما كانْ، عْلَمْنِي قْبَلْ التّْمَنْيا',
            t('Quoi qu’il arrive, préviens-moi avant huit heures', 'Whatever happens, let me know before eight', 'Pase lo que pase, avísame antes de las ocho', 'Comunque vada, avvisami prima delle otto', 'Wie auch immer, gib mir vor acht Bescheid', 'Wat er ook gebeurt, laat het me voor acht uur weten'),
            t('« 3lemni » (préviens-moi / informe-moi) est extrêmement courant pour organiser des rendez-vous.', '"3lemni" (let me know) is super common when coordinating plans.', '"3lemni" (avísame) es clave para quedar.', '"3lemni" (avvisami) è utilissimo per organizzarsi.', '„3lemni“ (sag mir Bescheid) braucht man ständig.', '"3lemni" (laat me weten) is super handig.')
          ),
          e(
            'u21_l3_e4',
            'B-l-khossous',
            'بالخُصُوصْ',
            t('Surtout / En particulier', 'Especially / Particularly', 'Sobre todo / En especial', 'Soprattutto / In particolare', 'Besonders / Vor allem', 'Vooral / In het bijzonder'),
            'Kan-bghi t-tyab l-maghribi, b-l-khossous l-bastila',
            'كانْبْغِي الطّْيابْ المَغْرِبِي، بالخُصُوصْ البَسْطِيلة',
            t('J’aime la cuisine marocaine, surtout la pastilla', 'I love Moroccan cooking, especially pastilla', 'Me encanta la cocina marroquí, sobre todo la pastela', 'Amo la cucina marocchina, soprattutto la pastilla', 'Ich liebe marokkanische Küche, besonders Pastilla', 'Ik houd van de Marokkaanse keuken, vooral pastilla'),
            t('Utile pour affiner tes goûts et tes arguments dans une discussion.', 'Great for giving nuance to preferences and opinions.', 'Perfecto para precisar gustos y opiniones.', 'Ottimo per precisare gusti e opinioni.', 'Ideal, um Vorlieben und Meinungen zu präzisieren.', 'Ideaal om voorkeuren en meningen te nuanceren.')
          ),
          e(
            'u21_l3_e5',
            'L-mohim',
            'المُهِمّ',
            t('Bref / L’essentiel / Bon...', 'Anyway / The main thing / Long story short', 'En fin / Lo importante / Bueno', 'Insomma / L’importante / Comunque', 'Kurz gesagt / Hauptsache', 'Kortom / Het belangrijkste'),
            'L-mohim, dazet s-sahra zwina bezzaf!',
            'المُهِمّ، دازَتْ السّْهْرَة زْوِينة بْزّافْ!',
            t('Bref, la soirée s’est super bien passée !', 'Long story short, the evening went wonderfully!', 'En fin, ¡la velada salió genial!', 'Insomma, la serata è andata benissimo!', 'Kurz gesagt, der Abend war wunderbar!', 'Kortom, de avond was geweldig!'),
            t('« L-mohim » ponctue toutes les histoires marocaines pour revenir à l’essentiel.', '"L-mohim" punctuates every Moroccan story to get to the punchline.', '"L-mohim" resume cualquier historia para ir al grano.', '"L-mohim" riporta subito al punto del racconto.', '„L-mohim“ bringt jede Geschichte auf den Punkt.', '"L-mohim" brengt elk verhaal terug naar de kern.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 22 (NIV. 321–340) : LES VERBES-SUISSES À SENS MULTIPLES
  // ============================================================================
  {
    id: 'u22_polysemous_verbs',
    order: 22,
    minLevel: 321,
    maxLevel: 340,
    targetTier: 4,
    accent: 'emerald',
    title: t(
      'Les Verbes-Suisses à Sens Multiples',
      'Multi-Meaning Power Verbs',
      'Verbos todoterreno con mil sentidos',
      'Verbi jolly dai mille significati',
      'Alleskönner-Verben mit 100 Bedeutungen',
      'Veelzijdige werkwoorden met 100 betekenissen'
    ),
    subtitle: t(
      'Dar, daz, tla3, nzel, jab, khda : maîtriser leurs expressions idiomatiques',
      'Dar, daz, tla3, nzel, jab, khda — unlock dozens of idiomatic phrases',
      'Dar, daz, tla3, nzel, jab, khda — domina sus giros idiomáticos',
      'Dar, daz, tla3, nzel, jab, khda — padroneggia i modi di dire',
      'Dar, daz, tla3, nzel, jab, khda — idiomatische Wendungen meistern',
      'Dar, daz, tla3, nzel, jab, khda — idiomatische uitdrukkingen'
    ),
    lessons: [
      {
        id: 'u22_l1',
        levelNumber: 326,
        title: t('Les 100 Visages de « Dar » & « Daz »', 'The 100 Faces of Dar & Daz', 'Las mil caras de Dar y Daz', 'I mille volti di Dar e Daz', 'Die 100 Seiten von Dar & Daz', 'De 100 gezichten van Dar & Daz'),
        subtitle: t('Faire, mettre, tourner, passer, arriver : tout se joue ici', 'Do, put, turn, pass, drop by — pure idiomatic power', 'Hacer, poner, girar, pasar — puro idioma vivo', 'Fare, mettere, passare — pura idiomaticità', 'Machen, legen, vorbeikommen, vergehen', 'Doen, zetten, langskomen, voorbijgaan'),
        entries: [
          e(
            'u22_l1_e1',
            'Dar rasou ma-chafch',
            'دارْ راسو ما شافْشْ',
            t('Il a fait semblant de ne pas voir', 'He pretended not to see', 'Hizo como que no vio', 'Ha fatto finta di non vedere', 'Er tat so, als hätte er nichts gesehen', 'Hij deed alsof hij niets zag'),
            'Dar rasou ma-sme3nich w kemmel tri9ou',
            'دارْ راسو ما سْمَعْنِيشْ وْ كَمّلْ طْرِيقو',
            t('Il a fait semblant de ne pas m’entendre et a continué sa route', 'He pretended not to hear me and kept walking', 'Hizo como que no me oyó y siguió andando', 'Ha finto di non sentirmi e ha proseguito', 'Er tat, als höre er mich nicht, und ging weiter', 'Hij deed alsof hij me niet hoorde en liep door'),
            t('« Dar rasou + verbe » = « faire semblant de » (litt. mettre sa tête en mode...). Expression 100% native !', '"Dar rasou + verb" = "to pretend to" — a true native-level idiom!', '"Dar rasou" = "fingir / hacerse el tonto".', '"Dar rasou" = "fare finta di".', '„Dar rasou“ = „so tun, als ob“!', '"Dar rasou" = "doen alsof"!')
          ),
          e(
            'u22_l1_e2',
            'Dar liya f-l-bal',
            'دارْ لِيَا فالبالْ',
            t('Ça m’a traversé l’esprit / J’ai eu l’idée', 'It crossed my mind / I thought of it', 'Se me pasó por la cabeza', 'Mi è passato per la testa', 'Es kam mir in den Sinn', 'Het schoot me te binnen'),
            'Dar liya f-l-bal n-mchiw l-Chefchaouen had l-weekend',
            'دارْ لِيَا فالبالْ نْمْشِيوْ لْشَفْشاوْنْ هاد الويكاندْ',
            t('J’ai eu l’idée d’aller à Chefchaouen ce week-end', 'It crossed my mind to go to Chefchaouen this weekend', 'Se me ocurrió ir a Chefchaouen este fin de semana', 'Mi è venuta l’idea di andare a Chefchaouen', 'Mir kam die Idee, nach Chefchaouen zu fahren', 'Ik kreeg het idee om naar Chefchaouen te gaan'),
            t('« Dar » signifie aussi « tourner » : « dour 3la limen » (tourne à droite), « dar f-l-bal » (tourner dans l’esprit).', '"Dar" also means "to turn": "dour 3la limen" (turn right).', '"Dar" también significa girar: "dour 3la limen".', '"Dar" significa anche girare: "dour 3la limen".', '„Dar“ bedeutet auch drehen/abbiegen.', '"Dar" betekent ook draaien/afslaan.')
          ),
          e(
            'u22_l1_e3',
            'Douz 3endi',
            'دُوزْ عَنْدِي',
            t('Passe chez moi / Fais un saut', 'Drop by my place', 'Pásate por mi casa', 'Passa da me', 'Komm bei mir vorbei', 'Kom even bij me langs'),
            'Douz 3endi f-l-3chiya n-cherbou atay',
            'دُوزْ عَنْدِي فالعْشِيّة نْشْرْبو أتايْ',
            t('Passe chez moi cet après-midi qu’on boive un thé', 'Drop by this afternoon for some tea', 'Pásate esta tarde a tomar té', 'Passa da me oggi pomeriggio per un tè', 'Komm heute Nachmittag auf einen Tee vorbei', 'Kom vanmiddag even langs voor thee'),
            t('« Daz / Douz » (passer) sert aussi pour « passer un appel » (douwez tilifon) et « passer du temps » (douwez l-wa9t) !', '"Daz" = pass by, "douwez" = spend time or make a call!', '"Douz" = pasar; "douwez" = pasar tiempo o llamar.', '"Douz" = passare; "douwez" = trascorrere tempo.', '„Douz“ = vorbeikommen; „douwez“ = Zeit verbringen.', '"Douz" = langskomen; "douwez" = tijd doorbrengen.'),
            {
              latin: 'Wach n-tla9aw l-youm wla ghedda?',
              arabic: 'واشْ نْتْلاقاوْ اليُومْ وْلا غَدّا؟',
              tr: t('On se voit aujourd’hui ou demain ?', 'Shall we meet today or tomorrow?', '¿Nos vemos hoy o mañana?', 'Ci vediamo oggi o domani?', 'Sehen wir uns heute oder morgen?', 'Zien we elkaar vandaag of morgen?'),
            }
          ),
          e(
            'u22_l1_e4',
            'Douwezna wa9t wa3er',
            'دَوّزْنا وَقْتْ واعْرْ',
            t('On a passé un moment génial', 'We had an awesome time', 'Pasamos un rato genial', 'Abbiamo passato un momento fantastico', 'Wir hatten eine tolle Zeit', 'We hadden een geweldige tijd'),
            'Douwezna 3otla wa3ra f-Merzouga',
            'دَوّزْنا عُطْلة واعْرَة فمَرْزُوگة',
            t('Nous avons passé des vacances géniales à Merzouga', 'We spent an awesome holiday in Merzouga', 'Pasamos unas vacaciones geniales en Merzouga', 'Abbiamo passato una vacanza stupenda a Merzouga', 'Wir verbrachten einen tollen Urlaub in Merzouga', 'We hadden een geweldige vakantie in Merzouga'),
            t('« Douwez » (forme causative de « daz ») = « faire passer » : douwez l-imti7an (passer un examen), douwez l-3otla (passer les vacances).', '"Douwez" = spend time, take an exam ("douwez l-imti7an"), pass something over.', '"Douwez" = pasar vacaciones o hacer un examen.', '"Douwez" = passare le vacanze o fare un esame.', '„Douwez“ = Urlaub verbringen oder Prüfung ablegen.', '"Douwez" = vakantie doorbrengen of examen doen.')
          ),
          e(
            'u22_l1_e5',
            'Dazet 3liya',
            'دازَتْ عْلِيّا',
            t('J’ai vécu ça / J’ai eu une dure journée', 'I have been through that / It was rough on me', 'Ya pasé por eso / Qué día pasé', 'Ci sono già passato / Che giornata', 'Das habe ich durchgemacht / War hart', 'Ik heb dat meegemaakt / Het was zwaar'),
            'Had t-tajriba dazet 3liya 9bel w t3ellemt mennha',
            'هاد التّجْرِبة دازَتْ عْلِيّا قْبَلْ وْ تْعَلّمْتْ مْنْها',
            t('J’ai déjà vécu cette expérience avant et j’en ai appris', 'I went through this experience before and learned from it', 'Ya viví esta experiencia antes y aprendí de ella', 'Ho già vissuto questa esperienza e ho imparato', 'Das habe ich schon erlebt und daraus gelernt', 'Ik maakte dit eerder mee en leerde ervan'),
            t('« Dazet 3liya » partage empathie et vécu de façon très authentique.', '"Dazet 3liya" conveys lived experience and empathy.', '"Dazet 3liya" expresa experiencia vivida.', '"Dazet 3liya" trasmette esperienza vissuta.', '„Dazet 3liya“ drückt echte Lebenserfahrung aus.', '"Dazet 3liya" drukt echte levenservaring uit.')
          ),
        ],
      },
      {
        id: 'u22_l2',
        levelNumber: 333,
        title: t('Tla3 & Nzel : Monter, Énerver, Réussir', 'Tla3 & Nzel: Rise, Mood & Success', 'Tla3 y Nzel: subir, ánimo y éxito', 'Tla3 e Nzel: salire, umore e riuscita', 'Tla3 & Nzel: Steigen, Laune & Erfolg', 'Tla3 & Nzel: Stijgen, humeur & succes'),
        subtitle: t('Tla3 liya d-demm, tla3 l-moral, tla3 l-khobz, nzel t-taman', 'Tla3 liya d-demm, tla3 l-moral, nzel t-taman', 'Tla3 liya d-demm, tla3 l-moral', 'Tla3 liya d-demm, tla3 l-moral', 'Tla3 liya d-demm, tla3 l-moral', 'Tla3 liya d-demm, tla3 l-moral'),
        entries: [
          e(
            'u22_l2_e1',
            'Tla3 liya d-demm',
            'طْلَعْ لِيَا الدّمّ',
            t('Ça m’a énervé / J’en ai marre (litt. le sang m’est monté)', 'I got annoyed / fed up (lit. blood rose)', 'Me enfadé / Se me subió la sangre', 'Mi sono innervosito / Mi è salito il sangue', 'Ich wurde wütend / genervt', 'Ik raakte geïrriteerd / zat het zat'),
            'Tla3 liya d-demm men z-z7am f-t-tri9',
            'طْلَعْ لِيَا الدّمّ مْن الزّْحامْ فالطّْرِيقْ',
            t('Les embouteillages sur la route m’ont mis à bout', 'Traffic jams on the road really got on my nerves', 'El atasco en la carretera me puso de los nervios', 'Il traffico in strada mi ha fatto innervosire', 'Der Stau auf der Straße hat mich genervt', 'De files op de weg maakten me helemaal gek'),
            t('Une des expressions marocaines les plus célèbres ! « Tla3 » (monter) décrit aussi le sang, le moral ou la colère.', 'One of Morocco’s most famous idioms! "Tla3" describes blood, mood, or prices rising.', 'Una de las expresiones marroquíes más célebres.', 'Una delle espressioni marocchine più celebri.', 'Eine der bekanntesten marokkanischen Redewendungen!', 'Een van de beroemdste Marokkaanse uitdrukkingen!'),
            {
              latin: 'Malek m-9elle9 l-youm a sa7bi?',
              arabic: 'مالْكْ مْقَلّقْ اليُومْ أ صاحْبِي؟',
              tr: t('Pourquoi tu es contrarié aujourd’hui mon ami ?', 'Why are you upset today my friend?', '¿Por qué estás molesto hoy amigo?', 'Perché sei contrariato oggi amico?', 'Warum bist du heute verärgert?', 'Waarom ben je vandaag geïrriteerd?'),
            }
          ),
          e(
            'u22_l2_e2',
            'Telle3ti liya l-moral',
            'طَلّعْتِي لِيَا المُورالْ',
            t('Tu m’as remonté le moral !', 'You cheered me up!', '¡Me subiste el ánimo!', 'Mi hai tirato su il morale!', 'Du hast mich aufgeheitert!', 'Je hebt me opgevrolijkt!'),
            'Chokran a khouya, telle3ti liya l-moral b-hedrtek',
            'شُكْراً أ خُويا، طَلّعْتِي لِيَا المُورالْ بْهَضْرْتْكْ',
            t('Merci mon frère, tu m’as remonté le moral par tes mots', 'Thanks brother, your words cheered me right up', 'Gracias hermano, me animaste con tus palabras', 'Grazie fratello, mi hai tirato su con le tue parole', 'Danke Bruder, deine Worte haben mich aufgebaut', 'Bedankt broer, je woorden vrolijkten me op'),
            t('« Tla3 » (monter) → « telle3 » (faire monter / remonter le moral).', '"Tla3" (go up) → "telle3" (lift up / cheer up).', '"Tla3" (subir) → "telle3" (levantar el ánimo).', '"Tla3" (salire) → "telle3" (tirare su).', '„Tla3“ (steigen) → „telle3“ (aufmuntern).', '"Tla3" (stijgen) → "telle3" (opvrolijken).')
          ),
          e(
            'u22_l2_e3',
            'Tla3 wa3er!',
            'طْلَعْ واعْرْ!',
            t('Ça a super bien réussi / C’est sorti top !', 'It turned out awesome!', '¡Salió buenísimo!', 'È uscito benissimo!', 'Das ist super geworden!', 'Het is geweldig geworden!'),
            'L-cake li teyyebti tla3 wa3er!',
            'الكِيكْ لّي طَيّبْتِي طْلَعْ واعْرْ!',
            t('Le gâteau que tu as cuisiné est sorti délicieux !', 'The cake you baked turned out amazing!', '¡El bizcocho que hiciste salió riquísimo!', 'La torta che hai preparato è venuta benissimo!', 'Der Kuchen, den du gebacken hast, ist toll geworden!', 'De cake die je bakte is geweldig gelukt!'),
            t('Pour un plat, une photo ou un projet, « tla3 / tel3et + adjectif » = « s’est avéré / a réussi » !', 'For food, photos, or projects, "tla3 + adj" = "turned out...".', 'Para comida o proyectos, "tla3 + adj" = "salió...".', 'Per piatti o progetti, "tla3 + agg" = "è riuscito...".', 'Für Essen oder Projekte: „tla3 + Adj“ = „ist geworden“.', 'Voor gerechten of projecten: "tla3 + bijv." = "is geworden".')
          ),
          e(
            'u22_l2_e4',
            'Nzel t-taman',
            'نْزَلْ التّمَنْ',
            t('Le prix a baissé', 'The price dropped', 'Bajó el precio', 'Il prezzo è sceso', 'Der Preis ist gefallen', 'De prijs is gedaald'),
            'Had s-simana nzel t-taman d-l-khodra f-s-souk',
            'هاد السّيمانَة نْزَلْ التّمَنْ دْالخُضْرَة فالسّوقْ',
            t('Cette semaine le prix des légumes a baissé au marché', 'This week vegetable prices dropped at the market', 'Esta semana bajó el precio de la verdura', 'Questa settimana i prezzi delle verdure sono scesi', 'Diese Woche fielen die Gemüsepreise auf dem Markt', 'Deze week daalden de groenteprijzen op de markt'),
            t('« Nzel » = descendre (d’un bus, d’un étage, ou baisser de prix/température).', '"Nzel" = get off a bus, go downstairs, or drop (price/temp).', '"Nzel" = bajar (del bus, escaleras o precios).', '"Nzel" = scendere (dal bus, scale o prezzi).', '„Nzel“ = aussteigen, heruntergehen, sinken.', '"Nzel" = uitstappen, naar beneden gaan, dalen.')
          ),
          e(
            'u22_l2_e5',
            'Nzel 3la l-makla',
            'نْزَلْ عْلى الماكْلة',
            t('Se jeter sur le repas avec appétit (familier)', 'Dig right into the food heartily', 'Lanzarse a comer con ganas', 'Buttarsi sul cibo con appetito', 'Mit Appetit reinhauen', 'Met smaak aanvallen op het eten'),
            'Yallah bismillah, nezlou 3la t-tajin!',
            'يَالله بِسْمِ اللّه، نْزْلو عْلى الطّاجِينْ!',
            t('Allez bon appétit, attaquez le tajine !', 'Come on bismillah, dig into the tajine!', '¡Venga bismillah, a comer el tajín!', 'Forza bismillah, buttatevi sul tajine!', 'Los bismillah, haut bei der Tajine rein!', 'Kom bismillah, val aan op de tajine!'),
            t('Image très conviviale à table au Maroc quand tout le monde partage le grand tajine commun !', 'A joyful, warm invitation around a shared Moroccan tajine!', 'Expresión muy alegre alrededor de un tajín compartido.', 'Espressione calorosa attorno al tajine condiviso.', 'Herzliche Einladung rund um die gemeinsame Tajine!', 'Gezellige uitnodiging rond de gedeelde tajine!')
          ),
        ],
      },
      {
        id: 'u22_l3',
        levelNumber: 340,
        title: t('Jab, Khda & T7at : Précision Idiomatique', 'Jab, Khda & T7at Idioms', 'Modismos con Jab, Khda y T7at', 'Modi di dire con Jab, Khda e T7at', 'Redewendungen mit Jab & Khda', 'Uitdrukkingen met Jab & Khda'),
        subtitle: t('Jabha f-l-wa9t, khda ra7tou, jab Allah, 7ett yeddek', 'Jabha f-l-wa9t, khda ra7tou, jab Allah', 'Jabha f-l-wa9t, khda ra7tou, jab Allah', 'Jabha f-l-wa9t, khda ra7tou, jab Allah', 'Jabha f-l-wa9t, khda ra7tou, jab Allah', 'Jabha f-l-wa9t, khda ra7tou, jab Allah'),
        entries: [
          e(
            'u22_l3_e1',
            'Jabha las9a!',
            'جابْها لاصْقَة!',
            t('Il a tapé dans le mille ! / Pile juste !', 'He nailed it! / Bullseye!', '¡Dio en el clavo! / ¡Exacto!', 'Ha fatto centro! / Perfetto!', 'Volltreffer! / Genau richtig!', 'Precies in de roos! / Raak!'),
            'F-l-imti7an, jabha las9a w nja7 b-l-imtiyaz',
            'فالامْتِحانْ، جابْها لاصْقَة وْ نْجَحْ بالامْتِيازْ',
            t('À l’examen, il a assuré pile juste et réussi avec mention', 'In the exam, he nailed it and passed with honors', 'En el examen dio en el clavo y aprobó con nota', 'All’esame ha fatto centro ed è passato con lode', 'In der Prüfung traf er voll ins Schwarze', 'Op het examen sloeg hij de spijker op de kop'),
            t('« Jabha las9a » (litt. il l’a amenée collée) = réussir avec une précision chirurgicale !', '"Jabha las9a" (lit. brought it stuck tight) = nailed it with precision!', '"Jabha las9a" = acertar de pleno.', '"Jabha las9a" = azzeccarci in pieno.', '„Jabha las9a“ = genau ins Schwarze treffen!', '"Jabha las9a" = precies raak schieten!'),
            {
              latin: 'Kifach daz l-match dyal l-bare7?',
              arabic: 'كِيفاشْ دازْ الماتْشْ دْيالْ البارْحْ؟',
              tr: t('Comment s’est passé le match d’hier ?', 'How did yesterday’s match go?', '¿Cómo fue el partido de ayer?', 'Com’è andata la partita di ieri?', 'Wie lief das Spiel gestern?', 'Hoe ging de wedstrijd gisteren?'),
            }
          ),
          e(
            'u22_l3_e2',
            'Jab Allah',
            'جابْ اللّه',
            t('Heureusement / Par chance (Dieu a voulu que)', 'Thankfully / Luckily', 'Menos mal / Por suerte', 'Per fortuna / Meno male', 'Zum Glück / Gott sei Dank', 'Gelukkig maar'),
            'Jab Allah ddit m3aya l-medell, bdat ch-ta',
            'جابْ اللّه دّيتْ مَعايا المْظَلّ، بْداتْ الشّْتا',
            t('Heureusement que j’ai pris le parapluie, il s’est mis à pleuvoir', 'Luckily I brought my umbrella, it started raining', 'Menos mal que traje paraguas, empezó a llover', 'Per fortuna ho preso l’ombrello, ha iniziato a piovere', 'Zum Glück habe ich den Schirm dabei, es regnet', 'Gelukkig nam ik de paraplu mee, het begon te regenen'),
            t('La manière la plus naturelle de dire « heureusement que... » en darija !', 'The most natural Moroccan way to say "thank goodness / luckily"!', 'La forma más marroquí de decir "menos mal que...".', 'Il modo più autentico per dire "meno male che...".', 'Die natürlichste Art für „zum Glück“ in Darija!', 'De natuurlijkste manier voor "gelukkig maar"!')
          ),
          e(
            'u22_l3_e3',
            'Khod we9tek',
            'خُودْ وَقْتْكْ',
            t('Prends ton temps / Sans te presser', 'Take your time / No rush', 'Tómate tu tiempo / Sin prisa', 'Prenditi il tuo tempo', 'Lass dir Zeit / Keine Eile', 'Neem je tijd / Geen haast'),
            'Bla ma t-zreb, khod we9tek kamel!',
            'بْلا ما تْزْرَبْ، خُودْ وَقْتْكْ كامْلْ!',
            t('Ne te presse pas, prends tout ton temps !', 'Don’t rush, take all the time you need!', 'No tengas prisa, tómate todo tu tiempo', 'Non avere fretta, prenditi tutto il tempo', 'Keine Eile, lass dir alle Zeit!', 'Geen haast, neem alle tijd!'),
            t('« Zreb » = se presser → « bla ma t-zreb » (sans te presser) + « khod we9tek ».', '"Bla ma t-zreb" (no rush) + "khod we9tek" (take your time).', '"Bla ma t-zreb" + "khod we9tek".', '"Bla ma t-zreb" + "khod we9tek".', '„Bla ma t-zreb“ + „khod we9tek“.', '"Bla ma t-zreb" + "khod we9tek".')
          ),
          e(
            'u22_l3_e4',
            'Khod l-khater',
            'خُودْ الخاطْرْ',
            t('Prendre soin du cœur de l’autre / Être conciliant', 'Be gentle with someone’s feelings / accommodate', 'Tener tacto / Cuidar los sentimientos', 'Avere riguardo / Andare incontro', 'Rücksicht nehmen / Einfühlsam sein', 'Rekening houden met iemands gevoel'),
            'Khassna n-akhdou b-l-khater dyal nas l-kbar',
            'خاصّْنا ناخْدو بالخاطْرْ دْيالْ ناسْ الكْبارْ',
            t('On doit toujours ménager le cœur des aînés', 'We should always be considerate of elders’ feelings', 'Siempre debemos cuidar el ánimo de los mayores', 'Dobbiamo sempre avere riguardo per gli anziani', 'Wir sollten stets Rücksicht auf Ältere nehmen', 'We moeten altijd rekening houden met ouderen'),
            t('« L-khater » = l’humeur, le cœur, la sérénité. « B-l-khater » = tranquillement, sans pression.', '"L-khater" = heart/peace of mind. "B-l-khater" = calmly.', '"L-khater" = ánimo/corazón; "b-l-khater" = con calma.', '"L-khater" = animo/cuore; "b-l-khater" = con calma.', '„L-khater“ = Gemüt/Herz; „b-l-khater“ = in Ruhe.', '"L-khater" = gemoed; "b-l-khater" = op je gemak.')
          ),
          e(
            'u22_l3_e5',
            '7ett yeddek f-yeddi',
            'حَطّْ يَدّكْ فْيَدّي',
            t('Unissons nos forces (litt. mets ta main dans la mienne)', 'Let’s join forces (lit. put your hand in mine)', 'Unamos fuerzas (pon tu mano en la mía)', 'Uniamo le forze (metti la mano nella mia)', 'Lass uns zusammenhalten', 'Laten we de handen ineenslaan'),
            '7ett yeddek f-yeddi w ghadi n-nej7ou b-jouj',
            'حَطّْ يَدّكْ فْيَدّي وْ غادِي نّْجْحو بْجُوجْ',
            t('Unissons nos forces et nous réussirons tous les deux', 'Let’s team up and we will both succeed', 'Unamos fuerzas y triunfaremos los dos', 'Uniamo le forze e avremo successo entrambi', 'Halten wir zusammen, dann schaffen wir es gemeinsam', 'Laten we samenwerken, dan slagen we allebei'),
            t('« 7ett » = poser, servir un plat (« 7ett l-makla »), mettre en commun.', '"7ett" = place, serve food ("7ett l-makla"), or put together.', '"7ett" = poner, servir la comida o unir fuerzas.', '"7ett" = mettere, servire il cibo o unire.', '„7ett“ = stellen, Essen auftischen oder vereinen.', '"7ett" = neerzetten, opscheppen of bundelen.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 23 (NIV. 341–360) : HUMOUR MAROCAIN, TAQUINERIE & RÉPARTIE
  // ============================================================================
  {
    id: 'u23_humor_banter',
    order: 23,
    minLevel: 341,
    maxLevel: 360,
    targetTier: 5,
    accent: 'saffron',
    title: t(
      'Humour Marocain, Taquinerie & Répartie',
      'Moroccan Humor, Teasing & Wit',
      'Humor marroquí, bromas e ingenio',
      'Umorismo marocchino, ironia e battute',
      'Marokkanischer Humor & Schlagfertigkeit',
      'Marokkaanse humor, plagen & gevatheid'
    ),
    subtitle: t(
      'Comprendre le « tenz », rire avec ses amis et répondre du tac au tac',
      'Master friendly "tenz" banter, laugh with friends & reply with wit',
      'Entender el "tenz", reír con amigos y responder con chispa',
      'Capire il "tenz", scherzare con gli amici e avere la battuta pronta',
      '„Tenz“ verstehen, herzlich lachen und schlagfertig antworten',
      '"Tenz" begrijpen, lachen met vrienden en gevat antwoorden'
    ),
    lessons: [
      {
        id: 'u23_l1',
        levelNumber: 346,
        title: t('Le « Tenz » & la Taquinerie Amicale', 'Friendly Teasing ("Tenz")', 'El "Tenz" y las bromas', 'Il "Tenz" e gli scherzi', '„Tenz“ & liebevolles Necken', '"Tenz" & vriendelijk plagen'),
        subtitle: t('Kat-d7ek 3liya, wach men niytek, bla ma t-zayd fih', 'Kat-d7ek 3liya, wach men niytek, bla ma t-zayd fih', 'Kat-d7ek 3liya, wach men niytek', 'Kat-d7ek 3liya, wach men niytek', 'Kat-d7ek 3liya, wach men niytek', 'Kat-d7ek 3liya, wach men niytek'),
        entries: [
          e(
            'u23_l1_e1',
            'Wach men niytek?!',
            'واشْ مْن نِيّتْكْ؟!',
            t('Tu es sérieux là ?! / Tu plaisantes ?!', 'Are you serious right now?!', '¿Hablas en serio?!', 'Ma dici sul serio?!', 'Meinst du das ernst?!', 'Meen je dat nou serieus?!'),
            'Wach men niytek ghadi t-mchi f-had ch-ta bla medell?!',
            'واشْ مْن نِيّتْكْ غادِي تْمْشِي فهاد الشّْتا بْلا مْظَلّ؟!',
            t('Tu es sérieux tu vas sortir sous cette pluie sans parapluie ?!', 'Seriously, you are going out in this rain with no umbrella?!', '¿En serio vas a salir con esta lluvia sin paraguas?!', 'Sul serio esci sotto questa pioggia senza ombrello?!', 'Gehst du im Ernst ohne Schirm in diesen Regen?!', 'Ga je echt zonder paraplu deze regen in?!'),
            t('Réplique culte d’incrédulité affectueuse entre amis ou en famille !', 'Classic playful disbelief between friends or family!', 'Réplica mítica de incredulidad divertida entre amigos.', 'Battuta classica di incredulità affettuosa.', 'Kult-Spruch voller liebevoller Fassungslosigkeit!', 'Klassieke plagerige reactie tussen vrienden!'),
            {
              latin: 'Ghedda ghadi n-fi9 m3a l-khamsa d-s-sba7 n-jri!',
              arabic: 'غَدّا غادِي نْفِيقْ مْعا الخَمْسة دْالصّْباحْ نْجْرِي!',
              tr: t('Demain je me lève à 5h du matin pour courir !', 'Tomorrow I wake up at 5 AM to go jogging!', '¡Mañana me levanto a las 5 a correr!', 'Domani mi alzo alle 5 per correre!', 'Morgen stehe ich um 5 Uhr zum Joggen auf!', 'Morgen sta ik om 5 uur op om te joggen!'),
            }
          ),
          e(
            'u23_l1_e2',
            'Kat-telle3ha 3liya',
            'كاتْطَلّعْها عْلِيّا',
            t('Tu te moques gentiment de moi / Tu me charries', 'You are pulling my leg / teasing me', 'Me estás tomando el pelo', 'Mi stai prendendo in giro', 'Du nimmst mich auf den Arm', 'Je neemt me in de maling'),
            'Safi baraka, rak ghir kat-telle3ha 3liya!',
            'صافِي بَراكة، راكْ غِيرْ كاتْطَلّعْها عْلِيّا!',
            t('Allez ça suffit, tu es juste en train de me charrier !', 'Okay enough, you are just pulling my leg!', '¡Ya basta, solo me estás tomando el pelo!', 'Dai basta, mi stai solo prendendo in giro!', 'Schon gut, du ziehst mich doch nur auf!', 'Oké genoeg, je zit me gewoon te plagen!'),
            t('« Telle3ha 3la chi wa7ed » = charrier avec humour (autre synonyme très courant : « kat-tennez 3liya »).', '"Telle3ha 3la" or "tennez 3la" = lovingly tease/banter.', '"Telle3ha 3la" o "tennez" = bromear con alguien.', '"Telle3ha 3la" o "tennez" = prendere in giro bonariamente.', '„Telle3ha 3la“ oder „tennez“ = liebevoll aufziehen.', '"Telle3ha 3la" of "tennez" = vriendelijk plagen.')
          ),
          e(
            'u23_l1_e3',
            'Bla ma t-zayd fih!',
            'بْلا ما تْزايْدْ فِيهْ!',
            t('N’exagère pas ! / N’en rajoute pas !', 'Do not exaggerate! / Come on now!', '¡No exageres!', 'Non esagerare!', 'Übertreib nicht!', 'Overdrijf niet!'),
            'Wa bla ma t-zayd fih, ghir 3achra d-d9ay9 li t-3ettelt!',
            'وا بْلا ما تْزايْدْ فِيهْ، غِيرْ عَشْرَة دْالدّْقايْقْ لّي تْعَطّلْتْ!',
            t('Oh n’exagère pas, je n’ai eu que dix minutes de retard !', 'Come on don’t exaggerate, I was only ten minutes late!', '¡No exageres, solo llegué diez minutos tarde!', 'Non esagerare, ho fatto solo dieci minuti di ritardo!', 'Übertreib nicht, ich war nur zehn Minuten zu spät!', 'Overdrijf niet, ik was maar tien minuten te laat!'),
            t('« Zayd fih » = en rajouter / dramatiser. Super utile dans les débats amicaux !', '"Zayd fih" = blowing things out of proportion.', '"Zayd fih" = exagerar las cosas.', '"Zayd fih" = ingigantire le cose.', '„Zayd fih“ = übertreiben.', '"Zayd fih" = overdrijven.')
          ),
          e(
            'u23_l1_e4',
            'Nari!',
            'نارِي!',
            t('Oh là là ! / Mon Dieu ! (surprise ou fou rire)', 'Oh my goodness! / Whoa!', '¡Madre mía! / ¡Vaya!', 'Mamma mia! / Accidenti!', 'Ach du meine Güte! / Krass!', 'Oh jee! / Ongelooflijk!'),
            'Nari nssit l-forno cha3el!',
            'نارِي نْسِيتْ الفُرْنو شاعْلْ!',
            t('Oh là là j’ai oublié le four allumé !', 'Whoa I left the oven on!', '¡Madre mía, dejé el horno encendido!', 'Mamma mia, ho lasciato il forno acceso!', 'Oh nein, ich habe den Ofen angelassen!', 'Oh jee, ik heb de oven aangelaten!'),
            t('Exclamation 100% marocaine qui exprime autant la panique drôle que l’émerveillement (« Nari ch7al bnin ! »).', 'Pure Moroccan exclamation for funny panic OR amazement ("Nari ch7al bnin!").', 'Exclamación 100% marroquí de susto o asombro.', 'Esclamazione 100% marocchina di stupore o spavento.', 'Typisch marokkanischer Ausruf für Schreck oder Staunen!', 'Typisch Marokkaanse uitroep bij schrik of bewondering!')
          ),
          e(
            'u23_l1_e5',
            'Baraka men l-hedra l-khawya',
            'بَراكة مْن الهَضْرَة الخاوْيَة',
            t('Arrête le blabla / Passe aux actes !', 'Enough empty talk / Let’s see action!', 'Basta de palabrería', 'Basta chiacchiere vuote', 'Genug leeres Gerede', 'Genoeg loze praatjes'),
            'Baraka men l-hedra l-khawya, yallah n-khedmou!',
            'بَراكة مْن الهَضْرَة الخاوْيَة، يَالله نْخْدْمو!',
            t('Fini le blabla, allez au boulot !', 'Enough chatter, let’s get to work!', '¡Basta de cháchara, a trabajar!', 'Basta chiacchiere, al lavoro!', 'Schluss mit Gerede, ran an die Arbeit!', 'Genoeg geklets, aan de slag!'),
            t('« Hedra khawya » = paroles creuses. Dit avec un sourire entre potes, ça lance l’action !', '"Hedra khawya" = empty talk. Said playfully among friends to get moving!', '"Hedra khawya" = palabrería vacía.', '"Hedra khawya" = parole vuote.', '„Hedra khawya“ = leeres Gerede.', '"Hedra khawya" = lege praatjes.')
          ),
        ],
      },
      {
        id: 'u23_l2',
        levelNumber: 353,
        title: t('Compliments & Réparties qui Font Mouche', 'Sharp Wit & Warm Banter', 'Piropos y respuestas con chispa', 'Complimenti e battute pronte', 'Komplimente & Schlagfertigkeit', 'Complimenten & scherpe humor'),
        subtitle: t('Rak khatar, demmek khfif, 3endek z-zher, f-chkel', 'Rak khatar, demmek khfif, 3endek z-zher, f-chkel', 'Rak khatar, demmek khfif, f-chkel', 'Rak khatar, demmek khfif, f-chkel', 'Rak khatar, demmek khfif, f-chkel', 'Rak khatar, demmek khfif, f-chkel'),
        entries: [
          e(
            'u23_l2_e1',
            'Demmek khfif',
            'دَمّْكْ خْفِيفْ',
            t('Tu es hyper drôle / sympathique (litt. sang léger)', 'You are hilarious / super likable (lit. light blood)', 'Eres simpatiquísimo / muy gracioso', 'Sei simpaticissimo / divertentissimo', 'Du bist super lustig / sympathisch', 'Je bent ontzettend grappig / gezellig'),
            'Kat-de7ekni dima, wllah demmek khfif!',
            'كاتْضَحّكْنِي دِيما، واللّه دَمّْكْ خْفِيفْ!',
            t('Tu me fais toujours rire, tu es vraiment trop sympa !', 'You always crack me up, you have such great energy!', 'Siempre me haces reír, ¡qué salero tienes!', 'Mi fai sempre ridere, sei troppo simpatico!', 'Du bringst mich immer zum Lachen, echt sympathisch!', 'Je laat me altijd lachen, wat ben je gezellig!'),
            t('Au Maroc : « demm khfif » (sang léger) = personne drôle et solaire ↔ « demm t9il » (sang lourd) = personne pénible !', '"Demm khfif" (light blood) = charming/funny ↔ "demm t9il" (heavy blood) = annoying!', '"Demm khfif" = gracioso/encantador ↔ "demm t9il" = pesado.', '"Demm khfif" = simpaticissimo ↔ "demm t9il" = pesante.', '„Demm khfif“ = charmant/lustig ↔ „demm t9il“ = anstrengend.', '"Demm khfif" = leuk/grappig ↔ "demm t9il" = vervelend.'),
            {
              latin: 'Ghir kan-7awel n-de7ekkoum chwiya!',
              arabic: 'غِيرْ كانْحاوْلْ نْضَحّكْكُمْ شْوِيّا!',
              tr: t('J’essaie juste de vous faire rire un peu !', 'I am just trying to make you all laugh a bit!', '¡Solo intento haceros reír un poco!', 'Cerco solo di farvi ridere un po’!', 'Ich versuche nur, euch etwas zum Lachen zu bringen!', 'Ik probeer jullie gewoon wat te laten lachen!'),
            }
          ),
          e(
            'u23_l2_e2',
            'Rak khatar!',
            'راكْ خَطِيرْ!',
            t('Tu es trop fort ! / Quel talent ! (litt. dangereux)', 'You are insane / brilliant! (lit. dangerous)', '¡Eres un crack! (lit. peligroso)', 'Sei un fenomeno! (lett. pericoloso)', 'Du bist der Wahnsinn! / Mega stark!', 'Je bent echt geweldig! / Een topper!'),
            'T3ellemti t-teyyeb l-couscous? Rak khatar!',
            'تْعَلّمْتِي تْطَيّبْ الكُسْكْسْ؟ راكْ خَطِيرْ!',
            t('Tu as appris à cuisiner le couscous ? Tu es trop fort !', 'You learned to cook couscous? You are a legend!', '¿Aprendiste a hacer cuscús? ¡Eres un crack!', 'Hai imparato a fare il couscous? Sei un fenomeno!', 'Du kannst Couscous kochen? Mega stark!', 'Heb je couscous leren koken? Wat een topper!'),
            t('Comme « mortel » ou « sick », « khatar / khatir » est un super compliment admiratif entre amis !', 'Just like "sick!" in English, "khatar/khatir" is huge praise!', 'Como "¡brutal!", "khatar" es un gran halago entre amigos.', 'Come "pazzesco!", "khatar" è un grande elogio.', 'Wie „krass!“, ist „khatar“ ein riesiges Lob!', 'Net als "gruwelijk goed!", is "khatar" een groot compliment!')
          ),
          e(
            'u23_l2_e3',
            '3endek z-zher!',
            'عَنْدْكْ الزّْهَرْ!',
            t('Quelle chance tu as !', 'How lucky you are!', '¡Qué suerte tienes!', 'Che fortuna che hai!', 'Was für ein Glück du hast!', 'Wat heb jij een geluk!'),
            'Lgiti blasa f-t-tran f-akher la7da? 3endek z-zher!',
            'لْگِيتِي بْلاصة فالطّْرانْ فآخِرْ لَحْظَة؟ عَنْدْكْ الزّْهَرْ!',
            t('Tu as trouvé une place dans le train à la dernière seconde ? Quelle chance !', 'You found a train seat at the last second? So lucky!', '¿Conseguiste asiento en el último segundo? ¡Qué suerte!', 'Hai trovato posto sul treno all’ultimo? Che fortuna!', 'In letzter Sekunde noch einen Sitzplatz? Was ein Glück!', 'Op het laatste nippertje een plek? Wat een mazzel!'),
            t('« Z-zher » = la chance (et aussi la fleur d’oranger « ma zher » !).', '"Z-zher" = luck (and "ma zher" = orange blossom water!).', '"Z-zher" = suerte (y "ma zher" = agua de azahar).', '"Z-zher" = fortuna (e "ma zher" = acqua di fiori d’arancio).', '„Z-zher“ = Glück (und „ma zher“ = Orangenblütenwasser).', '"Z-zher" = geluk (en "ma zher" = oranjebloesemwater).')
          ),
          e(
            'u23_l2_e4',
            'F-chkel!',
            'فْشْكَلْ!',
            t('Stylé / Spécial / Original (ou bizarre selon le ton !)', 'Cool / Unique (or weird depending on tone!)', 'Original / Especial (o raro según tono)', 'Particolare / Forte (o strano dal tono)', 'Besonders / Cool (oder schräg je nach Ton)', 'Apart / Gaaf (of gek afhankelijk van toon)'),
            'Had l-blasa f-chkel, 3ejbatni bezzaf!',
            'هاد البْلاصة فْشْكَلْ، عَجْباتْنِي بْزّافْ!',
            t('Cet endroit a un charme fou, je l’adore !', 'This place has such a unique vibe, I love it!', 'Este lugar tiene algo especial, ¡me encanta!', 'Questo posto è davvero particolare, mi piace tanto!', 'Dieser Ort hat etwas ganz Besonderes!', 'Deze plek is echt bijzonder, ik vind het geweldig!'),
            t('« F-chkel » = litt. « d’une autre forme ». Positif pour un lieu stylé, ironique pour quelqu’un d’excentrique !', '"F-chkel" = literally "of another shape" — positive for cool spots, ironic for quirky behavior!', '"F-chkel" cambia de positivo a irónico según la entonación.', '"F-chkel" cambia da elogio a ironia secondo il tono.', '„F-chkel“ kann positiv („besonders“) oder ironisch sein!', '"F-chkel" is positief of ironisch afhankelijk van je toon!')
          ),
          e(
            'u23_l2_e5',
            'Mett b-d-da7k',
            'مُتّْ بالضّْحْكْ',
            t('Je suis mort de rire', 'I died laughing', 'Me morí de risa', 'Sono morto dal ridere', 'Ich habe mich totgelacht', 'Ik lag helemaal dubbel van het lachen'),
            'Melli 3awedt liya l-9issa, mett b-d-da7k!',
            'مَلّي عاوْدْتْ لِيَا القِصّة، مُتّْ بالضّْحْكْ!',
            t('Quand tu m’as raconté l’histoire, j’étais mort de rire !', 'When you told me the story, I died laughing!', '¡Cuando me contaste la historia me morí de risa!', 'Quando mi hai raccontato la storia sono morto dal ridere!', 'Als du mir die Geschichte erzähltest, habe ich mich totgelacht!', 'Toen je me het verhaal vertelde, lag ik dubbel!'),
            t('Exactement comme en français « mort de rire » — « mett b-d-da7k » ou « b-l-berd » (mort de froid) !', 'Works just like "died laughing" or "freezing to death" ("mett b-l-berd")!', 'Igual que "morirse de risa" o "de frío" ("mett b-l-berd").', 'Proprio come "morire dal ridere" o "dal freddo".', 'Genau wie „totlachen“ oder „vor Kälte sterben“!', 'Precies zoals "doodlachen" of "sterven van de kou"!')
          ),
        ],
      },
      {
        id: 'u23_l3',
        levelNumber: 360,
        title: t('Autodérision & Philosophie Souriante', 'Self-Deprecating Moroccan Wit', 'Autoironía y filosofía marroquí', 'Autoironia e filosofia sorridente', 'Selbstironie & Lebensfreude', 'Zelfspot & Marokkaanse glimlach'),
        subtitle: t('D-denya hanya, ma-t-dirch f-balek, r-ra7a d-l-bal', 'D-denya hanya, ma-t-dirch f-balek, r-ra7a d-l-bal', 'D-denya hanya, ma-t-dirch f-balek', 'D-denya hanya, ma-t-dirch f-balek', 'D-denya hanya, ma-t-dirch f-balek', 'D-denya hanya, ma-t-dirch f-balek'),
        entries: [
          e(
            'u23_l3_e1',
            'D-denya hanya',
            'الدّنْيا هانْيا',
            t('La vie est belle / Tout est cool', 'Life is chill / All is well', 'La vida es tranquila / Todo bien', 'La vita è serena / Tutto bene', 'Das Leben ist entspannt / Alles gut', 'Het leven is goed / Alles chill'),
            'Kass d-atay f-ch-chems w d-denya hanya!',
            'كاسْ دْأتايْ فالشّْمْسْ وْ الدّنْيا هانْيا!',
            t('Un verre de thé au soleil et la vie est belle !', 'A glass of tea in the sun and life is sweet!', '¡Un vaso de té al sol y la vida es bella!', 'Un bicchiere di tè al sole e la vita è bella!', 'Ein Glas Tee in der Sonne und das Leben ist schön!', 'Een glas thee in de zon en het leven is mooi!'),
            t('L’art marocain de relativiser les petits tracas du quotidien avec un grand sourire.', 'The Moroccan art of keeping life light and joyful.', 'El arte marroquí de disfrutar de las cosas sencillas.', 'L’arte marocchina di godersi la serenità.', 'Die marokkanische Kunst der Gelassenheit.', 'De Marokkaanse kunst van ontspannen leven.'),
            {
              latin: 'Kifach dayza l-youm m3a l-khedma?',
              arabic: 'كِيفاشْ دايْزَة اليُومْ مْعا الخْدْمة؟',
              tr: t('Comment se passe ta journée au boulot ?', 'How is work going today?', '¿Qué tal el día en el trabajo?', 'Come va oggi al lavoro?', 'Wie läuft der Tag bei der Arbeit?', 'Hoe gaat het vandaag op het werk?'),
            }
          ),
          e(
            'u23_l3_e2',
            'Ma-t-dirch f-balek',
            'ما تْدِيرْشْ فْبالْكْ',
            t('Ne t’en fais pas / N’y pense même pas', 'Do not worry about it / Never mind', 'No te preocupes / No le des vueltas', 'Non ci pensare / Non preoccuparti', 'Mach dir keinen Kopf', 'Maak je er niet druk om'),
            'Ila ma-wseltich f-l-wa9t, ma-t-dirch f-balek',
            'إلا ما وْصَلْتِيشْ فالوَقْتْ، ما تْدِيرْشْ فْبالْكْ',
            t('Si tu n’arrives pas à l’heure, ne t’en fais pas', 'If you don’t arrive on time, don’t sweat it', 'Si no llegas a tiempo, no te preocupes', 'Se non arrivi in orario, non preoccuparti', 'Wenn du es nicht pünktlich schaffst, mach dir keinen Kopf', 'Als je het niet op tijd redt, maak je geen zorgen'),
            t('Phrase réconfortante par excellence pour rassurer un ami stressé.', 'The ultimate soothing line to calm a stressed friend.', 'Frase reconfortante para calmar a un amigo.', 'Frase perfetta per rassicurare un amico.', 'Die perfekte Beruhigung für gestresste Freunde.', 'De ultieme geruststelling voor een gestreste vriend.')
          ),
          e(
            'u23_l3_e3',
            'Ma-fhemt walou f-had l-film!',
            'ما فْهَمْتْ والُو فهاد الفِيلْمْ!',
            t('Je ne pige rien à cette histoire ! (ironique)', 'I have no clue what is going on here! (funny)', '¡No entiendo nada de esta película!', 'Non ci capisco niente di questa storia!', 'Ich blicke bei diesem Drama nicht durch!', 'Ik snap niks van dit hele verhaal!'),
            'Koul wa7ed kay-goul haja, ma-fhemt walou f-had l-film!',
            'كُلّ واحْدْ كايْگُولْ حاجَة، ما فْهَمْتْ والُو فهاد الفِيلْمْ!',
            t('Chacun dit un truc différent, je ne pige plus rien à ce cinéma !', 'Everyone says something else, I can’t follow this drama!', 'Cada uno dice una cosa, ¡menuda película!', 'Ognuno dice una cosa diversa, che film!', 'Jeder sagt was anderes, was für ein Kino!', 'Iedereen zegt iets anders, wat een film!'),
            t('Au Maroc, « had l-film » désigne avec humour une situation compliquée ou rocambolesque !', '"Had l-film" humorously describes any wild or chaotic situation!', '"Had l-film" describe con humor cualquier lío.', '"Had l-film" descrive con ironia una situazione caotica.', '„Had l-film“ nennt man witzig jede chaotische Geschichte!', '"Had l-film" noemt men grappend elke chaotische situatie!')
          ),
          e(
            'u23_l3_e4',
            'R-ra7a d-l-bal',
            'الرّاحَة دْالبالْ',
            t('La paix de l’esprit / La tranquillité', 'Peace of mind', 'La paz mental / tranquilidad', 'La pace della mente', 'Seelenfrieden', 'Gemoedsrust'),
            'R-ra7a d-l-bal aghla men koulchi',
            'الرّاحَة دْالبالْ أغْلى مْن كُلْشِي',
            t('La paix de l’esprit vaut plus que tout', 'Peace of mind is more precious than anything', 'La paz mental vale más que todo', 'La pace della mente vale più di tutto', 'Seelenfrieden ist wertvoller als alles andere', 'Gemoedsrust is kostbaarder dan alles'),
            t('Une expression sage qu’on entend à tous les âges au Maroc.', 'A beloved piece of everyday Moroccan wisdom.', 'Expresión sabia que se oye en todas las generaciones.', 'Espressione saggia amata da tutte le generazioni.', 'Eine beliebte marokkanische Lebensweisheit.', 'Een geliefde Marokkaanse levenswijsheid.')
          ),
          e(
            'u23_l3_e5',
            'Wa sir t-rta7!',
            'وا سِيرْ تْرْتاحْ!',
            t('Allez va te reposer ! (affectueux ou taquin)', 'Go get some rest! (warm or playful)', '¡Anda, ve a descansar!', 'Ma dai, vai a riposare!', 'Geh dich mal ausruhen!', 'Ga lekker even uitrusten!'),
            'Khedemti nhar kamel, wa sir t-rta7 chwiya!',
            'خْدَمْتِي نْهارْ كامْلْ، وا سِيرْ تْرْتاحْ شْوِيّا!',
            t('Tu as bossé toute la journée, allez va te reposer un peu !', 'You worked all day, go get some rest!', 'Has trabajado todo el día, ¡ve a descansar!', 'Hai lavorato tutto il giorno, vai a riposare!', 'Du hast den ganzen Tag gearbeitet, ruh dich aus!', 'Je hebt de hele dag gewerkt, ga even rusten!'),
            t('La particule « wa » devant un ordre ou un prénom ajoute de la chaleur familière (« Wa Ahmed ! »).', 'Particle "wa" adds warm, lively street familiarity!', 'La partícula "wa" da cercanía y expresividad.', 'La particella "wa" aggiunge calore familiare.', 'Die Partikel „wa“ verleiht familiäre Wärme!', 'Het woordje "wa" geeft warme, gezellige nadruk!')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 24 (NIV. 361–380) : DARIJA DES JEUNES, RUE MODERNE & RÉSEAUX
  // ============================================================================
  {
    id: 'u24_urban_slang',
    order: 24,
    minLevel: 361,
    maxLevel: 380,
    targetTier: 5,
    accent: 'majorelle',
    title: t(
      'Darija des Jeunes & Rue Moderne',
      'Youth Darija, Street & Social Media',
      'Dariya joven, calle y redes',
      'Darija giovane, strada e social',
      'Jugend-Darija, Straße & Social Media',
      'Jongeren-Darija, straat & sociale media'
    ),
    subtitle: t(
      '3chiri, nadi, sat, l-blan, mreg : comprendre Casa, Rabat et TikTok Maroc',
      '3chiri, nadi, sat, l-blan, mreg — understand modern Moroccan youth',
      '3chiri, nadi, sat, l-blan, mreg — entiende a los jóvenes de hoy',
      '3chiri, nadi, sat, l-blan, mreg — capisci i giovani marocchini',
      '3chiri, nadi, sat, l-blan, mreg — modernes Marokko verstehen',
      '3chiri, nadi, sat, l-blan, mreg — begrijp moderne jongeren'
    ),
    lessons: [
      {
        id: 'u24_l1',
        levelNumber: 366,
        title: t('Entre Potes : 3chiri, Sat & Nadi', 'With Friends: 3chiri, Sat & Nadi', 'Entre colegas: 3chiri, Sat y Nadi', 'Tra amici: 3chiri, Sat e Nadi', 'Unter Freunden: 3chiri & Nadi', 'Onder vrienden: 3chiri & Nadi'),
        subtitle: t('Les mots que les moins de 35 ans utilisent toutes les 10 secondes', 'The words young Moroccans use every 10 seconds', 'Las palabras que los jóvenes usan sin parar', 'Le parole usate dai giovani ogni secondo', 'Wörter, die junge Marokkaner ständig nutzen', 'Woorden die jongeren de hele dag gebruiken'),
        entries: [
          e(
            'u24_l1_e1',
            '3chiri',
            'عْشِيرِي',
            t('Mon pote / Mon frère de cœur', 'My bro / My close buddy', 'Mi colega / Mi bro', 'Il mio amico stretto / Fratello', 'Mein Kumpel / Bro', 'Mijn maat / Broer'),
            'Fin a 3chiri, ach khbarek?',
            'فِينْ أ عْشِيرِي، أشْ خْبارْكْ؟',
            t('Yo mon pote, quoi de neuf ?', 'Yo bro, what’s the news?', '¿Qué tal colega, qué cuentas?', 'Ehi amico, che novità?', 'Hey Kumpel, was gibt’s Neues?', 'Hé maat, hoe is het?'),
            t('Vient de « l-3achra » (amitié de longue date). « Fin a 3chiri » = le salut amical incontournable !', 'From "l-3achra" (close bond). "Fin a 3chiri" = classic friendly greeting!', 'Viene de "l-3achra". "¡Fin a 3chiri!" es el saludo entre amigos.', 'Viene da "l-3achra". "Fin a 3chiri!" è il saluto tra veri amici.', 'Kommt von „l-3achra“. „Fin a 3chiri!“ begrüßt enge Freunde.', 'Komt van "l-3achra". "Fin a 3chiri!" is de begroeting tussen vrienden.'),
            {
              latin: 'Salam a khouya, koulchi bikheir?',
              arabic: 'السّلامْ أ خُويا، كُلْشِي بْخِيرْ؟',
              tr: t('Salut mon frère, tout roule ?', 'Hey bro, everything good?', 'Hola hermano, ¿todo bien?', 'Ciao fratello, tutto bene?', 'Hey Bruder, alles gut?', 'Hoi broer, alles goed?'),
            }
          ),
          e(
            'u24_l1_e2',
            'Nadi!',
            'ناضِي!',
            t('Carrément top / Nickel / Impeccable !', 'Awesome / Lit / Spot-on!', '¡Genial / De diez / Brutal!', 'Fantastico / Top / Perfetto!', 'Mega gut / Top / Einwandfrei!', 'Supergoed / Top / Strak!'),
            'Had l-projet tla3 nadi b-l-ma39oul!',
            'هاد البْروجِي طْلَعْ ناضِي بالمَعْقُولْ!',
            t('Ce projet est sorti franchement impeccable !', 'This project turned out genuinely awesome!', '¡Este proyecto quedó de diez de verdad!', 'Questo progetto è uscito davvero al top!', 'Dieses Projekt ist echt mega gut geworden!', 'Dit project is echt superstrak geworden!'),
            t('« Nadi » (m.) / « Nadya » (f.) / « Nadyin » (pl.) est LE mot numéro un des jeunes Marocains pour dire « génial / prêt » !', '"Nadi/nadya/nadyin" is THE #1 youth word for "awesome / ready"!', '"Nadi / Nadya" es la palabra n.º 1 joven para "genial".', '"Nadi / Nadya" è la parola giovane n. 1 per "fantastico".', '„Nadi / Nadya“ ist das Nr.-1-Jugendwort für „top!“.', '"Nadi / Nadya" is hét jongerenwoord voor "top!"')
          ),
          e(
            'u24_l1_e3',
            'Sat / Sata',
            'ساطْ / ساطَة',
            t('Un gars / Une fille (urbain · Casa-Rabat)', 'Guy / Girl (urban slang)', 'Chico / Chica (argot urbano)', 'Ragazzo / Ragazza (slang urbano)', 'Typ / Mädel (Jugendsprache)', 'Gast / Meid (straattaal)'),
            'Dak s-sat kay-3ref y-l3eb l-gitar mezyan',
            'داكْ السّاطْ كايْعْرَفْ يْلْعَبْ الگِيطارْ مَزْيانْ',
            t('Ce gars sait super bien jouer de la guitare', 'That guy knows how to play guitar really well', 'Ese chico sabe tocar muy bien la guitarra', 'Quel ragazzo suona benissimo la chitarra', 'Der Typ kann richtig gut Gitarre spielen', 'Die gast kan echt goed gitaar spelen'),
            t('Argot urbain super courant à Casablanca et Rabat (à garder entre jeunes/amis, jamais en contexte formel !).', 'Very common urban slang in Casa/Rabat (keep it casual with friends, never formal!).', 'Argot urbano de Casa/Rabat (solo informal, entre amigos).', 'Slang urbano di Casa/Rabat (solo informale tra amici).', 'Urbaner Slang aus Casa/Rabat (nur locker unter Freunden!).', 'Straattaal uit Casa/Rabat (alleen informeel met vrienden!).')
          ),
          e(
            'u24_l1_e4',
            'L-blan',
            'البْلانْ',
            t('Le plan / Le truc / L’affaire / Le bon plan', 'The plan / The deal / The vibe', 'El plan / El asunto / El chollo', 'Il piano / La storia / L’affare', 'Der Plan / Das Ding / Die Sache', 'Het plan / De deal / Het ding'),
            'Chno l-blan dyal had l-weekend?',
            'شْنو البْلانْ دْيالْ هاد الويكاندْ؟',
            t('C’est quoi le plan pour ce week-end ?', 'What’s the plan for this weekend?', '¿Cuál es el plan para este finde?', 'Qual è il piano per questo weekend?', 'Was ist der Plan fürs Wochenende?', 'Wat is het plan voor dit weekend?'),
            t('« Blan » vient du français « plan », mais signifie tout : sortie, opportunité, situation (« chno l-blan ? » = qu’est-ce qui se passe ?).', '"L-blan" means plan, opportunity, or "what’s the deal?"!', '"L-blan" significa plan, oportunidad o "¿qué pasa?".', '"L-blan" significa piano, occasione o "qual è la storia?".', '„L-blan“ heißt Plan, Deal oder „Was geht ab?“.', '"L-blan" betekent plan, kans of "wat is de bedoeling?".')
          ),
          e(
            'u24_l1_e5',
            '7a9 Allah',
            'حَقّْ اللّه',
            t('Sérieusement / Je te jure / Franchement', 'Honestly / I swear / Seriously', 'De verdad / Te lo juro', 'Davvero / Te lo giuro', 'Ehrlich / Ich schwöre', 'Echt waar / Ik zweer het'),
            '7a9 Allah had l-moussi9a wa3ra!',
            'حَقّْ اللّه هاد المُوسِيقى واعْرَة!',
            t('Franchement cette musique est incroyable !', 'Honestly this music is incredible!', '¡Te juro que esta música es increíble!', 'Davvero questa musica è stupenda!', 'Ehrlich, diese Musik ist der Hammer!', 'Echt waar, deze muziek is geweldig!'),
            t('Très répandu pour appuyer la sincérité d’un compliment ou d’une anecdote.', 'Widely used to emphasize sincerity in everyday speech.', 'Muy usado para subrayar la sinceridad.', 'Usatissimo per sottolineare sincerità.', 'Oft genutzt, um Ehrlichkeit zu betonen.', 'Veel gebruikt om oprechtheid te benadrukken.')
          ),
        ],
      },
      {
        id: 'u24_l2',
        levelNumber: 373,
        title: t('Expressions de la Rue Moderne', 'Modern Street Expressions', 'Expresiones de la calle moderna', 'Espressioni urbane moderne', 'Moderne Straßenausdrücke', 'Moderne straattaal'),
        subtitle: t('Mreg, t-t9oliba, hreb liya, f-l-mostawa, b-l-ma39oul', 'Mreg, t-t9oliba, hreb liya, f-l-mostawa', 'Mreg, t-t9oliba, f-l-mostawa', 'Mreg, t-t9oliba, f-l-mostawa', 'Mreg, t-t9oliba, f-l-mostawa', 'Mreg, t-t9oliba, f-l-mostawa'),
        entries: [
          e(
            'u24_l2_e1',
            'Mreg / Mrega',
            'مْرَگْ / مَرْگَة',
            t('Gêné / Embarrassé / Qui a honte sur le coup', 'Embarrassed / Awkward / Blushing', 'Cortado / Avergonzado', 'Imbarazzato / In imbarazzo', 'Peinlich berührt / Verlegen', 'Opgelaten / Beschaamd'),
            'Ta7et liya l-9ahwa f-l-cafe w mregt!',
            'طاحَتْ لِيَا القَهْوَة فالكافِي وْ مْرَگْتْ!',
            t('J’ai renversé mon café dans le bar et j’étais trop gêné !', 'I spilled my coffee at the café and got so embarrassed!', '¡Se me cayó el café y pasé mucha vergüenza!', 'Mi è caduto il caffè e mi sono imbarazzato tantissimo!', 'Ich verschüttete meinen Kaffee und war total verlegen!', 'Ik morste mijn koffie en schaamde me rot!'),
            t('« Mreg » (avec le G dur گ) = le petit moment de gêne drôle. « T-merg » = ressentir un gros malaise !', '"Mreg" (hard G) = that classic awkward/embarrassed moment!', '"Mreg" (con G dura) = pasar apuro o vergüenza.', '"Mreg" (con G dura) = imbarazzo sul momento.', '„Mreg“ (hartes G) = peinlicher Moment!', '"Mreg" (harde G) = gênant moment!'),
            {
              latin: 'Wach w9e3 chi haja f-l-cafe?',
              arabic: 'واشْ وْقَعْ شِي حاجَة فالكافِي؟',
              tr: t('Il s’est passé quelque chose au café ?', 'Did something happen at the café?', '¿Pasó algo en la cafetería?', 'È successo qualcosa al bar?', 'Ist etwas im Café passiert?', 'Is er iets gebeurd in het café?'),
            }
          ),
          e(
            'u24_l2_e2',
            'T-t9oliba',
            'التّقُولِيبَة',
            t('L’arnaque / Le mauvais coup / Se faire avoir', 'A rip-off / Getting tricked', 'El timo / La jugada', 'La fregatura / L’inganno', 'Die Abzocke / Reinfall', 'Oplichting / Miskoop'),
            'Redd l-bal f-internet bach ma-taklch chi t9oliba',
            'رَدّْ البالْ فالأنْتِرْنِيتْ باشْ ما تاكُلْشْ شِي تْقُولِيبَة',
            t('Fais attention sur Internet pour ne pas te faire arnaquer', 'Watch out online so you don’t get scammed', 'Ten cuidado en internet para que no te timen', 'Fai attenzione online per non prendere una fregatura', 'Pass online auf, damit du nicht abgezockt wirst', 'Pas op online zodat je niet wordt opgelicht'),
            t('« Kla t9oliba » (litt. manger une arnaque) = se faire avoir sur un achat ou une promesse.', '"Kla t9oliba" (lit. eat a scam) = get ripped off.', '"Kla t9oliba" = tragarse un timo.', '"Kla t9oliba" = prendere una fregatura.', '„Kla t9oliba“ = über den Tisch gezogen werden.', '"Kla t9oliba" = opgelicht worden.')
          ),
          e(
            'u24_l2_e3',
            'F-l-mostawa',
            'فالمُسْتَوى',
            t('À la hauteur / De très haut niveau / Classe', 'Top-notch / High standard / Classy', 'A la altura / De gran nivel', 'All’altezza / Di alto livello', 'Auf hohem Niveau / Erstklassig', 'Op hoog niveau / Klasse'),
            'L-isti9bal f-had r-riyad kan f-l-mostawa',
            'الاسْتِقْبالْ فهاد الرّياضْ كانْ فالمُسْتَوى',
            t('L’accueil dans ce riad était vraiment à la hauteur', 'The welcome at this riad was truly top-notch', 'El recibimiento en este riad estuvo a la altura', 'L’accoglienza in questo riad era di altissimo livello', 'Der Empfang in diesem Riad war erstklassig', 'De ontvangst in deze riad was echt topklasse'),
            t('S’emploie aussi bien entre amis que dans un avis officiel ou professionnel !', 'Works equally well casually AND in polished professional speech!', 'Funciona tanto entre amigos como en un contexto formal.', 'Funziona bene sia tra amici che in contesti formali.', 'Passt sowohl locker als auch professionell!', 'Werkt zowel informeel als zakelijk!')
          ),
          e(
            'u24_l2_e4',
            'B-l-ma39oul',
            'بالمَعْقُولْ',
            t('Sérieusement / Honnêtement / Pour de vrai', 'Honestly / Seriously / With integrity', 'En serio / Con seriedad', 'Seriamente / Con onestà', 'Ernsthaft / Aufrichtig', 'Serieus / Eerlijk'),
            'Khassna n-khedmou b-l-ma39oul bach n-waslou',
            'خاصّْنا نْخْدْمو بالمَعْقُولْ باشْ نْوْصْلو',
            t('Il faut travailler sérieusement pour réussir', 'We need to work with integrity to succeed', 'Debemos trabajar en serio para llegar lejos', 'Dobbiamo lavorare seriamente per riuscire', 'Wir müssen ernsthaft arbeiten, um Erfolg zu haben', 'We moeten serieus werken om te slagen'),
            t('« L-ma39oul » = le sérieux, la fiabilité, le concret (« rajel d-l-ma39oul » = un homme de parole).', '"L-ma39oul" = reliability & integrity ("rajel d-l-ma39oul" = man of his word).', '"L-ma39oul" = seriedad y palabra.', '"L-ma39oul" = serietà e affidabilità.', '„L-ma39oul“ = Verlässlichkeit & Ernsthaftigkeit.', '"L-ma39oul" = betrouwbaarheid & serieus werk.')
          ),
          e(
            'u24_l2_e5',
            'Hreb liya l-39el!',
            'هْرَبْ لِيَا العْقَلْ!',
            t('C’est dingue ! / Ça m’a bluffé ! (litt. mon esprit s’est enfui)', 'Mind blown! (lit. my mind ran away)', '¡Me voló la cabeza! / ¡Alucinante!', 'Mi ha lasciato a bocca aperta!', 'Mir blieb die Spucke weg! / Wahnsinn!', 'Mijn mond viel open! / Ongelooflijk!'),
            'Melli cheft l-mandar dyal Merzouga, hreb liya l-39el!',
            'مَلّي شْفْتْ المَنْظَرْ دْيالْ مَرْزُوگة، هْرَبْ لِيَا العْقَلْ!',
            t('Quand j’ai vu le paysage de Merzouga, j’ai été scotché !', 'When I saw the Merzouga desert view, my mind was blown!', '¡Al ver el paisaje de Merzouga me quedé alucinado!', 'Quando ho visto Merzouga sono rimasto sbalordito!', 'Als ich Merzouga sah, war ich hin und weg!', 'Toen ik het uitzicht in Merzouga zag, stond ik versteld!'),
            t('Image très expressive utilisée par les jeunes pour un paysage, un but au foot ou un talent fou !', 'Expressive youth idiom for stunning views, goals, or insane talent!', 'Expresión muy viva para algo alucinante.', 'Espressione vivacissima per qualcosa di mozzafiato.', 'Lebendiger Ausdruck für atemberaubende Erlebnisse.', 'Levendige uitdrukking voor iets verbluffends.')
          ),
        ],
      },
      {
        id: 'u24_l3',
        levelNumber: 380,
        title: t('Messages, Vocaux & Réseaux Sociaux', 'Texts, Voice Notes & Social Media', 'Mensajes, audios y redes', 'Messaggi, vocali e social', 'Chats, Sprachnachrichten & Netz', 'Berichten, spraakmemo’s & socials'),
        subtitle: t('Vocal, story, commentaire, abonne, 9ra l-message', 'Vocal, story, commentaire, 9ra l-message', 'Vocal, story, 9ra l-message', 'Vocal, story, 9ra l-message', 'Vocal, story, 9ra l-message', 'Vocal, story, 9ra l-message'),
        entries: [
          e(
            'u24_l3_e1',
            'Sift liya vocal',
            'صِيفْطْ لِيَا فُوكالْ',
            t('Envoie-moi un message vocal', 'Send me a voice note', 'Mándame un audio', 'Mandami un vocale', 'Schick mir eine Sprachnachricht', 'Stuur me een spraakbericht'),
            'Ma-n9derch n-kteb daba, sift liya vocal',
            'ما نْقْدَرْشْ نْكْتَبْ دابا، صِيفْطْ لِيَا فُوكالْ',
            t('Je ne peux pas écrire là, envoie-moi un vocal', 'I cannot type right now, send me a voice note', 'No puedo escribir ahora, mándame un audio', 'Non posso scrivere ora, mandami un vocale', 'Ich kann gerade nicht tippen, schick eine Sprachnachricht', 'Ik kan nu niet typen, stuur een spraakmemo'),
            t('Au Maroc, WhatsApp fonctionne à 80% en « vocaux » ! Maîtriser l’audio te rend 100% autonome.', 'WhatsApp in Morocco runs on voice notes! Listening & speaking is your superpower.', 'En Marruecos, WhatsApp funciona casi todo con audios.', 'In Marocco WhatsApp funziona soprattutto a messaggi vocali.', 'In Marokko läuft WhatsApp fast komplett über Sprachnachrichten!', 'In Marokko draait WhatsApp grotendeels op spraakberichten!'),
            {
              latin: 'Wach n-kteb lik l-3onwan wla n-hder?',
              arabic: 'واشْ نْكْتَبْ ليكْ العُنْوانْ وْلا نْهْدَرْ؟',
              tr: t('Je t’écris l’adresse ou je te la dis ?', 'Should I type the address or say it?', '¿Te escribo la dirección o te la digo?', 'Ti scrivo l’indirizzo o te lo dico?', 'Soll ich die Adresse tippen oder sagen?', 'Zal ik het adres typen of inspreken?'),
            }
          ),
          e(
            'u24_l3_e2',
            'Chaf l-message w ma-jawebch',
            'شافْ المِيساجْ وْ ما جاوْبْشْ',
            t('Il a lu le message sans répondre (vu !)', 'He left me on read (saw it and didn’t reply)', 'Vio el mensaje y no respondió', 'Ha visualizzato senza rispondere', 'Er hat es gelesen und nicht geantwortet', 'Hij las het bericht zonder te antwoorden'),
            'Sift lih message, chafou w ma-jawebch!',
            'صِيفْطْ لِيهْ مِيساجْ، شافو وْ ما جاوْبْشْ!',
            t('Je lui ai envoyé un message, il l’a vu et n’a pas répondu !', 'I texted him, he saw it and never replied!', 'Le mandé un mensaje, lo vio y no contestó.', 'Gli ho scritto, ha letto e non ha risposto!', 'Ich schrieb ihm, er las es und antwortete nicht!', 'Ik stuurde een bericht, hij zag het en antwoordde niet!'),
            t('« Jaweb » = répondre (à un message, un appel ou une question).', '"Jaweb" = reply/answer (a message, call, or question).', '"Jaweb" = responder.', '"Jaweb" = rispondere.', '„Jaweb“ = antworten.', '"Jaweb" = antwoorden.')
          ),
          e(
            'u24_l3_e3',
            'T-t9et3at l-connexion',
            'تْقَطّعاتْ الكُونِيكْسْيُونْ',
            t('La connexion a coupé', 'The connection cut out', 'Se cortó la conexión', 'È caduta la connessione', 'Die Verbindung ist abgebrochen', 'De verbinding viel weg'),
            'Sma7 liya, t-t9et3at l-connexion f-t-tri9',
            'سْمَحْ لِيَا، تْقَطّعاتْ الكُونِيكْسْيُونْ فالطّْرِيقْ',
            t('Désolé, la connexion a coupé sur la route', 'Sorry, the connection dropped on the road', 'Perdona, se cortó la conexión en la carretera', 'Scusa, è caduta la linea in strada', 'Sorry, unterwegs brach die Verbindung ab', 'Sorry, onderweg viel de verbinding weg'),
            t('« T-t9et3at » = s’est coupée (marche pour la connexion, l’eau, l’électricité ou la voix au téléphone !).', '"T-t9et3at" works for Internet, water, power, OR a phone call dropping!', '"T-t9et3at" vale para internet, luz, agua o llamada.', '"T-t9et3at" vale per internet, luce, acqua o chiamata.', '„T-t9et3at“ passt für Internet, Strom, Wasser oder Anruf!', '"T-t9et3at" werkt voor internet, stroom, water of telefoongesprek!')
          ),
          e(
            'u24_l3_e4',
            'L-video dar l-buzz',
            'الفِيدْيو دارْ البُوزْ',
            t('La vidéo a fait le buzz / est devenue virale', 'The video went viral', 'El vídeo se hizo viral', 'Il video è diventato virale', 'Das Video ging viral', 'De video ging viraal'),
            'Had l-video d-l-matbakh l-maghribi dar l-buzz',
            'هاد الفِيدْيو دْالمَطْبَخْ المَغْرِبِي دارْ البُوزْ',
            t('Cette vidéo de cuisine marocaine a fait le buzz', 'This Moroccan cooking video went viral', 'Este vídeo de cocina marroquí se hizo viral', 'Questo video di cucina marocchina è diventato virale', 'Dieses marokkanische Kochvideo ging viral', 'Deze Marokkaanse kookvideo ging viraal'),
            t('Au Maroc, « dar l-buzz » ou « tla3 tendance » sont compris partout !', '"Dar l-buzz" or "tla3 tendance" are understood everywhere!', '"Dar l-buzz" se entiende en todo Marruecos.', '"Dar l-buzz" si capisce ovunque in Marocco.', '„Dar l-buzz“ versteht man überall in Marokko.', '"Dar l-buzz" wordt overal begrepen.')
          ),
          e(
            'u24_l3_e5',
            'N-twa9lou men ba3d',
            'نْتْواصْلو مْن بَعْدْ',
            t('On se tient au courant / On reste en contact', 'Let’s stay in touch / Catch up later', 'Seguimos en contacto luego', 'Ci sentiamo più tardi / Restiamo in contatto', 'Wir bleiben in Kontakt', 'We houden contact'),
            'Yallah bslama, n-twa9lou men ba3d f-l-3chiya',
            'يَالله بْسْلامَة، نْتْواصْلو مْن بَعْدْ فالعْشِيّة',
            t('Allez au revoir, on se recontacte ce soir', 'Alright bye, let’s catch up later this evening', 'Bueno adiós, hablamos luego por la tarde', 'Dai ciao, ci sentiamo stasera', 'Also tschüss, wir melden uns heute Abend', 'Nou doei, we spreken elkaar vanavond'),
            t('« T-wasel » = communiquer / rester en contact. Très naturel pour finir une discussion !', '"T-wasel" = stay in touch / reach out. Smooth way to end a chat!', '"T-wasel" = estar en contacto.', '"T-wasel" = tenersi in contatto.', '„T-wasel“ = in Kontakt bleiben.', '"T-wasel" = contact houden.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 25 (NIV. 381–400) : EMPRUNTS MAROCANISÉS & CODE-SWITCHING (CAP 400)
  // ============================================================================
  {
    id: 'u25_codeswitching',
    order: 25,
    minLevel: 381,
    maxLevel: 400,
    targetTier: 5,
    accent: 'emerald',
    title: t(
      'Emprunts Marocanisés & Code-Switching',
      'Moroccanized Loans & Code-Switching',
      'Préstamos marroquizados y mezcla',
      'Prestiti marocchinizzati e code-switching',
      'Lehnwörter & Code-Switching (Lv. 400)',
      'Leenwoorden & code-switching (Niv. 400)'
    ),
    subtitle: t(
      'Comment la darija conjugue les mots français, espagnols et anglais avec grâce',
      'How Darija conjugates French, Spanish & English verbs seamlessly',
      'Cómo el dariya conjuga verbos franceses, españoles e ingleses',
      'Come la darija coniuga verbi francesi, spagnoli e inglesi',
      'Wie Darija französische, spanische & englische Verben konjugiert',
      'Hoe Darija Franse, Spaanse & Engelse werkwoorden vervoegt'
    ),
    lessons: [
      {
        id: 'u25_l1',
        levelNumber: 386,
        title: t('Verbes Hybrides Conjugués en Darija', 'Hybrid Verbs Conjugated in Darija', 'Verbos híbridos en dariya', 'Verbi ibridi coniugati in darija', 'Hybrid-Verben in Darija', 'Hybride werkwoorden in Darija'),
        subtitle: t('Kan-charji, kan-partaji, t-bloka, kan-reserver, kan-confirmi', 'Kan-charji, kan-partaji, t-bloka, kan-reserver', 'Kan-charji, kan-partaji, t-bloka', 'Kan-charji, kan-partaji, t-bloka', 'Kan-charji, kan-partaji, t-bloka', 'Kan-charji, kan-partaji, t-bloka'),
        entries: [
          e(
            'u25_l1_e1',
            'Kan-charji t-tilifon',
            'كانْشارْجِي التّيليفُونْ',
            t('Je charge mon téléphone', 'I am charging my phone', 'Estoy cargando el móvil', 'Sto caricando il telefono', 'Ich lade mein Handy', 'Ik laad mijn telefoon op'),
            'Sber chwiya, kan-charji t-tilifon 7it ta7et l-batterie',
            'صْبَرْ شْوِيّا، كانْشارْجِي التّيليفُونْ حِيتْ طاحَتْ الباتْرِي',
            t('Attends un peu, je charge mon téléphone car la batterie est tombée', 'Wait a bit, I’m charging my phone because the battery died', 'Espera un poco, estoy cargando el móvil', 'Aspetta un po’, sto caricando il telefono', 'Warte kurz, ich lade mein Handy auf', 'Wacht even, ik laad mijn telefoon op'),
            t('Magie morphologique : « charger » devient un vrai verbe darija → kan-charji, charjit, charjiti, ghadi n-charji !', 'Morphological magic: "charger" conjugates fully like a Darija verb: kan-charji, charjit!', '¡Magia lingüística: "charger" se conjuga como verbo dariya!', 'Magia linguistica: "charger" si coniuga come un vero verbo darija!', 'Sprachmagie: „charger“ wird komplett wie ein Darija-Verb konjugiert!', 'Taalmagie: "charger" vervoegt volledig als Darija-werkwoord!'),
            {
              latin: 'Fin ghab tilifonek? Ma-kay-sonich!',
              arabic: 'فِينْ غابْ تيليفُونْكْ؟ ما كايْصُونِيشْ!',
              tr: t('Il est passé où ton téléphone ? Ça ne sonne pas !', 'Where did your phone go? It is not ringing!', '¿Dónde está tu móvil? ¡No suena!', 'Dov’è il tuo telefono? Non squilla!', 'Wo ist dein Handy? Es klingelt nicht!', 'Waar is je telefoon? Hij gaat niet over!'),
            }
          ),
          e(
            'u25_l1_e2',
            'Kan-partaji m3ak',
            'كانْپارْطاجِي مَعاكْ',
            t('Je partage avec toi', 'I share with you', 'Comparto contigo', 'Condivido con te', 'Ich teile mit dir', 'Ik deel met jou'),
            'Ghadi n-partaji m3ak t-tsawer dyal s-safar',
            'غادِي نْپارْطاجِي مَعاكْ التّْصاوْرْ دْيالْ السّْفَرْ',
            t('Je vais partager avec toi les photos du voyage', 'I will share the trip photos with you', 'Voy a compartir contigo las fotos del viaje', 'Condividerò con te le foto del viaggio', 'Ich teile die Reisefotos mit dir', 'Ik deel de reisfoto’s met je'),
            t('Exactement pareil pour « kan-confirmi » (je confirme), « kan-valider » (je valide), « kan-reserver » (je réserve) !', 'Same pattern for kan-confirmi, kan-valider, kan-reserver!', 'Igual para kan-confirmi, kan-valider, kan-reserver.', 'Stesso schema per kan-confirmi, kan-valider, kan-reserver.', 'Gleiches Muster für kan-confirmi, kan-valider, kan-reserver!', 'Zelfde patroon voor kan-confirmi, kan-valider, kan-reserver!')
          ),
          e(
            'u25_l1_e3',
            'T-bloka',
            'تْبْلُوكا',
            t('Il s’est bloqué / planté (téléphone, route, dossier)', 'It froze / got stuck / jammed', 'Se bloqueó / Se atascó', 'Si è bloccato', 'Es hat sich aufgehängt / blockiert', 'Het liep vast / blokkeerde'),
            'L-ordi t-bloka liya f-west l-khedma!',
            'الأُورْدِي تْبْلُوكا لِيَا فْوَسْطْ الخْدْمة!',
            t('Mon ordinateur a planté en plein milieu du travail !', 'My computer froze right in the middle of work!', '¡Se me bloqueó el ordenador en medio del trabajo!', 'Il computer si è bloccato mentre lavoravo!', 'Mein Computer ist mitten bei der Arbeit abgestürzt!', 'Mijn computer liep midden in mijn werk vast!'),
            t('Le préfixe passif « t- » de la darija s’applique même aux verbes empruntés : bloka → t-bloka, connecta → t-connecta !', 'Darija passive "t-" attaches right onto loanwords: t-bloka, t-connecta!', 'El prefijo pasivo "t-" funciona hasta en préstamos: t-bloka.', 'Il prefisso passivo "t-" si attacca anche ai prestiti: t-bloka.', 'Das Passiv-Präfix „t-“ klappt sogar bei Lehnwörtern: t-bloka!', 'Passief "t-" werkt zelfs bij leenwoorden: t-bloka!')
          ),
          e(
            'u25_l1_e4',
            'Reservit tabla',
            'رِيزِيرْفِيتْ طابْلة',
            t('J’ai réservé une table', 'I reserved a table', 'Reservé una mesa', 'Ho prenotato un tavolo', 'Ich habe einen Tisch reserviert', 'Ik heb een tafel gereserveerd'),
            'Reservit tabla l-t-tmenya d-l-lil f-r-resto',
            'رِيزِيرْفِيتْ طابْلة للتّْمَنْيا دْاللّيلْ فالرّيسْطو',
            t('J’ai réservé une table pour vingt heures au restaurant', 'I booked a table for 8 PM at the restaurant', 'Reservé mesa a las ocho en el restaurante', 'Ho prenotato un tavolo per le otto al ristorante', 'Ich habe für 20 Uhr einen Tisch reserviert', 'Ik reserveerde een tafel om acht uur'),
            t('Au passé : reservit (j’ai réservé), reserviti (tu), reserva (il), reservat (elle), reservina (nous).', 'Past tense: reservit, reserviti, reserva, reservat, reservina!', 'Pasado: reservit, reserviti, reserva, reservat, reservina.', 'Passato: reservit, reserviti, reserva, reservat, reservina.', 'Vergangenheit: reservit, reserviti, reserva, reservina.', 'Verleden tijd: reservit, reserviti, reserva, reservina.')
          ),
          e(
            'u25_l1_e5',
            'Confirmit l-mow3id',
            'كُونْفِيرْمِيتْ المَوْعِدْ',
            t('J’ai confirmé le rendez-vous', 'I confirmed the appointment', 'Confirmé la cita', 'Ho confermato l’appuntamento', 'Ich habe den Termin bestätigt', 'Ik heb de afspraak bevestigd'),
            '3eyyett lihoum w confirmit l-mow3id d-ghedda',
            'عَيّطْتْ لِيهُمْ وْ كُونْفِيرْمِيتْ المَوْعِدْ دْغَدّا',
            t('Je les ai appelés et j’ai confirmé le rendez-vous de demain', 'I called them and confirmed tomorrow’s appointment', 'Los llamé y confirmé la cita de mañana', 'Li ho chiamati e ho confermato l’appuntamento', 'Ich rief an und bestätigte den Termin für morgen', 'Ik belde hen en bevestigde de afspraak van morgen'),
            t('Comprendre ce mécanisme te donne d’un coup des centaines de verbes modernes compris partout au Maroc !', 'Mastering this pattern unlocks hundreds of modern verbs overnight!', 'Dominar este patrón te da cientos de verbos modernos al instante.', 'Questo schema ti sblocca centinaia di verbi moderni.', 'Dieses Muster erschließt dir sofort Hunderte moderne Verben!', 'Dit patroon geeft je meteen honderden moderne werkwoorden!')
          ),
        ],
      },
      {
        id: 'u25_l2',
        levelNumber: 393,
        title: t('Héritage Espagnol, Français & Amazigh', 'Spanish, French & Amazigh Gems', 'Herencia española, francesa y amazigh', 'Eredità spagnola, francese e amazigh', 'Spanisches, Französisches & Amazigh-Erbe', 'Spaanse, Franse & Amazigh-invloeden'),
        subtitle: t('Simana, kousina, rwida, sbbat, tabla, karrila', 'Simana, kousina, rwida, sbbat, tabla', 'Simana, kousina, rwida, sbbat', 'Simana, kousina, rwida, sbbat', 'Simana, kousina, rwida, sbbat', 'Simana, kousina, rwida, sbbat'),
        entries: [
          e(
            'u25_l2_e1',
            'S-simana j-jaya',
            'السّيمانَة الجايّة',
            t('La semaine prochaine (de l’espagnol semana)', 'Next week (from Spanish semana)', 'La semana que viene', 'La settimana prossima', 'Nächste Woche', 'Volgende week'),
            'S-simana j-jaya ghadi n-bdew l-machrou3',
            'السّيمانَة الجايّة غادِي نْبْداوْ المَشْرُوعْ',
            t('La semaine prochaine on va démarrer le projet', 'Next week we will launch the project', 'La próxima semana empezaremos el proyecto', 'La prossima settimana iniziamo il progetto', 'Nächste Woche starten wir das Projekt', 'Volgende week starten we het project'),
            t('La darija est un carrefour méditerranéen : « simana » (semana), « kousina » (cocina), « rwida » (rueda = roue), « sbbat » (zapato) !', 'Darija is a Mediterranean crossroads: simana (semana), kousina (cocina), rwida (rueda), sbbat (zapato)!', 'El dariya comparte raíces con el español: simana, kousina, rwida, sbbat.', 'La darija è un crocevia mediterraneo di lingue.', 'Darija verbindet Arabisch, Amazigh, Spanisch und Französisch!', 'Darija is een rijk mediterraans kruispunt van talen!'),
            {
              latin: 'Fo9ach ghadi t-rje3 l-Rabat?',
              arabic: 'فُوقاشْ غادِي تْرْجَعْ للرّباطْ؟',
              tr: t('Quand vas-tu rentrer à Rabat ?', 'When are you going back to Rabat?', '¿Cuándo vuelves a Rabat?', 'Quando torni a Rabat?', 'Wann fährst du zurück nach Rabat?', 'Wanneer ga je terug naar Rabat?'),
            }
          ),
          e(
            'u25_l2_e2',
            'R-rwida t-fessat',
            'الرّوِيدَة تْفَسّاتْ',
            t('Le pneu est crevé / dégonflé', 'The tire went flat', 'Se pinchó la rueda', 'Si è sgonfiata la ruota', 'Der Reifen ist platt', 'De band is lek'),
            'We9fna f-t-tri9 7it r-rwida t-fessat',
            'وَقَفْنا فالطّْرِيقْ حِيتْ الرّوِيدَة تْفَسّاتْ',
            t('On s’est arrêtés sur la route car le pneu a crevé', 'We stopped on the road because the tire went flat', 'Paramos en la carretera porque se pinchó la rueda', 'Ci siamo fermati perché si è forata la ruota', 'Wir hielten an, weil der Reifen platt war', 'We stopten omdat de band lek was'),
            t('« Rwida » (de l’espagnol rueda) = roue/pneu. « Mikanisyen » = mécanicien. « Siklis » = réparateur de pneus !', '"Rwida" = wheel/tire; "siklis" = tire repair shop!', '"Rwida" = rueda; "siklis" = taller de neumáticos.', '"Rwida" = ruota; "siklis" = gommista.', '„Rwida“ = Reifen; „siklis“ = Reifenwerkstatt.', '"Rwida" = wiel/band; "siklis" = bandenmaker.')
          ),
          e(
            'u25_l2_e3',
            'S-sarout / L-mefta7',
            'السّارُوتْ / المِفْتاحْ',
            t('La clé (mot amazigh adopté partout)', 'The key (Amazigh word used nationwide)', 'La llave (palabra amazigh)', 'La chiave (parola amazigh)', 'Der Schlüssel (Amazigh-Wort)', 'De sleutel (Amazigh-woord)'),
            'Ma-t-nssach s-sarout d-tomobil',
            'ما تْنْساشْ السّارُوتْ دْالطّومُوبِيلْ',
            t('N’oublie pas la clé de la voiture', 'Do not forget the car key', 'No olvides la llave del coche', 'Non dimenticare la chiave della macchina', 'Vergiss den Autoschlüssel nicht', 'Vergeet de autosleutel niet'),
            t('De nombreux mots du quotidien viennent de l’amazigh : sarout (clé), khizzou (carotte), mechwiyya, atay, tagine !', 'Many daily words come from Amazigh: sarout (key), khizzou (carrot), tagine!', 'Muchas palabras cotidianas son amazigh: sarout, khizzou, tagine.', 'Molte parole quotidiane vengono dall’amazigh: sarout, khizzou.', 'Viele Alltagswörter stammen aus dem Amazigh: sarout, khizzou!', 'Veel alledaagse woorden komen uit het Amazigh: sarout, khizzou!')
          ),
          e(
            'u25_l2_e4',
            'L-blakar / L-balcon',
            'البْلاكارْ / البالْكُونْ',
            t('Le placard / Le balcon', 'Closet / Balcony', 'El armario / El balcón', 'L’armadio / Il balcone', 'Der Schrank / Der Balkon', 'De kast / Het balkon'),
            'Glesna f-l-balcon kan-tferjou f-l-ghoroub',
            'گْلَسْنا فالبالْكُونْ كانْتْفَرّجو فالغُرُوبْ',
            t('On s’est assis sur le balcon à regarder le coucher de soleil', 'We sat on the balcony watching the sunset', 'Nos sentamos en el balcón viendo el atardecer', 'Ci siamo seduti sul balcone a guardare il tramonto', 'Wir saßen auf dem Balkon beim Sonnenuntergang', 'We zaten op het balkon naar de zonsondergang te kijken'),
            t('« L-ghoroub » (coucher du soleil) + « ch-chorou9 » (lever du soleil) — un vocabulaire poétique !', '"L-ghoroub" (sunset) & "ch-chorou9" (sunrise).', '"L-ghoroub" (atardecer) y "ch-chorou9" (amanecer).', '"L-ghoroub" (tramonto) e "ch-chorou9" (alba).', '„L-ghoroub“ (Sonnenuntergang) & „ch-chorou9“ (Sonnenaufgang).', '"L-ghoroub" (zonsondergang) & "ch-chorou9" (zonsopgang).')
          ),
          e(
            'u25_l2_e5',
            'Ch-chanti / L-bni',
            'الشّانْطِي / البْنِي',
            t('Le chantier / La construction', 'Construction site / Building work', 'La obra / La construcción', 'Il cantiere / I lavori', 'Die Baustelle / Der Bau', 'De bouwplaats / De bouw'),
            'Kayn ch-chanti f-ch-chari3, l-tri9 me9tou3a',
            'كايْنْ الشّانْطِي فالشّارِعْ، الطّْرِيقْ مَقْطُوعَة',
            t('Il y a des travaux sur l’avenue, la route est coupée', 'There is roadwork on the avenue, the road is closed', 'Hay obras en la avenida, la calle está cortada', 'Ci sono lavori sul viale, la strada è chiusa', 'Auf der Allee ist eine Baustelle, die Straße ist gesperrt', 'Er zijn wegwerkzaamheden, de weg is afgesloten'),
            t('« Me9tou3a » (coupée) : utile pour les routes, les billets épuisés ou les services interrompus.', '"Me9tou3a" (cut off/closed) works for roads or sold-out tickets.', '"Me9tou3a" (cortada) sirve para carreteras o entradas agotadas.', '"Me9tou3a" (chiusa) vale per strade o biglietti esauriti.', '„Me9tou3a“ (gesperrt/ausverkauft).', '"Me9tou3a" (afgesloten/uitverkocht).')
          ),
        ],
      },
      {
        id: 'u25_l3',
        levelNumber: 400,
        title: t('Parler Naturellement (Cap 400)', 'Effortless Fluency (Lv. 400)', 'Fluidez natural (Nv. 400)', 'Fluidità naturale (Lv. 400)', 'Natürlicher Sprachfluss (Lv. 400)', 'Natuurlijke vloeiendheid (Niv. 400)'),
        subtitle: t('Connecter darija pure et termes modernes sans jamais bloquer', 'Blend pure Darija and modern terms without ever stalling', 'Mezclar dariya puro y moderno sin trabarse nunca', 'Unire darija pura e termini moderni senza esitare', 'Reines Darija und moderne Begriffe mühelos verbinden', 'Puur Darija en moderne termen moeiteloos combineren'),
        entries: [
          e(
            'u25_l3_e1',
            'N-goul lik s-sara7a',
            'نْگُولْ ليكْ الصّْراحَة',
            t('Pour te dire la vérité / Franchement', 'To tell you the truth / Honestly', 'Para decirte la verdad', 'A dirti la verità', 'Um dir die Wahrheit zu sagen', 'Om je de waarheid te zeggen'),
            'N-goul lik s-sara7a, had l-fikra 3ejbatni bezzaf',
            'نْگُولْ ليكْ الصّْراحَة، هاد الفِكْرَة عَجْباتْنِي بْزّافْ',
            t('Franchement, cette idée m’a énormément plu', 'Honestly, I really loved this idea', 'Sinceramente, esta idea me encantó', 'Onestamente, questa idea mi è piaciuta tantissimo', 'Ehrlich gesagt gefällt mir diese Idee sehr', 'Eerlijk gezegd vind ik dit idee geweldig'),
            t('Ouvre une réponse sincère avec élégance : « b-sara7a » ou « n-goul lik s-sara7a ».', 'Opens any honest opinion gracefully!', 'Abre cualquier opinión sincera con elegancia.', 'Apre ogni opinione sincera con naturalezza.', 'Eröffnet jede ehrliche Meinung elegant.', 'Opent elke eerlijke mening op een natuurlijke manier.'),
            {
              latin: 'Chno ban lik f-had l-i9tira7?',
              arabic: 'شْنو بانْ ليكْ فهاد الاقْتِراحْ؟',
              tr: t('Qu’est-ce que tu penses de cette proposition ?', 'What do you think of this proposal?', '¿Qué te parece esta propuesta?', 'Che te ne pare di questa proposta?', 'Was hältst du von diesem Vorschlag?', 'Wat vind je van dit voorstel?'),
            }
          ),
          e(
            'u25_l3_e2',
            'Kifach ban lik?',
            'كِيفاشْ بانْ ليكْ؟',
            t('Comment tu le trouves ? / Quel est ton avis ?', 'How does it look to you? / What do you think?', '¿Qué te parece?', 'Come ti sembra?', 'Wie findest du es?', 'Wat vind je ervan?'),
            'Kifach ban lik had l-barnamaj d-s-safar?',
            'كِيفاشْ بانْ ليكْ هاد البَرْنامَجْ دْالسّْفَرْ؟',
            t('Comment trouves-tu ce programme de voyage ?', 'How does this travel plan look to you?', '¿Qué te parece este plan de viaje?', 'Come ti sembra questo programma di viaggio?', 'Wie findest du diesen Reiseplan?', 'Wat vind je van dit reisschema?'),
            t('« Ban liya » = il me semble / je trouve que (« ban liya mezyan » = ça m’a l’air super).', '"Ban liya" = it seems to me / I think ("ban liya mezyan").', '"Ban liya" = me parece.', '"Ban liya" = mi sembra.', '„Ban liya“ = mir scheint / ich finde.', '"Ban liya" = het lijkt mij / ik vind.')
          ),
          e(
            'u25_l3_e3',
            '3la 7sab d-dorouf',
            'عْلى حْسابْ الظّْرُوفْ',
            t('Selon les circonstances', 'Depending on the circumstances', 'Según las circunstancias', 'A seconda delle circostanze', 'Je nach den Umständen', 'Afhankelijk van de omstandigheden'),
            'Ghadi n-9errer ghedda, 3la 7sab d-dorouf',
            'غادِي نْقَرّرْ غَدّا، عْلى حْسابْ الظّْرُوفْ',
            t('Je déciderai demain, selon les circonstances', 'I will decide tomorrow, depending on circumstances', 'Decidiré mañana según las circunstancias', 'Deciderò domani a seconda delle circostanze', 'Ich entscheide morgen je nach den Umständen', 'Ik beslis morgen afhankelijk van de omstandigheden'),
            t('« D-dorouf » = les circonstances / conditions. « 9errer » = décider !', '"D-dorouf" = circumstances; "9errer" = decide!', '"D-dorouf" = circunstancias; "9errer" = decidir.', '"D-dorouf" = circostanze; "9errer" = decidere.', '„D-dorouf“ = Umstände; „9errer“ = entscheiden.', '"D-dorouf" = omstandigheden; "9errer" = beslissen.')
          ),
          e(
            'u25_l3_e4',
            'B-nisba liya',
            'بْنِسْبة لِيّا',
            t('Pour ma part / En ce qui me concerne', 'As for me / From my perspective', 'Por mi parte / En cuanto a mí', 'Per quanto mi riguarda', 'Was mich betrifft / Für mich', 'Wat mij betreft'),
            'B-nisba liya, s-sada9a ahamm men l-flous',
            'بْنِسْبة لِيّا، الصّْداقة أهَمّْ مْن الفْلُوسْ',
            t('Pour ma part, l’amitié est plus importante que l’argent', 'For me, friendship is more important than money', 'Para mí, la amistad es más importante que el dinero', 'Per me l’amicizia è più importante del denaro', 'Für mich ist Freundschaft wichtiger als Geld', 'Wat mij betreft is vriendschap belangrijker dan geld'),
            t('Permet d’exprimer ton point de vue avec nuance et respect sans imposer.', 'Lets you voice your opinion tactfully without imposing.', 'Permite opinar con respeto y matiz.', 'Permette di esprimere il proprio punto di vista con garbo.', 'Drückt die eigene Meinung diplomatisch aus.', 'Laat je tactvol je eigen mening delen.')
          ),
          e(
            'u25_l3_e5',
            'T-tefahemna!',
            'تْفاهَمْنا!',
            t('On s’est bien compris / On est sur la même longueur d’onde !', 'We understand each other / Deal!', '¡Nos entendimos perfectamente!', 'Ci siamo capiti benissimo!', 'Wir sind uns einig / Verstanden!', 'We begrijpen elkaar helemaal!'),
            'Safi t-tefahemna, n-tla9aw ghedda f-l-wa9t!',
            'صافِي تْفاهَمْنا، نْتْلاقاوْ غَدّا فالوَقْتْ!',
            t('Parfait on est d’accord, on se retrouve demain à l’heure !', 'Great we are on the same page, see you tomorrow on time!', '¡Genial, acordado, nos vemos mañana puntuales!', 'Perfetto, intesi, ci vediamo domani puntuali!', 'Abgemacht, wir treffen uns morgen pünktlich!', 'Top, afgesproken, we zien elkaar morgen op tijd!'),
            t('Cap du Niveau 400 franchi ! Place maintenant au sommet absolu : dialectes régionaux, débat, poésie et proverbes (401 → 500) !', 'Level 400 unlocked! Next comes true mastery: regional dialects, debate, poetry & proverbs (401 → 500)!', '¡Nivel 400 superado! Ahora viene la cumbre: dialectos, debate y refranes (401 → 500).', 'Livello 400 raggiunto! Ora la vetta finale: dialetti, dibattito e proverbi (401 → 500).', 'Level 400 erreicht! Jetzt die Meisterklasse: Dialekte, Debatte & Sprichwörter (401 → 500)!', 'Niveau 400 bereikt! Nu de meesterklasse: dialecten, debat & spreekwoorden (401 → 500)!')
          ),
        ],
      },
    ],
  },
];
