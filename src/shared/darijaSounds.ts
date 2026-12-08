import type { SpokenLanguage } from './learningPath.ts';

export type DarijaSoundId = '3' | '7' | '9' | '2' | 'kh' | 'ha' | 'gh';

export interface DarijaSoundExample {
  darijaLatin: string;
  darijaArabic: string;
  highlightToken: string;
  translations: Record<SpokenLanguage, string>;
}

export interface DarijaSoundGuide {
  id: DarijaSoundId;
  symbol: string;
  arabicLetter: string;
  arabicName: string;
  isDigitCode: boolean;
  accent: 'emerald' | 'majorelle' | 'terracotta' | 'saffron';
  shortLabel: Record<SpokenLanguage, string>;
  whySymbol: Record<SpokenLanguage, string>;
  howToPronounce: Record<SpokenLanguage, string>;
  everydayAnalogy: Record<SpokenLanguage, string>;
  contrastTip?: Record<SpokenLanguage, string>;
  examples: DarijaSoundExample[];
}

export interface DarijaSoundsUiCopy {
  sectionTitle: string;
  sectionSubtitle: string;
  backBtn: string;
  whyNumbersTitle: string;
  whyNumbersBody: string;
  whyNumbersVisualHint: string;
  filterAll: string;
  filterDigits: string;
  filterConsonants: string;
  howToTitle: string;
  analogyTitle: string;
  contrastTitle: string;
  examplesTitle: string;
  listenBtn: string;
  slowBtn: string;
  tryMicBtn: string;
  stopMicBtn: string;
  micGreatFeedback: string;
  micRetryFeedback: string;
  micUnavailable: string;
  // Mini quiz d'oreille
  quizTitle: string;
  quizSubtitle: string;
  quizStartBtn: string;
  quizListenPrompt: string;
  quizWhichSound: string;
  quizCorrect: string;
  quizWrongPrefix: string;
  quizNextBtn: string;
  quizFinishedTitle: string;
  quizScore: (score: number, total: number) => string;
  quizReplayBtn: string;
  // Spotlight contextuel en leçon
  spotlightBadge: string;
  spotlightWhyNumbersShort: string;
  spotlightTrigger: (symbols: string) => string;
  spotlightGotItBtn: string;
  spotlightOpenAllBtn: string;
  // Carte hub Entraînement
  hubCardTitle: string;
  hubCardDesc: string;
  hubCardCta: string;
}

