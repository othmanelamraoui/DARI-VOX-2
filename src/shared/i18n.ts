import type { DifficultyTier, LearningMotivation, SpokenLanguage } from './learningPath.ts';

export interface UiTranslations {
  // Navigation
  nav: {
    path: string;
    training: string;
    words: string;
    situations: string;
    culture: string;
    premium: string;
    profile: string;
  };
  // Onboarding
  onboarding: {
    readyLabel: string;
    continueBtn: string;
    createPathBtn: string;
    startPathBtn: string;
    backAria: string;
    prompts: {
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
      6: string;
    };
    titles: {
      1: string;
      2: string;
      3: string;
      4: string;
      5: string;
      6: string;
    };
    notifSubtitle: (minutes: number) => string;
    notifYesTitle: string;
    notifYesSub: string;
    notifNoTitle: string;
    notifNoSub: string;
    notifFeedbackDenied: string;
    notifFeedbackGranted: string;
    notifFeedbackSaved: string;
    summary: {
      language: string;
      goal: string;
      startLevel: string;
      dailyRhythm: string;
      remindersOn: string;
      remindersOff: string;
      adaptiveTitle: string;
      adaptiveDesc: string;
    };
    motivations: Record<LearningMotivation, { label: string; subtitle: string; unitTitle: string }>;
    levels: {
      zero: { label: string; subtitle: string };
      some_words: { label: string; subtitle: string };
      simple_conv: { label: string; subtitle: string };
      confident: { label: string; subtitle: string };
    };
    goals: {
      5: { label: string; rhythm: string };
      10: { label: string; rhythm: string };
      15: { label: string; rhythm: string };
      20: { label: string; rhythm: string };
    };
  };
  // Tiers & Path
  tiers: Record<DifficultyTier, { name: string; shortName: string; description: string }>;
  path: {
    unitPrefix: string;
    levelLabel: string;
    finalBadge: string;
    startLabel: string;
    jumpHere: string;
    dailyGoalTitle: string;
    adaptiveCardTitle: string;
    adaptiveCardDesc: string;
    pointsLabel: string;
    accuracyLabel: string;
    readyToStart: string;
    remindersTitle: string;
    remindersOn: string;
    remindersOff: string;
    turnOff: string;
    turnOn: string;
    changeProfile: string;
    adaptiveUpTitle: (tierName: string) => string;
    adaptiveUpMessage: (tierName: string) => string;
    adaptiveDownTitle: (tierName: string) => string;
    adaptiveDownMessage: (tierName: string) => string;
    adaptiveConsolidateTitle: string;
    adaptiveConsolidateMessage: string;
  };
  // Lesson Player
  lesson: {
    exerciseCounter: (current: number, total: number) => string;
    levelShort: (tier: number) => string;
    choiceTitle: string;
    buildTitle: string;
    dialogueTitle: string;
    matchTitle: string;
    matchSubtitle: string;
    speakTitle: string;
    speakSubtitle: string;
    speakHintTap: string;
    speakListening: string;
    speakHeard: string;
    speakRetry: string;
    speakSuccess: string;
    speakSkipBtn: string;
    speakListenModel: string;
    speakSlowModel: string;
    showArabic: string;
    hideArabic: string;
    listenPronunciation: string;
    buildPlaceholder: string;
    asadHintPrefix: string;
    checkBtn: string;
    continueBtn: string;
    summaryBtn: string;
    correctTitle: string;
    wrongPrefix: string;
    finishGreat: string;
    finishGood: string;
    lessonDoneSub: (title: string) => string;
    statAccuracy: string;
    statTime: string;
    statPoints: string;
    currentLevelPrefix: string;
    steadyMessage: string;
    backToPath: string;
    leftColHeader: string;
    rightColHeader: string;
    pairsProgress: (done: number, total: number) => string;
  };
  // Training Hub
  training: {
    title: string;
    subtitle: string;
    modes: {
      mix: { title: string; desc: string; cta: string };
      match: { title: string; desc: string; cta: string };
      speak: { title: string; desc: string; cta: string };
      build: { title: string; desc: string; cta: string };
      choice: { title: string; desc: string; cta: string };
      situation: { title: string; desc: string; cta: string };
    };
  };
  // New Words Studio
  words: {
    title: string;
    subtitle: string;
    allCategories: string;
    masteredCount: (done: number, total: number) => string;
    listenBtn: string;
    slowBtn: string;
    exampleLabel: string;
    markKnown: string;
    markedKnown: string;
    practiceWeakBtn: string;
    categories: {
      essentials: string;
      travel: string;
      family: string;
      daily: string;
      level100: string;
    };
  };
  // Listening Situations (4 Questions)
  situations: {
    title: string;
    subtitle: string;
    playFull: string;
    stopAudio: string;
    slowToggle: string;
    showScript: string;
    hideScript: string;
    startQuestionsBtn: string;
    questionProgress: (current: number, total: number) => string;
    sessionCompleteTitle: string;
    scoreLabel: (score: number, total: number) => string;
    chooseAnother: string;
    replaySituation: string;
    questionsCountTag: string;
  };
  // Premium Asad Chat (5 messages)
  premium: {
    title: string;
    subtitle: string;
    lockedTitle: string;
    lockedDesc: string;
    perk1: string;
    perk2: string;
    perk3: string;
    unlockDemoBtn: string;
    subscriberLabel: string;
    messagesCounter: (used: number, max: number) => string;
    placeholder: string;
    sendBtn: string;
    micBtnAria: string;
    showTranslation: string;
    hideTranslation: string;
    teaClosedTitle: string;
    teaClosedSubtitle: string;
    teaClosingLine: string;
    newSessionBtn: string;
    lockAgainBtn: string;
    quickRepliesLabel: string;
  };
}

