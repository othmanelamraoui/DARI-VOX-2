import type { SpokenLanguage } from './learningPath.ts';
import type { ListeningSituation, SituationTheme } from './extraContent.ts';

type BiText = { fr: string; en: string } & Partial<Record<SpokenLanguage, string>>;

function loc(t: BiText): Record<SpokenLanguage, string> {
  return {
    fr: t.fr,
    en: t.en,
    es: t.es ?? t.en,
    it: t.it ?? t.en,
    de: t.de ?? t.en,
    nl: t.nl ?? t.en,
  };
}

function locArr(a: { fr: [string, string, string]; en: [string, string, string] }): Record<SpokenLanguage, string[]> {
  return {
    fr: a.fr,
    en: a.en,
    es: a.en,
    it: a.en,
    de: a.en,
    nl: a.en,
  };
}

export interface CompactSituationSpec {
  id: string;
  theme: SituationTheme;
  levelTag: number;
  accent: ListeningSituation['accent'];
  title: BiText;
  setting: BiText;
  dialogue: Array<{
    speaker: string;
    darijaLatin: string;
    darijaArabic: string;
    tr: BiText;
  }>;
  questions: [
    {
      q: BiText;
      opts: { fr: [string, string, string]; en: [string, string, string] };
      correct: 0 | 1 | 2;
      exp: BiText;
    },
    {
      q: BiText;
      opts: { fr: [string, string, string]; en: [string, string, string] };
      correct: 0 | 1 | 2;
      exp: BiText;
    },
    {
      q: BiText;
      opts: { fr: [string, string, string]; en: [string, string, string] };
      correct: 0 | 1 | 2;
      exp: BiText;
    },
    {
      q: BiText;
      opts: { fr: [string, string, string]; en: [string, string, string] };
      correct: 0 | 1 | 2;
      exp: BiText;
    },
  ];
}

export function buildSituation(spec: CompactSituationSpec): ListeningSituation {
  return {
    id: spec.id,
    theme: spec.theme,
    levelTag: spec.levelTag,
    accent: spec.accent,
    title: loc(spec.title),
    setting: loc(spec.setting),
    dialogue: spec.dialogue.map((line) => ({
      speaker: line.speaker,
      darijaLatin: line.darijaLatin,
      darijaArabic: line.darijaArabic,
      translations: loc(line.tr),
    })),
    questions: spec.questions.map((item, idx) => ({
      id: `${spec.id}_q${idx + 1}`,
      question: loc(item.q),
      options: locArr(item.opts),
      correctIndex: item.correct,
      explanation: loc(item.exp),
    })),
  };
}