export const DARIJA_SOUNDS: DarijaSoundGuide[] = [
  {
    id: '3',
    symbol: '3',
    arabicLetter: 'ع',
    arabicName: '3ayn',
    isDigitCode: true,
    accent: 'emerald',
    shortLabel: {
      fr: 'Le « 3 » (ع) — son profond de la gorge',
      en: 'The “3” (ع) — deep voiced throat sound',
      es: 'El “3” (ع) — sonido profundo de garganta',
      it: 'Il “3” (ع) — suono profondo di gola',
      de: 'Die „3“ (ع) — tiefer Kehllaut',
      nl: 'De “3” (ع) — diepe keelklank',
    },
    whySymbol: {
      fr: 'On écrit le chiffre 3 parce que la lettre arabe ع ressemble exactement à un 3 inversé dans un miroir !',
      en: 'We write the digit 3 because the Arabic letter ع looks just like a mirrored 3!',
      es: 'Se usa el número 3 porque la letra árabe ع parece un 3 reflejado en un espejo.',
      it: 'Usiamo il numero 3 perché la lettera araba ع assomiglia a un 3 allo specchio!',
      de: 'Man schreibt die Ziffer 3, weil der arabische Buchstabe ع genau wie eine gespiegelte 3 aussieht!',
      nl: 'We schrijven het cijfer 3 omdat de Arabische letter ع precies lijkt op een gespiegelde 3!',
    },
    howToPronounce: {
      fr: 'Serre légèrement le fond de la gorge tout en faisant vibrer ta voix (comme un « a » très grave qui vient du bas du cou), sans racler.',
      en: 'Gently tighten the bottom of your throat while voicing an “a” sound deep down — smooth and resonant, never scratchy.',
      es: 'Contrae suavemente el fondo de la garganta mientras pronuncias una “a” grave y sonora, sin raspar.',
      it: 'Stringi dolcemente il fondo della gola facendo vibrare una “a” profonda, senza grattare.',
      de: 'Spanne den unteren Rachen sanft an, während du ein tiefes, stimmhaftes „a“ sprichst — weich, ohne zu kratzen.',
      nl: 'Span de onderkant van je keel zachtjes aan terwijl je een diepe, stemhebbende “a” uitspreekt, zonder te schrapen.',
    },
    everydayAnalogy: {
      fr: 'Imagine le son que tu fais quand un médecin appuie sur ta langue et te demande de dire « aaaa » bien grave.',
      en: 'Think of the deep “ahhh” you make at the doctor when they press down on the back of your tongue.',
      es: 'Piensa en el “aaaa” grave que haces cuando el médico te revisa la garganta.',
      it: 'Pensa al suono profondo “aaaa” che fai dal medico quando ti guarda la gola.',
      de: 'Wie das tiefe „aaaa“, wenn der Arzt in deinen Hals schaut.',
      nl: 'Denk aan de diepe “aaaa” wanneer de dokter in je keel kijkt.',
    },
    examples: [
      {
        darijaLatin: '3afak',
        darijaArabic: 'عافاك',
        highlightToken: '3',
        translations: {
          fr: 'S’il te plaît',
          en: 'Please',
          es: 'Por favor',
          it: 'Per favore',
          de: 'Bitte',
          nl: 'Alsjeblieft',
        },
      },
      {
        darijaLatin: 'Ne3na3',
        darijaArabic: 'النعناع',
        highlightToken: '3',
        translations: {
          fr: 'Menthe (pour le thé)',
          en: 'Mint (for tea)',
          es: 'Menta (para el té)',
          it: 'Menta (per il tè)',
          de: 'Minze (für Tee)',
          nl: 'Munt (voor thee)',
        },
      },
      {
        darijaLatin: '3la rassi',
        darijaArabic: 'على راسي',
        highlightToken: '3',
        translations: {
          fr: 'Avec plaisir !',
          en: 'With pleasure!',
          es: '¡Con mucho gusto!',
          it: 'Con piacere!',
          de: 'Sehr gerne!',
          nl: 'Met plezier!',
        },
      },
    ],
  },
  {
    id: '7',
    symbol: '7',
    arabicLetter: 'ح',
    arabicName: '7a',
    isDigitCode: true,
    accent: 'terracotta',
    shortLabel: {
      fr: 'Le « 7 » (ح) — souffle chaud et puissant',
      en: 'The “7” (ح) — strong warm breath sound',
      es: 'El “7” (ح) — soplo cálido y fuerte',
      it: 'Il “7” (ح) — soffio caldo e deciso',
      de: 'Die „7“ (ح) — kräftiger warmer Hauchlaut',
      nl: 'De “7” (ح) — krachtige warme ademklank',
    },
    whySymbol: {
      fr: 'On utilise le chiffre 7 car la lettre arabe ح dessine la même barre courbée vers la gauche que le 7.',
      en: 'We use the digit 7 because the Arabic letter ح traces the exact same sharp top-and-curve shape as 7.',
      es: 'Se usa el 7 porque la letra árabe ح tiene la misma forma angular que un 7.',
      it: 'Usiamo il 7 perché la lettera araba ح ha lo stesso tratto angolare del 7.',
      de: 'Die Ziffer 7 steht für ح, weil der Buchstabe optisch fast genau wie eine 7 geformt ist.',
      nl: 'We gebruiken de 7 omdat de Arabische letter ح dezelfde hoekige vorm heeft als een 7.',
    },
    howToPronounce: {
      fr: 'Expulse un souffle d’air chaud et ferme depuis le fond de la gorge, sans faire vibrer les cordes vocales.',
      en: 'Push a strong, warm whisper of air straight from deep in your throat with no vocal cord vibration.',
      es: 'Expulsa un soplo de aire cálido y firme desde el fondo de la garganta, sin vibrar la voz.',
      it: 'Spingi un soffio d’aria caldo e deciso dal fondo della gola, senza far vibrare la voce.',
      de: 'Stoße einen kräftigen, warmen Luftstrom tief aus dem Rachen aus — stimmlos, aber deutlich hörbar.',
      nl: 'Blaas een krachtige, warme luchtstroom diep vanuit de keel uit, zonder stembandtrilling.',
    },
    everydayAnalogy: {
      fr: 'C’est exactement le « Hhh » que tu fais pour faire de la buée sur tes lunettes ou sur une vitre froide !',
      en: 'It’s the exact “Hhh” breath you make when fogging up glasses to clean them!',
      es: '¡Es exactamente el “Hhh” que haces para empañar unas gafas antes de limpiarlas!',
      it: 'È esattamente il “Hhh” che fai per appannare gli occhiali prima di pulirli!',
      de: 'Genau das „Hhh“, mit dem du deine Brille anhauchst, um sie zu putzen!',
      nl: 'Precies de “Hhh” waarmee je op je bril ademt om hem schoon te maken!',
    },
    contrastTip: {
      fr: 'Différence clé : le « 7 » (ح) est beaucoup plus appuyé que le « HA » léger (ه).',
      en: 'Key difference: “7” (ح) is much stronger and deeper than soft “HA” (ه).',
      es: 'Diferencia clave: el “7” (ح) es mucho más fuerte que la “HA” suave (ه).',
      it: 'Differenza chiave: il “7” (ح) è molto più intenso della “HA” leggera (ه).',
      de: 'Wichtiger Unterschied: „7“ (ح) ist viel kräftiger als das weiche „HA“ (ه).',
      nl: 'Belangrijk verschil: “7” (ح) is veel krachtiger dan de zachte “HA” (ه).',
    },
    examples: [
      {
        darijaLatin: 'Mar7ba',
        darijaArabic: 'مرحبا',
        highlightToken: '7',
        translations: {
          fr: 'Bienvenue',
          en: 'Welcome',
          es: 'Bienvenido',
          it: 'Benvenuto',
          de: 'Willkommen',
          nl: 'Welkom',
        },
      },
      {
        darijaLatin: 'Bssa7a',
        darijaArabic: 'بالصحة',
        highlightToken: '7',
        translations: {
          fr: 'Bon appétit / À ta santé !',
          en: 'Enjoy / To your health!',
          es: '¡Buen provecho / Salud!',
          it: 'Buon appetito / Alla salute!',
          de: 'Guten Appetit / Zum Wohl!',
          nl: 'Eet smakelijk / Gezondheid!',
        },
      },
      {
        darijaLatin: 'Ch7al?',
        darijaArabic: 'شحال؟',
        highlightToken: '7',
        translations: {
          fr: 'Combien ?',
          en: 'How much?',
          es: '¿Cuánto?',
          it: 'Quanto?',
          de: 'Wie viel?',
          nl: 'Hoeveel?',
        },
      },
    ],
  },
  {
    id: '9',
    symbol: '9',
    arabicLetter: 'ق',
    arabicName: '9af',
    isDigitCode: true,
    accent: 'majorelle',
    shortLabel: {
      fr: 'Le « 9 » (ق) — le « K » très profond',
      en: 'The “9” (ق) — deep back-of-throat “K”',
      es: 'El “9” (ق) — una “K” muy profunda',
      it: 'Il “9” (ق) — una “K” profonda di gola',
      de: 'Die „9“ (ق) — tiefes Rachen-„K“',
      nl: 'De “9” (ق) — diepe keel-“K”',
    },
    whySymbol: {
      fr: 'Le chiffre 9 imite visuellement la boucle ronde et la queue descendante de la lettre arabe ق.',
      en: 'The digit 9 mirrors the round loop and curved tail of the Arabic letter ق.',
      es: 'El número 9 imita el círculo superior y la cola curva de la letra árabe ق.',
      it: 'Il 9 richiama il cerchio superiore e la coda curva della lettera araba ق.',
      de: 'Die Ziffer 9 ähnelt der runden Schlaufe mit Bogen des arabischen Buchstabens ق.',
      nl: 'Het cijfer 9 lijkt op het ronde lusje en de staart van de Arabische letter ق.',
    },
    howToPronounce: {
      fr: 'Prononce un « K » en reculant la base de la langue tout au fond du palais (près de la luette). En darija du quotidien, certains mots avec ق se prononcent aussi comme un « G » dur (ex. « goul »).',
      en: 'Say a “K” with the very back of your tongue against the uvula — deeper than normal K. In everyday Darija, some ق words also soften into a hard “G” (like “goul”).',
      es: 'Pronuncia una “K” llevando la parte trasera de la lengua al fondo de la garganta. En darija cotidiano a veces suena como una “G” fuerte.',
      it: 'Pronuncia una “K” portando il fondo della lingua vicino all’ugola. Nel darija quotidiano in alcune parole suona anche come una “G” dura.',
      de: 'Sprich ein „K“ ganz hinten am Gaumenzäpfchen. Im alltäglichen Darija klingt ق in manchen Wörtern auch wie ein hartes „G“.',
      nl: 'Spreek een “K” helemaal achterin je keel uit. In het dagelijks Darija klinkt ق in sommige woorden ook als een harde Engelse “G”.',
    },
    everydayAnalogy: {
      fr: 'Comme le « K » du mot « corbeau » mais tiré deux centimètres plus loin vers l’arrière de la gorge.',
      en: 'Like the “C” in “caught”, pulled slightly further back into the throat.',
      es: 'Como la “C” de “cama”, pero articulada más atrás en la garganta.',
      it: 'Come la “C” di “casa”, ma spostata più indietro verso la gola.',
      de: 'Wie das „K“ in „Kaffee“, aber spürbar weiter hinten im Rachen gebildet.',
      nl: 'Zoals de “K” in “koffie”, maar duidelijk verder achterin de keel gevormd.',
    },
    examples: [
      {
        darijaLatin: '9ahwa',
        darijaArabic: 'قهوة',
        highlightToken: '9',
        translations: {
          fr: 'Café',
          en: 'Coffee',
          es: 'Café',
          it: 'Caffè',
          de: 'Kaffee',
          nl: 'Koffie',
        },
      },
      {
        darijaLatin: 'D9i9a',
        darijaArabic: 'دقيقة',
        highlightToken: '9',
        translations: {
          fr: 'Une minute',
          en: 'One minute',
          es: 'Un minuto',
          it: 'Un minuto',
          de: 'Eine Minute',
          nl: 'Een minuut',
        },
      },
      {
        darijaLatin: '9rib',
        darijaArabic: 'قريب',
        highlightToken: '9',
        translations: {
          fr: 'Proche / Bientôt',
          en: 'Near / Soon',
          es: 'Cerca / Pronto',
          it: 'Vicino / Presto',
          de: 'Nah / Bald',
          nl: 'Dichtbij / Binnenkort',
        },
      },
    ],
  },
  {
    id: '2',
    symbol: '2',
    arabicLetter: 'ء',
    arabicName: 'Hamza',
    isDigitCode: true,
    accent: 'saffron',
    shortLabel: {
      fr: 'Le « 2 » (ء) — petite coupure nette',
      en: 'The “2” (ء) — crisp glottal stop',
      es: 'El “2” (ء) — breve pausa glotal',
      it: 'Il “2” (ء) — piccola pausa glottidale',
      de: 'Die „2“ (ء) — kurzer Knacklaut',
      nl: 'De “2” (ء) — korte keelstop',
    },
    whySymbol: {
      fr: 'Le chiffre 2 reprend la petite courbe avec base plate de la hamza arabe (ء) !',
      en: 'The digit 2 mimics the tiny curved hook and flat base of the Arabic hamza (ء)!',
      es: 'El número 2 imita la pequeña curva con base plana de la hamza árabe (ء).',
      it: 'Il numero 2 riprende la piccola curva con base piatta della hamza araba (ء).',
      de: 'Die Ziffer 2 ahmt den kleinen Haken mit flacher Basis der arabischen Hamza (ء) nach.',
      nl: 'Het cijfer 2 lijkt op het kleine haakje met platte voet van de Arabische hamza (ء).',
    },
    howToPronounce: {
      fr: 'Fais une toute petite coupure sèche de l’air dans la gorge avant d’enchaîner la voyelle suivante.',
      en: 'Make a brief, crisp pause in your throat before releasing the next vowel.',
      es: 'Haz un pequeño corte limpio de aire en la garganta antes de la siguiente vocal.',
      it: 'Fai una piccolissima interruzione netta dell’aria in gola prima della vocale successiva.',
      de: 'Setze einen ganz kurzen, klaren Luftstopp im Kehlkopf vor dem nächsten Vokal.',
      nl: 'Maak een korte, scherpe onderbreking in je keel vlak voor de volgende klinker.',
    },
    everydayAnalogy: {
      fr: 'C’est le petit arrêt naturel au milieu de « oh-oh ! » ou devant le « a » quand tu dis « non, ah bon ? ».',
      en: 'It’s the exact little catch in the middle of “uh-oh!”',
      es: 'Es exactamente la pequeña pausa en medio de “¡oh-oh!”',
      it: 'È esattamente il piccolo stacco nel mezzo di “oh-oh!”',
      de: 'Genau der kleine Knacklaut in der Mitte von „oh-oh!“ oder vor „Apfel“.',
      nl: 'Precies het korte stopje midden in “oh-oh!”',
    },
    examples: [
      {
        darijaLatin: 'Su2al',
        darijaArabic: 'سؤال',
        highlightToken: '2',
        translations: {
          fr: 'Question',
          en: 'Question',
          es: 'Pregunta',
          it: 'Domanda',
          de: 'Frage',
          nl: 'Vraag',
        },
      },
      {
        darijaLatin: '2atay',
        darijaArabic: 'أتاي',
        highlightToken: '2',
        translations: {
          fr: 'Thé marocain',
          en: 'Moroccan tea',
          es: 'Té marroquí',
          it: 'Tè marocchino',
          de: 'Marokkanischer Tee',
          nl: 'Marokkaanse thee',
        },
      },
      {
        darijaLatin: 'Mas2oul',
        darijaArabic: 'مسؤول',
        highlightToken: '2',
        translations: {
          fr: 'Responsable',
          en: 'Responsible',
          es: 'Responsable',
          it: 'Responsabile',
          de: 'Verantwortlich',
          nl: 'Verantwoordelijk',
        },
      },
    ],
  },
  {
    id: 'kh',
    symbol: 'KH',
    arabicLetter: 'خ',
    arabicName: 'Kha',
    isDigitCode: false,
    accent: 'terracotta',
    shortLabel: {
      fr: 'Le « KH » (خ) — la jota espagnole douce',
      en: 'The “KH” (خ) — soft throat friction',
      es: 'La “KH” (خ) — como nuestra “J” española',
      it: 'Il “KH” (خ) — frizione morbida di gola',
      de: 'Das „KH“ (خ) — wie das „ch“ in „Bach“',
      nl: 'De “KH” (خ) — zoals de Nederlandse “ch”',
    },
    howToPronounce: {
      fr: 'Place ta langue comme pour dire « K », puis laisse passer l’air en frottant doucement le fond du palais (sans forcer !).',
      en: 'Place your tongue as if saying “K”, then let air brush softly through the back of your palate — gentle, never harsh.',
      es: 'Coloca la lengua atrás y deja pasar el aire suavemente, igual que la “J” de “jamón” o “ojo”.',
      it: 'Posiziona la lingua indietro come per una “K” e lascia passare l’aria con un leggero fruscio morbido.',
      de: 'Sprich es weich am hinteren Gaumen — genau wie das deutsche „ch“ in „Bach“ oder „Nacht“.',
      nl: 'Spreek het zacht achterin de keel uit — net als de Nederlandse “ch” in “nacht” of “lach”.',
    },
    whySymbol: {
      fr: 'On l’écrit « KH » (ou parfois « 5 » dans les SMS, car خ a une boucle au-dessus) pour le distinguer du simple « K ».',
      en: 'Written “KH” (or sometimes “5” in Moroccan texts) so you never confuse it with a regular “K”.',
      es: 'Se escribe “KH” (a veces “5” en mensajes) para distinguirlo de una “K” normal.',
      it: 'Si scrive “KH” (a volte “5” nei messaggi) per distinguerlo dalla semplice “K”.',
      de: 'Wird als „KH“ (manchmal auch „5“ in Chats) geschrieben, um es vom normalen „K“ zu trennen.',
      nl: 'Geschreven als “KH” (soms ook “5” in berichten) om het te onderscheiden van een gewone “K”.',
    },
    everydayAnalogy: {
      fr: 'Identique à la jota espagnole dans « jamón », au « ch » allemand dans « Bach » ou au « g » néerlandais.',
      en: 'Just like Spanish “j” in “jamón”, German “ch” in “Bach”, or Scottish “ch” in “loch”.',
      es: 'Exactamente igual que la “j” en “jamón” o “caja”.',
      it: 'Uguale alla “j” spagnola di “jamón” o al “ch” tedesco di “Bach”.',
      de: 'Exakt wie „ch“ in „Bach“, „machen“ oder „Dach“.',
      nl: 'Precies zoals de “ch” in “lachen” of “nacht”.',
    },
    examples: [
      {
        darijaLatin: 'Wakha',
        darijaArabic: 'واخا',
        highlightToken: 'kh',
        translations: {
          fr: 'D’accord / OK',
          en: 'Okay / Alright',
          es: 'De acuerdo / Vale',
          it: 'Va bene / D’accordo',
          de: 'Okay / Einverstanden',
          nl: 'Oké / Goed',
        },
      },
      {
        darijaLatin: 'Khouya',
        darijaArabic: 'خويا',
        highlightToken: 'Kh',
        translations: {
          fr: 'Mon frère',
          en: 'My brother',
          es: 'Mi hermano',
          it: 'Mio fratello',
          de: 'Mein Bruder',
          nl: 'Mijn broer',
        },
      },
      {
        darijaLatin: 'Bikhir',
        darijaArabic: 'بخير',
        highlightToken: 'kh',
        translations: {
          fr: 'Ça va très bien',
          en: 'Doing great',
          es: 'Muy bien',
          it: 'Tutto bene',
          de: 'Mir geht es gut',
          nl: 'Het gaat heel goed',
        },
      },
    ],
  },
  {
    id: 'ha',
    symbol: 'HA',
    arabicLetter: 'ه',
    arabicName: 'Ha léger',
    isDigitCode: false,
    accent: 'emerald',
    shortLabel: {
      fr: 'Le « HA / H » (ه) — le H expiré léger',
      en: 'The “HA / H” (ه) — soft airy H',
      es: 'La “HA / H” (ه) — H suave aspirada',
      it: 'La “HA / H” (ه) — H leggera aspirata',
      de: 'Das „HA / H“ (ه) — sanftes gehauchtes H',
      nl: 'De “HA / H” (ه) — zachte aangeblazen H',
    },
    whySymbol: {
      fr: 'Contrairement au français où le H est muet, en darija le « H / HA » (ه) se prononce toujours avec un souffle léger.',
      en: 'Unlike silent H in French or Spanish, Moroccan Darija “H / HA” (ه) is always softly breathed out.',
      es: 'A diferencia del español donde la H es muda, en darija la “H / HA” (ه) siempre se aspira suavemente.',
      it: 'Diversamente dall’italiano dove la H è muta, in darija la “H / HA” (ه) si aspira sempre leggermente.',
      de: 'Wie das deutsche H in „Haus“ wird das „H / HA“ (ه) immer klar und weich gehaucht.',
      nl: 'Net als de Nederlandse H in “huis” wordt de “H / HA” (ه) altijd zachtjes uitgeademd.',
    },
    howToPronounce: {
      fr: 'Laisse simplement sortir un petit souffle détendu depuis la poitrine, sans contracter la gorge.',
      en: 'Simply let out a relaxed, gentle breath of air with zero throat tension.',
      es: 'Deja salir un soplo suave y relajado, como la H inglesa de “hello”.',
      it: 'Lascia uscire un piccolo soffio rilassato, proprio come la H inglese di “hello”.',
      de: 'Atme einfach entspannt aus — exakt wie beim deutschen „H“ in „Hallo“.',
      nl: 'Laat gewoon een ontspannen zuchtje lucht los — precies zoals de H in “hallo”.',
    },
    everydayAnalogy: {
      fr: 'Exactement comme le « H » anglais dans « hello » ou « happy » !',
      en: 'Exactly like the English “H” in “hello” or “home”!',
      es: 'Igual que la “H” inglesa en “hello” o “happy”.',
      it: 'Proprio come la “H” inglese in “hello” o “house”.',
      de: 'Genau wie das „H“ in „Hallo“ oder „Haus“.',
      nl: 'Precies zoals de “H” in “hallo” of “huis”.',
    },
    contrastTip: {
      fr: 'Astuce : « hder » (هدر = parle) utilise ce H léger, tandis que « mar7ba » (مرحبا) utilise le « 7 » fort !',
      en: 'Tip: “hder” (هدر = speak) uses soft H, while “mar7ba” (مرحبا) uses strong “7”!',
      es: 'Truco: “hder” (هدر = habla) lleva esta H suave, mientras “mar7ba” lleva el “7” fuerte.',
      it: 'Consiglio: “hder” (هدر = parla) usa la H leggera, mentre “mar7ba” usa il “7” forte!',
      de: 'Tipp: „hder“ (هدر = sprich) nutzt das weiche H, „mar7ba“ das kräftige „7“!',
      nl: 'Tip: “hder” (هدر = spreek) gebruikt de zachte H, terwijl “mar7ba” de krachtige “7” gebruikt!',
    },
    examples: [
      {
        darijaLatin: 'Hder',
        darijaArabic: 'هدر',
        highlightToken: 'H',
        translations: {
          fr: 'Parle ! (le nom de ton app)',
          en: 'Speak! (the name of your app)',
          es: '¡Habla! (el nombre de tu app)',
          it: 'Parla! (il nome della tua app)',
          de: 'Sprich! (der Name deiner App)',
          nl: 'Spreek! (de naam van je app)',
        },
      },
      {
        darijaLatin: 'Hada',
        darijaArabic: 'هادا',
        highlightToken: 'Ha',
        translations: {
          fr: 'Celui-ci / Ceci',
          en: 'This one',
          es: 'Este / Esto',
          it: 'Questo',
          de: 'Dieser / Das hier',
          nl: 'Deze / Dit',
        },
      },
      {
        darijaLatin: 'Hna',
        darijaArabic: 'هنا',
        highlightToken: 'H',
        translations: {
          fr: 'Ici',
          en: 'Here',
          es: 'Aquí',
          it: 'Qui',
          de: 'Hier',
          nl: 'Hier',
        },
      },
    ],
  },
  {
    id: 'gh',
    symbol: 'GH',
    arabicLetter: 'غ',
    arabicName: 'Ghayn',
    isDigitCode: false,
    accent: 'majorelle',
    shortLabel: {
      fr: 'Le « GH » (غ) — comme un R français roulé au fond',
      en: 'The “GH” (غ) — like a smooth French R',
      es: 'La “GH” (غ) — como la “R” francesa',
      it: 'Il “GH” (غ) — come la “R” francese',
      de: 'Das „GH“ (غ) — wie das deutsche Zäpfchen-R',
      nl: 'De “GH” (غ) — zoals een zachte Franse R',
    },
    whySymbol: {
      fr: 'On écrit « GH » pour la lettre arabe غ afin de ne pas la confondre avec le R roulé du bout de la langue.',
      en: 'We write “GH” for the Arabic letter غ so you don’t confuse it with the rolled tip-of-tongue R.',
      es: 'Se escribe “GH” para la letra غ para no confundirla con la R vibrante.',
      it: 'Si scrive “GH” per la lettera غ per non confonderla con la R vibrante italiana.',
      de: 'Man schreibt „GH“ für غ, damit es nicht mit dem gerollten Zungenspitzen-R verwechselt wird.',
      nl: 'We schrijven “GH” voor غ zodat je het niet verwart met de rollende R.',
    },
    howToPronounce: {
      fr: 'Fais vibrer doucement l’arrière du palais comme quand tu prononces un « R » en français (« Paris », « merci »).',
      en: 'Gently vibrate the back of your palate — just like the French “R” in “Paris” or “merci”.',
      es: 'Haz vibrar suavemente el fondo del paladar, igual que la “R” francesa en “Paris”.',
      it: 'Fai vibrare dolcemente il fondo del palato, proprio come la “R” francese in “Paris”.',
      de: 'Sprich es weich am Zäpfchen — fast genau wie das deutsche „R“ in „Rose“ oder „rot“.',
      nl: 'Laat de achterkant van je gehemelte zacht trillen, zoals een Franse “R” in “Paris”.',
    },
    everydayAnalogy: {
      fr: 'Si tu sais dire « merci » en français, tu sais déjà prononcer le « GH » marocain !',
      en: 'If you can say “merci” with a French R, you already master Moroccan “GH”!',
      es: 'Si puedes decir “merci” con R francesa, ¡ya dominas la “GH” marroquí!',
      it: 'Se sai dire “merci” alla francese, sai già pronunciare il “GH” marocchino!',
      de: 'Wenn du „Rose“ mit deutschem R sagst, beherrschst du das marokkanische „GH“ schon!',
      nl: 'Als je “merci” op zijn Frans zegt, beheers je de Marokkaanse “GH” al!',
    },
    examples: [
      {
        darijaLatin: 'Bghit',
        darijaArabic: 'بغيت',
        highlightToken: 'gh',
        translations: {
          fr: 'Je veux / Je voudrais',
          en: 'I want / I would like',
          es: 'Quiero / Quisiera',
          it: 'Voglio / Vorrei',
          de: 'Ich möchte',
          nl: 'Ik wil / Ik zou graag',
        },
      },
      {
        darijaLatin: 'Ghali',
        darijaArabic: 'غالي',
        highlightToken: 'Gh',
        translations: {
          fr: 'Cher (prix ou personne)',
          en: 'Expensive (or dear)',
          es: 'Caro (o querido)',
          it: 'Caro',
          de: 'Teuer (oder lieb)',
          nl: 'Duur (of dierbaar)',
        },
      },
      {
        darijaLatin: 'Maghrib',
        darijaArabic: 'المغرب',
        highlightToken: 'gh',
        translations: {
          fr: 'Le Maroc',
          en: 'Morocco',
          es: 'Marruecos',
          it: 'Marocco',
          de: 'Marokko',
          nl: 'Marokko',
        },
      },
    ],
  },
];