export const UI_TRANSLATIONS: Record<SpokenLanguage, UiTranslations> = {
  fr: {
    nav: {
      path: 'Parcours',
      training: 'Entraînement',
      words: 'Nouveaux mots',
      situations: 'Situations',
      culture: 'Culture',
      premium: 'Asad Pro',
      profile: 'Mon profil',
    },
    onboarding: {
      readyLabel: 'Prêt',
      continueBtn: 'Continuer',
      createPathBtn: 'Créer mon parcours',
      startPathBtn: 'Commencer mon parcours',
      backAria: 'Étape précédente',
      prompts: {
        1: 'Salam ! Je suis Asad. Choisis la langue que tu parles et tout s’adaptera automatiquement.',
        2: 'Super ! Pourquoi apprenez-vous le darija ?',
        3: 'Quel est votre niveau en darija aujourd’hui ? Le parcours s’adaptera en direct.',
        4: 'Quel est votre objectif quotidien d’apprentissage ?',
        5: 'Veux-tu recevoir des notifications pour te rappeler de pratiquer ?',
        6: 'Tbarkellah ! Ton parcours marocain jusqu’au niveau 500 est prêt.',
      },
      titles: {
        1: 'Je parle…',
        2: 'Pourquoi apprenez-vous le darija ?',
        3: 'Quel est votre niveau en darija ?',
        4: 'Quel est votre objectif quotidien d’apprentissage ?',
        5: 'Activer les rappels de pratique ?',
        6: 'Ton parcours darija est prêt',
      },
      notifSubtitle: (m) =>
        `Un petit rappel par jour t’aide à tenir ton objectif de ${m} minutes sans oublier.`,
      notifYesTitle: 'Oui, autoriser les notifications',
      notifYesSub: 'Un rappel doux pour pratiquer ta darija chaque jour',
      notifNoTitle: 'Non, refuser pour l’instant',
      notifNoSub: 'Je pratiquerai librement à mon rythme',
      notifFeedbackDenied: 'C’est noté : aucun rappel ne sera envoyé.',
      notifFeedbackGranted: 'Notifications activées ! Asad te rappellera de pratiquer.',
      notifFeedbackSaved: 'Préférence enregistrée dans ton profil.',
      summary: {
        language: 'Langue de l’application',
        goal: 'Priorité du parcours',
        startLevel: 'Niveau initial',
        dailyRhythm: 'Objectif quotidien',
        remindersOn: 'Rappels actifs',
        remindersOff: 'Sans rappel',
        adaptiveTitle: 'Progression automatique jusqu’au Niveau 500 :',
        adaptiveDesc:
          'Ton niveau avance automatiquement à chaque leçon terminée, des toutes premières bases jusqu’à la darija avancée, avec des révisions ciblées selon ton avancement.',
      },
      motivations: {
        connect: {
          label: 'Se connecter avec les gens',
          subtitle: 'Famille, amis, beaux-parents et discussions spontanées',
          unitTitle: 'Liens & Famille',
        },
        culture: {
          label: 'Explorer la culture marocaine',
          subtitle: 'Hospitalité, thé à la menthe, humour et expressions locales',
          unitTitle: 'Culture & Hospitalité',
        },
        travel: {
          label: 'Voyager au Maroc',
          subtitle: 'Souk, taxi, café, riad et orientation dans la médina',
          unitTitle: 'Voyage & Médina',
        },
        daily: {
          label: 'Pour la vie quotidienne',
          subtitle: 'Courses, météo, rendez-vous et échanges de tous les jours',
          unitTitle: 'Vie quotidienne',
        },
      },
      levels: {
        zero: { label: 'Je commence de zéro', subtitle: 'Premiers mots et salutations simples' },
        some_words: { label: 'Je connais quelques mots', subtitle: 'Construire mes premières phrases' },
        simple_conv: { label: 'Je peux tenir une conversation simple', subtitle: 'Gagner en fluidité au quotidien' },
        confident: { label: 'Je parle avec assurance', subtitle: 'Proverbes, nuances et darija complexe' },
      },
      goals: {
        5: { label: '5 minutes / jour', rhythm: 'Tranquille' },
        10: { label: '10 minutes / jour', rhythm: 'Régulier' },
        15: { label: '15 minutes / jour', rhythm: 'Sérieux' },
        20: { label: '20 minutes / jour', rhythm: 'Intensif' },
      },
    },
    tiers: {
      1: { name: 'Palier 1 · Découverte (Niv. 1–100)', shortName: 'Découverte', description: 'Bases, famille, cuisine, voyage et premiers proverbes' },
      2: { name: 'Palier 2 · Mécanique (Niv. 101–200)', shortName: 'Mécanique', description: 'Négation, temps verbaux, pronoms, diminutifs et connecteurs' },
      3: { name: 'Palier 3 · Vie & Codes (Niv. 201–300)', shortName: 'Vie & Codes', description: 'Bénédictions, souk, immobilier, travail, mariage et santé' },
      4: { name: 'Palier 4 · Subtilités (Niv. 301–400)', shortName: 'Subtilités', description: 'Particules, verbes-suisses, humour, rue moderne et code-switching' },
      5: { name: 'Palier 5 · Maître 500 (Niv. 401–500)', shortName: 'Maître 500', description: 'Dialectes régionaux, débat, poésie et grands proverbes' },
    },
    path: {
      unitPrefix: 'Unité',
      levelLabel: 'Niv.',
      finalBadge: 'Niveau 500 · Maître',
      startLabel: 'Commencer',
      jumpHere: 'Tester ce palier',
      dailyGoalTitle: 'Objectif du jour',
      adaptiveCardTitle: 'Progression automatique',
      adaptiveCardDesc:
        'Ton niveau progresse automatiquement au fil des leçons terminées, sans jamais redescendre.',
      pointsLabel: 'points',
      accuracyLabel: 'Précision',
      readyToStart: 'Prêt à démarrer',
      remindersTitle: 'Rappels quotidiens',
      remindersOn: 'Autorisés',
      remindersOff: 'Désactivés',
      turnOff: 'Couper',
      turnOn: 'Activer',
      changeProfile: 'Modifier mon profil',
      adaptiveUpTitle: (t) => `Niveau augmenté · ${t}`,
      adaptiveUpMessage: (t) =>
        `Tbarkellah ! Tes réponses sont solides : on monte vers « ${t} » pour te faire progresser.`,
      adaptiveDownTitle: (t) => `Niveau ajusté · ${t}`,
      adaptiveDownMessage: (t) =>
        `Pas de souci ! Comme tu t’es trompé sur plusieurs réponses, on baisse légèrement vers « ${t} » pour bien consolider.`,
      adaptiveConsolidateTitle: 'Rythme adouci · Consolidation',
      adaptiveConsolidateMessage:
        'On ralentit un peu le rythme avec des indices visibles pour t’aider à mémoriser sereinement.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Exercice ${c} / ${t}`,
      levelShort: (tier) => `Palier ${tier}/5`,
      choiceTitle: 'Que signifie cette phrase en darija ?',
      buildTitle: 'Mets les mots dans le bon ordre en darija',
      dialogueTitle: 'Choisis la réponse la plus naturelle en darija',
      matchTitle: 'Relie chaque définition à son mot en darija',
      matchSubtitle: 'Clique à gauche sur la définition, puis à droite sur le mot en darija correspondant.',
      speakTitle: 'Prononce cette phrase en darija au micro',
      speakSubtitle: 'Écoute Asad puis touche le micro et répète à voix haute.',
      speakHintTap: 'Touche le micro pour parler',
      speakListening: 'Asad t’écoute… parle clairement puis touche pour arrêter',
      speakHeard: 'Entendu :',
      speakRetry: 'Essaie encore une fois plus clairement, tu y es presque !',
      speakSuccess: 'Super prononciation ! Asad t’a bien compris.',
      speakSkipBtn: 'Je ne peux pas parler maintenant',
      speakListenModel: 'Écouter Asad',
      speakSlowModel: 'Lent',
      showArabic: 'Voir arabe',
      hideArabic: 'Masquer arabe',
      listenPronunciation: 'Écouter la prononciation',
      buildPlaceholder: 'Touche les mots ci-dessous dans le bon ordre…',
      asadHintPrefix: 'Indice d’Asad :',
      checkBtn: 'Vérifier',
      continueBtn: 'Continuer',
      summaryBtn: 'Voir mon bilan',
      correctTitle: 'Bravo ! Bssa7a !',
      wrongPrefix: 'Bonne réponse :',
      finishGreat: 'Tbarkellah 3lik !',
      finishGood: 'Bien joué, on continue !',
      lessonDoneSub: (title) => `Session « ${title} » terminée`,
      statAccuracy: 'Précision',
      statTime: 'Temps',
      statPoints: 'Points',
      currentLevelPrefix: 'Niveau actuel :',
      steadyMessage: 'Ton niveau progresse automatiquement vers la prochaine étape du parcours.',
      backToPath: 'Retourner au parcours',
      leftColHeader: 'Définition',
      rightColHeader: 'Darija',
      pairsProgress: (d, t) => `${d} / ${t} paires trouvées`,
    },
    training: {
      title: 'Centre d’entraînement',
      subtitle: 'Varie les exercices pour parler, comprendre, associer et mémoriser la darija.',
      modes: {
        mix: {
          title: 'Mix adaptatif complet',
          desc: 'Combine écoute, puzzle, micro, dialogues et construction selon ton niveau.',
          cta: 'Lancer le mix',
        },
        match: {
          title: 'Puzzle d’association',
          desc: 'Coche la définition à gauche et son équivalent en darija à droite.',
          cta: 'Jouer au puzzle',
        },
        speak: {
          title: 'Entraînement au micro',
          desc: 'Parle à voix haute en darija et débloque tes réflexes oraux avec Asad.',
          cta: 'Parler au micro',
        },
        build: {
          title: 'Construire des phrases',
          desc: 'Remets les mots marocains dans le bon ordre pour maîtriser la structure.',
          cta: 'Construire',
        },
        choice: {
          title: 'Compréhension rapide',
          desc: 'Écoute des expressions marocaines et trouve leur sens exact.',
          cta: 'S’entraîner',
        },
        situation: {
          title: 'Situation réelle · 4 questions',
          desc: 'Écoute une vraie conversation du quotidien et réponds à 4 questions.',
          cta: 'Ouvrir les situations',
        },
      },
    },
    words: {
      title: 'Apprends de nouveaux mots',
      subtitle: 'Enrichis ton vocabulaire darija avec audio, exemples réels et suivi de maîtrise.',
      allCategories: 'Tous',
      masteredCount: (d, t) => `${d} / ${t} mots maîtrisés`,
      listenBtn: 'Écouter',
      slowBtn: 'Lent',
      exampleLabel: 'Dans une phrase :',
      markKnown: 'Marquer comme appris',
      markedKnown: 'Appris',
      practiceWeakBtn: 'Réviser en puzzle',
      categories: {
        essentials: 'Essentiels',
        travel: 'Voyage',
        family: 'Famille',
        daily: 'Quotidien',
        level100: 'Maîtrise 500',
      },
    },
    situations: {
      title: 'Situations du quotidien',
      subtitle: 'Plonge dans une conversation marocaine puis réponds à 4 questions de compréhension.',
      playFull: 'Écouter la conversation',
      stopAudio: 'Arrêter',
      slowToggle: 'Vitesse lente',
      showScript: 'Voir le texte',
      hideScript: 'Masquer le texte',
      startQuestionsBtn: 'Répondre aux 4 questions',
      questionProgress: (c, t) => `Question ${c} / ${t}`,
      sessionCompleteTitle: 'Situation terminée !',
      scoreLabel: (s, t) => `Tu as réussi ${s} question(s) sur ${t}`,
      chooseAnother: 'Choisir une autre situation',
      replaySituation: 'Réécouter cette scène',
      questionsCountTag: '4 questions',
    },
    premium: {
      title: 'Discussion avec Asad',
      subtitle: 'Échange privilégié en darija réservé aux abonnés Darivox Pro.',
      lockedTitle: 'Espace réservé aux abonnés',
      lockedDesc:
        'Discute directement avec Asad pendant 5 échanges en darija adaptés à ton niveau avant la pause thé à la menthe.',
      perk1: '5 échanges libres en darija par écrit ou au micro',
      perk2: 'Réponses naturelles adaptées de Niveau 1 à Niveau 500',
      perk3: 'Audio marocain et traduction instantanée dans ta langue',
      unlockDemoBtn: 'Activer l’accès abonné (Démo)',
      subscriberLabel: 'Abonné actif',
      messagesCounter: (u, m) => `Échange ${u} / ${m}`,
      placeholder: 'Écris ou parle en darija (ou dans ta langue)…',
      sendBtn: 'Envoyer',
      micBtnAria: 'Parler au micro',
      showTranslation: 'Traduction',
      hideTranslation: 'Masquer',
      teaClosedTitle: 'Fin de l’échange avec Asad',
      teaClosedSubtitle: 'C’est l’heure de boire un thé au ne3na3, bslama 3lik !',
      teaClosingLine: "C'est l'heure de boire un thé au ne3na3, bslama 3lik !",
      newSessionBtn: 'Refaire une session de 5 messages',
      lockAgainBtn: 'Verrouiller la démo',
      quickRepliesLabel: 'Idées pour répondre :',
    },
  },

  en: {
    nav: {
      path: 'Path',
      training: 'Practice',
      words: 'New words',
      situations: 'Situations',
      culture: 'Culture',
      premium: 'Asad Pro',
      profile: 'Profile',
    },
    onboarding: {
      readyLabel: 'Ready',
      continueBtn: 'Continue',
      createPathBtn: 'Build my path',
      startPathBtn: 'Start learning',
      backAria: 'Previous step',
      prompts: {
        1: 'Salam! I am Asad. Pick the language you speak and the whole app switches instantly.',
        2: 'Great! Why are you learning Moroccan Darija?',
        3: 'What is your current level in Darija? Your path adapts live.',
        4: 'What is your daily learning goal?',
        5: 'Would you like practice reminder notifications?',
        6: 'Tbarkellah! Your custom Moroccan path up to Level 500 is ready.',
      },
      titles: {
        1: 'I speak…',
        2: 'Why are you learning Darija?',
        3: 'What is your Darija level?',
        4: 'What is your daily learning goal?',
        5: 'Enable practice reminders?',
        6: 'Your Darija path is ready',
      },
      notifSubtitle: (m) => `A gentle daily reminder helps you hit your ${m}-minute goal effortlessly.`,
      notifYesTitle: 'Yes, allow notifications',
      notifYesSub: 'A friendly daily nudge to practice Darija',
      notifNoTitle: 'No, decline for now',
      notifNoSub: 'I will practice at my own pace',
      notifFeedbackDenied: 'Got it — no reminders will be sent.',
      notifFeedbackGranted: 'Notifications enabled! Asad will remind you to practice.',
      notifFeedbackSaved: 'Preference saved to your profile.',
      summary: {
        language: 'App language',
        goal: 'Main focus',
        startLevel: 'Starting level',
        dailyRhythm: 'Daily target',
        remindersOn: 'Reminders on',
        remindersOff: 'No reminders',
        adaptiveTitle: 'Automatic progression up to Level 500:',
        adaptiveDesc:
          'Your level advances automatically as you complete each lesson, from first words to advanced Darija, with tailored reviews matching your progress.',
      },
      motivations: {
        connect: {
          label: 'Connect with people',
          subtitle: 'Family, friends, in-laws and warm spontaneous chats',
          unitTitle: 'People & Family',
        },
        culture: {
          label: 'Explore Moroccan culture',
          subtitle: 'Hospitality, mint tea, humor and authentic local idioms',
          unitTitle: 'Culture & Hospitality',
        },
        travel: {
          label: 'Travel to Morocco',
          subtitle: 'Souk, taxi, café, riad and navigating the medina',
          unitTitle: 'Travel & Medina',
        },
        daily: {
          label: 'For everyday life',
          subtitle: 'Errands, weather, plans and daily conversations',
          unitTitle: 'Everyday Life',
        },
      },
      levels: {
        zero: { label: 'Starting from zero', subtitle: 'First words and essential greetings' },
        some_words: { label: 'I know a few words', subtitle: 'Ready to form short sentences' },
        simple_conv: { label: 'I can hold a simple conversation', subtitle: 'Build natural everyday fluency' },
        confident: { label: 'I speak with confidence', subtitle: 'Proverbs, nuances and complex Darija' },
      },
      goals: {
        5: { label: '5 minutes / day', rhythm: 'Casual' },
        10: { label: '10 minutes / day', rhythm: 'Regular' },
        15: { label: '15 minutes / day', rhythm: 'Serious' },
        20: { label: '20 minutes / day', rhythm: 'Intense' },
      },
    },
    tiers: {
      1: { name: 'Tier 1 · Discovery (Lv. 1–100)', shortName: 'Discovery', description: 'Foundations, family, food, travel & first proverbs' },
      2: { name: 'Tier 2 · Mechanics (Lv. 101–200)', shortName: 'Mechanics', description: 'Negation, tenses, attached pronouns, diminutives & connectors' },
      3: { name: 'Tier 3 · Real Life (Lv. 201–300)', shortName: 'Real Life', description: 'Blessings, souk, renting, business, weddings & health' },
      4: { name: 'Tier 4 · Nuance (Lv. 301–400)', shortName: 'Nuance', description: 'Particles, power verbs, humor, urban slang & code-switching' },
      5: { name: 'Tier 5 · Master 500 (Lv. 401–500)', shortName: 'Master 500', description: 'Regional dialects, debate, storytelling & grand proverbs' },
    },
    path: {
      unitPrefix: 'Unit',
      levelLabel: 'Lv.',
      finalBadge: 'Level 500 · Master',
      startLabel: 'Start',
      jumpHere: 'Test this tier',
      dailyGoalTitle: 'Daily goal',
      adaptiveCardTitle: 'Automatic progression',
      adaptiveCardDesc:
        'Your level moves forward automatically as you complete lessons—never stepping backward.',
      pointsLabel: 'pts',
      accuracyLabel: 'Accuracy',
      readyToStart: 'Ready to start',
      remindersTitle: 'Daily reminders',
      remindersOn: 'Allowed',
      remindersOff: 'Off',
      turnOff: 'Turn off',
      turnOn: 'Turn on',
      changeProfile: 'Edit profile',
      adaptiveUpTitle: (t) => `Level increased · ${t}`,
      adaptiveUpMessage: (t) => `Tbarkellah! Your answers are strong — moving up to "${t}"!`,
      adaptiveDownTitle: (t) => `Level adjusted · ${t}`,
      adaptiveDownMessage: (t) =>
        `No worries! Since you missed a few answers, we stepped down slightly to "${t}" to strengthen your basics.`,
      adaptiveConsolidateTitle: 'Gentle pace · Consolidation',
      adaptiveConsolidateMessage: 'We slowed down with extra hints so you can build confidence calmly.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Exercise ${c} / ${t}`,
      levelShort: (tier) => `Tier ${tier}/5`,
      choiceTitle: 'What does this Darija phrase mean?',
      buildTitle: 'Put the Darija words in the right order',
      dialogueTitle: 'Choose the most natural Darija reply',
      matchTitle: 'Match each definition with its Darija word',
      matchSubtitle: 'Tap a definition on the left, then its matching Darija word on the right.',
      speakTitle: 'Say this Darija phrase into the microphone',
      speakSubtitle: 'Listen to Asad, then tap the mic and repeat aloud.',
      speakHintTap: 'Tap the mic to speak',
      speakListening: 'Asad is listening… speak clearly then tap to stop',
      speakHeard: 'Heard:',
      speakRetry: 'Try once more clearly — you are almost there!',
      speakSuccess: 'Great pronunciation! Asad understood you clearly.',
      speakSkipBtn: 'I cannot speak right now',
      speakListenModel: 'Listen to Asad',
      speakSlowModel: 'Slow',
      showArabic: 'Show Arabic',
      hideArabic: 'Hide Arabic',
      listenPronunciation: 'Listen to pronunciation',
      buildPlaceholder: 'Tap the words below in the right order…',
      asadHintPrefix: 'Asad tip:',
      checkBtn: 'Check',
      continueBtn: 'Continue',
      summaryBtn: 'See summary',
      correctTitle: 'Awesome! Bssa7a!',
      wrongPrefix: 'Correct answer:',
      finishGreat: 'Tbarkellah 3lik!',
      finishGood: 'Nice effort, keep going!',
      lessonDoneSub: (title) => `Session "${title}" completed`,
      statAccuracy: 'Accuracy',
      statTime: 'Time',
      statPoints: 'Points',
      currentLevelPrefix: 'Current level:',
      steadyMessage: 'Your level automatically advances to the next step of your path.',
      backToPath: 'Back to path',
      leftColHeader: 'Definition',
      rightColHeader: 'Darija',
      pairsProgress: (d, t) => `${d} / ${t} pairs matched`,
    },
    training: {
      title: 'Practice Hub',
      subtitle: 'Mix up your drills to speak, listen, match and master Moroccan Darija.',
      modes: {
        mix: { title: 'Full Adaptive Mix', desc: 'Combines listening, puzzle, mic speaking, dialogue and word order.', cta: 'Start mix' },
        match: { title: 'Matching Puzzle', desc: 'Tap the definition on the left and its Darija match on the right.', cta: 'Play puzzle' },
        speak: { title: 'Microphone Speaking', desc: 'Speak Darija out loud and build real oral reflexes with Asad.', cta: 'Speak now' },
        build: { title: 'Sentence Builder', desc: 'Arrange Darija word tiles to master natural sentence flow.', cta: 'Build phrases' },
        choice: { title: 'Quick Listening', desc: 'Hear Moroccan expressions and pick the exact meaning.', cta: 'Practice' },
        situation: { title: 'Real Situation · 4 Questions', desc: 'Listen to an everyday Moroccan conversation and answer 4 questions.', cta: 'Open situations' },
      },
    },
    words: {
      title: 'Learn new words',
      subtitle: 'Grow your Darija vocabulary with audio, real sentences and mastery tracking.',
      allCategories: 'All',
      masteredCount: (d, t) => `${d} / ${t} words mastered`,
      listenBtn: 'Listen',
      slowBtn: 'Slow',
      exampleLabel: 'In a sentence:',
      markKnown: 'Mark as learned',
      markedKnown: 'Learned',
      practiceWeakBtn: 'Review in puzzle',
      categories: {
        essentials: 'Essentials',
        travel: 'Travel',
        family: 'Family',
        daily: 'Daily',
        level100: 'Mastery 500',
      },
    },
    situations: {
      title: 'Everyday situations',
      subtitle: 'Listen to a real Moroccan conversation, then answer 4 comprehension questions.',
      playFull: 'Play conversation',
      stopAudio: 'Stop',
      slowToggle: 'Slow speed',
      showScript: 'Show script',
      hideScript: 'Hide script',
      startQuestionsBtn: 'Answer the 4 questions',
      questionProgress: (c, t) => `Question ${c} / ${t}`,
      sessionCompleteTitle: 'Situation completed!',
      scoreLabel: (s, t) => `You got ${s} out of ${t} questions right`,
      chooseAnother: 'Pick another situation',
      replaySituation: 'Replay this scene',
      questionsCountTag: '4 questions',
    },
    premium: {
      title: 'Chat with Asad',
      subtitle: 'Exclusive Darija conversation reserved for Darivox Pro subscribers.',
      lockedTitle: 'Subscribers only',
      lockedDesc:
        'Have a real 5-message exchange with Asad adapted to your level before mint tea time.',
      perk1: '5 back-and-forth Darija messages by text or microphone',
      perk2: 'Natural replies adapted from Level 1 up to Level 500',
      perk3: 'Moroccan audio playback and instant translation in your language',
      unlockDemoBtn: 'Activate subscriber access (Demo)',
      subscriberLabel: 'Active subscriber',
      messagesCounter: (u, m) => `Message ${u} / ${m}`,
      placeholder: 'Write or speak in Darija (or English)…',
      sendBtn: 'Send',
      micBtnAria: 'Speak into microphone',
      showTranslation: 'Translation',
      hideTranslation: 'Hide',
      teaClosedTitle: 'Chat ended with Asad',
      teaClosedSubtitle: "Time to drink a ne3na3 mint tea — bslama 3lik!",
      teaClosingLine: "It's time to drink a ne3na3 mint tea, bslama 3lik!",
      newSessionBtn: 'Start a new 5-message chat',
      lockAgainBtn: 'Lock demo',
      quickRepliesLabel: 'Reply ideas:',
    },
  },

  es: {
    nav: {
      path: 'Camino',
      training: 'Práctica',
      words: 'Palabras',
      situations: 'Situaciones',
      culture: 'Cultura',
      premium: 'Asad Pro',
      profile: 'Perfil',
    },
    onboarding: {
      readyLabel: 'Listo',
      continueBtn: 'Continuar',
      createPathBtn: 'Crear mi camino',
      startPathBtn: 'Empezar ahora',
      backAria: 'Paso anterior',
      prompts: {
        1: '¡Salam! Soy Asad. Elige el idioma que hablas y toda la app cambiará al instante.',
        2: '¡Genial! ¿Por qué aprendes dariya marroquí?',
        3: '¿Cuál es tu nivel de dariya hoy? Adaptaremos cada ejercicio.',
        4: '¿Cuál es tu objetivo diario de aprendizaje?',
        5: '¿Quieres recibir notificaciones para recordarte practicar?',
        6: '¡Tbarkellah! Tu recorrido personalizado hasta el nivel 500 está listo.',
      },
      titles: {
        1: 'Hablo…',
        2: '¿Por qué aprendes dariya?',
        3: '¿Cuál es tu nivel de dariya?',
        4: '¿Cuál es tu objetivo diario?',
        5: '¿Activar recordatorios diarios?',
        6: 'Tu camino de dariya está listo',
      },
      notifSubtitle: (m) => `Un pequeño recordatorio diario te ayuda a cumplir tus ${m} minutos.`,
      notifYesTitle: 'Sí, permitir notificaciones',
      notifYesSub: 'Un aviso amable cada día para practicar dariya',
      notifNoTitle: 'No, rechazar por ahora',
      notifNoSub: 'Practicaré a mi propio ritmo',
      notifFeedbackDenied: 'Entendido: no enviaremos recordatorios.',
      notifFeedbackGranted: '¡Notificaciones activadas! Asad te avisará.',
      notifFeedbackSaved: 'Preferencia guardada en tu perfil.',
      summary: {
        language: 'Idioma elegido',
        goal: 'Enfoque principal',
        startLevel: 'Nivel inicial',
        dailyRhythm: 'Objetivo diario',
        remindersOn: 'Recordatorios activos',
        remindersOff: 'Sin recordatorios',
        adaptiveTitle: 'Progreso automático hasta el Nivel 500:',
        adaptiveDesc:
          'Tu nivel avanza automáticamente con cada lección completada, desde las bases hasta el dariya avanzado, con repasos según tu avance.',
      },
      motivations: {
        connect: { label: 'Conectar con la gente', subtitle: 'Familia, amigos y charlas cercanas', unitTitle: 'Gente y Familia' },
        culture: { label: 'Explorar la cultura marroquí', subtitle: 'Hospitalidad, té con menta y humor local', unitTitle: 'Cultura y Hospitalidad' },
        travel: { label: 'Viajar a Marruecos', subtitle: 'Zoco, taxi, café, riad y medina', unitTitle: 'Viaje y Medina' },
        daily: { label: 'Para la vida diaria', subtitle: 'Compras, planes y conversaciones cotidianas', unitTitle: 'Vida diaria' },
      },
      levels: {
        zero: { label: 'Empiezo de cero', subtitle: 'Primeras palabras y saludos esenciales' },
        some_words: { label: 'Conozco algunas palabras', subtitle: 'Listo para formar frases cortas' },
        simple_conv: { label: 'Puedo mantener una charla simple', subtitle: 'Ganar fluidez en el día a día' },
        confident: { label: 'Hablo con seguridad', subtitle: 'Refranes, matices y dariya complejo' },
      },
      goals: {
        5: { label: '5 minutos / día', rhythm: 'Relajado' },
        10: { label: '10 minutos / día', rhythm: 'Regular' },
        15: { label: '15 minutos / día', rhythm: 'Constante' },
        20: { label: '20 minutos / día', rhythm: 'Intensivo' },
      },
    },
    tiers: {
      1: { name: 'Nivel 1 · Descubrimiento (Nv. 1–100)', shortName: 'Descubrimiento', description: 'Bases, familia, cocina, viaje y primeros refranes' },
      2: { name: 'Nivel 2 · Mecánica (Nv. 101–200)', shortName: 'Mecánica', description: 'Negación, verbos, pronombres, diminutivos y conectores' },
      3: { name: 'Nivel 3 · Vida real (Nv. 201–300)', shortName: 'Vida real', description: 'Bendiciones, zoco, alquiler, trabajo, bodas y salud' },
      4: { name: 'Nivel 4 · Matices (Nv. 301–400)', shortName: 'Matices', description: 'Partículas, verbos clave, humor, calle y mezcla' },
      5: { name: 'Nivel 5 · Maestro 500 (Nv. 401–500)', shortName: 'Maestro 500', description: 'Dialectos regionales, debate, relatos y grandes refranes' },
    },
    path: {
      unitPrefix: 'Unidad',
      levelLabel: 'Nv.',
      finalBadge: 'Nivel 500 · Maestro',
      startLabel: 'Empezar',
      jumpHere: 'Probar nivel',
      dailyGoalTitle: 'Objetivo de hoy',
      adaptiveCardTitle: 'Progreso automático',
      adaptiveCardDesc:
        'Tu nivel avanza automáticamente al completar cada lección, sin retroceder.',
      pointsLabel: 'pts',
      accuracyLabel: 'Precisión',
      readyToStart: 'Listo para empezar',
      remindersTitle: 'Recordatorios',
      remindersOn: 'Activos',
      remindersOff: 'Desactivados',
      turnOff: 'Desactivar',
      turnOn: 'Activar',
      changeProfile: 'Editar perfil',
      adaptiveUpTitle: (t) => `Nivel aumentado · ${t}`,
      adaptiveUpMessage: (t) => `¡Tbarkellah! Vas genial: subimos hacia «${t}».`,
      adaptiveDownTitle: (t) => `Nivel ajustado · ${t}`,
      adaptiveDownMessage: (t) =>
        `No pasa nada: tras varios errores bajamos un poco a «${t}» para reforzar tus bases.`,
      adaptiveConsolidateTitle: 'Ritmo suave · Consolidación',
      adaptiveConsolidateMessage: 'Bajamos un poco el ritmo con pistas extra para afianzar sin presión.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Ejercicio ${c} / ${t}`,
      levelShort: (tier) => `Nivel ${tier}/5`,
      choiceTitle: '¿Qué significa esta frase en dariya?',
      buildTitle: 'Ordena las palabras en dariya',
      dialogueTitle: 'Elige la respuesta más natural en dariya',
      matchTitle: 'Une cada definición con su palabra en dariya',
      matchSubtitle: 'Toca la definición a la izquierda y luego su pareja en dariya a la derecha.',
      speakTitle: 'Pronuncia esta frase en dariya al micrófono',
      speakSubtitle: 'Escucha a Asad, toca el micrófono y repite en voz alta.',
      speakHintTap: 'Toca el micrófono para hablar',
      speakListening: 'Asad te escucha… habla claro y toca para detener',
      speakHeard: 'Escuchado:',
      speakRetry: 'Inténtalo una vez más con claridad, ¡ya casi lo tienes!',
      speakSuccess: '¡Excelente pronunciación! Asad te entendió perfectamente.',
      speakSkipBtn: 'No puedo hablar ahora',
      speakListenModel: 'Escuchar a Asad',
      speakSlowModel: 'Lento',
      showArabic: 'Ver árabe',
      hideArabic: 'Ocultar árabe',
      listenPronunciation: 'Escuchar pronunciación',
      buildPlaceholder: 'Toca las palabras de abajo en orden…',
      asadHintPrefix: 'Pista de Asad:',
      checkBtn: 'Comprobar',
      continueBtn: 'Continuar',
      summaryBtn: 'Ver resumen',
      correctTitle: '¡Bravo! ¡Bssa7a!',
      wrongPrefix: 'Respuesta correcta:',
      finishGreat: '¡Tbarkellah 3lik!',
      finishGood: '¡Buen trabajo, seguimos!',
      lessonDoneSub: (title) => `Sesión «${title}» completada`,
      statAccuracy: 'Precisión',
      statTime: 'Tiempo',
      statPoints: 'Puntos',
      currentLevelPrefix: 'Nivel actual:',
      steadyMessage: 'Tu nivel avanza automáticamente hacia la siguiente etapa.',
      backToPath: 'Volver al camino',
      leftColHeader: 'Definición',
      rightColHeader: 'Dariya',
      pairsProgress: (d, t) => `${d} / ${t} parejas unidas`,
    },
    training: {
      title: 'Centro de práctica',
      subtitle: 'Varía los modos para hablar, escuchar, unir parejas y dominar el dariya.',
      modes: {
        mix: { title: 'Mix adaptativo completo', desc: 'Combina escucha, puzzle, micrófono, diálogos y orden de palabras.', cta: 'Empezar mix' },
        match: { title: 'Puzzle de parejas', desc: 'Une la definición a la izquierda con su palabra en dariya a la derecha.', cta: 'Jugar puzzle' },
        speak: { title: 'Práctica con micrófono', desc: 'Habla en voz alta en dariya y gana soltura oral con Asad.', cta: 'Hablar ahora' },
        build: { title: 'Construir frases', desc: 'Ordena palabras en dariya para dominar la estructura.', cta: 'Construir' },
        choice: { title: 'Comprensión rápida', desc: 'Escucha expresiones marroquíes y elige su significado exacto.', cta: 'Practicar' },
        situation: { title: 'Situación real · 4 preguntas', desc: 'Escucha una conversación cotidiana y responde a 4 preguntas.', cta: 'Ver situaciones' },
      },
    },
    words: {
      title: 'Aprende nuevas palabras',
      subtitle: 'Amplía tu vocabulario dariya con audio, frases reales y progreso.',
      allCategories: 'Todas',
      masteredCount: (d, t) => `${d} / ${t} palabras dominadas`,
      listenBtn: 'Escuchar',
      slowBtn: 'Lento',
      exampleLabel: 'En una frase:',
      markKnown: 'Marcar como aprendida',
      markedKnown: 'Aprendida',
      practiceWeakBtn: 'Repasar en puzzle',
      categories: {
        essentials: 'Esenciales',
        travel: 'Viaje',
        family: 'Familia',
        daily: 'Diario',
        level100: 'Maestría 500',
      },
    },
    situations: {
      title: 'Situaciones cotidianas',
      subtitle: 'Escucha una conversación marroquí real y responde a 4 preguntas.',
      playFull: 'Escuchar conversación',
      stopAudio: 'Detener',
      slowToggle: 'Modo lento',
      showScript: 'Ver texto',
      hideScript: 'Ocultar texto',
      startQuestionsBtn: 'Responder las 4 preguntas',
      questionProgress: (c, t) => `Pregunta ${c} / ${t}`,
      sessionCompleteTitle: '¡Situación completada!',
      scoreLabel: (s, t) => `Has acertado ${s} de ${t} preguntas`,
      chooseAnother: 'Elegir otra situación',
      replaySituation: 'Volver a escuchar',
      questionsCountTag: '4 preguntas',
    },
    premium: {
      title: 'Charla con Asad',
      subtitle: 'Intercambio exclusivo en dariya solo para suscriptores Darivox Pro.',
      lockedTitle: 'Solo para suscriptores',
      lockedDesc:
        'Conversa con Asad durante 5 mensajes adaptados a tu nivel antes de la pausa de té con menta.',
      perk1: '5 mensajes en dariya por texto o micrófono',
      perk2: 'Respuestas naturales del Nivel 1 al Nivel 500',
      perk3: 'Audio marroquí y traducción instantánea en español',
      unlockDemoBtn: 'Activar acceso suscriptor (Demo)',
      subscriberLabel: 'Suscriptor activo',
      messagesCounter: (u, m) => `Mensaje ${u} / ${m}`,
      placeholder: 'Escribe o habla en dariya (o español)…',
      sendBtn: 'Enviar',
      micBtnAria: 'Hablar al micrófono',
      showTranslation: 'Traducción',
      hideTranslation: 'Ocultar',
      teaClosedTitle: 'Fin de la charla con Asad',
      teaClosedSubtitle: 'Es hora de tomar un té con ne3na3, ¡bslama 3lik!',
      teaClosingLine: 'Es hora de tomar un té con ne3na3, ¡bslama 3lik!',
      newSessionBtn: 'Nueva sesión de 5 mensajes',
      lockAgainBtn: 'Bloquear demo',
      quickRepliesLabel: 'Ideas para responder:',
    },
  },

  it: {
    nav: {
      path: 'Percorso',
      training: 'Allenamento',
      words: 'Nuove parole',
      situations: 'Situazioni',
      culture: 'Cultura',
      premium: 'Asad Pro',
      profile: 'Profilo',
    },
    onboarding: {
      readyLabel: 'Pronto',
      continueBtn: 'Continua',
      createPathBtn: 'Crea il mio percorso',
      startPathBtn: 'Inizia il percorso',
      backAria: 'Passo precedente',
      prompts: {
        1: 'Salam! Sono Asad. Scegli la lingua che parli e tutta l’app si adatterà subito.',
        2: 'Fantastico! Perché vuoi imparare il darija marocchino?',
        3: 'Qual è il tuo livello di darija oggi? Il percorso si adatta in diretta.',
        4: 'Qual è il tuo obiettivo quotidiano di studio?',
        5: 'Vuoi ricevere notifiche per ricordarti di fare pratica?',
        6: 'Tbarkellah! Il tuo percorso personalizzato fino al livello 500 è pronto.',
      },
      titles: {
        1: 'Parlo…',
        2: 'Perché impari il darija?',
        3: 'Qual è il tuo livello di darija?',
        4: 'Qual è il tuo obiettivo quotidiano?',
        5: 'Attivare i promemoria?',
        6: 'Il tuo percorso darija è pronto',
      },
      notifSubtitle: (m) => `Un breve promemoria al giorno ti aiuta a completare i tuoi ${m} minuti.`,
      notifYesTitle: 'Sì, consenti le notifiche',
      notifYesSub: 'Un promemoria gentile per praticare ogni giorno',
      notifNoTitle: 'No, rifiuta per ora',
      notifNoSub: 'Farò pratica liberamente al mio ritmo',
      notifFeedbackDenied: 'Perfetto: non invieremo alcun promemoria.',
      notifFeedbackGranted: 'Notifiche attivate! Asad ti ricorderà di esercitarti.',
      notifFeedbackSaved: 'Preferenza salvata nel profilo.',
      summary: {
        language: 'Lingua dell’app',
        goal: 'Priorità principale',
        startLevel: 'Livello iniziale',
        dailyRhythm: 'Obiettivo quotidiano',
        remindersOn: 'Promemoria attivi',
        remindersOff: 'Senza promemoria',
        adaptiveTitle: 'Progressione automatica fino al Livello 500:',
        adaptiveDesc:
          'Il tuo livello avanza automaticamente a ogni lezione completata, dalle basi fino al darija avanzato, con ripassi su misura.',
      },
      motivations: {
        connect: { label: 'Connettersi con le persone', subtitle: 'Famiglia, amici e chiacchiere spontanee', unitTitle: 'Persone e Famiglia' },
        culture: { label: 'Esplorare la cultura marocchina', subtitle: 'Ospitalità, tè alla menta e modi di dire', unitTitle: 'Cultura e Ospitalità' },
        travel: { label: 'Viaggiare in Marocco', subtitle: 'Souk, taxi, bar, riad e medina', unitTitle: 'Viaggio e Medina' },
        daily: { label: 'Per la vita quotidiana', subtitle: 'Spesa, appuntamenti e scambi di ogni giorno', unitTitle: 'Vita quotidiana' },
      },
      levels: {
        zero: { label: 'Parto da zero', subtitle: 'Prime parole e saluti essenziali' },
        some_words: { label: 'Conosco qualche parola', subtitle: 'Pronto a formare brevi frasi' },
        simple_conv: { label: 'Riesco a fare una conversazione semplice', subtitle: 'Migliorare la fluidità quotidiana' },
        confident: { label: 'Parlo con sicurezza', subtitle: 'Proverbi, sfumature e darija complesso' },
      },
      goals: {
        5: { label: '5 minuti / giorno', rhythm: 'Leggero' },
        10: { label: '10 minuti / giorno', rhythm: 'Regolare' },
        15: { label: '15 minuti / giorno', rhythm: 'Costante' },
        20: { label: '20 minuti / giorno', rhythm: 'Intensivo' },
      },
    },
    tiers: {
      1: { name: 'Fascia 1 · Scoperta (Lv. 1–100)', shortName: 'Scoperta', description: 'Basi, famiglia, cucina, viaggi e primi proverbi' },
      2: { name: 'Fascia 2 · Meccanica (Lv. 101–200)', shortName: 'Meccanica', description: 'Negazione, tempi verbali, pronomi, diminutivi e connettori' },
      3: { name: 'Fascia 3 · Vita reale (Lv. 201–300)', shortName: 'Vita reale', description: 'Benedizioni, souk, casa, lavoro, nozze e salute' },
      4: { name: 'Fascia 4 · Sfumature (Lv. 301–400)', shortName: 'Sfumature', description: 'Particelle, verbi chiave, ironia, strada e prestiti' },
      5: { name: 'Fascia 5 · Maestro 500 (Lv. 401–500)', shortName: 'Maestro 500', description: 'Dialetti regionali, dibattito, racconti e grandi proverbi' },
    },
    path: {
      unitPrefix: 'Unità',
      levelLabel: 'Lv.',
      finalBadge: 'Livello 500 · Maestro',
      startLabel: 'Inizia',
      jumpHere: 'Prova livello',
      dailyGoalTitle: 'Obiettivo di oggi',
      adaptiveCardTitle: 'Progressione automatica',
      adaptiveCardDesc:
        'Il tuo livello avanza automaticamente completando le lezioni, senza mai tornare indietro.',
      pointsLabel: 'pt',
      accuracyLabel: 'Precisione',
      readyToStart: 'Pronto a iniziare',
      remindersTitle: 'Promemoria',
      remindersOn: 'Attivi',
      remindersOff: 'Disattivati',
      turnOff: 'Disattiva',
      turnOn: 'Attiva',
      changeProfile: 'Modifica profilo',
      adaptiveUpTitle: (t) => `Livello aumentato · ${t}`,
      adaptiveUpMessage: (t) => `Tbarkellah! Risposte solide: saliamo a «${t}»!`,
      adaptiveDownTitle: (t) => `Livello adattato · ${t}`,
      adaptiveDownMessage: (t) =>
        `Nessun problema! Dopo qualche errore scendiamo leggermente a «${t}» per consolidare le basi.`,
      adaptiveConsolidateTitle: 'Ritmo dolce · Consolidamento',
      adaptiveConsolidateMessage: 'Rallentiamo un po’ con suggerimenti utili per farti prendere sicurezza.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Esercizio ${c} / ${t}`,
      levelShort: (tier) => `Fascia ${tier}/5`,
      choiceTitle: 'Cosa significa questa frase in darija?',
      buildTitle: 'Metti in ordine le parole in darija',
      dialogueTitle: 'Scegli la risposta più naturale in darija',
      matchTitle: 'Abbina ogni definizione alla parola in darija',
      matchSubtitle: 'Tocca la definizione a sinistra e poi la parola in darija a destra.',
      speakTitle: 'Pronuncia questa frase in darija al microfono',
      speakSubtitle: 'Ascolta Asad, tocca il microfono e ripeti ad alta voce.',
      speakHintTap: 'Tocca il microfono per parlare',
      speakListening: 'Asad ti ascolta… parla chiaro e tocca per fermare',
      speakHeard: 'Ascoltato:',
      speakRetry: 'Riprova ancora una volta con chiarezza, ci sei quasi!',
      speakSuccess: 'Ottima pronuncia! Asad ti ha capito benissimo.',
      speakSkipBtn: 'Non posso parlare ora',
      speakListenModel: 'Ascolta Asad',
      speakSlowModel: 'Lento',
      showArabic: 'Mostra arabo',
      hideArabic: 'Nascondi arabo',
      listenPronunciation: 'Ascolta pronuncia',
      buildPlaceholder: 'Tocca le parole qui sotto nell’ordine giusto…',
      asadHintPrefix: 'Consiglio di Asad:',
      checkBtn: 'Verifica',
      continueBtn: 'Continua',
      summaryBtn: 'Vedi riepilogo',
      correctTitle: 'Bravo! Bssa7a!',
      wrongPrefix: 'Risposta corretta:',
      finishGreat: 'Tbarkellah 3lik!',
      finishGood: 'Bel lavoro, continuiamo!',
      lessonDoneSub: (title) => `Sessione «${title}» completata`,
      statAccuracy: 'Precisione',
      statTime: 'Tempo',
      statPoints: 'Punti',
      currentLevelPrefix: 'Livello attuale:',
      steadyMessage: 'Il tuo livello avanza automaticamente alla tappa successiva.',
      backToPath: 'Torna al percorso',
      leftColHeader: 'Definizione',
      rightColHeader: 'Darija',
      pairsProgress: (d, t) => `${d} / ${t} coppie abbinate`,
    },
    training: {
      title: 'Centro allenamento',
      subtitle: 'Alterna gli esercizi per parlare, ascoltare, abbinare e ricordare il darija.',
      modes: {
        mix: { title: 'Mix adattivo completo', desc: 'Combina ascolto, puzzle, microfono, dialoghi e frasi.', cta: 'Avvia mix' },
        match: { title: 'Puzzle di abbinamento', desc: 'Collega la definizione a sinistra con la parola in darija a destra.', cta: 'Gioca al puzzle' },
        speak: { title: 'Pratica al microfono', desc: 'Parla ad alta voce in darija con il supporto di Asad.', cta: 'Parla ora' },
        build: { title: 'Costruisci frasi', desc: 'Riordina le parole marocchine per padroneggiare la struttura.', cta: 'Costruisci' },
        choice: { title: 'Ascolto rapido', desc: 'Ascolta espressioni marocchine e scegli il significato esatto.', cta: 'Allenati' },
        situation: { title: 'Situazione reale · 4 domande', desc: 'Ascolta un dialogo quotidiano e rispondi a 4 domande.', cta: 'Apri situazioni' },
      },
    },
    words: {
      title: 'Impara nuove parole',
      subtitle: 'Arricchisci il tuo vocabolario darija con audio, esempi reali e progressi.',
      allCategories: 'Tutte',
      masteredCount: (d, t) => `${d} / ${t} parole imparate`,
      listenBtn: 'Ascolta',
      slowBtn: 'Lento',
      exampleLabel: 'In una frase:',
      markKnown: 'Segna come imparata',
      markedKnown: 'Imparata',
      practiceWeakBtn: 'Ripassa col puzzle',
      categories: {
        essentials: 'Essenziali',
        travel: 'Viaggio',
        family: 'Famiglia',
        daily: 'Quotidiano',
        level100: 'Padronanza 500',
      },
    },
    situations: {
      title: 'Situazioni quotidiane',
      subtitle: 'Ascolta una conversazione marocchina reale e rispondi a 4 domande.',
      playFull: 'Ascolta conversazione',
      stopAudio: 'Ferma',
      slowToggle: 'Lento',
      showScript: 'Mostra testo',
      hideScript: 'Nascondi testo',
      startQuestionsBtn: 'Rispondi alle 4 domande',
      questionProgress: (c, t) => `Domanda ${c} / ${t}`,
      sessionCompleteTitle: 'Situazione completata!',
      scoreLabel: (s, t) => `Hai risposto correttamente a ${s} domande su ${t}`,
      chooseAnother: 'Scegli un’altra situazione',
      replaySituation: 'Riascolta la scena',
      questionsCountTag: '4 domande',
    },
    premium: {
      title: 'Chat con Asad',
      subtitle: 'Conversazione esclusiva in darija riservata agli abbonati Darivox Pro.',
      lockedTitle: 'Solo per abbonati',
      lockedDesc:
        'Scambia 5 messaggi diretti in darija con Asad adatti al tuo livello prima della pausa tè alla menta.',
      perk1: '5 messaggi liberi in darija via testo o microfono',
      perk2: 'Risposte naturali adattate dal Livello 1 al Livello 500',
      perk3: 'Audio marocchino e traduzione istantanea in italiano',
      unlockDemoBtn: 'Attiva accesso abbonato (Demo)',
      subscriberLabel: 'Abbonato attivo',
      messagesCounter: (u, m) => `Messaggio ${u} / ${m}`,
      placeholder: 'Scrivi o parla in darija (o italiano)…',
      sendBtn: 'Invia',
      micBtnAria: 'Parla al microfono',
      showTranslation: 'Traduzione',
      hideTranslation: 'Nascondi',
      teaClosedTitle: 'Fine della chat con Asad',
      teaClosedSubtitle: 'È ora di bere un tè al ne3na3, bslama 3lik!',
      teaClosingLine: 'È ora di bere un tè al ne3na3, bslama 3lik!',
      newSessionBtn: 'Nuova sessione di 5 messaggi',
      lockAgainBtn: 'Blocca demo',
      quickRepliesLabel: 'Idee per rispondere:',
    },
  },

  de: {
    nav: {
      path: 'Lernpfad',
      training: 'Training',
      words: 'Neue Wörter',
      situations: 'Situationen',
      culture: 'Kultur',
      premium: 'Asad Pro',
      profile: 'Profil',
    },
    onboarding: {
      readyLabel: 'Bereit',
      continueBtn: 'Weiter',
      createPathBtn: 'Lernpfad erstellen',
      startPathBtn: 'Jetzt starten',
      backAria: 'Zurück',
      prompts: {
        1: 'Salam! Ich bin Asad. Wähle deine Sprache und die ganze App stellt sich sofort um.',
        2: 'Klasse! Warum lernst du marokkanisches Darija?',
        3: 'Wie ist dein aktuelles Darija-Niveau? Wir passen jede Übung live an.',
        4: 'Was ist dein tägliches Lernziel?',
        5: 'Möchtest du Erinnerungs-Benachrichtigungen zum Üben erhalten?',
        6: 'Tbarkellah! Dein persönlicher Lernpfad bis Level 500 ist bereit.',
      },
      titles: {
        1: 'Ich spreche…',
        2: 'Warum lernst du Darija?',
        3: 'Wie ist dein Darija-Niveau?',
        4: 'Was ist dein tägliches Lernziel?',
        5: 'Übungserinnerungen aktivieren?',
        6: 'Dein Darija-Lernpfad ist bereit',
      },
      notifSubtitle: (m) => `Eine kurze Erinnerung pro Tag hilft dir, deine ${m} Minuten mühelos zu schaffen.`,
      notifYesTitle: 'Ja, Benachrichtigungen erlauben',
      notifYesSub: 'Eine freundliche tägliche Erinnerung für dein Darija',
      notifNoTitle: 'Nein, vorerst ablehnen',
      notifNoSub: 'Ich übe in meinem eigenen Tempo',
      notifFeedbackDenied: 'Alles klar: Es werden keine Erinnerungen gesendet.',
      notifFeedbackGranted: 'Benachrichtigungen aktiviert! Asad erinnert dich gern.',
      notifFeedbackSaved: 'Einstellung im Profil gespeichert.',
      summary: {
        language: 'App-Sprache',
        goal: 'Hauptfokus',
        startLevel: 'Startniveau',
        dailyRhythm: 'Tagesziel',
        remindersOn: 'Erinnerungen aktiv',
        remindersOff: 'Ohne Erinnerung',
        adaptiveTitle: 'Automatischer Fortschritt bis Level 500:',
        adaptiveDesc:
          'Dein Niveau steigt automatisch mit jeder abgeschlossenen Lektion – von den ersten Wörtern bis zu fortgeschrittenem Darija.',
      },
      motivations: {
        connect: { label: 'Mit Menschen verbinden', subtitle: 'Familie, Freunde und echte Gespräche', unitTitle: 'Menschen & Familie' },
        culture: { label: 'Marokkanische Kultur entdecken', subtitle: 'Gastfreundschaft, Minztee und lokale Ausdrücke', unitTitle: 'Kultur & Gastfreundschaft' },
        travel: { label: 'Nach Marokko reisen', subtitle: 'Souk, Taxi, Café, Riad und Medina', unitTitle: 'Reisen & Medina' },
        daily: { label: 'Für den Alltag', subtitle: 'Einkaufen, Termine und tägliche Gespräche', unitTitle: 'Alltag' },
      },
      levels: {
        zero: { label: 'Ich fange bei null an', subtitle: 'Erste Wörter und wichtige Begrüßungen' },
        some_words: { label: 'Ich kenne ein paar Wörter', subtitle: 'Bereit für erste kurze Sätze' },
        simple_conv: { label: 'Ich kann einfache Gespräche führen', subtitle: 'Mehr Sicherheit im Alltag gewinnen' },
        confident: { label: 'Ich spreche sicher', subtitle: 'Sprichwörter, Nuancen und komplexes Darija' },
      },
      goals: {
        5: { label: '5 Minuten / Tag', rhythm: 'Entspannt' },
        10: { label: '10 Minuten / Tag', rhythm: 'Regelmäßig' },
        15: { label: '15 Minuten / Tag', rhythm: 'Engagiert' },
        20: { label: '20 Minuten / Tag', rhythm: 'Intensiv' },
      },
    },
    tiers: {
      1: { name: 'Stufe 1 · Einstieg (Lv. 1–100)', shortName: 'Einstieg', description: 'Grundlagen, Familie, Küche, Reise & erste Sprichwörter' },
      2: { name: 'Stufe 2 · Grammatik (Lv. 101–200)', shortName: 'Grammatik', description: 'Verneinung, Zeiten, Pronomen, Koseformen & Konnektoren' },
      3: { name: 'Stufe 3 · Alltag (Lv. 201–300)', shortName: 'Alltag', description: 'Segen, Souk, Wohnen, Beruf, Hochzeit & Gesundheit' },
      4: { name: 'Stufe 4 · Feinheiten (Lv. 301–400)', shortName: 'Feinheiten', description: 'Partikeln, Power-Verben, Humor, Jugend & Code-Switching' },
      5: { name: 'Stufe 5 · Meister 500 (Lv. 401–500)', shortName: 'Meister 500', description: 'Dialekte, Debatte, Erzählkunst & große Sprichwörter' },
    },
    path: {
      unitPrefix: 'Einheit',
      levelLabel: 'Lv.',
      finalBadge: 'Level 500 · Meister',
      startLabel: 'Starten',
      jumpHere: 'Stufe testen',
      dailyGoalTitle: 'Tagesziel',
      adaptiveCardTitle: 'Automatischer Fortschritt',
      adaptiveCardDesc:
        'Dein Niveau steigt automatisch mit jeder abgeschlossenen Lektion – ohne Rückstufung.',
      pointsLabel: 'Pkt',
      accuracyLabel: 'Genauigkeit',
      readyToStart: 'Bereit zum Start',
      remindersTitle: 'Tägliche Erinnerungen',
      remindersOn: 'Aktiviert',
      remindersOff: 'Aus',
      turnOff: 'Ausschalten',
      turnOn: 'Einschalten',
      changeProfile: 'Profil ändern',
      adaptiveUpTitle: (t) => `Niveau erhöht · ${t}`,
      adaptiveUpMessage: (t) => `Tbarkellah! Starke Antworten — wir steigen auf „${t}“ auf!`,
      adaptiveDownTitle: (t) => `Niveau angepasst · ${t}`,
      adaptiveDownMessage: (t) =>
        `Kein Problem! Nach einigen Fehlern gehen wir kurz auf „${t}“ zurück, um die Grundlagen zu festigen.`,
      adaptiveConsolidateTitle: 'Ruhigeres Tempo · Festigung',
      adaptiveConsolidateMessage: 'Wir machen es mit extra Tipps etwas leichter, damit du sicher weiterkommst.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Übung ${c} / ${t}`,
      levelShort: (tier) => `Stufe ${tier}/5`,
      choiceTitle: 'Was bedeutet dieser Satz auf Darija?',
      buildTitle: 'Bringe die Darija-Wörter in die richtige Reihenfolge',
      dialogueTitle: 'Wähle die natürlichste Antwort auf Darija',
      matchTitle: 'Ordne jede Bedeutung dem passenden Darija-Wort zu',
      matchSubtitle: 'Tippe links auf die Bedeutung und dann rechts auf das passende Darija-Wort.',
      speakTitle: 'Sprich diesen Darija-Satz ins Mikrofon',
      speakSubtitle: 'Hör Asad zu, tippe aufs Mikrofon und sprich laut nach.',
      speakHintTap: 'Mikrofon antippen zum Sprechen',
      speakListening: 'Asad hört zu… sprich deutlich und tippe zum Stoppen',
      speakHeard: 'Gehört:',
      speakRetry: 'Versuch es noch einmal deutlich — fast geschafft!',
      speakSuccess: 'Tolle Aussprache! Asad hat dich klar verstanden.',
      speakSkipBtn: 'Ich kann gerade nicht sprechen',
      speakListenModel: 'Asad anhören',
      speakSlowModel: 'Langsam',
      showArabic: 'Arabisch zeigen',
      hideArabic: 'Arabisch ausblenden',
      listenPronunciation: 'Aussprache anhören',
      buildPlaceholder: 'Tippe die Wörter unten in der richtigen Reihenfolge an…',
      asadHintPrefix: 'Asads Tipp:',
      checkBtn: 'Prüfen',
      continueBtn: 'Weiter',
      summaryBtn: 'Ergebnis ansehen',
      correctTitle: 'Super! Bssa7a!',
      wrongPrefix: 'Richtige Antwort:',
      finishGreat: 'Tbarkellah 3lik!',
      finishGood: 'Gut gemacht, weiter so!',
      lessonDoneSub: (title) => `Einheit „${title}“ abgeschlossen`,
      statAccuracy: 'Genauigkeit',
      statTime: 'Zeit',
      statPoints: 'Punkte',
      currentLevelPrefix: 'Aktuelles Niveau:',
      steadyMessage: 'Dein Niveau schreitet automatisch zur nächsten Stufe fort.',
      backToPath: 'Zurück zum Lernpfad',
      leftColHeader: 'Bedeutung',
      rightColHeader: 'Darija',
      pairsProgress: (d, t) => `${d} / ${t} Paare gefunden`,
    },
    training: {
      title: 'Trainingszentrum',
      subtitle: 'Wechsle zwischen Sprechen, Hören, Puzzle und Satzbau für echtes Darija.',
      modes: {
        mix: { title: 'Adaptiver Komplett-Mix', desc: 'Kombiniert Hören, Puzzle, Mikrofon, Dialoge und Satzbau.', cta: 'Mix starten' },
        match: { title: 'Zuordnungs-Puzzle', desc: 'Verbinde links die Bedeutung mit dem Darija-Wort rechts.', cta: 'Puzzle spielen' },
        speak: { title: 'Mikrofon-Training', desc: 'Sprich laut auf Darija und trainiere deine Aussprache mit Asad.', cta: 'Jetzt sprechen' },
        build: { title: 'Sätze bauen', desc: 'Ordne marokkanische Wörter für ein sicheres Sprachgefühl.', cta: 'Bauen' },
        choice: { title: 'Schnelles Hörverständnis', desc: 'Höre Darija-Ausdrücke und wähle die genaue Bedeutung.', cta: 'Üben' },
        situation: { title: 'Alltagssituation · 4 Fragen', desc: 'Höre ein echtes Gespräch und beantworte 4 Fragen.', cta: 'Situationen öffnen' },
      },
    },
    words: {
      title: 'Neue Wörter lernen',
      subtitle: 'Erweitere deinen Darija-Wortschatz mit Audio, Beispielsätzen und Fortschritt.',
      allCategories: 'Alle',
      masteredCount: (d, t) => `${d} / ${t} Wörter gemeistert`,
      listenBtn: 'Anhören',
      slowBtn: 'Langsam',
      exampleLabel: 'Im Satz:',
      markKnown: 'Als gelernt markieren',
      markedKnown: 'Gelernt',
      practiceWeakBtn: 'Im Puzzle üben',
      categories: {
        essentials: 'Grundlagen',
        travel: 'Reise',
        family: 'Familie',
        daily: 'Alltag',
        level100: 'Meisterschaft 500',
      },
    },
    situations: {
      title: 'Alltagssituationen',
      subtitle: 'Höre ein echtes marokkanisches Gespräch und beantworte 4 Verständnisfragen.',
      playFull: 'Gespräch abspielen',
      stopAudio: 'Stopp',
      slowToggle: 'Langsam',
      showScript: 'Text zeigen',
      hideScript: 'Text ausblenden',
      startQuestionsBtn: '4 Fragen beantworten',
      questionProgress: (c, t) => `Frage ${c} / ${t}`,
      sessionCompleteTitle: 'Situation abgeschlossen!',
      scoreLabel: (s, t) => `Du hast ${s} von ${t} Fragen richtig beantwortet`,
      chooseAnother: 'Andere Situation wählen',
      replaySituation: 'Szene erneut anhören',
      questionsCountTag: '4 Fragen',
    },
    premium: {
      title: 'Gespräch mit Asad',
      subtitle: 'Exklusiver Darija-Austausch nur für Darivox-Pro-Abonnenten.',
      lockedTitle: 'Nur für Abonnenten',
      lockedDesc:
        'Tausche dich 5 Nachrichten lang auf Darija mit Asad aus, bevor es Zeit für Minztee ist.',
      perk1: '5 freie Darija-Nachrichten per Text oder Mikrofon',
      perk2: 'Natürliche Antworten von Level 1 bis Level 500',
      perk3: 'Marokkanisches Audio und sofortige deutsche Übersetzung',
      unlockDemoBtn: 'Abo-Zugang aktivieren (Demo)',
      subscriberLabel: 'Abo aktiv',
      messagesCounter: (u, m) => `Nachricht ${u} / ${m}`,
      placeholder: 'Schreibe oder sprich auf Darija (oder Deutsch)…',
      sendBtn: 'Senden',
      micBtnAria: 'Ins Mikrofon sprechen',
      showTranslation: 'Übersetzung',
      hideTranslation: 'Ausblenden',
      teaClosedTitle: 'Gespräch mit Asad beendet',
      teaClosedSubtitle: 'Zeit für einen Ne3na3-Minztee — bslama 3lik!',
      teaClosingLine: 'Es ist Zeit für einen Ne3na3-Minztee, bslama 3lik!',
      newSessionBtn: 'Neue 5-Nachrichten-Runde',
      lockAgainBtn: 'Demo sperren',
      quickRepliesLabel: 'Antwortideen:',
    },
  },

  nl: {
    nav: {
      path: 'Leerpad',
      training: 'Training',
      words: 'Nieuwe woorden',
      situations: 'Situaties',
      culture: 'Cultuur',
      premium: 'Asad Pro',
      profile: 'Profiel',
    },
    onboarding: {
      readyLabel: 'Klaar',
      continueBtn: 'Doorgaan',
      createPathBtn: 'Mijn pad maken',
      startPathBtn: 'Start mijn leerpad',
      backAria: 'Vorige stap',
      prompts: {
        1: 'Salam! Ik ben Asad. Kies de taal die je spreekt en de hele app past zich direct aan.',
        2: 'Top! Waarom leer je Marokkaans Darija?',
        3: 'Wat is je huidige niveau in Darija? We passen elke oefening live aan.',
        4: 'Wat is je dagelijkse leerdoel?',
        5: 'Wil je meldingen ontvangen om je te herinneren aan het oefenen?',
        6: 'Tbarkellah! Jouw persoonlijke leerpad tot niveau 500 staat klaar.',
      },
      titles: {
        1: 'Ik spreek…',
        2: 'Waarom leer je Darija?',
        3: 'Wat is je niveau in Darija?',
        4: 'Wat is je dagelijkse leerdoel?',
        5: 'Oefenherinneringen inschakelen?',
        6: 'Jouw Darija-leerpad is klaar',
      },
      notifSubtitle: (m) => `Een korte dagelijkse herinnering helpt je om je ${m} minuten makkelijk te halen.`,
      notifYesTitle: 'Ja, meldingen toestaan',
      notifYesSub: 'Een vriendelijke dagelijkse reminder om Darija te oefenen',
      notifNoTitle: 'Nee, nu weigeren',
      notifNoSub: 'Ik oefen op mijn eigen tempo',
      notifFeedbackDenied: 'Begrepen: we sturen geen herinneringen.',
      notifFeedbackGranted: 'Meldingen ingeschakeld! Asad herinnert je graag.',
      notifFeedbackSaved: 'Voorkeur opgeslagen in je profiel.',
      summary: {
        language: 'Taal van de app',
        goal: 'Hoofddoel',
        startLevel: 'Startniveau',
        dailyRhythm: 'Dagelijks doel',
        remindersOn: 'Meldingen aan',
        remindersOff: 'Geen meldingen',
        adaptiveTitle: 'Automatische voortgang tot Niveau 500:',
        adaptiveDesc:
          'Je niveau stijgt automatisch bij elke voltooide les, van de eerste woorden tot gevorderd Darija, met gerichte herhaling.',
      },
      motivations: {
        connect: { label: 'Contact maken met mensen', subtitle: 'Familie, vrienden en warme gesprekken', unitTitle: 'Mensen & Familie' },
        culture: { label: 'Marokkaanse cultuur ontdekken', subtitle: 'Gastvrijheid, muntthee en lokale uitdrukkingen', unitTitle: 'Cultuur & Gastvrijheid' },
        travel: { label: 'Reizen naar Marokko', subtitle: 'Soek, taxi, café, riad en de medina', unitTitle: 'Reizen & Medina' },
        daily: { label: 'Voor het dagelijks leven', subtitle: 'Boodschappen, afspraken en alledaagse praatjes', unitTitle: 'Dagelijks leven' },
      },
      levels: {
        zero: { label: 'Ik begin vanaf nul', subtitle: 'Eerste woorden en basisgroeten' },
        some_words: { label: 'Ik ken al een paar woorden', subtitle: 'Klaar om korte zinnen te maken' },
        simple_conv: { label: 'Ik kan een eenvoudig gesprek voeren', subtitle: 'Vloeiender spreken in het dagelijks leven' },
        confident: { label: 'Ik spreek met zelfvertrouwen', subtitle: 'Spreekwoorden, nuances en complex Darija' },
      },
      goals: {
        5: { label: '5 minuten / dag', rhythm: 'Rustig' },
        10: { label: '10 minuten / dag', rhythm: 'Regelmatig' },
        15: { label: '15 minuten / dag', rhythm: 'Serieus' },
        20: { label: '20 minuten / dag', rhythm: 'Intensief' },
      },
    },
    tiers: {
      1: { name: 'Stap 1 · Basis (Niv. 1–100)', shortName: 'Basis', description: 'Groeten, familie, keuken, reizen & eerste spreekwoorden' },
      2: { name: 'Stap 2 · Grammatica (Niv. 101–200)', shortName: 'Grammatica', description: 'Ontkenning, tijden, voornaamwoorden & verkleinwoorden' },
      3: { name: 'Stap 3 · Dagelijks (Niv. 201–300)', shortName: 'Dagelijks', description: 'Zegeningen, soek, wonen, werk, bruiloft & gezondheid' },
      4: { name: 'Stap 4 · Nuances (Niv. 301–400)', shortName: 'Nuances', description: 'Partikels, kernwerkwoorden, humor, jongeren & leenwoorden' },
      5: { name: 'Stap 5 · Meester 500 (Niv. 401–500)', shortName: 'Meester 500', description: 'Dialecten, debat, verhalen & grote spreekwoorden' },
    },
    path: {
      unitPrefix: 'Eenheid',
      levelLabel: 'Niv.',
      finalBadge: 'Niveau 500 · Meester',
      startLabel: 'Starten',
      jumpHere: 'Test dit niveau',
      dailyGoalTitle: 'Dagelijks doel',
      adaptiveCardTitle: 'Automatische voortgang',
      adaptiveCardDesc:
        'Je niveau gaat automatisch vooruit na elke voltooide les, zonder ooit terug te vallen.',
      pointsLabel: 'ptn',
      accuracyLabel: 'Nauwkeurigheid',
      readyToStart: 'Klaar om te starten',
      remindersTitle: 'Dagelijkse meldingen',
      remindersOn: 'Toegestaan',
      remindersOff: 'Uit',
      turnOff: 'Uitzetten',
      turnOn: 'Aanzetten',
      changeProfile: 'Profiel wijzigen',
      adaptiveUpTitle: (t) => `Niveau verhoogd · ${t}`,
      adaptiveUpMessage: (t) => `Tbarkellah! Sterke antwoorden — we gaan omhoog naar "${t}"!`,
      adaptiveDownTitle: (t) => `Niveau aangepast · ${t}`,
      adaptiveDownMessage: (t) =>
        `Geen probleem! Na een paar fouten gaan we iets terug naar "${t}" om de basis goed te verankeren.`,
      adaptiveConsolidateTitle: 'Rustiger tempo · Versterking',
      adaptiveConsolidateMessage: 'We vertragen iets met extra hints zodat je met vertrouwen verder kunt.',
    },
    lesson: {
      exerciseCounter: (c, t) => `Oefening ${c} / ${t}`,
      levelShort: (tier) => `Stap ${tier}/5`,
      choiceTitle: 'Wat betekent deze zin in het Darija?',
      buildTitle: 'Zet de Darija-woorden in de juiste volgorde',
      dialogueTitle: 'Kies het natuurlijkste antwoord in het Darija',
      matchTitle: 'Koppel elke betekenis aan het juiste Darija-woord',
      matchSubtitle: 'Tik links op de betekenis en daarna rechts op het bijpassende Darija-woord.',
      speakTitle: 'Spreek deze Darija-zin in via de microfoon',
      speakSubtitle: 'Luister naar Asad, tik op de microfoon en spreek hardop na.',
      speakHintTap: 'Tik op de microfoon om te spreken',
      speakListening: 'Asad luistert… spreek duidelijk en tik om te stoppen',
      speakHeard: 'Gehoord:',
      speakRetry: 'Probeer het nog één keer duidelijk — je bent er bijna!',
      speakSuccess: 'Uitstekende uitspraak! Asad heeft je goed verstaan.',
      speakSkipBtn: 'Ik kan nu niet spreken',
      speakListenModel: 'Luister naar Asad',
      speakSlowModel: 'Langzaam',
      showArabic: 'Toon Arabisch',
      hideArabic: 'Verberg Arabisch',
      listenPronunciation: 'Luister naar uitspraak',
      buildPlaceholder: 'Tik hieronder de woorden in de juiste volgorde aan…',
      asadHintPrefix: 'Tip van Asad:',
      checkBtn: 'Controleren',
      continueBtn: 'Doorgaan',
      summaryBtn: 'Bekijk overzicht',
      correctTitle: 'Geweldig! Bssa7a!',
      wrongPrefix: 'Juiste antwoord:',
      finishGreat: 'Tbarkellah 3lik!',
      finishGood: 'Goed bezig, ga zo door!',
      lessonDoneSub: (title) => `Sessie "${title}" voltooid`,
      statAccuracy: 'Nauwkeurigheid',
      statTime: 'Tijd',
      statPoints: 'Punten',
      currentLevelPrefix: 'Huidig niveau:',
      steadyMessage: 'Je niveau gaat automatisch door naar de volgende stap.',
      backToPath: 'Terug naar leerpad',
      leftColHeader: 'Betekenis',
      rightColHeader: 'Darija',
      pairsProgress: (d, t) => `${d} / ${t} paren gekoppeld`,
    },
    training: {
      title: 'Trainingscentrum',
      subtitle: 'Wissel spreken, luisteren, puzzelen en zinnen bouwen af voor echt Darija.',
      modes: {
        mix: { title: 'Volledige adaptieve mix', desc: 'Combineert luisteren, puzzel, microfoon, dialogen en woordvolgorde.', cta: 'Start mix' },
        match: { title: 'Koppel-puzzel', desc: 'Koppel de betekenis links aan het juiste Darija-woord rechts.', cta: 'Speel puzzel' },
        speak: { title: 'Microfoontraining', desc: 'Spreek hardop in het Darija en oefen je uitspraak met Asad.', cta: 'Nu spreken' },
        build: { title: 'Zinnen bouwen', desc: 'Zet Marokkaanse woorden in de juiste volgorde.', cta: 'Zinnen bouwen' },
        choice: { title: 'Snel luisteren', desc: 'Luister naar Darija-uitdrukkingen en kies de juiste betekenis.', cta: 'Oefenen' },
        situation: { title: 'Echte situatie · 4 vragen', desc: 'Luister naar een alledaags gesprek en beantwoord 4 vragen.', cta: 'Open situaties' },
      },
    },
    words: {
      title: 'Leer nieuwe woorden',
      subtitle: 'Breid je Darija-woordenschat uit met audio, voorbeeldzinnen en voortgang.',
      allCategories: 'Alle',
      masteredCount: (d, t) => `${d} / ${t} woorden geleerd`,
      listenBtn: 'Luister',
      slowBtn: 'Langzaam',
      exampleLabel: 'In een zin:',
      markKnown: 'Markeer als geleerd',
      markedKnown: 'Geleerd',
      practiceWeakBtn: 'Oefen in puzzel',
      categories: {
        essentials: 'Basis',
        travel: 'Reizen',
        family: 'Familie',
        daily: 'Dagelijks',
        level100: 'Meesterschap 500',
      },
    },
    situations: {
      title: 'Dagelijkse situaties',
      subtitle: 'Luister naar een echt Marokkaans gesprek en beantwoord 4 begripsvragen.',
      playFull: 'Gesprek afspelen',
      stopAudio: 'Stop',
      slowToggle: 'Langzaam',
      showScript: 'Toon tekst',
      hideScript: 'Verberg tekst',
      startQuestionsBtn: 'Beantwoord de 4 vragen',
      questionProgress: (c, t) => `Vraag ${c} / ${t}`,
      sessionCompleteTitle: 'Situatie voltooid!',
      scoreLabel: (s, t) => `Je had ${s} van de ${t} vragen goed`,
      chooseAnother: 'Kies een andere situatie',
      replaySituation: 'Luister opnieuw',
      questionsCountTag: '4 vragen',
    },
    premium: {
      title: 'Gesprek met Asad',
      subtitle: 'Exclusief Darija-gesprek speciaal voor Darivox Pro-abonnees.',
      lockedTitle: 'Alleen voor abonnees',
      lockedDesc:
        'Wissel 5 berichten in het Darija uit met Asad op jouw niveau voordat het tijd is voor muntthee.',
      perk1: '5 vrije Darija-berichten via tekst of microfoon',
      perk2: 'Natuurlijke antwoorden van Niveau 1 tot Niveau 500',
      perk3: 'Marokkaanse audio en directe Nederlandse vertaling',
      unlockDemoBtn: 'Abonneetoegang activeren (Demo)',
      subscriberLabel: 'Actieve abonnee',
      messagesCounter: (u, m) => `Bericht ${u} / ${m}`,
      placeholder: 'Typ of spreek in het Darija (of Nederlands)…',
      sendBtn: 'Verstuur',
      micBtnAria: 'Spreek in via microfoon',
      showTranslation: 'Vertaling',
      hideTranslation: 'Verberg',
      teaClosedTitle: 'Gesprek met Asad afgerond',
      teaClosedSubtitle: 'Tijd om een ne3na3-muntthee te drinken, bslama 3lik!',
      teaClosingLine: 'Het is tijd om een ne3na3-muntthee te drinken, bslama 3lik!',
      newSessionBtn: 'Nieuwe sessie van 5 berichten',
      lockAgainBtn: 'Vergrendel demo',
      quickRepliesLabel: 'Ideeën om te antwoorden:',
    },
  },
};

export function getTranslations(lang: SpokenLanguage): UiTranslations {
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS.fr;
}