const SPECS_A: CompactSituationSpec[] = [
  // 1. Boulangerie du matin
  {
    id: 'sit_boulangerie_matin',
    theme: 'food',
    levelTag: 8,
    accent: 'saffron',
    title: { fr: 'À la boulangerie le matin', en: 'At the morning bakery', es: 'En la panadería por la mañana', it: 'In panetteria al mattino', de: 'Morgens in der Bäckerei', nl: 'In de bakkerij in de ochtend' },
    setting: { fr: 'Karim achète du pain chaud, de la harcha et des beghrir pour le petit-déjeuner.', en: 'Karim buys warm bread, harcha and beghrir for breakfast.' },
    dialogue: [
      { speaker: 'Boulanger', darijaLatin: 'Sba7 lkhir a khouya! Chnou bghiti lyoum?', darijaArabic: 'صباح الخير أخويا! شنو بغيتي اليوم؟', tr: { fr: 'Bonjour mon frère ! Que veux-tu aujourd’hui ?', en: 'Good morning brother! What would you like today?' } },
      { speaker: 'Karim', darijaLatin: 'Sba7 nnour! 3tini jouj khobzat skhounin w tlata d l7ercha 3afak.', darijaArabic: 'صباح النور! عطيني جوج خبزات سخونين وتلاتة د الحرشة عافاك.', tr: { fr: 'Bonjour ! Donne-moi deux pains chauds et trois harchas s’il te plaît.', en: 'Good morning! Give me two warm loaves and three harchas please.' } },
      { speaker: 'Boulanger', darijaLatin: 'Wach bghiti 7tta lbeghrir? Yallah khrej men lferran!', darijaArabic: 'واش بغيتي حتى البغرير؟ يالاه خرج من الفران!', tr: { fr: 'Veux-tu aussi des beghrir ? Ils viennent juste de sortir !', en: 'Do you want beghrir too? They just came out!' } },
      { speaker: 'Karim', darijaLatin: 'Iyyeh, zidni reb3a! Ch7al koulchi? Ha hiya 3echra derhem.', darijaArabic: 'إييه، زيدني ربعة! شحال كلشي؟ ها هي عشرة درهم.', tr: { fr: 'Oui, ajoute-m’en quatre ! Combien le tout ? Voilà dix dirhams.', en: 'Yes, add four! How much is everything? Here are ten dirhams.' } },
    ],
    questions: [
      { q: { fr: 'Combien de pains chauds Karim demande-t-il ?', en: 'How many warm loaves does Karim ask for?' }, opts: { fr: ['Deux pains (jouj)', 'Cinq pains', 'Un seul pain'], en: ['Two loaves (jouj)', 'Five loaves', 'One loaf'] }, correct: 0, exp: { fr: '« Jouj khobzat skhounin » = deux pains chauds.', en: '"Jouj khobzat skhounin" = two warm loaves.' } },
      { q: { fr: 'Combien de harchas prend-il ?', en: 'How many harchas does he buy?' }, opts: { fr: ['Une', 'Trois (tlata)', 'Six'], en: ['One', 'Three (tlata)', 'Six'] }, correct: 1, exp: { fr: '« Tlata d l7ercha » = trois harchas.', en: '"Tlata" = three.' } },
      { q: { fr: 'Que lui propose le boulanger en plus ?', en: 'What extra item does the baker suggest?' }, opts: { fr: ['Des beghrir tout frais', 'Du couscous', 'Des olives noires'], en: ['Freshly made beghrir', 'Couscous', 'Black olives'] }, correct: 0, exp: { fr: 'Le boulanger demande « Wach bghiti 7tta lbeghrir ? ».', en: 'He offers freshly made beghrir pancakes.' } },
      { q: { fr: 'Quelle somme Karim tend-il à la fin ?', en: 'How much does Karim hand over?' }, opts: { fr: ['10 dirhams (3echra derhem)', '50 dirhams', '100 dirhams'], en: ['10 dirhams (3echra derhem)', '50 dirhams', '100 dirhams'] }, correct: 0, exp: { fr: '« 3echra derhem » = dix dirhams.', en: '"3echra derhem" = ten dirhams.' } },
    ],
  },
  // 2. Au snack du quartier
  {
    id: 'sit_snack_kefta',
    theme: 'food',
    levelTag: 18,
    accent: 'terracotta',
    title: { fr: 'Au snack du quartier', en: 'At the neighborhood snack shop', es: 'En el snack del barrio', it: 'Al chiosco del quartiere', de: 'Am Imbiss um die Ecke', nl: 'Bij de snackbar in de buurt' },
    setting: { fr: 'Nabil commande un sandwich kefta sans piquant et un jus d’orange à emporter.', en: 'Nabil orders a kefta sandwich without spice and an orange juice to go.' },
    dialogue: [
      { speaker: 'Serveur', darijaLatin: 'Mer7ba! Chnou ngad lik f lkaskrout?', darijaArabic: 'مرحبا! شنو نڭاد ليك فالكاسكروط؟', tr: { fr: 'Bienvenue ! Qu’est-ce que je te prépare comme sandwich ?', en: 'Welcome! What shall I make in your sandwich?' } },
      { speaker: 'Nabil', darijaLatin: 'Bghit kaskrout d lkefta b chlada w maticha, walakin bla 7arr 3afak.', darijaArabic: 'بغيت كاسكروط د الكفتة بشلاضة ومطيشة، ولكن بلا حار عافاك.', tr: { fr: 'Je veux un sandwich kefta avec salade et tomates, mais sans piquant s’il te plaît.', en: 'I want a kefta sandwich with salad and tomato, no spice please.' } },
      { speaker: 'Serveur', darijaLatin: 'Wakha a sidi! Taklo hna wella teddih m3ak? W chnou tchreb?', darijaArabic: 'واخا أسيدي! تاكلو هنا ولا تديه معاك؟ وشنو تشرب؟', tr: { fr: 'D’accord monsieur ! Sur place ou à emporter ? Et qu’est-ce que tu bois ?', en: 'Okay sir! Eat here or take away? And what will you drink?' } },
      { speaker: 'Nabil', darijaLatin: 'Ghir neddih m3aya, w 3tini m3ah wahd lkas d 3asir llimoun bared.', darijaArabic: 'غير نديه معايا، وعطيني معاه واحد الكاس د عصير الليمون بارد.', tr: { fr: 'À emporter seulement, et donne-moi un verre de jus d’orange bien frais avec.', en: 'Just to go, and give me a cold glass of orange juice with it.' } },
    ],
    questions: [
      { q: { fr: 'Quel sandwich Nabil choisit-il ?', en: 'Which sandwich does Nabil pick?' }, opts: { fr: ['Un sandwich kefta', 'Un sandwich sardines', 'Un sandwich fromage seul'], en: ['A kefta sandwich', 'A sardine sandwich', 'A plain cheese sandwich'] }, correct: 0, exp: { fr: '« Kaskrout d lkefta » = sandwich à la viande hachée.', en: '"Kefta" = seasoned minced meat.' } },
      { q: { fr: 'Que refuse Nabil dans son sandwich ?', en: 'What does Nabil ask to leave out?' }, opts: { fr: ['Les tomates', 'Le piquant (bla 7arr)', 'La salade'], en: ['Tomatoes', 'Spicy sauce (bla 7arr)', 'Salad'] }, correct: 1, exp: { fr: '« Bla 7arr » = sans piquant.', en: '"Bla 7arr" = without chili/spice.' } },
      { q: { fr: 'Où va-t-il manger ?', en: 'Where is he going to eat?' }, opts: { fr: ['Sur place au snack', 'À emporter (neddih m3aya)', 'Chez le voisin'], en: ['Dine in', 'Take away (neddih m3aya)', 'At the neighbor’s'] }, correct: 1, exp: { fr: '« Neddih m3aya » = je l’emporte avec moi.', en: '"Neddih m3aya" = I’ll take it with me.' } },
      { q: { fr: 'Quelle boisson commande-t-il ?', en: 'What drink does he order?' }, opts: { fr: ['Un jus d’orange frais', 'Un café noir', 'Un soda chaud'], en: ['Cold orange juice', 'Black coffee', 'Warm soda'] }, correct: 0, exp: { fr: '« 3asir llimoun bared » = jus d’orange frais.', en: '"3asir llimoun bared" = cold orange juice.' } },
    ],
  },
  // 3. Couscous du vendredi
  {
    id: 'sit_couscous_vendredi',
    theme: 'food',
    levelTag: 28,
    accent: 'emerald',
    title: { fr: 'Préparer le couscous du vendredi', en: 'Cooking Friday couscous', es: 'Preparar el cuscús del viernes', it: 'Preparare il couscous del venerdì', de: 'Freitags-Couscous kochen', nl: 'Vrijdagcouscous maken' },
    setting: { fr: 'Maman et Nadia vérifient les légumes pour le couscous du vendredi midi.', en: 'Mom and Nadia check the vegetables for Friday lunch couscous.' },
    dialogue: [
      { speaker: 'Maman', darijaLatin: 'A Nadia, lyoum jem3a! Wash jebbti lkhodra dyal kseksou?', darijaArabic: 'أنادية، اليوم الجمعة! واش جبتي الخضرة ديال كسكسو؟', tr: { fr: 'Nadia, c’est vendredi aujourd’hui ! As-tu ramené les légumes du couscous ?', en: 'Nadia, today is Friday! Did you bring the couscous vegetables?' } },
      { speaker: 'Nadia', darijaLatin: 'Iyyeh a mmi! Chrit khizzou, lger3a l7emra w lleft, walakin nsit l7emmes.', darijaArabic: 'إييه أمي! شريت خيزو، الڭرعة الحمرا واللفت، ولكن نسيت الحمص.', tr: { fr: 'Oui maman ! J’ai acheté des carottes, du potiron et des navets, mais j’ai oublié les pois chiches.', en: 'Yes mom! I bought carrots, pumpkin and turnips, but forgot the chickpeas.' } },
      { speaker: 'Maman', darijaLatin: 'Machi mouchkil a benti, kayn l7emmes f tellaja. W lben?', darijaArabic: 'ماشي مشكيل أبنتي، كاين الحمص فالتلاجة. واللبن؟', tr: { fr: 'Pas de problème ma fille, il y a des pois chiches au frigo. Et le lben ?', en: 'No problem sweetheart, there are chickpeas in the fridge. And the lben?' } },
      { speaker: 'Nadia', darijaLatin: 'Jebbt jouj itrou d lben bared! Lghda ghadi ykoun bnin bezzaf.', darijaArabic: 'جبت جوج يطرو د اللبن بارد! الغدا غادي يكون بنين بزاف.', tr: { fr: 'J’ai ramené deux litres de lait fermenté bien frais ! Le déjeuner va être délicieux.', en: 'I brought two liters of cold lben! Lunch is going to be delicious.' } },
    ],
    questions: [
      { q: { fr: 'Quel jour de la semaine se déroule la scène ?', en: 'What day of the week is it?' }, opts: { fr: ['Lundi', 'Vendredi (jem3a)', 'Dimanche'], en: ['Monday', 'Friday (jem3a)', 'Sunday'] }, correct: 1, exp: { fr: 'Au Maroc, « lyoum jem3a » est le jour traditionnel du couscous.', en: '"Jem3a" = Friday, traditional couscous day.' } },
      { q: { fr: 'Quel ingrédient Nadia a-t-elle oublié d’acheter ?', en: 'Which ingredient did Nadia forget to buy?' }, opts: { fr: ['Les carottes', 'Les pois chiches (l7emmes)', 'Le potiron'], en: ['Carrots', 'Chickpeas (l7emmes)', 'Pumpkin'] }, correct: 1, exp: { fr: '« Nsit l7emmes » = j’ai oublié les pois chiches.', en: '"Nsit l7emmes" = I forgot the chickpeas.' } },
      { q: { fr: 'Où la mère trouve-t-elle finalement les pois chiches ?', en: 'Where does Mom already have chickpeas?' }, opts: { fr: ['Dans le réfrigérateur (tellaja)', 'Chez le voisin', 'Au marché'], en: ['In the fridge (tellaja)', 'At the neighbor’s', 'At the market'] }, correct: 0, exp: { fr: '« F tellaja » = dans le réfrigérateur.', en: '"Tellaja" = refrigerator.' } },
      { q: { fr: 'Quelle quantité de lben Nadia a-t-elle rapportée ?', en: 'How much lben did Nadia bring?' }, opts: { fr: ['Un demi-litre', 'Deux litres (jouj itrou)', 'Cinq litres'], en: ['Half a liter', 'Two liters (jouj itrou)', 'Five liters'] }, correct: 1, exp: { fr: '« Jouj itrou d lben » = deux litres de lait fermenté.', en: '"Jouj itrou" = two liters.' } },
    ],
  },
  // 4. Au restaurant avec allergie
  {
    id: 'sit_restaurant_allergie',
    theme: 'food',
    levelTag: 38,
    accent: 'majorelle',
    title: { fr: 'Au restaurant : allergie alimentaire', en: 'At the restaurant: food allergy', es: 'En el restaurante: alergia', it: 'Al ristorante: allergia', de: 'Im Restaurant: Allergie', nl: 'In het restaurant: allergie' },
    setting: { fr: 'Lina prévient le serveur de son allergie aux amandes avant de commander.', en: 'Lina informs the waiter about her almond allergy before ordering.' },
    dialogue: [
      { speaker: 'Lina', darijaLatin: 'Sme7 liya a khouya, 3endi 7asasiya men llouz. Wash lbestila fiha llouz?', darijaArabic: 'سمح ليا أخويا، عندي حساسية من اللوز. واش البسطيلة فيها اللوز؟', tr: { fr: 'Excuse-moi, je suis allergique aux amandes. La pastilla contient-elle des amandes ?', en: 'Excuse me, I am allergic to almonds. Does the pastilla contain almonds?' } },
      { speaker: 'Serveur', darijaLatin: 'Iyyeh a lalla, lbestila fiha llouz. Walakin tajin d djaj b l7amed msiyyer mafihch.', darijaArabic: 'إييه ألالة، البسطيلة فيها اللوز. ولكن طاجين د الدجاج بالحامض مصير مافيهش.', tr: { fr: 'Oui madame, la pastilla a des amandes. Mais le tajine poulet au citron confit n’en a pas.', en: 'Yes madam, the pastilla has almonds. But the chicken preserved-lemon tagine does not.' } },
      { speaker: 'Lina', darijaLatin: 'Mezyan bezzaf! Jib liya tajin d djaj w wahd lqer3a d lma lbared.', darijaArabic: 'مزيان بزاف! جيب ليا طاجين د الدجاج وواحد القرعة د الما البارد.', tr: { fr: 'Très bien ! Apporte-moi le tajine au poulet et une bouteille d’eau fraîche.', en: 'Great! Bring me the chicken tagine and a bottle of cold water.' } },
      { speaker: 'Serveur', darijaLatin: '3la rasi w 3ini! Ghadi ngoulha ltebbakh bach yredd balo.', darijaArabic: 'على راسي وعيني! غادي نقولها للطباخ باش يرد بالو.', tr: { fr: 'Avec plaisir ! Je vais le dire au cuisinier pour qu’il fasse bien attention.', en: 'With pleasure! I’ll tell the chef to be extra careful.' } },
    ],
    questions: [
      { q: { fr: 'À quel aliment Lina est-elle allergique ?', en: 'What is Lina allergic to?' }, opts: { fr: ['Aux poissons', 'Aux amandes (llouz)', 'Aux tomates'], en: ['Fish', 'Almonds (llouz)', 'Tomatoes'] }, correct: 1, exp: { fr: '« 3endi 7asasiya men llouz » = j’ai une allergie aux amandes.', en: '"3endi 7asasiya men llouz" = allergic to almonds.' } },
      { q: { fr: 'Pourquoi évite-t-elle la pastilla ?', en: 'Why does she skip the pastilla?' }, opts: { fr: ['Elle est trop chère', 'Elle contient des amandes', 'Il n’y en a plus'], en: ['Too expensive', 'It contains almonds', 'Sold out'] }, correct: 1, exp: { fr: 'Le serveur confirme « lbestila fiha llouz ».', en: 'The waiter confirms it contains almonds.' } },
      { q: { fr: 'Quel plat commande-t-elle finalement ?', en: 'What dish does she order instead?' }, opts: { fr: ['Tajine poulet au citron confit', 'Couscous aux sept légumes', 'Brochettes d’agneau'], en: ['Chicken tagine with preserved lemon', 'Seven-veg couscous', 'Lamb skewers'] }, correct: 0, exp: { fr: '« Tajin d djaj b l7amed msiyyer ».', en: 'Chicken tagine with preserved lemon.' } },
      { q: { fr: 'Qui le serveur promet-il de prévenir ?', en: 'Who does the waiter promise to inform?' }, opts: { fr: ['Le cuisinier (tebbakh)', 'Le chauffeur', 'Le patron de la banque'], en: ['The chef (tebbakh)', 'The driver', 'The bank manager'] }, correct: 0, exp: { fr: '« Ghadi ngoulha ltebbakh » = je vais le dire au cuisinier.', en: '"Tebbakh" = cook/chef.' } },
    ],
  },
  // 5. Pâtisserie avant Ramadan
  {
    id: 'sit_patisserie_ramadan',
    theme: 'food',
    levelTag: 48,
    accent: 'saffron',
    title: { fr: 'Pâtisserie avant le Ramadan', en: 'Pastry shop before Ramadan', es: 'Pastelería antes del Ramadán', it: 'Pasticceria prima del Ramadan', de: 'Konditorei vor dem Ramadan', nl: 'Banketbakker voor de Ramadan' },
    setting: { fr: 'Hassan commande de la chebbakiya au miel et du sellou pour le mois sacré.', en: 'Hassan orders honey chebbakiya and sellou for Ramadan.' },
    dialogue: [
      { speaker: 'Hassan', darijaLatin: '3wacher mabrouka a lalla! Bch7al lkilou d chebbakiya b l3sel l7orr?', darijaArabic: 'عواشر مبروكة ألالة! بشحال الكيلو د الشباكية بالعسل الحر؟', tr: { fr: 'Bonnes fêtes madame ! Combien le kilo de chebbakiya au vrai miel ?', en: 'Happy pre-holidays madam! How much per kilo for pure-honey chebbakiya?' } },
      { speaker: 'Pâtissière', darijaLatin: 'Llah ybarek fik! B mya w 3echrin derhem, w kayna b zenjlan w llouz.', darijaArabic: 'الله يبارك فيك! بمية وعشرين درهم، وكاينة بالزنجلان واللوز.', tr: { fr: 'Merci ! À 120 dirhams, préparée au sésame et aux amandes.', en: 'Thank you! 120 dirhams, made with sesame and almonds.' } },
      { speaker: 'Hassan', darijaLatin: '3tini kilou d chebbakiya w ness kilou d sellou 3afak.', darijaArabic: 'عطيني كيلو د الشباكية ونص كيلو د سلو عافاك.', tr: { fr: 'Donne-moi un kilo de chebbakiya et un demi-kilo de sellou s’il te plaît.', en: 'Give me one kilo of chebbakiya and half a kilo of sellou please.' } },
      { speaker: 'Pâtissière', darijaLatin: 'Mer7ba! Ghadi ndirhoum lik f kartona mezyana. Ramadan moubarak!', darijaArabic: 'مرحبا! غادي نديرهم ليك فكارطونة مزيانة. رمضان مبارك!', tr: { fr: 'Bienvenue ! Je te les mets dans une belle boîte. Bon Ramadan !', en: 'Welcome! I’ll pack them in a sturdy box. Ramadan Mubarak!' } },
    ],
    questions: [
      { q: { fr: 'À combien est le kilo de chebbakiya au miel pur ?', en: 'How much is one kilo of pure-honey chebbakiya?' }, opts: { fr: ['60 dirhams', '120 dirhams (mya w 3echrin)', '200 dirhams'], en: ['60 dirhams', '120 dirhams (mya w 3echrin)', '200 dirhams'] }, correct: 1, exp: { fr: '« Mya w 3echrin derhem » = 120 dirhams.', en: '"Mya w 3echrin" = 120.' } },
      { q: { fr: 'Quels ingrédients la pâtissière cite-t-elle ?', en: 'Which ingredients does the pastry chef mention?' }, opts: { fr: ['Sésame et amandes (zenjlan w llouz)', 'Menthe et citron', 'Poivre et cumin'], en: ['Sesame and almonds (zenjlan w llouz)', 'Mint and lemon', 'Pepper and cumin'] }, correct: 0, exp: { fr: '« Zenjlan » = sésame, « llouz » = amandes.', en: '"Zenjlan" = sesame, "llouz" = almonds.' } },
      { q: { fr: 'Quelle quantité de sellou Hassan achète-t-il ?', en: 'How much sellou does Hassan buy?' }, opts: { fr: ['Deux kilos', 'Un demi-kilo (ness kilou)', 'Aucun'], en: ['Two kilos', 'Half a kilo (ness kilou)', 'None'] }, correct: 1, exp: { fr: '« Ness kilou d sellou » = un demi-kilo de sellou.', en: '"Ness kilou" = half a kilo.' } },
      { q: { fr: 'Dans quoi range-t-elle les pâtisseries ?', en: 'What does she pack the pastries into?' }, opts: { fr: ['Une boîte en carton (kartona)', 'Un seau', 'Une marmite'], en: ['A cardboard box (kartona)', 'A bucket', 'A pot'] }, correct: 0, exp: { fr: '« F kartona » = dans une boîte en carton.', en: '"Kartona" = cardboard box.' } },
    ],
  },
  // 6. Sardines au port d'Essaouira
  {
    id: 'sit_grillades_bord_mer',
    theme: 'food',
    levelTag: 55,
    accent: 'majorelle',
    title: { fr: 'Sardines grillées au port', en: 'Grilled sardines at the port', es: 'Sardinas a la brasa en el puerto', it: 'Sardine alla griglia al porto', de: 'Gegrillte Sardinen am Hafen', nl: 'Gegrilde sardines bij de haven' },
    setting: { fr: 'Deux amis choisissent du poisson frais au port d’Essaouira pour le faire griller.', en: 'Two friends pick fresh fish at Essaouira port to have it grilled.' },
    dialogue: [
      { speaker: 'Pêcheur', darijaLatin: 'Chouf had sserdin a khouya! Yallah khrej men lb7er had ssba7!', darijaArabic: 'شوف هاد السردين أخويا! يالاه خرج من البحر هاد الصباح!', tr: { fr: 'Regarde ces sardines mon frère ! Elles viennent tout juste de sortir de la mer ce matin !', en: 'Look at these sardines brother! Straight out of the sea this morning!' } },
      { speaker: 'Mehdi', darijaLatin: 'Tbarkellah, kaybanou jdad! 3tina kilou d sserdin w ness kilou d lkalamar.', darijaArabic: 'تبارك الله، كيبانو جداد! عطينا كيلو د السردين ونص كيلو د الكالامار.', tr: { fr: 'Superbe, elles ont l’air fraîches ! Donne-nous un kilo de sardines et un demi-kilo de calamars.', en: 'Awesome, they look fresh! Give us one kilo of sardines and half a kilo of squid.' } },
      { speaker: 'Pêcheur', darijaLatin: 'Bghiti nchwiwhom lik daba m3a lkhobz w chlada?', darijaArabic: 'بغيتي نشويوهم ليك دابا مع الخبز وشلاضة؟', tr: { fr: 'Tu veux qu’on te les grille maintenant avec du pain et de la salade ?', en: 'Want us to grill them right now with bread and salad?' } },
      { speaker: 'Mehdi', darijaLatin: 'Iyyeh 3afak, w matnsach l7amed w lkamoun!', darijaArabic: 'إييه عافاك، وماتنساش الحامض والكمون!', tr: { fr: 'Oui s’il te plaît, et n’oublie pas le citron et le cumin !', en: 'Yes please, and don’t forget the lemon and cumin!' } },
    ],
    questions: [
      { q: { fr: 'Quand les sardines ont-elles été pêchées ?', en: 'When were the sardines caught?' }, opts: { fr: ['Hier soir', 'Ce matin même', 'La semaine dernière'], en: ['Last night', 'This very morning', 'Last week'] }, correct: 1, exp: { fr: '« Had ssba7 » = ce matin.', en: '"Had ssba7" = this morning.' } },
      { q: { fr: 'Qu’achète Mehdi avec les sardines ?', en: 'What does Mehdi buy alongside the sardines?' }, opts: { fr: ['Un demi-kilo de calamars', 'Du poulet rôti', 'Des lentilles'], en: ['Half a kilo of squid', 'Roast chicken', 'Lentils'] }, correct: 0, exp: { fr: '« Ness kilou d lkalamar » = un demi-kilo de calamars.', en: '"Kalamar" = squid.' } },
      { q: { fr: 'Comment le poisson va-t-il être cuit ?', en: 'How will the fish be cooked?' }, opts: { fr: ['Bouilli', 'Grillé (nchwiwhom)', 'Cru'], en: ['Boiled', 'Grilled (nchwiwhom)', 'Raw'] }, correct: 1, exp: { fr: '« Nchwiwhom » vient de « chwa » (griller).', en: '"Nchwiwhom" = let us grill them.' } },
      { q: { fr: 'Quels deux accompagnements Mehdi rappelle-t-il ?', en: 'Which two condiments does Mehdi remind him of?' }, opts: { fr: ['Sucre et cannelle', 'Citron et cumin (l7amed w lkamoun)', 'Beurre et miel'], en: ['Sugar and cinnamon', 'Lemon and cumin (l7amed w lkamoun)', 'Butter and honey'] }, correct: 1, exp: { fr: '« L7amed » = citron, « lkamoun » = cumin.', en: '"L7amed" = lemon, "lkamoun" = cumin.' } },
    ],
  },
  // 7. Match de foot au café
  {
    id: 'sit_cafe_match_foot',
    theme: 'food',
    levelTag: 62,
    accent: 'emerald',
    title: { fr: 'Match de foot au café', en: 'Football match at the café', es: 'Partido de fútbol en el café', it: 'Partita di calcio al bar', de: 'Fußballspiel im Café', nl: 'Voetbalwedstrijd in het café' },
    setting: { fr: 'Ambiance électrique au café pendant un match de l’équipe nationale du Maroc.', en: 'Electric atmosphere at the café during a Moroccan national team match.' },
    dialogue: [
      { speaker: 'Omar', darijaLatin: 'Ch7al f lmatch a sa7bi? Yallah wselt men lkhedma!', darijaArabic: 'شحال فالماتش أصاحبي؟ يالاه وصلت من الخدمة!', tr: { fr: 'Quel est le score mon ami ? Je viens juste d’arriver du travail !', en: 'What’s the score my friend? I just got here from work!' } },
      { speaker: 'Rachid', darijaLatin: 'Wa7ed l zero l lmghrib! Lfariq dyalna kayl3eb wa3er lyoum!', darijaArabic: 'واحد لزيرو للمغرب! الفريق ديالنا كيلعب واعر اليوم!', tr: { fr: 'Un à zéro pour le Maroc ! Notre équipe joue incroyablement bien aujourd’hui !', en: 'One-nil for Morocco! Our team is playing amazingly today!' } },
      { speaker: 'Omar', darijaLatin: 'Aji ngelsou qeddam ttelfaza! Garson, jouj ness ness 3afak.', darijaArabic: 'أجي نڭلسو قدام التلفازة! ڭارصون، جوج نص نص عافاك.', tr: { fr: 'Viens on s’assoit devant la télé ! Serveur, deux cafés moitié-lait s’il te plaît.', en: 'Let’s sit in front of the TV! Waiter, two half-milk coffees please.' } },
      { speaker: 'Rachid', darijaLatin: 'Waaaa lbit ttani!! Rbe7na nchallah, dima Maghrib!', darijaArabic: 'واااا البيت التاني!! ربحنا إن شاء الله، ديما مغرب!', tr: { fr: 'Ouah le deuxième but !! On a gagné si Dieu le veut, vive le Maroc !', en: 'Whoa the second goal!! We’ve won God willing, Morocco forever!' } },
    ],
    questions: [
      { q: { fr: 'D’où arrive Omar ?', en: 'Where is Omar coming from?' }, opts: { fr: ['Du travail (lkhedma)', 'De l’aéroport', 'De la plage'], en: ['From work (lkhedma)', 'From the airport', 'From the beach'] }, correct: 0, exp: { fr: '« Yallah wselt men lkhedma » = je viens d’arriver du travail.', en: '"Lkhedma" = work.' } },
      { q: { fr: 'Quel est le score quand Omar arrive ?', en: 'What is the score when Omar arrives?' }, opts: { fr: ['0 à 0', '1 à 0 pour le Maroc', '3 à 2'], en: ['0–0', '1–0 for Morocco', '3–2'] }, correct: 1, exp: { fr: '« Wa7ed l zero l lmghrib » = 1-0 pour le Maroc.', en: '"Wa7ed l zero" = 1 to 0.' } },
      { q: { fr: 'Que commande Omar au serveur ?', en: 'What does Omar order from the waiter?' }, opts: { fr: ['Deux cafés moitié-lait (jouj ness ness)', 'Deux thés glacés', 'Deux sandwichs'], en: ['Two half-milk coffees (jouj ness ness)', 'Two iced teas', 'Two sandwiches'] }, correct: 0, exp: { fr: '« Ness ness » est le célèbre café marocain moitié café, moitié lait.', en: '"Ness ness" = half coffee, half milk.' } },
      { q: { fr: 'Que se passe-t-il à la fin du dialogue ?', en: 'What happens at the end of the dialogue?' }, opts: { fr: ['La télé tombe en panne', 'Le Maroc marque un deuxième but', 'Ils quittent le café'], en: ['The TV breaks', 'Morocco scores a second goal', 'They leave the café'] }, correct: 1, exp: { fr: '« Lbit ttani » = le deuxième but !', en: '"Lbit ttani" = the second goal!' } },
    ],
  },
  // 8. Chez l'épicier du quartier (moul l-7anout)
  {
    id: 'sit_epicier_quartier',
    theme: 'shopping',
    levelTag: 10,
    accent: 'emerald',
    title: { fr: 'Chez l’épicier du quartier', en: 'At the corner grocery shop', es: 'En la tienda del barrio', it: 'Dal droghiere di quartiere', de: 'Beim Tante-Emma-Laden', nl: 'Bij de buurtwinkel' },
    setting: { fr: 'Sara passe chez moul l-7anout acheter du lait, des œufs et du fromage.', en: 'Sara stops by the corner shop for milk, eggs and cheese.' },
    dialogue: [
      { speaker: 'Sara', darijaLatin: 'Salam 3emmi Brahim! 3tini itrou d l7lib w setta d lbid 3afak.', darijaArabic: 'السلام عمي براهيم! عطيني يطرو د الحليب وستة د البيض عافاك.', tr: { fr: 'Bonjour oncle Brahim ! Donne-moi un litre de lait et six œufs s’il te plaît.', en: 'Hello uncle Brahim! Give me a liter of milk and six eggs please.' } },
      { speaker: 'Épicier', darijaLatin: 'Mer7ba a benti! Ha houma. Chi 7aja okhra?', darijaArabic: 'مرحبا أبنتي! ها هوما. شي حاجة أخرى؟', tr: { fr: 'Bienvenue ma fille ! Les voilà. Autre chose ?', en: 'Welcome daughter! Here you go. Anything else?' } },
      { speaker: 'Sara', darijaLatin: 'Iyyeh, bakiya d lfermaj w wahd danoun. Ch7al f l7sab?', darijaArabic: 'إييه، باكية د الفرماج وواحد دانون. شحال فالحساب؟', tr: { fr: 'Oui, un paquet de fromage et un yaourt. Combien ça fait ?', en: 'Yes, a pack of cheese and a yogurt. What’s the total?' } },
      { speaker: 'Épicier', darijaLatin: 'Tlatin derhem a benti. Ha sserf dyalek, sellem 3la ddar!', darijaArabic: 'تلاتين درهم أبنتي. ها الصرف ديالك، سلم على الدار!', tr: { fr: 'Trente dirhams ma fille. Voilà ta monnaie, passe le bonjour à la famille !', en: 'Thirty dirhams dear. Here’s your change, say hi to your family!' } },
    ],
    questions: [
      { q: { fr: 'Combien d’œufs Sara achète-t-elle ?', en: 'How many eggs does Sara buy?' }, opts: { fr: ['Six œufs (setta)', 'Douze œufs', 'Deux œufs'], en: ['Six eggs (setta)', 'Twelve eggs', 'Two eggs'] }, correct: 0, exp: { fr: '« Setta d lbid » = six œufs.', en: '"Setta d lbid" = six eggs.' } },
      { q: { fr: 'Quels deux produits ajoute-t-elle ensuite ?', en: 'Which two items does she add next?' }, opts: { fr: ['Fromage et yaourt', 'Poulet et riz', 'Sucre et sel'], en: ['Cheese and yogurt', 'Chicken and rice', 'Sugar and salt'] }, correct: 0, exp: { fr: '« Lfermaj » = fromage, « danoun » = yaourt.', en: '"Lfermaj" = cheese, "danoun" = yogurt.' } },
      { q: { fr: 'Quel est le montant total ?', en: 'What is the total amount?' }, opts: { fr: ['15 dirhams', '30 dirhams (tlatin)', '80 dirhams'], en: ['15 dirhams', '30 dirhams (tlatin)', '80 dirhams'] }, correct: 1, exp: { fr: '« Tlatin derhem » = 30 dirhams.', en: '"Tlatin" = thirty.' } },
      { q: { fr: 'Que lui dit l’épicier à la fin ?', en: 'What does the grocer say at the end?' }, opts: { fr: ['Passe le bonjour à la famille', 'Reviens demain', 'Le magasin ferme'], en: ['Say hello to the family', 'Come back tomorrow', 'The shop is closing'] }, correct: 0, exp: { fr: '« Sellem 3la ddar » = passe le bonjour à la maison / famille.', en: '"Sellem 3la ddar" = send greetings to the family.' } },
    ],
  },
  // 9. Au marché des légumes
  {
    id: 'sit_marchand_legumes',
    theme: 'shopping',
    levelTag: 16,
    accent: 'saffron',
    title: { fr: 'Chez le marchand de légumes', en: 'At the vegetable market', es: 'En el mercado de verduras', it: 'Dal fruttivendolo', de: 'Auf dem Gemüsemarkt', nl: 'Op de groentemarkt' },
    setting: { fr: 'Yassine fait les courses de légumes frais et négocie un bouquet de menthe.', en: 'Yassine buys fresh vegetables and asks for a bunch of fresh mint.' },
    dialogue: [
      { speaker: 'Yassine', darijaLatin: 'Salam khouya! Bch7al lkilou d batata w maticha lyoum?', darijaArabic: 'السلام خويا! بشحال الكيلو د بطاطا ومطيشة اليوم؟', tr: { fr: 'Bonjour frère ! Combien le kilo de pommes de terre et de tomates aujourd’hui ?', en: 'Hi brother! How much per kilo for potatoes and tomatoes today?' } },
      { speaker: 'Marchand', darijaLatin: 'Batata b khemsa derhem w maticha b seb3a, koulchi tri!', darijaArabic: 'بطاطا بخمسة درهم ومطيشة بسبعة، كلشي طري!', tr: { fr: 'Les pommes de terre à 5 dirhams et les tomates à 7, tout est frais !', en: 'Potatoes are 5 dirhams and tomatoes 7, everything is fresh!' } },
      { speaker: 'Yassine', darijaLatin: '3tini jouj kilou batata, kilou maticha w kilou d lbesla.', darijaArabic: 'عطيني جوج كيلو بطاطا، كيلو مطيشة وكيلو د البصلة.', tr: { fr: 'Donne-moi deux kilos de pommes de terre, un kilo de tomates et un kilo d’oignons.', en: 'Give me two kilos of potatoes, one of tomatoes and one of onions.' } },
      { speaker: 'Marchand', darijaLatin: 'W ha wahd rebta d ne3na3 fabor men 3endi! Bssa7a!', darijaArabic: 'وها واحد الربيطة د النعناع فابور من عندي! بالصحة!', tr: { fr: 'Et voilà un bouquet de menthe gratuit de ma part ! À ta santé !', en: 'And here’s a free bunch of mint on me! Enjoy!' } },
    ],
    questions: [
      { q: { fr: 'Combien coûte le kilo de pommes de terre ?', en: 'How much is a kilo of potatoes?' }, opts: { fr: ['5 dirhams (khemsa)', '10 dirhams', '20 dirhams'], en: ['5 dirhams (khemsa)', '10 dirhams', '20 dirhams'] }, correct: 0, exp: { fr: '« Batata b khemsa derhem » = 5 dirhams.', en: '"Khemsa" = five.' } },
      { q: { fr: 'Combien coûte le kilo de tomates ?', en: 'How much is a kilo of tomatoes?' }, opts: { fr: ['3 dirhams', '7 dirhams (seb3a)', '15 dirhams'], en: ['3 dirhams', '7 dirhams (seb3a)', '15 dirhams'] }, correct: 1, exp: { fr: '« Maticha b seb3a » = 7 dirhams.', en: '"Seb3a" = seven.' } },
      { q: { fr: 'Quel troisième légume Yassine prend-il ?', en: 'Which third vegetable does Yassine buy?' }, opts: { fr: ['Des aubergines', 'Des oignons (lbesla)', 'Des petits pois'], en: ['Eggplants', 'Onions (lbesla)', 'Peas'] }, correct: 1, exp: { fr: '« Kilou d lbesla » = un kilo d’oignons.', en: '"Lbesla" = onions.' } },
      { q: { fr: 'Qu’offre gratuitement le marchand ?', en: 'What does the vendor give for free?' }, opts: { fr: ['Un bouquet de menthe (ne3na3 fabor)', 'Un kilo de bananes', 'Un sac en cuir'], en: ['A bunch of mint (ne3na3 fabor)', 'A kilo of bananas', 'A leather bag'] }, correct: 0, exp: { fr: '« Fabor » = gratuit !', en: '"Fabor" = free!' } },
    ],
  },
  // 10. Négocier des babouches au souk
  {
    id: 'sit_negocier_babouches',
    theme: 'shopping',
    levelTag: 32,
    accent: 'terracotta',
    title: { fr: 'Négocier des babouches au souk', en: 'Bargaining for babouches at the souk', es: 'Regatear babuchas en el zoco', it: 'Contrattare babucce al souk', de: 'Im Souk um Babouches handeln', nl: 'Onderhandelen over babouches in de soek' },
    setting: { fr: 'Inès négocie avec humour une paire de babouches en cuir artisanal dans la médina.', en: 'Inès bargains playfully for handmade leather babouches in the medina.' },
    dialogue: [
      { speaker: 'Inès', darijaLatin: 'Salam! Bch7al had lbelgha ssfra 3afak? Zwina bezzaf!', darijaArabic: 'السلام! بشحال هاد البلغة الصفرا عافاك؟ زوينة بزاف!', tr: { fr: 'Bonjour ! Combien coûtent ces babouches jaunes s’il te plaît ? Elles sont très belles !', en: 'Hello! How much are these yellow babouches please? They’re lovely!' } },
      { speaker: 'Artisan', darijaLatin: 'Hadi jeld asli a lalla! B myatin derhem, khedma d lyedd.', darijaArabic: 'هادي جلد أصلي ألالة! بميتين درهم، خدمة د اليد.', tr: { fr: 'C’est du cuir véritable madame ! À 200 dirhams, fait main.', en: 'Real leather madam! 200 dirhams, handmade.' } },
      { speaker: 'Inès', darijaLatin: 'Ghali chwiya a khouya! Dir m3aya mezyan, neqqes chwiya. Lekher ch7al?', darijaArabic: 'غالي شوية أخويا! دير معايا مزيان، نقص شوية. اللخر شحال؟', tr: { fr: 'Un peu cher mon frère ! Fais-moi un bon prix, baisse un peu. Ton dernier prix ?', en: 'A bit pricey brother! Give me a fair price, lower it a bit. Final price?' } },
      { speaker: 'Artisan', darijaLatin: '3la qibalek nti, khoudiha b mya w khemsin derhem. Bssa7a!', darijaArabic: 'على قبالك نتي، خديها بمية وخمسين درهم. بالصحة!', tr: { fr: 'Pour toi, prends-la à 150 dirhams. À ta santé !', en: 'Just for you, take them for 150 dirhams. Enjoy!' } },
    ],
    questions: [
      { q: { fr: 'De quelle couleur sont les babouches ?', en: 'What color are the babouches?' }, opts: { fr: ['Noires', 'Jaunes (ssfra)', 'Bleues'], en: ['Black', 'Yellow (ssfra)', 'Blue'] }, correct: 1, exp: { fr: '« Lbelgha ssfra » = les babouches jaunes.', en: '"Ssfra" = yellow (fem.).' } },
      { q: { fr: 'Quel est le prix de départ demandé par l’artisan ?', en: 'What is the artisan’s starting price?' }, opts: { fr: ['100 dirhams', '200 dirhams (myatin)', '400 dirhams'], en: ['100 dirhams', '200 dirhams (myatin)', '400 dirhams'] }, correct: 1, exp: { fr: '« Myatin derhem » = 200 dirhams.', en: '"Myatin" = two hundred.' } },
      { q: { fr: 'Quelle expression Inès utilise-t-elle pour demander le dernier prix ?', en: 'What phrase does Inès use to ask for the final price?' }, opts: { fr: ['Lekher ch7al?', 'Ch7al fessa3a?', 'Fin kayn?'], en: ['Lekher ch7al?', 'Ch7al fessa3a?', 'Fin kayn?'] }, correct: 0, exp: { fr: '« Lekher ch7al? » = quel est ton dernier prix ?', en: '"Lekher ch7al?" = what’s your final price?' } },
      { q: { fr: 'À quel prix final concluent-ils l’achat ?', en: 'What final price do they agree on?' }, opts: { fr: ['120 dirhams', '150 dirhams (mya w khemsin)', '190 dirhams'], en: ['120 dirhams', '150 dirhams (mya w khemsin)', '190 dirhams'] }, correct: 1, exp: { fr: '« Mya w khemsin derhem » = 150 dirhams.', en: '"Mya w khemsin" = 150.' } },
    ],
  },
  // 11. Chez le tailleur pour une djellaba
  {
    id: 'sit_tailleur_jellaba',
    theme: 'shopping',
    levelTag: 44,
    accent: 'majorelle',
    title: { fr: 'Chez le tailleur de djellaba', en: 'At the djellaba tailor', es: 'En el sastre de chilabas', it: 'Dal sarto per una djellaba', de: 'Beim Djellaba-Schneider', nl: 'Bij de djellaba-kleermaker' },
    setting: { fr: 'Samir commande une djellaba bleue sur mesure pour l’Aïd.', en: 'Samir orders a custom blue djellaba for Eid.' },
    dialogue: [
      { speaker: 'Samir', darijaLatin: 'Salam m3ellem! Bghit nkheyyet wahd ljellaba l l3id, b lloun zreq.', darijaArabic: 'السلام معلم! بغيت نخيط واحد الجلابة للعيد، باللون الزرق.', tr: { fr: 'Bonjour maître artisan ! Je veux faire coudre une djellaba pour l’Aïd, en bleu.', en: 'Hello master tailor! I’d like a blue djellaba tailored for Eid.' } },
      { speaker: 'Tailleur', darijaLatin: 'Mer7ba! Zreq fate7 wella meghlouq? W bghiti ttoub khfif l ssif?', darijaArabic: 'مرحبا! الزرق فاتح ولا مغلوق؟ وبغيتي التوب خفيف للصيف؟', tr: { fr: 'Bienvenue ! Bleu clair ou foncé ? Et tu veux un tissu léger pour l’été ?', en: 'Welcome! Light or dark blue? And light fabric for summer?' } },
      { speaker: 'Samir', darijaLatin: 'Zreq meghlouq w toub khfif 3afak. Imta tkoun wajda?', darijaArabic: 'زرق مغلوق وتوب خفيف عافاك. إمتى تكون واجدة؟', tr: { fr: 'Bleu foncé et tissu léger s’il vous plaît. Quand sera-t-elle prête ?', en: 'Dark blue and light fabric please. When will it be ready?' } },
      { speaker: 'Tailleur', darijaLatin: 'Simana jaya nhar lkhmis nchallah! Aji nakhoud lik lqyas daba.', darijaArabic: 'السيمانة الجاية نهار الخميس إن شاء الله! أجي ناخد ليك القياس دابا.', tr: { fr: 'La semaine prochaine jeudi si Dieu le veut ! Viens, je prends tes mesures maintenant.', en: 'Next week on Thursday God willing! Come, let me take your measurements now.' } },
    ],
    questions: [
      { q: { fr: 'Pour quelle occasion Samir commande-t-il la djellaba ?', en: 'For what occasion is Samir ordering the djellaba?' }, opts: { fr: ['Pour l’Aïd (l3id)', 'Pour le travail', 'Pour le sport'], en: ['For Eid (l3id)', 'For work', 'For sports'] }, correct: 0, exp: { fr: '« L l3id » = pour l’Aïd.', en: '"L l3id" = for Eid.' } },
      { q: { fr: 'Quelle teinte exacte choisit-il ?', en: 'Which exact shade does he pick?' }, opts: { fr: ['Bleu clair', 'Bleu foncé (zreq meghlouq)', 'Vert clair'], en: ['Light blue', 'Dark blue (zreq meghlouq)', 'Light green'] }, correct: 1, exp: { fr: '« Meghlouq » = foncé ; « fate7 » = clair.', en: '"Meghlouq" = dark; "fate7" = light.' } },
      { q: { fr: 'Quel type de tissu préfère-t-il ?', en: 'What kind of fabric does he want?' }, opts: { fr: ['Un tissu léger (khfif)', 'Un tissu très épais', 'Du cuir'], en: ['Light fabric (khfif)', 'Very heavy fabric', 'Leather'] }, correct: 0, exp: { fr: '« Toub khfif » = tissu léger pour l’été.', en: '"Khfif" = light.' } },
      { q: { fr: 'Quel jour la djellaba sera-t-elle prête ?', en: 'Which day will it be ready?' }, opts: { fr: ['Demain matin', 'Jeudi prochain (nhar lkhmis)', 'Dans deux mois'], en: ['Tomorrow morning', 'Next Thursday (nhar lkhmis)', 'In two months'] }, correct: 1, exp: { fr: '« Simana jaya nhar lkhmis » = jeudi de la semaine prochaine.', en: '"Nhar lkhmis" = Thursday.' } },
    ],
  },
  // 12. Chez le marchand d'épices (3ettar)
  {
    id: 'sit_epicier_epices',
    theme: 'shopping',
    levelTag: 52,
    accent: 'saffron',
    title: { fr: 'Chez le marchand d’épices', en: 'At the spice merchant', es: 'En la tienda de especias', it: 'Dal mercante di spezie', de: 'Beim Gewürzhändler', nl: 'Bij de kruidenhandelaar' },
    setting: { fr: 'Amina achète des épices fraîchement moulues pour ses tajines.', en: 'Amina buys freshly ground spices for her tagines.' },
    dialogue: [
      { speaker: 'Amina', darijaLatin: 'Salam! Bghit l3etriya d ttajin: lkherqoum, skinjbir w tte7mira.', darijaArabic: 'السلام! بغيت العطرية د الطاجين: الخرقوم، سكينجبير والتحميرة.', tr: { fr: 'Bonjour ! Je voudrais des épices pour tajine : curcuma, gingembre et paprika.', en: 'Hello! I want tagine spices: turmeric, ginger and paprika.' } },
      { speaker: 'Épicier', darijaLatin: 'Koulchi methoun lyoum a lalla! W ras l7anout d lrfisa, bghitih?', darijaArabic: 'كلشي مطحون اليوم ألالة! وراس الحانوت د الرفيسة، بغيتيه؟', tr: { fr: 'Tout est moulu aujourd’hui madame ! Et du ras el-hanout pour la rfissa, tu en veux ?', en: 'Everything was ground today madam! And ras el-hanout for rfissa, want some?' } },
      { speaker: 'Amina', darijaLatin: 'Iyyeh, 3tini chwiya d ras l7anout w wahd qer3a d ma zher.', darijaArabic: 'إييه، عطيني شوية د راس الحانوت وواحد القرعة د ما زهر.', tr: { fr: 'Oui, donne-moi un peu de ras el-hanout et une bouteille d’eau de fleur d’oranger.', en: 'Yes, give me some ras el-hanout and a bottle of orange blossom water.' } },
      { speaker: 'Épicier', darijaLatin: 'Chemm had rri7a! Hada ze3fran 7orr d Taliouine ila bghiti tjerbi.', darijaArabic: 'شم هاد الريحة! هادا زعفران حر د تاليوين إلا بغيتي تجربي.', tr: { fr: 'Sens cette odeur ! Voici du vrai safran de Taliouine si tu veux essayer.', en: 'Smell that aroma! Here is genuine Taliouine saffron if you want to try.' } },
    ],
    questions: [
      { q: { fr: 'Quelles trois épices Amina demande-t-elle en premier ?', en: 'Which three spices does Amina ask for first?' }, opts: { fr: ['Curcuma, gingembre et paprika', 'Sel, poivre et menthe', 'Cannelle, thym et ail'], en: ['Turmeric, ginger and paprika', 'Salt, pepper and mint', 'Cinnamon, thyme and garlic'] }, correct: 0, exp: { fr: '« Kherqoum » = curcuma, « skinjbir » = gingembre, « te7mira » = paprika.', en: 'Turmeric, ginger and paprika.' } },
      { q: { fr: 'Pour quel plat le vendeur propose-t-il du ras l-7anout ?', en: 'For which dish does the vendor suggest ras el-hanout?' }, opts: { fr: ['Pour la rfissa', 'Pour la salade', 'Pour les crêpes'], en: ['For rfissa', 'For salad', 'For pancakes'] }, correct: 0, exp: { fr: '« Ras l7anout d lrfisa ».', en: 'Ras el-hanout for rfissa.' } },
      { q: { fr: 'Quelle bouteille Amina ajoute-t-elle ?', en: 'What bottle does Amina add?' }, opts: { fr: ['Huile d’argan', 'Eau de fleur d’oranger (ma zher)', 'Vinaigre'], en: ['Argan oil', 'Orange blossom water (ma zher)', 'Vinegar'] }, correct: 1, exp: { fr: '« Ma zher » = eau de fleur d’oranger.', en: '"Ma zher" = orange blossom water.' } },
      { q: { fr: 'D’où vient le safran présenté par le vendeur ?', en: 'Where is the vendor’s saffron from?' }, opts: { fr: ['De Tanger', 'De Taliouine', 'De Casablanca'], en: ['Tangier', 'Taliouine', 'Casablanca'] }, correct: 1, exp: { fr: 'Taliouine est la capitale marocaine du safran (« ze3fran 7orr »).', en: 'Taliouine is Morocco’s saffron capital.' } },
    ],
  },
  // 13. À la banque : retrait et monnaie
  {
    id: 'sit_banque_retrait',
    theme: 'shopping',
    levelTag: 60,
    accent: 'majorelle',
    title: { fr: 'À la banque : retirer des dirhams', en: 'At the bank: withdrawing dirhams', es: 'En el banco: sacar dírhams', it: 'In banca: prelevare dirham', de: 'Bei der Bank: Dirham abheben', nl: 'Bij de bank: dirhams opnemen' },
    setting: { fr: 'Tariq a besoin de petites coupures en espèces au guichet bancaire.', en: 'Tariq needs small cash bills at the bank counter.' },
    dialogue: [
      { speaker: 'Tariq', darijaLatin: 'Salam! Bghit nkhrej alf derhem kach men l7sab dyali 3afak.', darijaArabic: 'السلام! بغيت نخرج ألف درهم كاش من الحساب ديالي عافاك.', tr: { fr: 'Bonjour ! Je voudrais retirer mille dirhams en espèces de mon compte s’il vous plaît.', en: 'Hello! I’d like to withdraw 1,000 dirhams cash from my account please.' } },
      { speaker: 'Employé', darijaLatin: 'Mer7ba a sidi! 3tini lakart nasyonal wella lpaspor 3afak.', darijaArabic: 'مرحبا أسيدي! عطيني لاكارط ناسيونال ولا الباسبور عافاك.', tr: { fr: 'Bienvenue monsieur ! Donnez-moi votre carte nationale ou votre passeport s’il vous plaît.', en: 'Welcome sir! Please give me your national ID or passport.' } },
      { speaker: 'Tariq', darijaLatin: 'Ha lpaspor! W 3afak bghit sserf: wraq d 3echrin w khemsin derhem.', darijaArabic: 'ها الباسبور! وعافاك بغيت الصرف: وراق د عشرين وخمسين درهم.', tr: { fr: 'Voici le passeport ! Et je voudrais de la monnaie : des billets de 20 et 50 dirhams.', en: 'Here is the passport! And please give me small bills: 20 and 50 dirham notes.' } },
      { speaker: 'Employé', darijaLatin: 'Machi mouchkil! Sini hna 3afak, w ha lflous dyalek. Nhar mezyan!', darijaArabic: 'ماشي مشكيل! سيني هنا عافاك، وها الفلوس ديالك. نهار مزيان!', tr: { fr: 'Pas de problème ! Signez ici s’il vous plaît, et voici votre argent. Bonne journée !', en: 'No problem! Sign here please, and here is your cash. Have a great day!' } },
    ],
    questions: [
      { q: { fr: 'Quelle somme Tariq retire-t-il ?', en: 'How much does Tariq withdraw?' }, opts: { fr: ['200 dirhams', '1 000 dirhams (alf derhem)', '5 000 dirhams'], en: ['200 dirhams', '1,000 dirhams (alf derhem)', '5,000 dirhams'] }, correct: 1, exp: { fr: '« Alf derhem » = mille dirhams.', en: '"Alf" = one thousand.' } },
      { q: { fr: 'Quel document d’identité Tariq présente-t-il ?', en: 'Which ID document does Tariq show?' }, opts: { fr: ['Son passeport (lpaspor)', 'Son permis de conduire', 'Sa carte d’étudiant'], en: ['His passport (lpaspor)', 'Driver’s license', 'Student card'] }, correct: 0, exp: { fr: '« Ha lpaspor » = voici le passeport.', en: '"Lpaspor" = passport.' } },
      { q: { fr: 'Quels billets demande-t-il en particulier ?', en: 'Which banknotes does he ask for?' }, opts: { fr: ['Des billets de 200 dirhams uniquement', 'Des billets de 20 et 50 dirhams', 'Un chèque'], en: ['Only 200 dirham notes', '20 and 50 dirham notes', 'A check'] }, correct: 1, exp: { fr: '« Wraq d 3echrin w khemsin derhem ».', en: '20 and 50 dirham bills.' } },
      { q: { fr: 'Que doit faire Tariq avant de recevoir son argent ?', en: 'What must Tariq do before getting the cash?' }, opts: { fr: ['Signer le reçu (sini hna)', 'Appeler son patron', 'Attendre demain'], en: ['Sign the slip (sini hna)', 'Call his boss', 'Wait till tomorrow'] }, correct: 0, exp: { fr: '« Sini hna » = signe ici.', en: '"Sini hna" = sign here.' } },
    ],
  },
  // 14. Échanger une pointure à la qisariya
  {
    id: 'sit_echange_chaussures',
    theme: 'shopping',
    levelTag: 42,
    accent: 'emerald',
    title: { fr: 'Échanger une pointure à la qisariya', en: 'Exchanging a shoe size at the gallery', es: 'Cambiar de talla en la galería', it: 'Cambiare taglia in galleria', de: 'Schuhgröße umtauschen', nl: 'Schoenmaat ruilen in de galerij' },
    setting: { fr: 'Youssef revient changer des baskets trop petites achetées la veille.', en: 'Youssef returns to exchange sneakers that are too small.' },
    dialogue: [
      { speaker: 'Youssef', darijaLatin: 'Salam khouya! Chrit had ssberdila lbare7 walakin jatni sghira chwiya.', darijaArabic: 'السلام خويا! شريت هاد السبرديلة البارح ولكن جاتني صغيرة شوية.', tr: { fr: 'Bonjour frère ! J’ai acheté ces baskets hier mais elles me vont un peu petites.', en: 'Hi brother! I bought these sneakers yesterday but they’re a bit small.' } },
      { speaker: 'Vendeur', darijaLatin: 'Mar7ba! Wash bghiti tbeddelha b qyas kber? Achmen nemra katlbes?', darijaArabic: 'مرحبا! واش بغيتي تبدلها بقياس كبر؟ أشمن نمرة كتلبس؟', tr: { fr: 'Bienvenue ! Tu veux les échanger contre une taille au-dessus ? Quelle pointure fais-tu ?', en: 'Welcome! Want to swap for a bigger size? What size do you wear?' } },
      { speaker: 'Youssef', darijaLatin: 'Hadi wa7ed w reb3in, 3tini tnayn w reb3in f nefs lloun lk7el 3afak.', darijaArabic: 'هادي واحد وربعين، عطيني تنين وربعين فنفس اللون الكحل عافاك.', tr: { fr: 'Celle-ci est du 41, donne-moi du 42 dans la même couleur noire s’il te plaît.', en: 'This is 41, give me 42 in the same black color please.' } },
      { speaker: 'Vendeur', darijaLatin: 'Ha hiya jerrbha! Tbarkellah, jat m3ak merta7a. Bssa7a!', darijaArabic: 'ها هي جربها! تبارك الله، جات معاك مرتاحة. بالصحة!', tr: { fr: 'Tiens essaie-la ! Super, elle te va confortablement. À ta santé !', en: 'Here try it on! Great, it fits comfortably. Enjoy!' } },
    ],
    questions: [
      { q: { fr: 'Quand Youssef a-t-il acheté les baskets ?', en: 'When did Youssef buy the sneakers?' }, opts: { fr: ['Hier (lbare7)', 'Il y a un mois', 'Ce matin'], en: ['Yesterday (lbare7)', 'A month ago', 'This morning'] }, correct: 0, exp: { fr: '« Chrit… lbare7 » = j’ai acheté hier.', en: '"Lbare7" = yesterday.' } },
      { q: { fr: 'Quel est le problème avec la paire achetée ?', en: 'What is wrong with the pair he bought?' }, opts: { fr: ['Elle est cassée', 'Elle est un peu petite (sghira chwiya)', 'Elle est sale'], en: ['It’s broken', 'It’s a bit small (sghira chwiya)', 'It’s dirty'] }, correct: 1, exp: { fr: '« Jatni sghira chwiya » = elle m’est un peu petite.', en: '"Sghira chwiya" = a little small.' } },
      { q: { fr: 'Quelle nouvelle pointure demande-t-il ?', en: 'What new size does he ask for?' }, opts: { fr: ['39', '42 (tnayn w reb3in)', '45'], en: ['39', '42 (tnayn w reb3in)', '45'] }, correct: 1, exp: { fr: 'Il passe de 41 à 42 (« tnayn w reb3in »).', en: 'He switches from 41 to 42.' } },
      { q: { fr: 'De quelle couleur sont les baskets ?', en: 'What color are the sneakers?' }, opts: { fr: ['Rouges', 'Noires (lk7el)', 'Blanches'], en: ['Red', 'Black (lk7el)', 'White'] }, correct: 1, exp: { fr: '« Nefs lloun lk7el » = la même couleur noire.', en: '"Lk7el" = black.' } },
    ],
  },
  // 15. À l'aéroport : arrivée et valise
  {
    id: 'sit_aeroport_douane',
    theme: 'travel',
    levelTag: 14,
    accent: 'majorelle',
    title: { fr: 'À l’aéroport de Casablanca', en: 'At Casablanca airport', es: 'En el aeropuerto de Casablanca', it: 'All’aeroporto di Casablanca', de: 'Am Flughafen Casablanca', nl: 'Op de luchthaven van Casablanca' },
    setting: { fr: 'Hajar passe le contrôle à l’aéroport et retrouve son frère dehors.', en: 'Hajar clears airport arrivals and meets her brother outside.' },
    dialogue: [
      { speaker: 'Agent', darijaLatin: 'Salam, mer7ba bik f lmghrib! Lpaspor dyalek 3afak. Ch7al ghadi tbqay?', darijaArabic: 'السلام، مرحبا بيك فالمغرب! الباسبور ديالك عافاك. شحال غادي تبقاي؟', tr: { fr: 'Bonjour, bienvenue au Maroc ! Votre passeport s’il vous plaît. Combien de temps restez-vous ?', en: 'Hello, welcome to Morocco! Your passport please. How long are you staying?' } },
      { speaker: 'Hajar', darijaLatin: 'Choukran! Ghadi nbqa jouj simanat f l3otla 3end l3a2ila.', darijaArabic: 'شكرا! غادي نبقى جوج سيمانات فالعطلة عند العائلة.', tr: { fr: 'Merci ! Je vais rester deux semaines en vacances chez la famille.', en: 'Thanks! I’ll stay two weeks on vacation with family.' } },
      { speaker: 'Frère', darijaLatin: '3la slamtek a Hajar! Tw7echtek bezzaf! Aji nhezz 3lik lbaliza.', darijaArabic: 'على سلامتك أهجر! توحشتك بزاف! أجي نهز عليك الباليزة.', tr: { fr: 'Content que tu sois bien arrivée Hajar ! Tu m’as tellement manqué ! Viens je porte ta valise.', en: 'Welcome safely Hajar! I missed you so much! Let me carry your suitcase.' } },
      { speaker: 'Hajar', darijaLatin: 'Llah yselmek a khouya! Tteyyara weslat bekri, w ana fer7ana bezzaf!', darijaArabic: 'الله يسلمك أخويا! الطيارة وصلات بكري، وأنا فرحانة بزاف!', tr: { fr: 'Merci mon frère ! L’avion est arrivé tôt, et je suis trop contente !', en: 'Thank you brother! The plane landed early, and I’m so happy!' } },
    ],
    questions: [
      { q: { fr: 'Combien de temps Hajar reste-t-elle au Maroc ?', en: 'How long is Hajar staying in Morocco?' }, opts: { fr: ['Trois jours', 'Deux semaines (jouj simanat)', 'Un an'], en: ['Three days', 'Two weeks (jouj simanat)', 'One year'] }, correct: 1, exp: { fr: '« Jouj simanat » = deux semaines.', en: '"Jouj simanat" = two weeks.' } },
      { q: { fr: 'Chez qui passe-t-elle ses vacances ?', en: 'Who is she staying with?' }, opts: { fr: ['Chez sa famille (3end l3a2ila)', 'À l’hôtel', 'Chez un collègue'], en: ['With her family (3end l3a2ila)', 'At a hotel', 'With a colleague'] }, correct: 0, exp: { fr: '« 3end l3a2ila » = chez la famille.', en: '"L3a2ila" = family.' } },
      { q: { fr: 'Que propose son frère pour l’aider ?', en: 'How does her brother offer to help?' }, opts: { fr: ['De porter sa valise (nhezz 3lik lbaliza)', 'D’acheter un billet', 'De louer un vélo'], en: ['To carry her suitcase (nhezz 3lik lbaliza)', 'To buy a ticket', 'To rent a bike'] }, correct: 0, exp: { fr: '« Nhezz 3lik lbaliza » = je porte ta valise.', en: '"Lbaliza" = suitcase.' } },
      { q: { fr: 'Comment est arrivé l’avion ?', en: 'How did the plane arrive?' }, opts: { fr: ['Très en retard', 'En avance / tôt (bekri)', 'Annulé'], en: ['Very late', 'Early (bekri)', 'Cancelled'] }, correct: 1, exp: { fr: '« Tteyyara weslat bekri » = l’avion est arrivé tôt.', en: '"Bekri" = early.' } },
    ],
  },
  // 16. Prendre un grand taxi collectif
  {
    id: 'sit_grand_taxi_route',
    theme: 'travel',
    levelTag: 26,
    accent: 'terracotta',
    title: { fr: 'Prendre un grand taxi collectif', en: 'Taking a shared grand taxi', es: 'Tomar un grand taxi colectivo', it: 'Prendere un grand taxi collettivo', de: 'Mit dem Sammeltaxi fahren', nl: 'Een gedeelde grand taxi nemen' },
    setting: { fr: 'Adam cherche une place en grand taxi pour aller de Rabat à Kénitra.', en: 'Adam looks for a seat in a shared grand taxi from Rabat to Kénitra.' },
    dialogue: [
      { speaker: 'Adam', darijaLatin: 'Salam! Wash had ttaksi lkbir ghadi l Qnitra?', darijaArabic: 'السلام! واش هاد الطاكسي الكبير غادي لقنيطرة؟', tr: { fr: 'Bonjour ! Est-ce que ce grand taxi va à Kénitra ?', en: 'Hello! Is this grand taxi going to Kénitra?' } },
      { speaker: 'Chauffeur', darijaLatin: 'Iyyeh a khouya, bqat blasa we7da lqeddam! B 3echrin derhem.', darijaArabic: 'إييه أخويا، بقات بلاصة وحدة لقدام! بعشرين درهم.', tr: { fr: 'Oui mon frère, il reste une seule place devant ! À 20 dirhams.', en: 'Yes brother, one seat left in front! 20 dirhams.' } },
      { speaker: 'Adam', darijaLatin: 'Wa3er! Imta ghadi nte7erkou? Ana zreban chwiya.', darijaArabic: 'واعر! إمتى غادي نتحركو؟ أنا زربان شوية.', tr: { fr: 'Génial ! Quand est-ce qu’on part ? Je suis un peu pressé.', en: 'Awesome! When are we leaving? I’m in a bit of a hurry.' } },
      { speaker: 'Chauffeur', darijaLatin: 'Daba nit, tta7na kmlin! Rkeb w sedd lbab, triq sslama!', darijaArabic: 'دابا نيت، حنا كاملين! ركب وسد الباب، طريق السلامة!', tr: { fr: 'Tout de suite, on est au complet ! Monte et ferme la porte, bonne route !', en: 'Right now, we’re full! Hop in and close the door, safe trip!' } },
    ],
    questions: [
      { q: { fr: 'Quelle est la destination du grand taxi ?', en: 'Where is the grand taxi heading?' }, opts: { fr: ['Kénitra (Qnitra)', 'Agadir', 'Oujda'], en: ['Kénitra (Qnitra)', 'Agadir', 'Oujda'] }, correct: 0, exp: { fr: '« Ghadi l Qnitra » = va à Kénitra.', en: 'Heading to Kénitra.' } },
      { q: { fr: 'Où se trouve la dernière place libre ?', en: 'Where is the last available seat?' }, opts: { fr: ['À l’arrière', 'À l’avant (lqeddam)', 'Il n’y a plus de place'], en: ['In the back', 'In front (lqeddam)', 'No seat left'] }, correct: 1, exp: { fr: '« Blasa we7da lqeddam » = une place devant.', en: '"Lqeddam" = in front.' } },
      { q: { fr: 'Combien coûte le trajet ?', en: 'How much is the ride?' }, opts: { fr: ['10 dirhams', '20 dirhams (3echrin)', '100 dirhams'], en: ['10 dirhams', '20 dirhams (3echrin)', '100 dirhams'] }, correct: 1, exp: { fr: '« B 3echrin derhem » = 20 dirhams.', en: '20 dirhams.' } },
      { q: { fr: 'Pourquoi le taxi part-il immédiatement ?', en: 'Why does the taxi leave immediately?' }, opts: { fr: ['Tous les passagers sont complets', 'Il pleut fort', 'C’est la nuit'], en: ['All seats are filled', 'Heavy rain', 'It’s nighttime'] }, correct: 0, exp: { fr: '« 7na kamlin » = nous sommes au complet.', en: '"7na kamlin" = we are full.' } },
    ],
  },
  // 17. À la gare : billet de train
  {
    id: 'sit_billet_train_casa',
    theme: 'travel',
    levelTag: 30,
    accent: 'emerald',
    title: { fr: 'À la gare : billet de train', en: 'At the train station: buying a ticket', es: 'En la estación: billete de tren', it: 'In stazione: biglietto del treno', de: 'Am Bahnhof: Zugticket kaufen', nl: 'Op het station: treinkaartje kopen' },
    setting: { fr: 'Sonia achète un billet de train pour Tanger et demande l’heure du départ.', en: 'Sonia buys a train ticket to Tangier and checks the departure time.' },
    dialogue: [
      { speaker: 'Sonia', darijaLatin: 'Salam! Bghit wahd lwerqa d ttran l Tanja 3afak, lyoum f l3chiya.', darijaArabic: 'السلام! بغيت واحد الورقة د التران لطنجة عافاك، اليوم فالعشية.', tr: { fr: 'Bonjour ! Je voudrais un billet de train pour Tanger s’il vous plaît, cet après-midi.', en: 'Hello! I’d like a train ticket to Tangier please, this afternoon.' } },
      { speaker: 'Guichetier', darijaLatin: 'Kayn tran m3a tlata w ttran d lBoraq m3a reb3a. Achmen wa7ed bghiti?', darijaArabic: 'كاين تران مع التلاتة والتران د البراق مع الربعة. أشمن واحد بغيتي؟', tr: { fr: 'Il y a un train à 15h et le TGV Al Boraq à 16h. Lequel veux-tu ?', en: 'There’s a train at 3pm and the Al Boraq high-speed train at 4pm. Which one?' } },
      { speaker: 'Sonia', darijaLatin: '3tini lBoraq d reb3a, daraja taniya 3afak. Wach ymken nkhelles b lakart?', darijaArabic: 'عطيني البراق د الربعة، الدرجة التانية عافاك. واش يمكن نخلص بلاكارط؟', tr: { fr: 'Donne-moi l’Al Boraq de 16h, en deuxième classe s’il te plaît. Je peux payer par carte ?', en: 'Give me the 4pm Al Boraq, second class please. Can I pay by card?' } },
      { speaker: 'Guichetier', darijaLatin: 'Iyyeh, makayn mouchkil! Ttran kaykhrej men rrasif jouj. Triq sslama!', darijaArabic: 'إييه، ماكاين مشكيل! التران كيخرج من الرصيف جوج. طريق السلامة!', tr: { fr: 'Oui, pas de problème ! Le train part du quai numéro 2. Bon voyage !', en: 'Yes, no problem! The train departs from platform 2. Safe travels!' } },
    ],
    questions: [
      { q: { fr: 'Vers quelle ville voyage Sonia ?', en: 'Which city is Sonia traveling to?' }, opts: { fr: ['Tanger (Tanja)', 'Fès', 'Marrakech'], en: ['Tangier (Tanja)', 'Fez', 'Marrakech'] }, correct: 0, exp: { fr: '« L Tanja » = vers Tanger.', en: '"Tanja" = Tangier.' } },
      { q: { fr: 'Quel train choisit-elle finalement ?', en: 'Which train does she choose?' }, opts: { fr: ['Le train de 15h', 'Le TGV Al Boraq de 16h', 'Un autocar'], en: ['The 3pm train', 'The 4pm Al Boraq', 'A coach bus'] }, correct: 1, exp: { fr: '« LBoraq d reb3a » = le TGV de 16h.', en: 'The 4pm Al Boraq.' } },
      { q: { fr: 'Comment souhaite-t-elle payer ?', en: 'How does she want to pay?' }, opts: { fr: ['Par carte bancaire (lakart)', 'En chèque', 'À crédit'], en: ['By card (lakart)', 'By check', 'On credit'] }, correct: 0, exp: { fr: '« Nkhelles b lakart » = payer par carte.', en: '"Lakart" = bank card.' } },
      { q: { fr: 'De quel quai part le train ?', en: 'Which platform does the train leave from?' }, opts: { fr: ['Quai 1', 'Quai 2 (rrasif jouj)', 'Quai 5'], en: ['Platform 1', 'Platform 2 (rrasif jouj)', 'Platform 5'] }, correct: 1, exp: { fr: '« Rrasif jouj » = quai 2.', en: '"Rrasif jouj" = platform 2.' } },
    ],
  },
  // 18. Demander son chemin dans la médina
  {
    id: 'sit_demander_chemin',
    theme: 'travel',
    levelTag: 12,
    accent: 'saffron',
    title: { fr: 'Demander son chemin dans la médina', en: 'Asking for directions in the medina', es: 'Pedir indicaciones en la medina', it: 'Chiedere indicazioni nella medina', de: 'In der Medina nach dem Weg fragen', nl: 'De weg vragen in de medina' },
    setting: { fr: 'Paul s’est un peu perdu dans les ruelles et demande la direction de la grande place.', en: 'Paul got slightly lost in the alleys and asks how to reach the main square.' },
    dialogue: [
      { speaker: 'Paul', darijaLatin: 'Sme7 liya a khouya! Tleft chwiya, fin kayna ssa7a lkbira 3afak?', darijaArabic: 'سمح ليا أخويا! تلفت شوية، فين كاينة الساحة الكبيرة عافاك؟', tr: { fr: 'Excuse-moi frère ! Je suis un peu perdu, où est la grande place s’il te plaît ?', en: 'Excuse me brother! I’m a bit lost, where is the main square please?' } },
      { speaker: 'Passant', darijaLatin: 'Hanya! Sir nichan f had zzenqa, w 7da ljame3 dour 3la limen.', darijaArabic: 'هانيا! سير نيشان فهاد الزنقة، وحدا الجامع دور على ليمن.', tr: { fr: 'Pas de souci ! Va tout droit dans cette rue, et à côté de la mosquée tourne à droite.', en: 'No worries! Go straight down this street, and by the mosque turn right.' } },
      { speaker: 'Paul', darijaLatin: 'Wash b3ida men hna wella qriba?', darijaArabic: 'واش بعيدة من هنا ولا قريبة؟', tr: { fr: 'C’est loin d’ici ou proche ?', en: 'Is it far from here or close?' } },
      { speaker: 'Passant', darijaLatin: 'Qriba bezzaf! Khemsa d dqayeq 3la rejlik w tousel. Llah y3awen!', darijaArabic: 'قريبة بزاف! خمسة د الدقايق على رجليك وتوصل. الله يعاون!', tr: { fr: 'Très proche ! Cinq minutes à pied et tu arrives. Bon courage !', en: 'Very close! Five minutes on foot and you’re there. Good luck!' } },
    ],
    questions: [
      { q: { fr: 'Que cherche Paul ?', en: 'What is Paul looking for?' }, opts: { fr: ['La grande place (ssa7a lkbira)', 'L’hôpital', 'La banque'], en: ['The main square (ssa7a lkbira)', 'The hospital', 'The bank'] }, correct: 0, exp: { fr: '« Fin kayna ssa7a lkbira? » = où est la grande place ?', en: '"Ssa7a lkbira" = the main square.' } },
      { q: { fr: 'De quel côté doit-il tourner près de la mosquée ?', en: 'Which way must he turn by the mosque?' }, opts: { fr: ['À gauche', 'À droite (3la limen)', 'Demi-tour'], en: ['Left', 'Right (3la limen)', 'U-turn'] }, correct: 1, exp: { fr: '« Dour 3la limen » = tourne à droite.', en: '"3la limen" = to the right.' } },
      { q: { fr: 'Quel repère le passant mentionne-t-il ?', en: 'Which landmark does the local mention?' }, opts: { fr: ['La mosquée (ljame3)', 'La poste', 'Le stade'], en: ['The mosque (ljame3)', 'The post office', 'The stadium'] }, correct: 0, exp: { fr: '« 7da ljame3 » = à côté de la mosquée.', en: '"Ljame3" = mosque.' } },
      { q: { fr: 'Combien de minutes à pied reste-t-il ?', en: 'How many minutes on foot does it take?' }, opts: { fr: ['5 minutes (khemsa d dqayeq)', '30 minutes', '1 heure'], en: ['5 minutes (khemsa d dqayeq)', '30 minutes', '1 hour'] }, correct: 0, exp: { fr: '« Khemsa d dqayeq 3la rejlik » = 5 minutes à pied.', en: '"Khemsa d dqayeq" = 5 minutes.' } },
    ],
  },
  // 19. À la station-service
  {
    id: 'sit_station_essence',
    theme: 'travel',
    levelTag: 36,
    accent: 'terracotta',
    title: { fr: 'À la station-service sur l’autoroute', en: 'At the highway gas station', es: 'En la gasolinera de la autopista', it: 'Alla stazione di servizio', de: 'An der Autobahntankstelle', nl: 'Bij het tankstation langs de snelweg' },
    setting: { fr: 'Driss fait le plein de gasoil et fait vérifier la pression des pneus.', en: 'Driss fills up diesel and gets his tire pressure checked.' },
    dialogue: [
      { speaker: 'Pompiste', darijaLatin: 'Salam khouya! Lisans wella mazout?', darijaArabic: 'السلام خويا! ليصانص ولا مازوط؟', tr: { fr: 'Bonjour frère ! Essence ou gasoil ?', en: 'Hello brother! Petrol or diesel?' } },
      { speaker: 'Driss', darijaLatin: 'Mazout 3afak, dir liya myatin derhem! W qelleb liya lpnowat llah ykhellik.', darijaArabic: 'مازوط عافاك، دير ليا ميتين درهم! وقلب ليا البنوات الله يخليك.', tr: { fr: 'Gasoil s’il te plaît, mets-moi pour 200 dirhams ! Et vérifie mes pneus s’il te plaît.', en: 'Diesel please, put 200 dirhams! And please check my tires.' } },
      { speaker: 'Pompiste', darijaLatin: 'Lpnowat mezyanin, ghir hada d llimen naqes chwiya d lbard, ha ana zidto.', darijaArabic: 'البنوات مزيانين، غير هادا د ليمن ناقص شوية د البرد، ها أنا زدتو.', tr: { fr: 'Les pneus sont bons, juste celui de droite manquait un peu d’air, je viens d’en ajouter.', en: 'Tires are good, just the right one was a bit low on air, I topped it up.' } },
      { speaker: 'Driss', darijaLatin: 'Llah yr7em lwalidin! Ha myatin derhem w hada bourbwar dyalek.', darijaArabic: 'الله يرحم الوالدين! ها ميتين درهم وهادا بوربوار ديالك.', tr: { fr: 'Merci infiniment ! Voilà 200 dirhams et voici un pourboire pour toi.', en: 'Thank you so much! Here’s 200 dirhams and a tip for you.' } },
    ],
    questions: [
      { q: { fr: 'Quel carburant utilise la voiture de Driss ?', en: 'Which fuel does Driss’s car use?' }, opts: { fr: ['Essence', 'Gasoil (mazout)', 'Électrique'], en: ['Petrol', 'Diesel (mazout)', 'Electric'] }, correct: 1, exp: { fr: '« Mazout » = gasoil / diesel.', en: '"Mazout" = diesel.' } },
      { q: { fr: 'Pour combien de dirhams fait-il le plein ?', en: 'How many dirhams of fuel does he ask for?' }, opts: { fr: ['100 dirhams', '200 dirhams (myatin)', '500 dirhams'], en: ['100 dirhams', '200 dirhams (myatin)', '500 dirhams'] }, correct: 1, exp: { fr: '« Dir liya myatin derhem » = mets-moi 200 dirhams.', en: '"Myatin" = 200.' } },
      { q: { fr: 'Quel pneu manquait un peu d’air ?', en: 'Which tire was slightly low on air?' }, opts: { fr: ['Celui de droite (d llimen)', 'Les quatre pneus', 'Aucun'], en: ['The right one (d llimen)', 'All four tires', 'None'] }, correct: 0, exp: { fr: '« Hada d llimen naqes chwiya ».', en: 'The right tire was a bit low.' } },
      { q: { fr: 'Que donne Driss en plus au pompiste ?', en: 'What extra does Driss give the attendant?' }, opts: { fr: ['Un pourboire (bourbwar)', 'Une bouteille d’eau', 'Un journal'], en: ['A tip (bourbwar)', 'A water bottle', 'A newspaper'] }, correct: 0, exp: { fr: '« Bourbwar » = pourboire.', en: '"Bourbwar" = tip.' } },
    ],
  },
  // 20. Chez le mécanicien : panne de voiture
  {
    id: 'sit_garagiste_panne',
    theme: 'travel',
    levelTag: 58,
    accent: 'majorelle',
    title: { fr: 'Chez le mécanicien : une panne', en: 'At the mechanic: car breakdown', es: 'En el mecánico: avería', it: 'Dal meccanico: guasto', de: 'In der Werkstatt: Autopanne', nl: 'Bij de garage: autopech' },
    setting: { fr: 'La voiture de Fouad a un problème de batterie et il consulte un mécanicien.', en: 'Fouad’s car has a battery issue and he speaks with a mechanic.' },
    dialogue: [
      { speaker: 'Fouad', darijaLatin: 'Salam m3ellem! Ttomobil dyali mabghatch tdemari had ssba7, waqila panna.', darijaArabic: 'السلام معلم! الطوموبيل ديالي مابغاتش ديماري هاد الصباح، واقيلا بانة.', tr: { fr: 'Bonjour patron ! Ma voiture n’a pas voulu démarrer ce matin, c’est peut-être une panne.', en: 'Hello mechanic! My car wouldn’t start this morning, maybe a breakdown.' } },
      { speaker: 'Mécanicien', darijaLatin: '7ell lkapo nchouf! Ah, lbatri qdima w khawyya, khassha tbeddel.', darijaArabic: 'حل الكابو نشوف! آه، الباطري قديمة وخاوية، خاصها تبدل.', tr: { fr: 'Ouvre le capot que je regarde ! Ah, la batterie est vieille et vide, il faut la changer.', en: 'Pop the hood let me check! Ah, the battery is old and dead, it needs replacing.' } },
      { speaker: 'Fouad', darijaLatin: 'Ch7al d lweqt bach tselle7ha w bch7al lbatri jdida?', darijaArabic: 'شحال د الوقت باش تصلحها وبشحال الباطري الجديدة؟', tr: { fr: 'Combien de temps pour réparer et combien coûte une batterie neuve ?', en: 'How long to fix it and how much is a new battery?' } },
      { speaker: 'Mécanicien', darijaLatin: 'Ness sa3a w tkoun wajda, w lbatri b seb3a mya derhem b lgaranti.', darijaArabic: 'نص ساعة وتكون واجدة، والباطري بسبع مية درهم بالڭارانتي.', tr: { fr: 'Une demi-heure et c’est prêt, la batterie est à 700 dirhams avec garantie.', en: 'Half an hour and it’s ready; the battery is 700 dirhams with warranty.' } },
    ],
    questions: [
      { q: { fr: 'Quel est le problème de la voiture de Fouad ?', en: 'What is wrong with Fouad’s car?' }, opts: { fr: ['Elle ne démarre pas', 'Le pare-brise est cassé', 'Les phares restent allumés'], en: ['It won’t start', 'Broken windshield', 'Headlights stuck on'] }, correct: 0, exp: { fr: '« Mabghatch tdemari » = elle n’a pas voulu démarrer.', en: 'It refused to start.' } },
      { q: { fr: 'Quelle pièce est en cause selon le mécanicien ?', en: 'Which part is at fault?' }, opts: { fr: ['Un pneu crevé', 'La batterie (lbatri)', 'Le volant'], en: ['Flat tire', 'The battery (lbatri)', 'Steering wheel'] }, correct: 1, exp: { fr: '« Lbatri qdima w khawyya » = batterie vieille et déchargée.', en: 'Old, dead battery.' } },
      { q: { fr: 'Combien de temps dure la réparation ?', en: 'How long will the repair take?' }, opts: { fr: ['Une demi-heure (ness sa3a)', 'Deux jours', 'Trois heures'], en: ['Half an hour (ness sa3a)', 'Two days', 'Three hours'] }, correct: 0, exp: { fr: '« Ness sa3a » = une demi-heure.', en: '"Ness sa3a" = half an hour.' } },
      { q: { fr: 'Combien coûte la nouvelle batterie ?', en: 'How much is the new battery?' }, opts: { fr: ['300 dirhams', '700 dirhams (seb3a mya)', '2 000 dirhams'], en: ['300 dirhams', '700 dirhams (seb3a mya)', '2,000 dirhams'] }, correct: 1, exp: { fr: '« Seb3a mya derhem » = 700 dirhams.', en: '"Seb3a mya" = 700.' } },
    ],
  },
  // 21. Arrivée au riad
  {
    id: 'sit_riad_accueil',
    theme: 'travel',
    levelTag: 24,
    accent: 'emerald',
    title: { fr: 'Arrivée dans un riad', en: 'Checking into a riad', es: 'Llegada a un riad', it: 'Arrivo in un riad', de: 'Ankunft im Riad', nl: 'Aankomst in een riad' },
    setting: { fr: 'Claire arrive dans son riad à Marrakech et découvre sa chambre et la terrasse.', en: 'Claire checks into her Marrakech riad and learns about breakfast and the rooftop.' },
    dialogue: [
      { speaker: 'Hôte', darijaLatin: 'Mer7ba bik f rriyad dyalna! Kifach daz ssfer? Tfddli wahd lkas d atay.', darijaArabic: 'مرحبا بيك فالرياض ديالنا! كيفاش داز السفر؟ تفضلي واحد الكاس د أتاي.', tr: { fr: 'Bienvenue dans notre riad ! Comment s’est passé le voyage ? Prends un verre de thé.', en: 'Welcome to our riad! How was the trip? Please have a glass of tea.' } },
      { speaker: 'Claire', darijaLatin: 'Choukran bezzaf, rriyad ghzal! Fin kayn lbit dyali 3afak?', darijaArabic: 'شكرا بزاف، الرياض غزال! فين كاين البيت ديالي عافاك؟', tr: { fr: 'Merci beaucoup, le riad est magnifique ! Où est ma chambre s’il te plaît ?', en: 'Thank you so much, the riad is gorgeous! Where is my room please?' } },
      { speaker: 'Hôte', darijaLatin: 'Lbit dyalek f ttabaq tttani, ha ssarout. W sste7 lfouq me7loul koul nhar.', darijaArabic: 'البيت ديالك فالطابق التاني، ها الساروت. والسطح لفوق محلول كل نهار.', tr: { fr: 'Ta chambre est au deuxième étage, voici la clé. Et la terrasse en haut est ouverte tous les jours.', en: 'Your room is on the second floor, here’s the key. And the rooftop terrace is open daily.' } },
      { speaker: 'Claire', darijaLatin: 'Wa3er! W m3ach kaybda lftour ghedda f ssba7?', darijaArabic: 'واعر! ومعاش كيبدا الفطور غدا فالصباح؟', tr: { fr: 'Super ! Et à quelle heure commence le petit-déjeuner demain matin ?', en: 'Awesome! And what time does breakfast start tomorrow morning?' } },
    ],
    questions: [
      { q: { fr: 'Qu’offre l’hôte à Claire dès son arrivée ?', en: 'What does the host offer Claire upon arrival?' }, opts: { fr: ['Un verre de thé (kas d atay)', 'Un tajine', 'Des fruits'], en: ['A glass of tea (kas d atay)', 'A tagine', 'Fruit'] }, correct: 0, exp: { fr: '« Kas d atay » = un verre de thé d’accueil.', en: 'Welcome mint tea.' } },
      { q: { fr: 'À quel étage se situe sa chambre ?', en: 'Which floor is her room on?' }, opts: { fr: ['Au rez-de-chaussée', 'Au deuxième étage (ttabaq ttani)', 'Sur le toit'], en: ['Ground floor', 'Second floor (ttabaq ttani)', 'On the roof'] }, correct: 1, exp: { fr: '« Ttabaq ttani » = deuxième étage.', en: 'Second floor.' } },
      { q: { fr: 'Que lui remet l’hôte ?', en: 'What does the host hand her?' }, opts: { fr: ['La clé (ssarout)', 'Un plan de métro', 'Une valise'], en: ['The key (ssarout)', 'A metro map', 'A suitcase'] }, correct: 0, exp: { fr: '« Ha ssarout » = voici la clé.', en: '"Ssarout" = key.' } },
      { q: { fr: 'Que demande Claire à propos de demain matin ?', en: 'What does Claire ask about tomorrow morning?' }, opts: { fr: ['L’heure du petit-déjeuner (lftour)', 'Le prix du taxi', 'La météo'], en: ['Breakfast time (lftour)', 'Taxi fare', 'The weather'] }, correct: 0, exp: { fr: '« M3ach kaybda lftour? » = à quelle heure commence le petit-déjeuner ?', en: '"Lftour" = breakfast.' } },
    ],
  },
  // 22. Appeler sa grand-mère
  {
    id: 'sit_appel_grand_mere',
    theme: 'family',
    levelTag: 6,
    accent: 'terracotta',
    title: { fr: 'Appeler sa grand-mère', en: 'Calling your grandmother', es: 'Llamar a tu abuela', it: 'Chiamare la nonna', de: 'Die Großmutter anrufen', nl: 'Je oma bellen' },
    setting: { fr: 'Sofiane appelle sa grand-mère au Maroc pour prendre de ses nouvelles.', en: 'Sofiane calls his grandmother in Morocco to check in on her.' },
    dialogue: [
      { speaker: 'Sofiane', darijaLatin: 'Alou mmi l3ziza! Labas 3lik? Tw7echtek bezzaf!', darijaArabic: 'ألو مي لعزيزة! لاباس عليك؟ توحشتك بزاف!', tr: { fr: 'Allô mamie chérie ! Comment vas-tu ? Tu m’as beaucoup manqué !', en: 'Hello dear grandma! How are you? I missed you so much!' } },
      { speaker: 'Grand-mère', darijaLatin: 'A weldi l7bib! Labas l7amdoullah! Kif dayrin bbak w mmek w khoutek?', darijaArabic: 'أولدي الحبيب! لاباس الحمد لله! كيف دايرين باك ومك وخوتك؟', tr: { fr: 'Mon cher petit-fils ! Ça va Dieu merci ! Comment vont ton père, ta mère et tes frères et sœurs ?', en: 'My dear boy! I’m fine thank God! How are your dad, mom and siblings?' } },
      { speaker: 'Sofiane', darijaLatin: 'Koulchi bikhir, kaysellmou 3lik! Ghadi njiw nzourouk f ssif nchallah.', darijaArabic: 'كلشي بخير، كيسلمو عليك! غادي نجيو نزوروك فالصيف إن شاء الله.', tr: { fr: 'Tout le monde va bien, ils te passent le bonjour ! On viendra te rendre visite cet été si Dieu le veut.', en: 'Everyone is well, they send their love! We’ll come visit you this summer God willing.' } },
      { speaker: 'Grand-mère', darijaLatin: 'Mer7ba bikoum! Llah y7efdek a weldi, ttehella frasek!', darijaArabic: 'مرحبا بيكم! الله يحفضك أولدي، تهلا فراسك!', tr: { fr: 'Vous êtes les bienvenus ! Que Dieu te protège mon fils, prends soin de toi !', en: 'You are so welcome! May God protect you my boy, take care!' } },
    ],
    questions: [
      { q: { fr: 'Comment Sofiane appelle-t-il affectueusement sa grand-mère ?', en: 'What affectionate name does Sofiane use for grandma?' }, opts: { fr: ['Mmi l3ziza', 'Khalti', 'Lalla Fatima'], en: ['Mmi l3ziza', 'Khalti', 'Lalla Fatima'] }, correct: 0, exp: { fr: '« Mmi l3ziza » = mamie chérie (littéralement ma mère chérie).', en: '"Mmi l3ziza" = dear grandma.' } },
      { q: { fr: 'Comment va la grand-mère ?', en: 'How is grandma doing?' }, opts: { fr: ['Elle va bien (labas l7amdoullah)', 'Elle est à l’hôpital', 'Elle est fâchée'], en: ['She is well (labas l7amdoullah)', 'In hospital', 'Upset'] }, correct: 0, exp: { fr: '« Labas l7amdoullah » = ça va Dieu merci.', en: 'Doing well thank God.' } },
      { q: { fr: 'Quand la famille compte-t-elle lui rendre visite ?', en: 'When does the family plan to visit her?' }, opts: { fr: ['Cet hiver', 'Cet été (f ssif)', 'Demain soir'], en: ['This winter', 'This summer (f ssif)', 'Tomorrow night'] }, correct: 1, exp: { fr: '« F ssif » = en été.', en: '"F ssif" = in summer.' } },
      { q: { fr: 'Que signifie « Ttehella frasek » à la fin ?', en: 'What does "Ttehella frasek" mean?' }, opts: { fr: ['Prends soin de toi', 'Rappelle demain', 'Mange bien'], en: ['Take care of yourself', 'Call tomorrow', 'Eat well'] }, correct: 0, exp: { fr: '« Ttehella frasek » = prends soin de toi !', en: '"Ttehella frasek" = take care of yourself!' } },
    ],
  },
  // 23. Rencontrer sa belle-mère
  {
    id: 'sit_premiere_rencontre_bm',
    theme: 'family',
    levelTag: 22,
    accent: 'emerald',
    title: { fr: 'Rencontrer sa belle-mère', en: 'Meeting your mother-in-law', es: 'Conocer a tu suegra', it: 'Incontrare la suocera', de: 'Die Schwiegermutter treffen', nl: 'Je schoonmoeder ontmoeten' },
    setting: { fr: 'Lucas rend visite pour la première fois à la maman de son épouse autour d’un thé.', en: 'Lucas visits his wife’s mother for the first time over mint tea.' },
    dialogue: [
      { speaker: 'Belle-mère', darijaLatin: 'Nhar kbir hada a Lucas! Ddar darek, gles w rta7!', darijaArabic: 'نهار كبير هادا ألوكاس! الدار دارك، ڭلس ورتاح!', tr: { fr: 'C’est un grand jour Lucas ! Fais comme chez toi, assieds-toi et mets-toi à l’aise !', en: 'What a special day Lucas! Make yourself at home, sit and relax!' } },
      { speaker: 'Lucas', darijaLatin: 'Choukran bezzaf a khalti! Jebbt lik chwiya d l7elwa, ntemenna t3ejbek.', darijaArabic: 'شكرا بزاف أخالتي! جبت ليك شوية د الحلوة، نتمنى تعجبك.', tr: { fr: 'Merci beaucoup tata ! Je t’ai apporté quelques pâtisseries, j’espère que ça te plaira.', en: 'Thank you so much auntie! I brought you some pastries, I hope you like them.' } },
      { speaker: 'Belle-mère', darijaLatin: 'Tbarkellah 3lik, kat-hder darija mezyan! Kouli, zid chwiya d lka3b ghzal!', darijaArabic: 'تبارك الله عليك، كتهضر الدارجة مزيان! كول، زيد شوية د كعب غزال!', tr: { fr: 'Bravo à toi, tu parles bien darija ! Mange, reprends encore des cornes de gazelle !', en: 'Well done, you speak Darija nicely! Eat, have some more gazelle horns!' } },
      { speaker: 'Lucas', darijaLatin: 'Llah y3tik sse7a, koulchi bnin bezzaf! Mazal kant3ellem ddarija chwiya b chwiya.', darijaArabic: 'الله يعطيك الصحة، كلشي بنين بزاف! مازال كنتعلم الدارجة شوية بشوية.', tr: { fr: 'Bravo pour ce repas, tout est délicieux ! J’apprends encore la darija petit à petit.', en: 'Bless your hands, everything is delicious! I’m still learning Darija bit by bit.' } },
    ],
    questions: [
      { q: { fr: 'Que veut dire « Ddar darek » ?', en: 'What does "Ddar darek" mean?' }, opts: { fr: ['Fais comme chez toi', 'Ferme la porte', 'La maison est grande'], en: ['Make yourself at home', 'Close the door', 'The house is big'] }, correct: 0, exp: { fr: '« Ddar darek » = la maison est ta maison = fais comme chez toi.', en: '"Ddar darek" = my house is your house.' } },
      { q: { fr: 'Qu’a apporté Lucas en cadeau ?', en: 'What gift did Lucas bring?' }, opts: { fr: ['Des fleurs', 'Des pâtisseries (l7elwa)', 'Un tapis'], en: ['Flowers', 'Pastries (l7elwa)', 'A carpet'] }, correct: 1, exp: { fr: '« Chwiya d l7elwa » = des gâteaux / pâtisseries.', en: '"L7elwa" = sweets/pastries.' } },
      { q: { fr: 'Qu’est-ce que la belle-mère félicite chez Lucas ?', en: 'What does the mother-in-law compliment Lucas on?' }, opts: { fr: ['Son niveau de darija', 'Sa voiture', 'Sa veste'], en: ['His Darija speaking', 'His car', 'His jacket'] }, correct: 0, exp: { fr: '« Kat-hder darija mezyan! » = tu parles bien darija !', en: 'She praises his Darija!' } },
      { q: { fr: 'Quelles pâtisseries lui propose-t-elle de reprendre ?', en: 'Which pastries does she urge him to have more of?' }, opts: { fr: ['Des cornes de gazelle (ka3b ghzal)', 'Du pain sec', 'Des crêpes salées'], en: ['Gazelle horns (ka3b ghzal)', 'Dry bread', 'Savory crepes'] }, correct: 0, exp: { fr: '« Zid chwiya d lka3b ghzal » = reprends des cornes de gazelle !', en: '"Ka3b ghzal" = gazelle horns.' } },
    ],
  },
  // 24. Discussion avec le voisin
  {
    id: 'sit_voisin_palier',
    theme: 'family',
    levelTag: 20,
    accent: 'saffron',
    title: { fr: 'Parler avec son voisin', en: 'Chatting with your neighbor', es: 'Charlar con el vecino', it: 'Chiacchierare col vicino', de: 'Mit dem Nachbarn plaudern', nl: 'Praten met de buurman' },
    setting: { fr: 'Deux voisins échangent quelques nouvelles devant l’immeuble et partagent un plat.', en: 'Two neighbors catch up outside the building and share a homemade dish.' },
    dialogue: [
      { speaker: 'Voisin', darijaLatin: 'Msa lkhir a jarni! Koulchi bikhir? Ch7al hadi macheftek!', darijaArabic: 'مسا الخير أجارني! كلشي بخير؟ شحال هادي ماشفتك!', tr: { fr: 'Bonsoir mon voisin ! Tout va bien ? Ça fait longtemps que je ne t’ai pas vu !', en: 'Good evening neighbor! All good? Long time no see!' } },
      { speaker: 'Bilal', darijaLatin: 'Msa nnour a si Ahmed! Kount msafer chwiya 3la qibel lkhedma.', darijaArabic: 'مسا النور أسي أحمد! كنت مسافر شوية على قبال الخدمة.', tr: { fr: 'Bonsoir monsieur Ahmed ! J’étais un peu en déplacement pour le travail.', en: 'Good evening Mr. Ahmed! I was traveling a bit for work.' } },
      { speaker: 'Voisin', darijaLatin: '3la slamtek! Mrati teyybat rfisa lyoum, khoud had ttebsil l ddar.', darijaArabic: 'على سلامتك! مراتي طيبت الرفيسة اليوم، خود هاد الطبسيل للدار.', tr: { fr: 'Bon retour ! Ma femme a cuisiné de la rfissa aujourd’hui, prends cette assiette pour la maison.', en: 'Welcome back! My wife made rfissa today, take this plate home.' } },
      { speaker: 'Bilal', darijaLatin: 'Llah yketer khirek a si Ahmed! Bssa7tekoum w choukran bezzaf.', darijaArabic: 'الله يكتر خيرك أسي أحمد! بالصحتكم وشكرا بزاف.', tr: { fr: 'Que Dieu multiplie tes bienfaits monsieur Ahmed ! Merci infiniment.', en: 'May God bless your generosity Mr. Ahmed! Thank you so much.' } },
    ],
    questions: [
      { q: { fr: 'Pourquoi Bilal était-il absent récemment ?', en: 'Why was Bilal away recently?' }, opts: { fr: ['En déplacement professionnel', 'À l’hôpital', 'En vacances à la montagne'], en: ['Traveling for work', 'At the hospital', 'Mountain vacation'] }, correct: 0, exp: { fr: '« Kount msafer… 3la qibel lkhedma » = en voyage pour le travail.', en: 'Traveling for work.' } },
      { q: { fr: 'Quel plat la femme du voisin a-t-elle préparé ?', en: 'What dish did the neighbor’s wife cook?' }, opts: { fr: ['De la rfissa', 'Des sardines', 'De la harira'], en: ['Rfissa', 'Sardines', 'Harira'] }, correct: 0, exp: { fr: '« Teyybat rfisa » = elle a cuisiné de la rfissa.', en: 'She cooked rfissa.' } },
      { q: { fr: 'Que donne le voisin à Bilal ?', en: 'What does the neighbor hand Bilal?' }, opts: { fr: ['Une clé', 'Une assiette du plat (ttebsil)', 'Un colis postal'], en: ['A key', 'A plate of food (ttebsil)', 'A parcel'] }, correct: 1, exp: { fr: '« Khoud had ttebsil l ddar » = prends cette assiette pour la maison.', en: '"Ttebsil" = plate.' } },
      { q: { fr: 'À quel moment de la journée se parlent-ils ?', en: 'What time of day are they speaking?' }, opts: { fr: ['Le matin', 'Le soir (msa lkhir)', 'À midi'], en: ['Morning', 'Evening (msa lkhir)', 'Noon'] }, correct: 1, exp: { fr: '« Msa lkhir » = bonsoir.', en: '"Msa lkhir" = good evening.' } },
    ],
  },
  // 25. Préparer l'Aïd el-Fitr
  {
    id: 'sit_preparer_aid',
    theme: 'family',
    levelTag: 50,
    accent: 'emerald',
    title: { fr: 'Le matin de l’Aïd el-Fitr', en: 'Morning of Eid al-Fitr', es: 'La mañana del Aid al-Fitr', it: 'La mattina di Eid al-Fitr', de: 'Am Morgen von Eid al-Fitr', nl: 'De ochtend van Eid al-Fitr' },
    setting: { fr: 'Toute la famille se réunit en habits neufs pour célébrer l’Aïd et échanger les vœux.', en: 'The whole family gathers in new outfits for Eid greetings and sweets.' },
    dialogue: [
      { speaker: 'Kenza', darijaLatin: '3id moubarak sa3id a khouya! B ssaha w ssalama w koul ma tmeniti!', darijaArabic: 'عيد مبارك سعيد أخويا! بالصحة والسلامة وكل ما تمنيتي!', tr: { fr: 'Joyeuse fête de l’Aïd mon frère ! Santé, paix et tout ce que tu souhaites !', en: 'Eid Mubarak brother! Health, peace and everything you wish for!' } },
      { speaker: 'Anas', darijaLatin: '3lina w 3lik a Kenza! Tbarkellah, had lqeftan ja m3ak ghzal!', darijaArabic: 'علينا وعليك أكنزة! تبارك الله، هاد القفطان جا معاك غزال!', tr: { fr: 'À toi aussi Kenza ! Bravo, ce caftan te va à merveille !', en: 'To you too Kenza! Wow, that kaftan looks stunning on you!' } },
      { speaker: 'Kenza', darijaLatin: 'Llah ybarek fik! Yallah lssalon, mmi wjedat lmsemmen, lghriba w lfeqqas.', darijaArabic: 'الله يبارك فيك! يالاه للصالون، مي وجدات المسمن، الغريبة والفقاص.', tr: { fr: 'Merci ! Allons au salon, maman a préparé des msemmen, des ghriba et des feqqas.', en: 'Thanks! Come to the living room, mom prepared msemmen, ghriba and feqqas.' } },
      { speaker: 'Anas', darijaLatin: 'W fin houma ddrari? Jebbt lihoum hdiyat d l3id!', darijaArabic: 'وفين هوما الدراري؟ جبت ليهم هديات د العيد!', tr: { fr: 'Et où sont les enfants ? Je leur ai apporté des cadeaux de l’Aïd !', en: 'And where are the kids? I brought them Eid gifts!' } },
    ],
    questions: [
      { q: { fr: 'Quelle fête célèbrent Kenza et Anas ?', en: 'Which holiday are Kenza and Anas celebrating?' }, opts: { fr: ['L’Aïd (3id moubarak)', 'Un anniversaire', 'La rentrée scolaire'], en: ['Eid (3id moubarak)', 'A birthday', 'Back to school'] }, correct: 0, exp: { fr: '« 3id moubarak sa3id » = joyeuse fête de l’Aïd.', en: 'Happy Eid!' } },
      { q: { fr: 'Sur quoi Anas complimente-t-il Kenza ?', en: 'What does Anas compliment Kenza on?' }, opts: { fr: ['Son caftan (lqeftan)', 'Ses chaussures', 'Son gâteau'], en: ['Her kaftan (lqeftan)', 'Her shoes', 'Her cake'] }, correct: 0, exp: { fr: '« Had lqeftan ja m3ak ghzal » = ce caftan te va à merveille.', en: 'Her kaftan looks gorgeous.' } },
      { q: { fr: 'Quels biscuits marocains la maman a-t-elle préparés ?', en: 'Which Moroccan biscuits did mom prepare?' }, opts: { fr: ['Ghriba et feqqas', 'Biscuits au chocolat', 'Tarte aux pommes'], en: ['Ghriba and feqqas', 'Chocolate cookies', 'Apple pie'] }, correct: 0, exp: { fr: '« Lghriba w lfeqqas » sont deux grands classiques de l’Aïd.', en: 'Ghriba and feqqas are Eid classics.' } },
      { q: { fr: 'Qu’a apporté Anas pour les enfants ?', en: 'What did Anas bring for the children?' }, opts: { fr: ['Des cadeaux (hdiyat)', 'Des cahiers', 'Des fruits'], en: ['Gifts (hdiyat)', 'Notebooks', 'Fruit'] }, correct: 0, exp: { fr: '« Jebbt lihoum hdiyat » = je leur ai apporté des cadeaux.', en: '"Hdiyat" = gifts.' } },
    ],
  },
  // 26. À un mariage marocain
  {
    id: 'sit_mariage_marocain',
    theme: 'family',
    levelTag: 66,
    accent: 'terracotta',
    title: { fr: 'À un mariage marocain', en: 'At a Moroccan wedding', es: 'En una boda marroquí', it: 'A un matrimonio marocchino', de: 'Auf einer marokkanischen Hochzeit', nl: 'Op een Marokkaanse bruiloft' },
    setting: { fr: 'Salma et Yasmine admirent l’entrée de la mariée sur la 3emmariya au rythme du cha3bi.', en: 'Salma and Yasmine watch the bride enter on the 3emmariya to cha3bi music.' },
    dialogue: [
      { speaker: 'Yasmine', darijaLatin: 'Choufi l3rousa f ttekchita lbida! Tbarkellah b7al lqmer!', darijaArabic: 'شوفي العروسة فالتكشيطة البيضا! تبارك الله بحال القمر!', tr: { fr: 'Regarde la mariée dans sa takchita blanche ! Magnifique comme la lune !', en: 'Look at the bride in her white takchita! Radiant like the moon!' } },
      { speaker: 'Salma', darijaLatin: 'W nneggafa gaddat liha l3emmariya wa3ra! Sem3i zzgharit!', darijaArabic: 'والنڭافة ڭادات ليها العمارية واعرة! سمعي الزغاريت!', tr: { fr: 'Et la neggafa lui a préparé une superbe 3emmariya ! Écoute les youyous !', en: 'And the neggafa prepared an amazing palanquin! Hear the ululations!' } },
      { speaker: 'Yasmine', darijaLatin: 'Yallah nnoudou nchet7ou chwiya 3la lcha3bi qbel l3cha!', darijaArabic: 'يالاه نوضو نشطحو شوية على الشعبي قبل العشا!', tr: { fr: 'Allez, levons-nous danser un peu sur du cha3bi avant le dîner !', en: 'Come on, let’s get up and dance to cha3bi before dinner!' } },
      { speaker: 'Salma', darijaLatin: 'Iyyeh yallah! Llah ykemmel 3lihoum b lkhir, 3ers ghzal bezzaf!', darijaArabic: 'إييه يالاه! الله يكمل عليهم بالخير، عرس غزال بزاف!', tr: { fr: 'Oui allons-y ! Que Dieu bénisse leur union, c’est un mariage magnifique !', en: 'Yes let’s go! May God bless their marriage, it’s such a gorgeous wedding!' } },
    ],
    questions: [
      { q: { fr: 'Que porte la mariée ?', en: 'What is the bride wearing?' }, opts: { fr: ['Une takchita blanche', 'Une djellaba grise', 'Un manteau rouge'], en: ['A white takchita', 'A gray djellaba', 'A red coat'] }, correct: 0, exp: { fr: '« Ttekchita lbida » = la takchita blanche.', en: '"Ttekchita lbida" = white takchita.' } },
      { q: { fr: 'Qui s’occupe des tenues et de la 3emmariya de la mariée ?', en: 'Who handles the bride’s outfits and palanquin?' }, opts: { fr: ['La neggafa', 'La voisine', 'La serveuse'], en: ['The neggafa', 'The neighbor', 'The waitress'] }, correct: 0, exp: { fr: 'La « neggafa » est la maîtresse de cérémonie et habilleuse traditionnelle.', en: 'The "neggafa" is the traditional bridal dresser.' } },
      { q: { fr: 'Que propose Yasmine avant le dîner ?', en: 'What does Yasmine suggest before dinner?' }, opts: { fr: ['De rentrer dormir', 'De danser sur du cha3bi (nchet7ou)', 'D’aller au café'], en: ['Going home to sleep', 'Dancing to cha3bi (nchet7ou)', 'Going to a café'] }, correct: 1, exp: { fr: '« Nchet7ou 3la lcha3bi » = dansons sur de la musique cha3bi.', en: '"Nchet7ou" = let’s dance.' } },
      { q: { fr: 'Que signifie « zzgharit » ?', en: 'What does "zzgharit" mean?' }, opts: { fr: ['Les youyous de fête', 'Les tambours', 'Les cadeaux'], en: ['Festive ululations (youyous)', 'Drums', 'Gifts'] }, correct: 0, exp: { fr: '« Zzgharit » = les youyous traditionnels marocains.', en: '"Zzgharit" = traditional ululations.' } },
    ],
  },
  // 27. Invité au sbou3 (fête du 7e jour du bébé)
  {
    id: 'sit_fete_naissance_sbou3',
    theme: 'family',
    levelTag: 72,
    accent: 'majorelle',
    title: { fr: 'Fête de naissance : le sbou3', en: 'Baby naming celebration: sbou3', es: 'Fiesta de nacimiento: sbou3', it: 'Festa di nascita: sbou3', de: 'Geburtsfest: Sbou3', nl: 'Geboortefeest: sbou3' },
    setting: { fr: 'Mourad félicite son ami pour la naissance de sa fille lors du sbou3.', en: 'Mourad congratulates his friend on his baby daughter’s birth at the sbou3.' },
    dialogue: [
      { speaker: 'Mourad', darijaLatin: 'Mabrouk zyada a sa7bi! Ttrebba f 3ezzekoum nchallah! Chnou semmitouha?', darijaArabic: 'مبروك الزيادة أصاحبي! تتربى فعزكم إن شاء الله! شنو سميتوها؟', tr: { fr: 'Félicitations pour la naissance mon ami ! Qu’elle grandisse entourée de votre amour ! Comment l’avez-vous appelée ?', en: 'Congrats on the new baby my friend! May she grow up cherished! What did you name her?' } },
      { speaker: 'Papa', darijaLatin: 'Llah ybarek fik a Mourad! Semminaha Aya, katchebbeh l mmha!', darijaArabic: 'الله يبارك فيك أمراد! سميناها آية، كتشبه لمها!', tr: { fr: 'Merci Mourad ! On l’a appelée Aya, elle ressemble à sa maman !', en: 'Thanks Mourad! We named her Aya, she looks like her mom!' } },
      { speaker: 'Mourad', darijaLatin: 'Macha Allah! Ha wahd lhdiya sghira l lbent. W kif dayra mratek?', darijaArabic: 'ما شاء الله! ها واحد الهدية صغيرة للبنت. وكيف دايرة مراتك؟', tr: { fr: 'Macha Allah ! Voici un petit cadeau pour la petite. Et comment va ta femme ?', en: 'Masha Allah! Here’s a small gift for the baby girl. And how is your wife?' } },
      { speaker: 'Papa', darijaLatin: 'Bikhir l7amdoullah! Tfddel lssalon, rah l7lib w ttmer wajdin l ddyaf.', darijaArabic: 'بخير الحمد لله! تفضل للصالون، راه الحليب والتمر واجدين للضياف.', tr: { fr: 'Elle va bien Dieu merci ! Entre au salon, le lait et les dattes sont prêts pour les invités.', en: 'She’s doing great thank God! Step into the salon, milk and dates are ready for guests.' } },
    ],
    questions: [
      { q: { fr: 'Quel prénom les parents ont-ils choisi ?', en: 'What name did the parents choose?' }, opts: { fr: ['Aya', 'Lina', 'Khadija'], en: ['Aya', 'Lina', 'Khadija'] }, correct: 0, exp: { fr: '« Semminaha Aya » = nous l’avons prénommée Aya.', en: 'They named her Aya.' } },
      { q: { fr: 'À qui le bébé ressemble-t-il selon le papa ?', en: 'Who does the baby look like?' }, opts: { fr: ['À son oncle', 'À sa maman (mmha)', 'À son grand-père'], en: ['Her uncle', 'Her mother (mmha)', 'Her grandfather'] }, correct: 1, exp: { fr: '« Katchebbeh l mmha » = elle ressemble à sa mère.', en: 'She resembles her mom.' } },
      { q: { fr: 'Qu’apporte Mourad pour la petite fille ?', en: 'What does Mourad bring for the baby?' }, opts: { fr: ['Un petit cadeau (hdiya sghira)', 'Un livre de maths', 'Des olives'], en: ['A small gift (hdiya sghira)', 'A math book', 'Olives'] }, correct: 0, exp: { fr: '« Hdiya sghira » = un petit cadeau.', en: '"Hdiya" = gift.' } },
      { q: { fr: 'Avec quoi accueille-t-on traditionnellement les invités ?', en: 'What are guests traditionally welcomed with?' }, opts: { fr: ['Lait et dattes (l7lib w ttmer)', 'Café noir', 'Soupe froide'], en: ['Milk and dates (l7lib w ttmer)', 'Black coffee', 'Cold soup'] }, correct: 0, exp: { fr: 'Le lait et les dattes sont le symbole d’accueil des fêtes marocaines.', en: 'Milk and dates symbolize Moroccan festive hospitality.' } },
    ],
  },
  // 28. Invitation au ftour pendant le Ramadan
  {
    id: 'sit_diner_ramadan_ftour',
    theme: 'family',
    levelTag: 46,
    accent: 'saffron',
    title: { fr: 'Invitation au ftour du Ramadan', en: 'Invited to Ramadan ftour', es: 'Invitación al ftour de Ramadán', it: 'Invito al ftour del Ramadan', de: 'Einladung zum Ramadan-Ftour', nl: 'Uitgenodigd voor Ramadan ftour' },
    setting: { fr: 'Khadija invite son amie à rompre le jeûne avec de la harira, des briouates et des dattes.', en: 'Khadija invites her friend to break the fast with harira, briouates and dates.' },
    dialogue: [
      { speaker: 'Khadija', darijaLatin: 'Mer7ba bik! Yallah wedden lmaghrib, bismillah bday b ttmer w l7rira!', darijaArabic: 'مرحبا بيك! يالاه ودن المغرب، بسم الله بداي بالتمر والحريرة!', tr: { fr: 'Bienvenue ! L’appel du maghrib vient de retentir, commence par les dattes et la harira !', en: 'Welcome! Sunset prayer just sounded, start with dates and harira!' } },
      { speaker: 'Amie', darijaLatin: 'Bssa7a ftourek a Khadija! Ttebla 3amra tbarkellah: briwat, batbout w chebbakiya!', darijaArabic: 'بالصحة فطورك أخديجة! الطبلة عامرة تبارك الله: بريوات، بطبوط وشباكية!', tr: { fr: 'Bon ftour Khadija ! La table est magnifique : briouates, batbout et chebbakiya !', en: 'Enjoy your ftour Khadija! What a feast: briouates, batbout and chebbakiya!' } },
      { speaker: 'Khadija', darijaLatin: 'Kouli 3la khatrek! Wash bghiti 3asir lavoka wella atay b ne3na3?', darijaArabic: 'كولي على خاطرك! واش بغيتي عصير لافوكا ولا أتاي بالنعناع؟', tr: { fr: 'Mange tranquillement ! Tu veux un jus d’avocat ou un thé à la menthe ?', en: 'Eat comfortably! Would you like avocado juice or mint tea?' } },
      { speaker: 'Amie', darijaLatin: 'Wahd lkas d 3asir lavoka daba, w men be3d ncherbo atay. Llah y3tik sse7a!', darijaArabic: 'واحد الكاس د عصير لافوكا دابا، ومن بعد نشربو أتاي. الله يعطيك الصحة!', tr: { fr: 'Un verre de jus d’avocat maintenant, et après on boira le thé. Bravo à toi !', en: 'A glass of avocado juice now, and tea afterwards. Bless your cooking!' } },
    ],
    questions: [
      { q: { fr: 'Par quoi commence-t-on le repas du ftour ?', en: 'What do they start the ftour meal with?' }, opts: { fr: ['Dattes et harira (ttmer w l7rira)', 'Couscous', 'Glace'], en: ['Dates and harira (ttmer w l7rira)', 'Couscous', 'Ice cream'] }, correct: 0, exp: { fr: '« Bday b ttmer w l7rira » = commence par les dattes et la harira.', en: 'Dates and harira soup.' } },
      { q: { fr: 'Quel mot décrit une table bien garnie ?', en: 'Which word describes a full table?' }, opts: { fr: ['Khawya (vide)', '3amra (pleine)', 'Sghira (petite)'], en: ['Khawya (empty)', '3amra (full)', 'Sghira (small)'] }, correct: 1, exp: { fr: '« Ttebla 3amra » = la table est bien remplie.', en: '"3amra" = full.' } },
      { q: { fr: 'Quelle boisson choisit l’amie en premier ?', en: 'Which drink does the friend choose first?' }, opts: { fr: ['Un jus d’avocat (3asir lavoka)', 'Un café', 'Du soda'], en: ['Avocado juice (3asir lavoka)', 'Coffee', 'Soda'] }, correct: 0, exp: { fr: '« 3asir lavoka » = jus d’avocat, très apprécié au Ramadan.', en: 'Avocado milkshake/juice.' } },
      { q: { fr: 'Quand boiront-elles le thé à la menthe ?', en: 'When will they drink mint tea?' }, opts: { fr: ['Après (men be3d)', 'Demain matin', 'Jamais'], en: ['Afterwards (men be3d)', 'Tomorrow morning', 'Never'] }, correct: 0, exp: { fr: '« Men be3d ncherbo atay » = après on boira du thé.', en: '"Men be3d" = afterwards.' } },
    ],
  },
  // 29. Retrouvailles entre cousins
  {
    id: 'sit_reunion_cousins',
    theme: 'family',
    levelTag: 54,
    accent: 'emerald',
    title: { fr: 'Retrouvailles entre cousins', en: 'Reunion with cousins', es: 'Reencuentro con primos', it: 'Riunione tra cugini', de: 'Wiedersehen mit Cousins', nl: 'Weerzien met neven' },
    setting: { fr: 'Deux cousins qui ne se sont pas vus depuis deux ans planifient leur sortie.', en: 'Two cousins who haven’t met in two years plan their evening outing.' },
    dialogue: [
      { speaker: 'Cousin 1', darijaLatin: 'A weld 3emmi! 3amayn hadi matlaqinach! Kifach lkhedma f Fransa?', darijaArabic: 'أولد عمي! عامين هادي ماتلاقيناش! كيفاش الخدمة ففرنسا؟', tr: { fr: 'Mon cousin ! Deux ans qu’on ne s’est pas vus ! Comment va le travail en France ?', en: 'Cousin! Two years since we last met! How’s work in France?' } },
      { speaker: 'Cousin 2', darijaLatin: 'L7amdoullah koulchi mezyan! W nta, mazal katedreb lkoura m3a ddrari?', darijaArabic: 'الحمد لله كلشي مزيان! ونتا، مازال كتضرب الكورة مع الدراري؟', tr: { fr: 'Dieu merci tout va bien ! Et toi, tu joues toujours au foot avec les gars ?', en: 'Thank God all is great! And you, still playing football with the guys?' } },
      { speaker: 'Cousin 1', darijaLatin: 'Dima nhar ssebt! Lyoum f llil, ach ban lik nkherjou ntsaraw 7da lb7er?', darijaArabic: 'ديما نهار السبت! اليوم فالليل، أش بان ليك نخرجو نتساراو حدا البحر؟', tr: { fr: 'Toujours le samedi ! Ce soir, ça te dit qu’on sorte se balader près de la mer ?', en: 'Every Saturday! Tonight, what do you think about going for a stroll by the sea?' } },
      { speaker: 'Cousin 2', darijaLatin: 'Fikra wa3ra! Nta3echaw temma w n3awdou liyyam lqdima!', darijaArabic: 'فكرة واعرة! نتعشاو تما ونعاودو ليام القديمة!', tr: { fr: 'Super idée ! On dînera là-bas et on se rappellera le bon vieux temps !', en: 'Great idea! Let’s have dinner there and reminisce about old times!' } },
    ],
    questions: [
      { q: { fr: 'Depuis combien de temps les cousins ne s’étaient-ils pas vus ?', en: 'How long has it been since they last met?' }, opts: { fr: ['Deux mois', 'Deux ans (3amayn)', 'Dix ans'], en: ['Two months', 'Two years (3amayn)', 'Ten years'] }, correct: 1, exp: { fr: '« 3amayn hadi » = cela fait deux ans.', en: '"3amayn" = two years.' } },
      { q: { fr: 'Quel jour le cousin joue-t-il au football ?', en: 'Which day does the cousin play football?' }, opts: { fr: ['Le lundi', 'Le samedi (nhar ssebt)', 'Le jeudi'], en: ['Monday', 'Saturday (nhar ssebt)', 'Thursday'] }, correct: 1, exp: { fr: '« Dima nhar ssebt » = toujours le samedi.', en: '"Nhar ssebt" = Saturday.' } },
      { q: { fr: 'Où proposent-ils de sortir le soir ?', en: 'Where do they plan to go out tonight?' }, opts: { fr: ['Près de la mer (7da lb7er)', 'Au cinéma', 'Au bureau'], en: ['By the sea (7da lb7er)', 'To the movies', 'To the office'] }, correct: 0, exp: { fr: '« Ntsaraw 7da lb7er » = se balader près de la mer.', en: '"7da lb7er" = by the sea.' } },
      { q: { fr: 'Que feront-ils aussi là-bas ?', en: 'What else will they do there?' }, opts: { fr: ['Ils dîneront (nta3echaw)', 'Ils achèteront une voiture', 'Ils dormiront sur le sable'], en: ['Have dinner (nta3echaw)', 'Buy a car', 'Sleep on the sand'] }, correct: 0, exp: { fr: '« Nta3echaw temma » = on dînera là-bas.', en: '"Nta3echaw" = let’s have dinner.' } },
    ],
  },
  // 30. À la pharmacie : rhume et toux
  {
    id: 'sit_pharmacie_rhume',
    theme: 'health',
    levelTag: 25,
    accent: 'majorelle',
    title: { fr: 'À la pharmacie : rhume et toux', en: 'At the pharmacy: cold and cough', es: 'En la farmacia: resfriado', it: 'In farmacia: raffreddore', de: 'In der Apotheke: Erkältung', nl: 'Bij de apotheek: verkoudheid' },
    setting: { fr: 'Nora a attrapé froid et demande un médicament contre le rhume et la toux.', en: 'Nora caught a cold and asks the pharmacist for cold and cough medicine.' },
    dialogue: [
      { speaker: 'Nora', darijaLatin: 'Salam! Drebli lberd, fiya rrwa7 w kanke77 bezzaf men lbare7.', darijaArabic: 'السلام! ضربني البرد، فيا الرواح وكنكح بزاف من البارح.', tr: { fr: 'Bonjour ! J’ai attrapé froid, j’ai le rhume et je tousse beaucoup depuis hier.', en: 'Hello! I caught a chill, I have a cold and I’ve been coughing a lot since yesterday.' } },
      { speaker: 'Pharmacienne', darijaLatin: 'Llah ychafik! Wash fik sskhana wella 7riq rras?', darijaArabic: 'الله يشافيك! واش فيك السخانة ولا حريق الراس؟', tr: { fr: 'Bon rétablissement ! Est-ce que tu as de la fièvre ou mal à la tête ?', en: 'Get well soon! Do you have a fever or a headache?' } },
      { speaker: 'Nora', darijaLatin: 'La, mafiyach sskhana, ghir 7elqi kaydrrni chwiya.', darijaArabic: 'لا، مافياش السخانة، غير حلقي كيضرني شوية.', tr: { fr: 'Non, je n’ai pas de fièvre, juste la gorge qui me fait un peu mal.', en: 'No, no fever, just my throat hurts a little.' } },
      { speaker: 'Pharmacienne', darijaLatin: 'Khoudi had ddwa jouj merrat f nnhar mour lmakla, w cherbi lma skhoun b l3sel.', darijaArabic: 'خودي هاد الدوا جوج مرات فالنهار مور الماكلة، وشربي الما سخون بالعسل.', tr: { fr: 'Prends ce médicament deux fois par jour après les repas, et bois de l’eau chaude au miel.', en: 'Take this medicine twice a day after meals, and drink hot water with honey.' } },
    ],
    questions: [
      { q: { fr: 'De quoi souffre Nora depuis hier ?', en: 'What symptoms has Nora had since yesterday?' }, opts: { fr: ['Rhume et toux (rrwa7 w kanke77)', 'Mal au dos', 'Douleur au genou'], en: ['Cold and cough (rrwa7 w kanke77)', 'Backache', 'Knee pain'] }, correct: 0, exp: { fr: '« Rrwa7 » = rhume, « kanke77 » = je tousse.', en: 'Cold and cough.' } },
      { q: { fr: 'A-t-elle de la fièvre ?', en: 'Does she have a fever?' }, opts: { fr: ['Oui, une forte fièvre', 'Non (mafiyach sskhana)', 'Elle ne sait pas'], en: ['Yes, high fever', 'No (mafiyach sskhana)', 'She doesn’t know'] }, correct: 1, exp: { fr: '« Mafiyach sskhana » = je n’ai pas de fièvre.', en: '"Sskhana" = fever.' } },
      { q: { fr: 'Combien de fois par jour doit-elle prendre le médicament ?', en: 'How many times a day should she take the medicine?' }, opts: { fr: ['Une fois', 'Deux fois après les repas (jouj merrat mour lmakla)', 'Cinq fois'], en: ['Once', 'Twice after meals (jouj merrat mour lmakla)', 'Five times'] }, correct: 1, exp: { fr: '« Jouj merrat f nnhar mour lmakla ».', en: 'Twice a day after meals.' } },
      { q: { fr: 'Quel remède naturel la pharmacienne conseille-t-elle aussi ?', en: 'What natural remedy does the pharmacist also advise?' }, opts: { fr: ['Eau chaude au miel', 'Café glacé', 'Soda au citron'], en: ['Hot water with honey', 'Iced coffee', 'Lemon soda'] }, correct: 0, exp: { fr: '« Lma skhoun b l3sel » = eau chaude avec du miel.', en: 'Hot water with honey.' } },
    ],
  },
  // 31. Chez le médecin
  {
    id: 'sit_chez_medecin',
    theme: 'health',
    levelTag: 40,
    accent: 'terracotta',
    title: { fr: 'Consultation chez le médecin', en: 'At the doctor’s office', es: 'En la consulta del médico', it: 'Dal medico', de: 'Beim Arzt', nl: 'Bij de dokter' },
    setting: { fr: 'Badr consulte un médecin pour des vertiges et une grande fatigue.', en: 'Badr visits a doctor because of dizziness and fatigue.' },
    dialogue: [
      { speaker: 'Médecin', darijaLatin: 'Salam si Badr, tfddel gles! Men ach katcheki?', darijaArabic: 'السلام سي بدر، تفضل ڭلس! من آش كتشكي؟', tr: { fr: 'Bonjour monsieur Badr, assieds-toi ! De quoi te plains-tu ?', en: 'Hello Mr. Badr, have a seat! What’s bothering you?' } },
      { speaker: 'Badr', darijaLatin: '3eyyan bezzaf had lsimana a ddoctor, w merra merra katjini ddoukha.', darijaArabic: 'عيان بزاف هاد السيمانة أدكتور، ومرة مرة كتجيني الدوخة.', tr: { fr: 'Je suis très fatigué cette semaine docteur, et de temps en temps j’ai des vertiges.', en: 'I’m very tired this week doctor, and occasionally I get dizzy.' } },
      { speaker: 'Médecin', darijaLatin: 'Aji n3ber lik ttansyou… mezyana. Khassna ndirou t7alil d ddemm bach ntt2ekdou.', darijaArabic: 'أجي نعبر ليك الطونسيو… مزيانة. خاصنا نديرو تحاليل د الدم باش نتأكدو.', tr: { fr: 'Viens que je prenne ta tension… elle est bonne. On doit faire des analyses de sang pour vérifier.', en: 'Let me check your blood pressure… it’s fine. We should run blood tests to be sure.' } },
      { speaker: 'Badr', darijaLatin: 'Wakha a tbib! W wash khassni nrta7 chwiya men lkhedma?', darijaArabic: 'واخا أطبيب! وواش خاصني نرتاح شوية من الخدمة؟', tr: { fr: 'D’accord docteur ! Est-ce que je dois me reposer un peu du travail ?', en: 'Okay doctor! Should I rest a bit from work?' } },
    ],
    questions: [
      { q: { fr: 'Quels deux symptômes Badr ressent-il ?', en: 'Which two symptoms does Badr have?' }, opts: { fr: ['Fatigue et vertiges (3eyyan w ddoukha)', 'Toux et allergie', 'Mal de dents'], en: ['Fatigue and dizziness (3eyyan w ddoukha)', 'Cough and allergy', 'Toothache'] }, correct: 0, exp: { fr: '« 3eyyan » = fatigué, « ddoukha » = vertige.', en: 'Tiredness and dizziness.' } },
      { q: { fr: 'Comment est sa tension artérielle ?', en: 'How is his blood pressure?' }, opts: { fr: ['Trop haute', 'Bonne (mezyana)', 'Trop basse'], en: ['Too high', 'Good (mezyana)', 'Too low'] }, correct: 1, exp: { fr: '« Ttansyou… mezyana » = tension normale.', en: 'His blood pressure is fine.' } },
      { q: { fr: 'Quel examen prescrit le médecin ?', en: 'What test does the doctor order?' }, opts: { fr: ['Des analyses de sang (t7alil d ddemm)', 'Une radio du pied', 'Une opération'], en: ['Blood tests (t7alil d ddemm)', 'Foot X-ray', 'Surgery'] }, correct: 0, exp: { fr: '« T7alil d ddemm » = analyses de sang.', en: '"T7alil d ddemm" = blood tests.' } },
      { q: { fr: 'Que demande Badr à la fin ?', en: 'What does Badr ask at the end?' }, opts: { fr: ['S’il doit se reposer du travail', 'Où est la pharmacie', 'Quel jour on est'], en: ['Whether he should rest from work', 'Where the pharmacy is', 'What day it is'] }, correct: 0, exp: { fr: '« Nrta7 chwiya men lkhedma » = me reposer un peu du travail.', en: 'Rest a bit from work.' } },
    ],
  },
  // 32. Chez le dentiste
  {
    id: 'sit_dentiste_urgence',
    theme: 'health',
    levelTag: 56,
    accent: 'emerald',
    title: { fr: 'Rendez-vous chez le dentiste', en: 'Appointment at the dentist', es: 'Cita con el dentista', it: 'Dal dentista', de: 'Termin beim Zahnarzt', nl: 'Afspraak bij de tandarts' },
    setting: { fr: 'Meryem appelle la secrétaire du dentiste car une molaire lui fait mal.', en: 'Meryem calls the dentist’s office because a molar hurts.' },
    dialogue: [
      { speaker: 'Meryem', darijaLatin: 'Alou salam! 3endi wa7ed ddersa katdrrni bezzaf, wash kayn chi rondivou lyoum?', darijaArabic: 'ألو سلام! عندي واحد الضرسة كتضرني بزاف، واش كاين شي روندي فو اليوم؟', tr: { fr: 'Allô bonjour ! J’ai une molaire qui me fait très mal, avez-vous un rendez-vous aujourd’hui ?', en: 'Hello! I have a molar hurting a lot, is there an appointment today?' } },
      { speaker: 'Secrétaire', darijaLatin: 'Llah ychafik a lalla! Kayna blasa khawya m3a lkhemsa d l3chiya.', darijaArabic: 'الله يشافيك ألالة! كاينة بلاصة خاوية مع الخمسة د العشية.', tr: { fr: 'Bon rétablissement madame ! Il y a un créneau libre à 17h cet après-midi.', en: 'Feel better madam! There’s an open slot at 5pm this afternoon.' } },
      { speaker: 'Meryem', darijaLatin: 'Mezyan, qeiyydini 3afak! Smyiti Meryem. Wash khassni njib chi radyou?', darijaArabic: 'مزيان، قيديني عافاك! سميتي مريم. واش خاصني نجيب شي راديو؟', tr: { fr: 'Parfait, inscris-moi s’il te plaît ! Je m’appelle Meryem. Dois-je apporter une radio ?', en: 'Great, book me in please! My name is Meryem. Should I bring an X-ray?' } },
      { speaker: 'Secrétaire', darijaLatin: 'La, tbiba katdir rradyou hna f l3iyada. Mer7ba bik m3a lkhemsa!', darijaArabic: 'لا، الطبيبة كتدير الراديو هنا فالعيادة. مرحبا بيك مع الخمسة!', tr: { fr: 'Non, la dentiste fait la radio ici au cabinet. Bienvenue à 17h !', en: 'No, the dentist takes the X-ray right here at the clinic. See you at 5!' } },
    ],
    questions: [
      { q: { fr: 'Où Meryem a-t-elle mal ?', en: 'Where does Meryem have pain?' }, opts: { fr: ['À une molaire (ddersa)', 'À l’oreille', 'Au dos'], en: ['A molar tooth (ddersa)', 'Her ear', 'Her back'] }, correct: 0, exp: { fr: '« Ddersa katdrrni » = ma molaire me fait mal.', en: '"Ddersa" = molar.' } },
      { q: { fr: 'À quelle heure obtient-elle son rendez-vous ?', en: 'What time is her appointment?' }, opts: { fr: ['À 9h du matin', 'À 17h (lkhemsa d l3chiya)', 'Demain midi'], en: ['9am', '5pm (lkhemsa d l3chiya)', 'Tomorrow noon'] }, correct: 1, exp: { fr: '« M3a lkhemsa d l3chiya » = à 5h de l’après-midi (17h).', en: '5pm.' } },
      { q: { fr: 'Le dentiste est-il un homme ou une femme ?', en: 'Is the dentist a man or a woman?' }, opts: { fr: ['Une femme (tbiba)', 'Un homme', 'Non précisé'], en: ['A woman (tbiba)', 'A man', 'Unspecified'] }, correct: 0, exp: { fr: '« Tbiba » = doctoresse / femme médecin.', en: '"Tbiba" = female doctor.' } },
      { q: { fr: 'Doit-elle apporter une radio de l’extérieur ?', en: 'Does she need to bring an X-ray?' }, opts: { fr: ['Oui, obligatoire', 'Non, elle est faite sur place au cabinet', 'Seulement le lendemain'], en: ['Yes, mandatory', 'No, it’s done at the clinic', 'Only the next day'] }, correct: 1, exp: { fr: '« Katdir rradyou hna f l3iyada ».', en: 'Done on-site at the clinic.' } },
    ],
  },
  // 33. Au hammam traditionnel
  {
    id: 'sit_hammam_traditionnel',
    theme: 'health',
    levelTag: 34,
    accent: 'saffron',
    title: { fr: 'Au hammam traditionnel', en: 'At the traditional hammam', es: 'En el hammam tradicional', it: 'All’hammam tradizionale', de: 'Im traditionellen Hammam', nl: 'In de traditionele hammam' },
    setting: { fr: 'Siham prépare son sac pour le hammam avec savon noir, gant de gommage et ghassoul.', en: 'Siham visits the hammam with black soap, scrubbing mitt and ghassoul clay.' },
    dialogue: [
      { speaker: 'Siham', darijaLatin: 'Salam khalti! Jebbt ssaboun lbeldi w lghasoul, walakin nsit lkis dyali!', darijaArabic: 'السلام خالتي! جبت الصابون البلدي والغاسول، ولكن نسيت الكيس ديالي!', tr: { fr: 'Bonjour tata ! J’ai apporté le savon noir et le ghassoul, mais j’ai oublié mon gant de gommage !', en: 'Hello auntie! I brought black soap and ghassoul, but forgot my scrubbing mitt!' } },
      { speaker: 'Gérante', darijaLatin: 'Hanya a benti, kayn lkis jdid hna b 3echra derhem. Bghiti 7tta lfouta?', darijaArabic: 'هانيا أبنتي، كاين الكيس جديد هنا بعشرة درهم. بغيتي حتى الفوطة؟', tr: { fr: 'Pas de souci ma fille, il y a un gant neuf ici à 10 dirhams. Tu veux aussi une serviette ?', en: 'No worries dear, we have a brand-new mitt here for 10 dirhams. Need a towel too?' } },
      { speaker: 'Siham', darijaLatin: 'La, 3endi lfouta f ssak! 3tini ghir lkis w jouj stoula d lma.', darijaArabic: 'لا، عندي الفوطة فالصاك! عطيني غير الكيس وجوج سطولة د الما.', tr: { fr: 'Non, j’ai ma serviette dans le sac ! Donne-moi juste le gant et deux seaux pour l’eau.', en: 'No, I have my towel in my bag! Just give me the mitt and two water buckets.' } },
      { speaker: 'Gérante', darijaLatin: 'Tfddli lbit sskhoun, w bssa7a l7emmam mousbaqan!', darijaArabic: 'تفضلي للبيت السخون، وبالصحة الحمام مسبقا!', tr: { fr: 'Passe dans la salle chaude, et bon hammam d’avance !', en: 'Step into the hot room, and enjoy your hammam!' } },
    ],
    questions: [
      { q: { fr: 'Quel objet Siham a-t-elle oublié ?', en: 'What item did Siham forget?' }, opts: { fr: ['Le gant de gommage (lkis)', 'Le savon noir', 'La serviette'], en: ['The scrubbing mitt (lkis)', 'Black soap', 'The towel'] }, correct: 0, exp: { fr: '« Nsit lkis dyali » = j’ai oublié mon gant de gommage.', en: '"Lkis" = exfoliating mitt.' } },
      { q: { fr: 'Combien coûte un gant neuf au hammam ?', en: 'How much is a new mitt there?' }, opts: { fr: ['5 dirhams', '10 dirhams (3echra derhem)', '40 dirhams'], en: ['5 dirhams', '10 dirhams (3echra derhem)', '40 dirhams'] }, correct: 1, exp: { fr: '« B 3echra derhem » = 10 dirhams.', en: '10 dirhams.' } },
      { q: { fr: 'A-t-elle besoin de louer une serviette ?', en: 'Does she need to borrow a towel?' }, opts: { fr: ['Oui', 'Non, elle en a une dans son sac', 'Elle n’en utilise pas'], en: ['Yes', 'No, she has one in her bag', 'She doesn’t use one'] }, correct: 1, exp: { fr: '« 3endi lfouta f ssak » = j’ai la serviette dans le sac.', en: '"Lfouta" = towel.' } },
      { q: { fr: 'Combien de seaux demande Siham ?', en: 'How many buckets does Siham ask for?' }, opts: { fr: ['Un seul', 'Deux seaux (jouj stoula)', 'Quatre seaux'], en: ['One', 'Two buckets (jouj stoula)', 'Four buckets'] }, correct: 1, exp: { fr: '« Jouj stoula d lma » = deux seaux d’eau.', en: '"Stoula" = buckets.' } },
    ],
  },
  // 34. Chez le coiffeur du quartier
  {
    id: 'sit_coiffeur_quartier',
    theme: 'health',
    levelTag: 29,
    accent: 'emerald',
    title: { fr: 'Chez le coiffeur du quartier', en: 'At the neighborhood barber', es: 'En la barbería del barrio', it: 'Dal barbiere di quartiere', de: 'Beim Friseur um die Ecke', nl: 'Bij de kapper in de buurt' },
    setting: { fr: 'Reda demande une coupe courte sur les côtés et une taille de barbe.', en: 'Reda asks for a short fade on the sides and a beard trim.' },
    dialogue: [
      { speaker: 'Coiffeur', darijaLatin: 'Mer7ba a Reda! Tfddel 3la lkoursi. Kifach bghiti t7essen lyoum?', darijaArabic: 'مرحبا أرضا! تفضل على الكرسي. كيفاش بغيتي تحسن اليوم؟', tr: { fr: 'Bienvenue Reda ! Installe-toi sur la chaise. Comment veux-tu couper aujourd’hui ?', en: 'Welcome Reda! Have a seat. How would you like your haircut today?' } },
      { speaker: 'Reda', darijaLatin: 'Neqqes chwiya men jjnib, w khelli ch3er lfouq chwiya twil 3afak.', darijaArabic: 'نقص شوية من الجنب، وخلي الشعر لفوق شوية طويل عافاك.', tr: { fr: 'Raccourcis un peu sur les côtés, et laisse les cheveux un peu longs au-dessus s’il te plaît.', en: 'Trim the sides a bit short, and leave the top slightly longer please.' } },
      { speaker: 'Coiffeur', darijaLatin: 'W ll7ya? Ngad lik ll7ya 7tta hiya?', darijaArabic: 'واللحية؟ نڭاد ليك اللحية حتى هي؟', tr: { fr: 'Et la barbe ? Je te taille la barbe aussi ?', en: 'And the beard? Shall I trim your beard too?' } },
      { speaker: 'Reda', darijaLatin: 'Iyyeh, ghir gadha chwiya bla ma t7eyyedha! Llah y3tik sse7a, jat wa3ra!', darijaArabic: 'إييه، غير ڭادها شوية بلا ما تحيدها! الله يعطيك الصحة، جات واعرة!', tr: { fr: 'Oui, égalise-la juste un peu sans la raser ! Bravo, c’est super réussi !', en: 'Yes, just neaten it without shaving it off! Great job, looks awesome!' } },
    ],
    questions: [
      { q: { fr: 'Comment Reda veut-il ses cheveux au-dessus ?', en: 'How does Reda want the hair on top?' }, opts: { fr: ['Rasé à zéro', 'Un peu longs (chwiya twil)', 'Teints en bleu'], en: ['Shaved bald', 'Slightly long (chwiya twil)', 'Dyed blue'] }, correct: 1, exp: { fr: '« Khelli ch3er lfouq chwiya twil ».', en: 'Keep the top slightly long.' } },
      { q: { fr: 'Que propose le coiffeur en plus de la coupe ?', en: 'What extra service does the barber offer?' }, opts: { fr: ['Tailler la barbe (ll7ya)', 'Vendre un chapeau', 'Faire un thé'], en: ['Trim the beard (ll7ya)', 'Sell a hat', 'Make tea'] }, correct: 0, exp: { fr: '« Ngad lik ll7ya? » = je te taille la barbe ?', en: '"Ll7ya" = beard.' } },
      { q: { fr: 'Que précise Reda pour sa barbe ?', en: 'What does Reda specify about his beard?' }, opts: { fr: ['Tout raser', 'Juste l’égaliser sans l’enlever', 'Ne pas y toucher'], en: ['Shave it all', 'Just neaten without removing it', 'Don’t touch it'] }, correct: 1, exp: { fr: '« Bla ma t7eyyedha » = sans l’enlever.', en: '"T7eyyed" = remove.' } },
      { q: { fr: 'Est-il satisfait du résultat ?', en: 'Is he happy with the result?' }, opts: { fr: ['Oui, il trouve ça super (jat wa3ra)', 'Non, il est fâché', 'Il veut recommencer'], en: ['Yes, thinks it’s awesome (jat wa3ra)', 'No, he’s upset', 'Wants a redo'] }, correct: 0, exp: { fr: '« Jat wa3ra! » = c’est superbe / génial !', en: '"Wa3ra" = awesome.' } },
    ],
  },
];

export const SITUATIONS_BATCH_A: ListeningSituation[] = SPECS_A.map(buildSituation);