export const DARIJA_SOUNDS_BY_ID: Record<DarijaSoundId, DarijaSoundGuide> = DARIJA_SOUNDS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<DarijaSoundId, DarijaSoundGuide>
);

export const DARIJA_SOUNDS_UI: Record<SpokenLanguage, DarijaSoundsUiCopy> = {
  fr: {
    sectionTitle: 'Sons & chiffres de la darija',
    sectionSubtitle:
      'Maîtrise les sons typiques du Maroc (3, 7, 9, 2, KH, HA, GH) et comprends pourquoi on utilise des chiffres à la place de certaines lettres.',
    backBtn: 'Retour',
    whyNumbersTitle: 'Pourquoi met-on des chiffres au lieu de lettres ?',
    whyNumbersBody:
      'Quand les Marocains écrivent la darija en alphabet latin (SMS, WhatsApp), il manque 4 sons de la gorge qui n’existent pas dans notre alphabet. On utilise donc des chiffres qui ressemblent visuellement à la forme des lettres arabes correspondantes !',
    whyNumbersVisualHint: 'Touche un chiffre pour écouter son son marocain :',
    filterAll: 'Tous les sons (7)',
    filterDigits: 'Les chiffres (2, 3, 7, 9)',
    filterConsonants: 'Les sons (KH, HA, GH)',
    howToTitle: 'Comment le prononcer',
    analogyTitle: 'Repère facile',
    contrastTitle: 'À ne pas confondre',
    examplesTitle: 'Écoute dans des mots marocains',
    listenBtn: 'Écouter',
    slowBtn: 'Lent',
    tryMicBtn: 'Essayer au micro',
    stopMicBtn: 'Arrêter',
    micGreatFeedback: 'Super ! Asad t’a bien entendu prononcer ce son.',
    micRetryFeedback: 'Parle un peu plus fort près du micro et réessaie.',
    micUnavailable: 'Micro indisponible dans ce navigateur — entraîne-toi à voix haute en écoutant Asad !',
    quizTitle: 'Défi d’oreille : reconnais le son !',
    quizSubtitle: 'Écoute le mot prononcé par Asad et choisis quel son typique de la darija tu entends.',
    quizStartBtn: 'Lancer le défi (5 sons)',
    quizListenPrompt: 'Écoute attentivement le mot marocain :',
    quizWhichSound: 'Quel son caractéristique entends-tu ?',
    quizCorrect: 'Bien joué ! Ton oreille reconnaît déjà ce son.',
    quizWrongPrefix: 'C’était le son',
    quizNextBtn: 'Mot suivant',
    quizFinishedTitle: 'Bravo, oreille marocaine validée !',
    quizScore: (s, tot) => `Score : ${s} / ${tot} sons reconnus`,
    quizReplayBtn: 'Refaire le défi',
    spotlightBadge: 'Zoom prononciation · Asad',
    spotlightWhyNumbersShort: 'Pourquoi ce chiffre ?',
    spotlightTrigger: (symbols) => `Aide prononciation : ${symbols}`,
    spotlightGotItBtn: 'J’ai compris !',
    spotlightOpenAllBtn: 'Voir tous les sons (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Sons & chiffres (3, 7, 9, KH, HA…)',
    hubCardDesc:
      'Comprends pourquoi la darija utilise des chiffres et entraîne ta prononciation avec Asad.',
    hubCardCta: 'Explorer les sons',
  },
  en: {
    sectionTitle: 'Darija Sounds & Numbers',
    sectionSubtitle:
      'Master Morocco’s signature sounds (3, 7, 9, 2, KH, HA, GH) and learn why Darija uses numbers instead of letters.',
    backBtn: 'Back',
    whyNumbersTitle: 'Why do we use numbers instead of letters?',
    whyNumbersBody:
      'When Moroccans type Darija on Latin keyboards (SMS, WhatsApp), 4 Arabic throat sounds have no Latin letter. So people picked digits whose shape visually mirrors each Arabic letter!',
    whyNumbersVisualHint: 'Tap a digit to hear its real Moroccan sound:',
    filterAll: 'All sounds (7)',
    filterDigits: 'Numbers (2, 3, 7, 9)',
    filterConsonants: 'Consonants (KH, HA, GH)',
    howToTitle: 'How to pronounce it',
    analogyTitle: 'Easy comparison',
    contrastTitle: 'Watch the difference',
    examplesTitle: 'Hear it in Moroccan words',
    listenBtn: 'Listen',
    slowBtn: 'Slow',
    tryMicBtn: 'Practice with mic',
    stopMicBtn: 'Stop',
    micGreatFeedback: 'Awesome! Asad heard you pronounce that sound clearly.',
    micRetryFeedback: 'Speak a little louder near your mic and try again.',
    micUnavailable: 'Mic unavailable in this browser — repeat aloud right after Asad!',
    quizTitle: 'Ear Challenge: Spot the Sound!',
    quizSubtitle: 'Listen to Asad say a Moroccan word and pick which signature Darija sound you hear.',
    quizStartBtn: 'Start challenge (5 sounds)',
    quizListenPrompt: 'Listen closely to the Moroccan word:',
    quizWhichSound: 'Which signature sound do you hear?',
    quizCorrect: 'Spot on! Your ear is tuning into Moroccan Darija.',
    quizWrongPrefix: 'That was the sound',
    quizNextBtn: 'Next word',
    quizFinishedTitle: 'Well done, Moroccan ear unlocked!',
    quizScore: (s, tot) => `Score: ${s} / ${tot} sounds recognized`,
    quizReplayBtn: 'Play again',
    spotlightBadge: 'Pronunciation Spotlight · Asad',
    spotlightWhyNumbersShort: 'Why a number?',
    spotlightTrigger: (symbols) => `Pronunciation help: ${symbols}`,
    spotlightGotItBtn: 'Got it!',
    spotlightOpenAllBtn: 'See all sounds (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Sounds & Numbers (3, 7, 9, KH, HA…)',
    hubCardDesc: 'Learn why Darija uses numbers and practice the toughest Moroccan sounds with Asad.',
    hubCardCta: 'Explore sounds',
  },
  es: {
    sectionTitle: 'Sonidos y números del darija',
    sectionSubtitle:
      'Domina los sonidos propios de Marruecos (3, 7, 9, 2, KH, HA, GH) y descubre por qué se usan números en lugar de letras.',
    backBtn: 'Volver',
    whyNumbersTitle: '¿Por qué se usan números en lugar de letras?',
    whyNumbersBody:
      'Al escribir darija en teclado latino (SMS, WhatsApp), faltan 4 sonidos árabes de garganta. Por eso se eligen números que imitan la forma visual de cada letra árabe.',
    whyNumbersVisualHint: 'Toca un número para escuchar su sonido marroquí:',
    filterAll: 'Todos (7)',
    filterDigits: 'Números (2, 3, 7, 9)',
    filterConsonants: 'Sonidos (KH, HA, GH)',
    howToTitle: 'Cómo pronunciarlo',
    analogyTitle: 'Truco fácil',
    contrastTitle: 'No confundir',
    examplesTitle: 'Escúchalo en palabras marroquíes',
    listenBtn: 'Escuchar',
    slowBtn: 'Lento',
    tryMicBtn: 'Probar con micro',
    stopMicBtn: 'Parar',
    micGreatFeedback: '¡Genial! Asad te escuchó pronunciar este sonido.',
    micRetryFeedback: 'Habla un poco más fuerte cerca del micro y prueba otra vez.',
    micUnavailable: 'Micro no disponible: ¡repítelo en voz alta después de Asad!',
    quizTitle: 'Reto de oído: ¡identifica el sonido!',
    quizSubtitle: 'Escucha a Asad y elige qué sonido característico del darija oyes.',
    quizStartBtn: 'Empezar reto (5 sonidos)',
    quizListenPrompt: 'Escucha atentamente la palabra marroquí:',
    quizWhichSound: '¿Qué sonido característico escuchas?',
    quizCorrect: '¡Muy bien! Tu oído ya reconoce este sonido.',
    quizWrongPrefix: 'Era el sonido',
    quizNextBtn: 'Siguiente palabra',
    quizFinishedTitle: '¡Bravo, oído marroquí superado!',
    quizScore: (s, tot) => `Puntuación: ${s} / ${tot} sonidos`,
    quizReplayBtn: 'Repetir reto',
    spotlightBadge: 'Zoom pronunciación · Asad',
    spotlightWhyNumbersShort: '¿Por qué un número?',
    spotlightTrigger: (symbols) => `Ayuda de pronunciación: ${symbols}`,
    spotlightGotItBtn: '¡Entendido!',
    spotlightOpenAllBtn: 'Ver todos los sonidos (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Sonidos y números (3, 7, 9, KH, HA…)',
    hubCardDesc: 'Entiende por qué el darija usa números y practica su pronunciación con Asad.',
    hubCardCta: 'Explorar sonidos',
  },
  it: {
    sectionTitle: 'Suoni e numeri del darija',
    sectionSubtitle:
      'Padroneggia i suoni tipici del Marocco (3, 7, 9, 2, KH, HA, GH) e scopri perché si usano i numeri al posto delle lettere.',
    backBtn: 'Indietro',
    whyNumbersTitle: 'Perché si usano i numeri al posto delle lettere?',
    whyNumbersBody:
      'Scrivendo il darija con tastiera latina (SMS, WhatsApp), mancano 4 suoni arabi di gola. Per questo si usano cifre che ricordano visivamente la forma delle lettere arabe!',
    whyNumbersVisualHint: 'Tocca un numero per ascoltare il suo suono marocchino:',
    filterAll: 'Tutti i suoni (7)',
    filterDigits: 'Numeri (2, 3, 7, 9)',
    filterConsonants: 'Suoni (KH, HA, GH)',
    howToTitle: 'Come pronunciarlo',
    analogyTitle: 'Confronto facile',
    contrastTitle: 'Differenza chiave',
    examplesTitle: 'Ascoltalo in parole marocchine',
    listenBtn: 'Ascolta',
    slowBtn: 'Lento',
    tryMicBtn: 'Prova col microfono',
    stopMicBtn: 'Stop',
    micGreatFeedback: 'Ottimo! Asad ha sentito chiaramente la tua pronuncia.',
    micRetryFeedback: 'Parla un po’ più forte vicino al microfono e riprova.',
    micUnavailable: 'Microfono non disponibile: ripeti ad alta voce dopo Asad!',
    quizTitle: 'Sfida d’orecchio: riconosci il suono!',
    quizSubtitle: 'Ascolta la parola marocchina e scegli quale suono tipico del darija senti.',
    quizStartBtn: 'Avvia sfida (5 suoni)',
    quizListenPrompt: 'Ascolta bene la parola marocchina:',
    quizWhichSound: 'Quale suono caratteristico senti?',
    quizCorrect: 'Bravissimo! Il tuo orecchio riconosce già questo suono.',
    quizWrongPrefix: 'Era il suono',
    quizNextBtn: 'Prossima parola',
    quizFinishedTitle: 'Bravo, orecchio marocchino allenato!',
    quizScore: (s, tot) => `Punteggio: ${s} / ${tot} suoni`,
    quizReplayBtn: 'Riprova la sfida',
    spotlightBadge: 'Focus pronuncia · Asad',
    spotlightWhyNumbersShort: 'Perché un numero?',
    spotlightTrigger: (symbols) => `Aiuto pronuncia: ${symbols}`,
    spotlightGotItBtn: 'Capito!',
    spotlightOpenAllBtn: 'Vedi tutti i suoni (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Suoni e numeri (3, 7, 9, KH, HA…)',
    hubCardDesc: 'Scopri perché il darija usa i numeri e allena la pronuncia con Asad.',
    hubCardCta: 'Esplora i suoni',
  },
  de: {
    sectionTitle: 'Laute & Zahlen im Darija',
    sectionSubtitle:
      'Meistere typisch marokkanische Laute (3, 7, 9, 2, KH, HA, GH) und verstehe, warum Zahlen statt Buchstaben genutzt werden.',
    backBtn: 'Zurück',
    whyNumbersTitle: 'Warum stehen im Darija Zahlen statt Buchstaben?',
    whyNumbersBody:
      'Auf lateinischen Tastaturen (SMS, WhatsApp) fehlen 4 arabische Kehllaute. Darum nutzt man Ziffern, die optisch genau wie die passenden arabischen Buchstaben aussehen!',
    whyNumbersVisualHint: 'Tippe auf eine Ziffer, um den echten marokkanischen Laut zu hören:',
    filterAll: 'Alle Laute (7)',
    filterDigits: 'Zahlen (2, 3, 7, 9)',
    filterConsonants: 'Laute (KH, HA, GH)',
    howToTitle: 'So sprichst du es aus',
    analogyTitle: 'Einfache Eselsbrücke',
    contrastTitle: 'Nicht verwechseln',
    examplesTitle: 'In marokkanischen Wörtern hören',
    listenBtn: 'Anhören',
    slowBtn: 'Langsam',
    tryMicBtn: 'Mit Mikro üben',
    stopMicBtn: 'Stopp',
    micGreatFeedback: 'Super! Asad hat deine Aussprache deutlich gehört.',
    micRetryFeedback: 'Sprich etwas lauter ins Mikro und versuche es noch einmal.',
    micUnavailable: 'Mikrofon nicht verfügbar — sprich einfach laut nach Asad mit!',
    quizTitle: 'Hör-Challenge: Erkennst du den Laut?',
    quizSubtitle: 'Höre das marokkanische Wort von Asad und tippe den typischen Darija-Laut an.',
    quizStartBtn: 'Challenge starten (5 Laute)',
    quizListenPrompt: 'Höre genau auf das marokkanische Wort:',
    quizWhichSound: 'Welchen typischen Laut hörst du?',
    quizCorrect: 'Volltreffer! Dein Ohr erkennt diesen Laut schon sicher.',
    quizWrongPrefix: 'Das war der Laut',
    quizNextBtn: 'Nächstes Wort',
    quizFinishedTitle: 'Stark! Dein marokkanisches Gehör wächst!',
    quizScore: (s, tot) => `Ergebnis: ${s} / ${tot} Laute erkannt`,
    quizReplayBtn: 'Nochmal spielen',
    spotlightBadge: 'Aussprache-Tipp · Asad',
    spotlightWhyNumbersShort: 'Warum eine Zahl?',
    spotlightTrigger: (symbols) => `Aussprache-Hilfe: ${symbols}`,
    spotlightGotItBtn: 'Verstanden!',
    spotlightOpenAllBtn: 'Alle Laute ansehen (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Laute & Zahlen (3, 7, 9, KH, HA…)',
    hubCardDesc: 'Erfahre, warum Darija Zahlen nutzt, und übe die Aussprache mit Asad.',
    hubCardCta: 'Laute entdecken',
  },
  nl: {
    sectionTitle: 'Klanken & cijfers in het Darija',
    sectionSubtitle:
      'Beheers de typische Marokkaanse klanken (3, 7, 9, 2, KH, HA, GH) en leer waarom er cijfers in plaats van letters staan.',
    backBtn: 'Terug',
    whyNumbersTitle: 'Waarom gebruiken we cijfers in plaats van letters?',
    whyNumbersBody:
      'Op een Latijns toetsenbord (SMS, WhatsApp) ontbreken 4 Arabische keelklanken. Daarom kiezen Marokkanen cijfers die qua vorm sprekend lijken op de bijbehorende Arabische letter!',
    whyNumbersVisualHint: 'Tik op een cijfer om de echte Marokkaanse klank te horen:',
    filterAll: 'Alle klanken (7)',
    filterDigits: 'Cijfers (2, 3, 7, 9)',
    filterConsonants: 'Klanken (KH, HA, GH)',
    howToTitle: 'Zo spreek je het uit',
    analogyTitle: 'Makkelijk ezelsbruggetje',
    contrastTitle: 'Let op het verschil',
    examplesTitle: 'Hoor het in Marokkaanse woorden',
    listenBtn: 'Luister',
    slowBtn: 'Langzaam',
    tryMicBtn: 'Oefen met microfoon',
    stopMicBtn: 'Stop',
    micGreatFeedback: 'Geweldig! Asad hoorde je deze klank duidelijk uitspreken.',
    micRetryFeedback: 'Spreek iets harder bij de microfoon en probeer opnieuw.',
    micUnavailable: 'Microfoon niet beschikbaar — zeg het hardop na Asad!',
    quizTitle: 'Luisteruitdaging: herken de klank!',
    quizSubtitle: 'Luister naar Asad en kies welke typische Darija-klank je hoort.',
    quizStartBtn: 'Start uitdaging (5 klanken)',
    quizListenPrompt: 'Luister goed naar het Marokkaanse woord:',
    quizWhichSound: 'Welke kenmerkende klank hoor je?',
    quizCorrect: 'Raak! Je oor herkent deze klank al.',
    quizWrongPrefix: 'Dat was de klank',
    quizNextBtn: 'Volgend woord',
    quizFinishedTitle: 'Knap! Marokkaans gehoor getraind!',
    quizScore: (s, tot) => `Score: ${s} / ${tot} klanken herkend`,
    quizReplayBtn: 'Opnieuw spelen',
    spotlightBadge: 'Uitspraaktip · Asad',
    spotlightWhyNumbersShort: 'Waarom een cijfer?',
    spotlightTrigger: (symbols) => `Uitspraakhulp: ${symbols}`,
    spotlightGotItBtn: 'Begrepen!',
    spotlightOpenAllBtn: 'Bekijk alle klanken (2, 3, 7, 9, KH, HA)',
    hubCardTitle: 'Klanken & cijfers (3, 7, 9, KH, HA…)',
    hubCardDesc: 'Ontdek waarom Darija cijfers gebruikt en oefen je uitspraak met Asad.',
    hubCardCta: 'Klanken verkennen',
  },
};

export function getDarijaSoundsUi(lang: SpokenLanguage): DarijaSoundsUiCopy {
  return DARIJA_SOUNDS_UI[lang] ?? DARIJA_SOUNDS_UI.fr;
}

/**
 * Détecte les sons caractéristiques de la darija présents dans une transcription latine
 * (priorité aux chiffres 3, 7, 9, 2 puis KH, GH, HA expiré).
 */
export function detectDarijaSoundsInText(darijaLatin: string): DarijaSoundId[] {
  if (!darijaLatin) return [];
  const lower = darijaLatin.toLowerCase();
  const found: DarijaSoundId[] = [];

  if (lower.includes('3')) found.push('3');
  if (lower.includes('7')) found.push('7');
  if (lower.includes('9')) found.push('9');
  if (lower.includes('2')) found.push('2');
  if (lower.includes('kh')) found.push('kh');
  if (lower.includes('gh')) found.push('gh');

  // Détecte un H expiré (ه) : toute lettre 'h' hors digrammes ch/sh/kh/gh/ph/th (ex: hder, hada, 9ahwa, hna)
  const strippedDigraphs = lower.replace(/(ch|sh|kh|gh|ph|th)/g, ' ');
  if (strippedDigraphs.includes('h')) {
    found.push('ha');
  }

  return found;
}

/**
 * Décide intelligemment si un encart de prononciation doit s'ouvrir automatiquement
 * ("de temps en temps quand c'est nécessaire") :
 * - Uniquement si la phrase contient au moins un son typique non encore découvert,
 * - Jamais deux exercices de suite (espacé d'au moins 2 exercices),
 * - Priorité aux chiffres (3, 7, 9, 2) puis KH, HA, GH.
 */
export function pickContextualSoundSpotlight(params: {
  darijaLatin: string;
  seenSoundIds: DarijaSoundId[];
  exerciseIndex: number;
  lastAutoShownAtIndex: number;
}): {
  detectedSounds: DarijaSoundId[];
  autoSpotlightSound: DarijaSoundId | null;
} {
  const detectedSounds = detectDarijaSoundsInText(params.darijaLatin);
  if (detectedSounds.length === 0) {
    return { detectedSounds: [], autoSpotlightSound: null };
  }

  const unseen = detectedSounds.filter((id) => !params.seenSoundIds.includes(id));
  const enoughSpacing =
    params.lastAutoShownAtIndex < 0 || params.exerciseIndex - params.lastAutoShownAtIndex >= 2;

  if (unseen.length > 0 && enoughSpacing) {
    return {
      detectedSounds,
      autoSpotlightSound: unseen[0],
    };
  }

  return {
    detectedSounds,
    autoSpotlightSound: null,
  };
}
