import type { ListeningSituation } from './extraContent.ts';
import { buildSituation, type CompactSituationSpec } from './situationsBatchA.ts';

const SPECS_B: CompactSituationSpec[] = [
  // 35. Chez l'opticien
  {
    id: 'sit_opticien_lunettes',
    theme: 'health',
    levelTag: 49,
    accent: 'majorelle',
    title: { fr: 'Chez l’opticien : choisir des lunettes', en: 'At the optician: picking glasses', es: 'En la óptica: elegir gafas', it: 'Dall’ottico: scegliere gli occhiali', de: 'Beim Optiker: Brille aussuchen', nl: 'Bij de opticien: een bril kiezen' },
    setting: { fr: 'Zineb essaie une nouvelle paire de lunettes car les siennes sont cassées.', en: 'Zineb tries on new glasses because hers broke.' },
    dialogue: [
      { speaker: 'Zineb', darijaLatin: 'Salam! T-herresou liya nnwader dyali lbare7, bghit nchri we7din jdad.', darijaArabic: 'السلام! تهرسو ليا النواضر ديالي البارح، بغيت نشري وحدين جداد.', tr: { fr: 'Bonjour ! Mes lunettes se sont cassées hier, je veux en acheter de nouvelles.', en: 'Hello! My glasses broke yesterday, I’d like to buy a new pair.' } },
      { speaker: 'Opticien', darijaLatin: 'Mer7ba! Wash 3endek lwerqa d tbib l3inin? W achmen chekel katbghi?', darijaArabic: 'مرحبا! واش عندك الورقة د طبيب العينين؟ وأشمن شكل كتبغي؟', tr: { fr: 'Bienvenue ! As-tu l’ordonnance de l’ophtalmologue ? Et quelle forme préfères-tu ?', en: 'Welcome! Do you have your eye doctor’s prescription? And what shape do you like?' } },
      { speaker: 'Zineb', darijaLatin: 'Iyyeh ha lwerqa! Kanbghi nnwader mdewwrin w khfaf, f lloun qehwi.', darijaArabic: 'إييه ها الورقة! كنبغي النواضر مدورين وخفاف، فاللون القهوي.', tr: { fr: 'Oui voici le papier ! J’aime les lunettes rondes et légères, en marron.', en: 'Yes here’s the paper! I like round, light glasses in brown.' } },
      { speaker: 'Opticien', darijaLatin: 'Jerbi hadou f lmraya! Ghadi ykounou wajdin be3d ghedda nchallah.', darijaArabic: 'جربي هادو فالمراية! غادي يكونو واجدين بعد غدا إن شاء الله.', tr: { fr: 'Essaie celles-ci dans le miroir ! Elles seront prêtes après-demain si Dieu le veut.', en: 'Try these in the mirror! They’ll be ready the day after tomorrow God willing.' } },
    ],
    questions: [
      { q: { fr: 'Pourquoi Zineb vient-elle chez l’opticien ?', en: 'Why is Zineb visiting the optician?' }, opts: { fr: ['Ses lunettes se sont cassées hier', 'Elle les a perdues à la plage', 'C’est pour son frère'], en: ['Her glasses broke yesterday', 'She lost them at the beach', 'They are for her brother'] }, correct: 0, exp: { fr: '« T-herresou liya nnwader » = mes lunettes se sont cassées.', en: '"Nnwader" = glasses.' } },
      { q: { fr: 'Quelle forme de lunettes préfère-t-elle ?', en: 'Which shape of glasses does she prefer?' }, opts: { fr: ['Carrées', 'Rondes et légères (mdewwrin w khfaf)', 'Très lourdes'], en: ['Square', 'Round and light (mdewwrin w khfaf)', 'Very heavy'] }, correct: 1, exp: { fr: '« Mdewwrin » = rondes, « khfaf » = légères.', en: '"Mdewwrin" = round.' } },
      { q: { fr: 'De quelle couleur veut-elle sa monture ?', en: 'What color frame does she want?' }, opts: { fr: ['Marron (qehwi)', 'Verte', 'Rouge'], en: ['Brown (qehwi)', 'Green', 'Red'] }, correct: 0, exp: { fr: '« Qehwi » = marron (couleur café).', en: '"Qehwi" = brown.' } },
      { q: { fr: 'Quand ses lunettes seront-elles prêtes ?', en: 'When will her glasses be ready?' }, opts: { fr: ['Tout de suite', 'Après-demain (be3d ghedda)', 'Dans un mois'], en: ['Right away', 'The day after tomorrow (be3d ghedda)', 'In a month'] }, correct: 1, exp: { fr: '« Be3d ghedda » = après-demain.', en: '"Be3d ghedda" = day after tomorrow.' } },
    ],
  },
  // 36. Visiter un appartement à louer
  {
    id: 'sit_louer_appartement',
    theme: 'work_home',
    levelTag: 47,
    accent: 'emerald',
    title: { fr: 'Visiter un appartement à louer', en: 'Touring an apartment to rent', es: 'Visitar un piso en alquiler', it: 'Visitare un appartamento in affitto', de: 'Eine Mietwohnung besichtigen', nl: 'Een huurappartement bezichtigen' },
    setting: { fr: 'Hicham visite un appartement lumineux avec balcon et négocie le loyer mensuel.', en: 'Hicham tours a bright apartment with a balcony and asks about monthly rent.' },
    dialogue: [
      { speaker: 'Propriétaire', darijaLatin: 'Mer7ba! Hadi lbartma: fiha salon kbir, jouj byout nn3as w kouzina was3a.', darijaArabic: 'مرحبا! هادي البرطمة: فيها صالون كبير، جوج بيوت النعاس وكوزينة واسعة.', tr: { fr: 'Bienvenue ! Voici l’appartement : un grand salon, deux chambres et une cuisine spacieuse.', en: 'Welcome! Here’s the apartment: a large salon, two bedrooms and a spacious kitchen.' } },
      { speaker: 'Hicham', darijaLatin: 'Tbarkellah, mchemmsa w nqiya! Wash fiha lbalkoun w ssansour?', darijaArabic: 'تبارك الله، مشمسة ونقية! واش فيها البالكون والسانسور؟', tr: { fr: 'Superbe, ensoleillé et propre ! Y a-t-il un balcon et un ascenseur ?', en: 'Lovely, sunny and clean! Does it have a balcony and an elevator?' } },
      { speaker: 'Propriétaire', darijaLatin: 'Iyyeh, lbalkoun kaychouf f ljerda, w ssansour khddam dima.', darijaArabic: 'إييه، البالكون كيشوف فالجردة، والسانسور خدام ديما.', tr: { fr: 'Oui, le balcon donne sur le jardin, et l’ascenseur fonctionne toujours.', en: 'Yes, the balcony overlooks the garden, and the elevator always works.' } },
      { speaker: 'Hicham', darijaLatin: 'W ch7al lkra f chher? Wash dakhel fih lma w ddew?', darijaArabic: 'وشحال الكرا فالشهر؟ واش داخل فيه الما والضو؟', tr: { fr: 'Et combien est le loyer par mois ? L’eau et l’électricité sont-elles comprises ?', en: 'And how much is the monthly rent? Are water and electricity included?' } },
    ],
    questions: [
      { q: { fr: 'Combien de chambres à coucher compte l’appartement ?', en: 'How many bedrooms does the apartment have?' }, opts: { fr: ['Une chambre', 'Deux chambres (jouj byout nn3as)', 'Quatre chambres'], en: ['One bedroom', 'Two bedrooms (jouj byout nn3as)', 'Four bedrooms'] }, correct: 1, exp: { fr: '« Jouj byout nn3as » = deux chambres à coucher.', en: 'Two bedrooms.' } },
      { q: { fr: 'Sur quoi donne le balcon ?', en: 'What does the balcony overlook?' }, opts: { fr: ['Sur le jardin (ljerda)', 'Sur le parking', 'Sur une usine'], en: ['The garden (ljerda)', 'The parking lot', 'A factory'] }, correct: 0, exp: { fr: '« Kaychouf f ljerda » = donne sur le jardin.', en: '"Ljerda" = garden.' } },
      { q: { fr: 'Quel équipement l’immeuble possède-t-il ?', en: 'Which amenity does the building have?' }, opts: { fr: ['Un ascenseur (ssansour)', 'Une piscine olympique', 'Un cinéma'], en: ['An elevator (ssansour)', 'An Olympic pool', 'A cinema'] }, correct: 0, exp: { fr: '« Ssansour » = ascenseur.', en: '"Ssansour" = elevator.' } },
      { q: { fr: 'Que demande Hicham à propos du loyer ?', en: 'What does Hicham ask about the rent?' }, opts: { fr: ['Si l’eau et l’électricité sont comprises', 'S’il peut payer en dollars', 'Si les meubles sont rouges'], en: ['If water and electricity are included', 'If he can pay in dollars', 'If furniture is red'] }, correct: 0, exp: { fr: '« Lma w ddew » = l’eau et l’électricité.', en: '"Lma w ddew" = water and electricity.' } },
    ],
  },
  // 37. Appeler le plombier pour une fuite
  {
    id: 'sit_plombier_fuite',
    theme: 'work_home',
    levelTag: 53,
    accent: 'terracotta',
    title: { fr: 'Appeler le plombier pour une fuite', en: 'Calling the plumber for a leak', es: 'Llamar al fontanero por una fuga', it: 'Chiamare l’idraulico per una perdita', de: 'Den Klempner wegen eines Lecks rufen', nl: 'De loodgieter bellen voor een lek' },
    setting: { fr: 'Le robinet de la cuisine fuit chez Ilham et elle appelle le plombier du quartier.', en: 'Ilham’s kitchen faucet is leaking and she calls the neighborhood plumber.' },
    dialogue: [
      { speaker: 'Ilham', darijaLatin: 'Alou salam si Mustafa! Rrobini d lkouzina khaser w lma kayti7 f lard.', darijaArabic: 'ألو سلام سي مصطفى! الروبيني د الكوزينة خاسر والما كيطيح فلارض.', tr: { fr: 'Allô bonjour monsieur Mustafa ! Le robinet de la cuisine est cassé et l’eau coule par terre.', en: 'Hello Mr. Mustafa! The kitchen faucet is broken and water is dripping on the floor.' } },
      { speaker: 'Plombier', darijaLatin: 'Seddi lma men berra 3afak! Ana qrib, nji 3endek men be3d 3echrin dqiqa.', darijaArabic: 'سدي الما من برا عافاك! أنا قريب، نجي عندك من بعد عشرين دقيقة.', tr: { fr: 'Coupe l’eau depuis l’extérieur s’il te plaît ! Je suis proche, j’arrive dans 20 minutes.', en: 'Turn off the water outside please! I’m nearby, I’ll be there in 20 minutes.' } },
      { speaker: 'Ilham', darijaLatin: 'Safi seddito! Wash njib chi robini jdid wella 3endek m3ak?', darijaArabic: 'صافي سديتو! واش نجيب شي روبيني جديد ولا عندك معاك؟', tr: { fr: 'C’est bon je l’ai coupé ! Est-ce que j’achète un nouveau robinet ou tu en as avec toi ?', en: 'Done, turned it off! Should I buy a new faucet or do you have one with you?' } },
      { speaker: 'Plombier', darijaLatin: '3endi koulchi f ssendouq dyali, mathezzich lhemm!', darijaArabic: 'عندي كلشي فالصندوق ديالي، ماتهزيش الهم!', tr: { fr: 'J’ai tout dans ma boîte à outils, ne t’inquiète pas !', en: 'I have everything in my toolbox, don’t worry!' } },
    ],
    questions: [
      { q: { fr: 'Où se situe la fuite d’eau ?', en: 'Where is the water leak?' }, opts: { fr: ['Au robinet de la cuisine', 'Sur le balcon', 'Dans le garage'], en: ['At the kitchen faucet', 'On the balcony', 'In the garage'] }, correct: 0, exp: { fr: '« Rrobini d lkouzina khaser » = le robinet de la cuisine est en panne.', en: 'The kitchen faucet is broken.' } },
      { q: { fr: 'Que conseille immédiatement le plombier ?', en: 'What does the plumber immediately advise?' }, opts: { fr: ['De couper l’eau (seddi lma)', 'D’ouvrir la fenêtre', 'D’éteindre la télé'], en: ['Turn off the water (seddi lma)', 'Open the window', 'Turn off the TV'] }, correct: 0, exp: { fr: '« Seddi lma men berra » = coupe l’eau depuis dehors.', en: 'Shut off the water.' } },
      { q: { fr: 'Dans combien de temps arrive-t-il ?', en: 'How soon will he arrive?' }, opts: { fr: ['Dans 20 minutes (3echrin dqiqa)', 'Demain soir', 'Dans 3 heures'], en: ['In 20 minutes (3echrin dqiqa)', 'Tomorrow evening', 'In 3 hours'] }, correct: 0, exp: { fr: '« Men be3d 3echrin dqiqa » = dans 20 minutes.', en: 'In 20 minutes.' } },
      { q: { fr: 'Ilham doit-elle acheter un nouveau robinet ?', en: 'Does Ilham need to buy a new faucet?' }, opts: { fr: ['Oui, tout de suite', 'Non, le plombier a tout dans sa boîte', 'Seulement des clous'], en: ['Yes, right now', 'No, the plumber has everything in his toolbox', 'Only nails'] }, correct: 1, exp: { fr: '« 3endi koulchi f ssendouq dyali ».', en: 'He has everything in his box.' } },
    ],
  },
  // 38. Changer la bouteille de gaz (bouta)
  {
    id: 'sit_bouta_gaz',
    theme: 'work_home',
    levelTag: 33,
    accent: 'saffron',
    title: { fr: 'Changer la bouteille de gaz', en: 'Swapping the gas bottle', es: 'Cambiar la bombona de gas', it: 'Cambiare la bombola del gas', de: 'Gasflasche tauschen', nl: 'De gasfles omruilen' },
    setting: { fr: 'La bouteille de gaz s’est vidée en plein tajine : Mehdi appelle l’épicier pour la remplacer.', en: 'The gas cylinder ran empty mid-tagine; Mehdi calls the shop for a refill.' },
    dialogue: [
      { speaker: 'Mehdi', darijaLatin: 'Salam khouya! Tsalat lina lbouta lkbira w ttajin mazal matab!', darijaArabic: 'السلام خويا! تسالات لينا البوطة الكبيرة والطاجين مازال ماطاب!', tr: { fr: 'Bonjour frère ! Notre grande bouteille de gaz s’est vidée et le tajine n’est pas encore cuit !', en: 'Hi brother! Our big gas bottle ran out and the tagine isn’t cooked yet!' } },
      { speaker: 'Livreur', darijaLatin: 'Machi mouchkil! 3tini l3ounwan w drouj fin, nsifet lik we7da 3amra deghya.', darijaArabic: 'ماشي مشكيل! عطيني العنوان والدروج فين، نصيفط ليك وحدة عامرة دغيا.', tr: { fr: 'Pas de problème ! Donne-moi l’adresse et l’étage, je t’en envoie une pleine vite.', en: 'No problem! Give me the address and floor, I’ll send a full one right away.' } },
      { speaker: 'Mehdi', darijaLatin: 'Ttabaq ttalt, bartma setta! W bch7al lbouta lyoum?', darijaArabic: 'الطابق التالت، برطمة ستة! وبشحال البوطة اليوم؟', tr: { fr: 'Troisième étage, appartement 6 ! Et combien coûte la bouteille aujourd’hui ?', en: 'Third floor, apartment 6! And how much is the gas bottle today?' } },
      { speaker: 'Livreur', darijaLatin: 'B khemsin derhem! Ha derri jay f ttriq b lbouta jjdida.', darijaArabic: 'بخمسين درهم! ها الدري جاي فالطريق بالبوطة الجديدة.', tr: { fr: 'Cinquante dirhams ! Le garçon est déjà en route avec la nouvelle bouteille.', en: 'Fifty dirhams! The delivery guy is already on his way with the new cylinder.' } },
    ],
    questions: [
      { q: { fr: 'Quel est le problème chez Mehdi ?', en: 'What happened at Mehdi’s home?' }, opts: { fr: ['La bouteille de gaz est vide', 'Il n’y a plus d’électricité', 'La porte est bloquée'], en: ['The gas bottle ran empty', 'Power outage', 'Door jammed'] }, correct: 0, exp: { fr: '« Tsalat lina lbouta » = notre bouteille de gaz est finie.', en: '"Lbouta" = gas cylinder.' } },
      { q: { fr: 'Quel plat est en train de cuire ?', en: 'What dish is being cooked?' }, opts: { fr: ['Un tajine (ttajin)', 'Des pâtes', 'Du poisson frit'], en: ['A tagine (ttajin)', 'Pasta', 'Fried fish'] }, correct: 0, exp: { fr: '« Ttajin mazal matab » = le tajine n’est pas encore cuit.', en: 'Tagine isn’t cooked yet.' } },
      { q: { fr: 'À quel étage et appartement habite Mehdi ?', en: 'Which floor and apartment is Mehdi in?' }, opts: { fr: ['3e étage, apt. 6', '1er étage, apt. 2', '5e étage, apt. 10'], en: ['3rd floor, apt. 6', '1st floor, apt. 2', '5th floor, apt. 10'] }, correct: 0, exp: { fr: '« Ttabaq ttalt, bartma setta » = 3e étage, apt 6.', en: '3rd floor, apartment 6.' } },
      { q: { fr: 'Combien coûte la bouteille de gaz ?', en: 'How much does the gas bottle cost?' }, opts: { fr: ['20 dirhams', '50 dirhams (khemsin)', '100 dirhams'], en: ['20 dirhams', '50 dirhams (khemsin)', '100 dirhams'] }, correct: 1, exp: { fr: '« B khemsin derhem » = 50 dirhams.', en: '50 dirhams.' } },
    ],
  },
  // 39. À l'université : réviser avant l'examen
  {
    id: 'sit_universite_examen',
    theme: 'work_home',
    levelTag: 59,
    accent: 'majorelle',
    title: { fr: 'À l’université : réviser l’examen', en: 'At university: exam revision', es: 'En la universidad: repasar examen', it: 'All’università: ripasso esame', de: 'An der Uni: Für die Prüfung lernen', nl: 'Op de universiteit: tentamen leren' },
    setting: { fr: 'Deux étudiants se retrouvent à la bibliothèque pour réviser avant l’examen final.', en: 'Two students meet to study together before their final exam.' },
    dialogue: [
      { speaker: 'Ayoub', darijaLatin: 'Salam Houda! Wash wejjedti lmti7an d tarikh ghedda?', darijaArabic: 'السلام هدى! واش وجدتي الامتحان د التاريخ غدا؟', tr: { fr: 'Salut Houda ! Tu as préparé l’examen d’histoire de demain ?', en: 'Hi Houda! Did you prepare for tomorrow’s history exam?' } },
      { speaker: 'Houda', darijaLatin: 'Chwiya w safi! Qrit dders llewwel w ttani, walakin ttalet s3ib bezzaf.', darijaArabic: 'شوية وصافي! قريت الدرس اللول والتاني، ولكن التالت صعيب بزاف.', tr: { fr: 'Un peu seulement ! J’ai lu la première et la deuxième leçon, mais la troisième est très difficile.', en: 'Somewhat! I read lessons one and two, but the third is really hard.' } },
      { speaker: 'Ayoub', darijaLatin: 'Aji nchre7 lik dders ttalet, 3endi ddefter dyali mektoub mezyan!', darijaArabic: 'أجي نشرح ليك الدرس التالت، عندي الدفتر ديالي مكتوب مزيان!', tr: { fr: 'Viens je t’explique la troisième leçon, j’ai mon cahier bien rédigé !', en: 'Come, I’ll explain lesson three, my notebook is well written!' } },
      { speaker: 'Houda', darijaLatin: 'Llah y3tik sse7a! Nchallah ghedda njibou noqta zwina w nnej7ou kamlin!', darijaArabic: 'الله يعطيك الصحة! إن شاء الله غدا نجيبو نقطة زوينة وننجحو كاملين!', tr: { fr: 'Merci beaucoup ! Si Dieu le veut demain on aura une bonne note et on réussira tous !', en: 'Thank you! God willing we’ll get a great grade tomorrow and all pass!' } },
    ],
    questions: [
      { q: { fr: 'Quelle matière est évaluée demain ?', en: 'Which subject is the exam on tomorrow?' }, opts: { fr: ['L’histoire (tarikh)', 'Les mathématiques', 'La musique'], en: ['History (tarikh)', 'Math', 'Music'] }, correct: 0, exp: { fr: '« Mti7an d tarikh » = examen d’histoire.', en: '"Tarikh" = history.' } },
      { q: { fr: 'Quelle leçon pose problème à Houda ?', en: 'Which lesson is hard for Houda?' }, opts: { fr: ['La première', 'La troisième (ttalet)', 'Toutes les leçons'], en: ['The first', 'The third (ttalet)', 'All of them'] }, correct: 1, exp: { fr: '« Ttalet s3ib bezzaf » = la troisième est très difficile.', en: '"Ttalet" = third.' } },
      { q: { fr: 'Comment Ayoub propose-t-il de l’aider ?', en: 'How does Ayoub offer to help?' }, opts: { fr: ['En lui expliquant avec son cahier (ddefter)', 'En appelant le professeur', 'En séchant le cours'], en: ['Explaining it with his notebook (ddefter)', 'Calling the teacher', 'Skipping class'] }, correct: 0, exp: { fr: '« Nchre7 lik… 3endi ddefter » = je t’explique avec mon cahier.', en: '"Ddefter" = notebook.' } },
      { q: { fr: 'Que souhaitent-ils obtenir demain ?', en: 'What do they hope to get tomorrow?' }, opts: { fr: ['Une bonne note et réussir (noqta zwina w nnej7ou)', 'Des vacances', 'Un nouveau stylo'], en: ['A good grade and pass (noqta zwina w nnej7ou)', 'A vacation', 'A new pen'] }, correct: 0, exp: { fr: '« Noqta zwina » = bonne note, « nnej7ou » = nous réussissons.', en: 'Good grade and passing.' } },
    ],
  },
  // 40. Premier jour au bureau
  {
    id: 'sit_premier_jour_bureau',
    theme: 'work_home',
    levelTag: 64,
    accent: 'emerald',
    title: { fr: 'Premier jour au bureau', en: 'First day at the office', es: 'Primer día en la oficina', it: 'Primo giorno in ufficio', de: 'Erster Tag im Büro', nl: 'Eerste dag op kantoor' },
    setting: { fr: 'Malika accueille un nouvel ingénieur dans l’entreprise à Rabat.', en: 'Malika welcomes a new engineer to the company in Rabat.' },
    dialogue: [
      { speaker: 'Malika', darijaLatin: 'Mer7ba bik f charika a Yassir! Hada lbirou dyalek w lpisi wajed.', darijaArabic: 'مرحبا بيك فالشركة أياسر! هادا البيرو ديالك والبيسي واجد.', tr: { fr: 'Bienvenue dans l’entreprise Yassir ! Voici ton bureau et l’ordinateur est prêt.', en: 'Welcome to the company Yassir! Here’s your desk and the PC is ready.' } },
      { speaker: 'Yassir', darijaLatin: 'Choukran bezzaf a Malika! Mtcharrfin. Imta ghadi ntlaqa b lmoudir?', darijaArabic: 'شكرا بزاف أمليكة! متشرفين. إمتى غادي نتلاقى بالمدير؟', tr: { fr: 'Merci beaucoup Malika ! Enchanté. Quand vais-je rencontrer le directeur ?', en: 'Thank you so much Malika! Nice to meet you. When will I meet the director?' } },
      { speaker: 'Malika', darijaLatin: 'M3a l3echra w ness 3endou ijtima3 m3ak! W men be3d ncherbo qehwa m3a lfariq.', darijaArabic: 'مع العشرة ونص عندو اجتماع معاك! ومن بعد نشربو قهوة مع الفريق.', tr: { fr: 'À 10h30 il a une réunion avec toi ! Et ensuite on prendra un café avec l’équipe.', en: 'At 10:30 he has a meeting with you! Afterwards we’ll grab coffee with the team.' } },
      { speaker: 'Yassir', darijaLatin: 'Mezyan bezzaf! Ila 7tajit chi 7aja nsewwlek. Llah ysehhel!', darijaArabic: 'مزيان بزاف! إلا حتاجيت شي حاجة نسولك. الله يسهل!', tr: { fr: 'Très bien ! Si j’ai besoin de quelque chose je te demanderai. Que tout se passe bien !', en: 'Awesome! If I need anything I’ll ask you. Wishing us success!' } },
    ],
    questions: [
      { q: { fr: 'Qu’est-ce qui attend déjà Yassir sur son bureau ?', en: 'What is already ready on Yassir’s desk?' }, opts: { fr: ['Son ordinateur (lpisi)', 'Un tajine', 'Une valise'], en: ['His computer (lpisi)', 'A tagine', 'A suitcase'] }, correct: 0, exp: { fr: '« Lpisi wajed » = l’ordinateur est prêt.', en: '"Lpisi" = PC / computer.' } },
      { q: { fr: 'Qui Yassir doit-il rencontrer ?', en: 'Who is Yassir scheduled to meet?' }, opts: { fr: ['Le directeur (lmoudir)', 'Le facteur', 'Le gardien'], en: ['The director (lmoudir)', 'The postman', 'The guard'] }, correct: 0, exp: { fr: '« Ntlaqa b lmoudir » = rencontrer le directeur.', en: '"Lmoudir" = director.' } },
      { q: { fr: 'À quelle heure a lieu la réunion ?', en: 'What time is the meeting?' }, opts: { fr: ['À 8h00', 'À 10h30 (l3echra w ness)', 'À 16h00'], en: ['8:00am', '10:30am (l3echra w ness)', '4:00pm'] }, correct: 1, exp: { fr: '« L3echra w ness » = dix heures et demie.', en: '10:30.' } },
      { q: { fr: 'Que feront-ils après la réunion ?', en: 'What will they do after the meeting?' }, opts: { fr: ['Prendre un café avec l’équipe', 'Rentrer chez eux', 'Aller à la gare'], en: ['Have coffee with the team', 'Go home', 'Go to the station'] }, correct: 0, exp: { fr: '« Ncherbo qehwa m3a lfariq ».', en: 'Drink coffee with the team.' } },
    ],
  },
  // 41. Wifi et recharge téléphonique au café
  {
    id: 'sit_teletravail_wifi',
    theme: 'work_home',
    levelTag: 35,
    accent: 'saffron',
    title: { fr: 'Code wifi et prise au café', en: 'Wi-Fi password and outlet at a café', es: 'Wifi y enchufe en el café', it: 'Wi-Fi e presa al bar', de: 'WLAN und Steckdose im Café', nl: 'Wifi en stopcontact in het café' },
    setting: { fr: 'Sami travaille sur son ordinateur portable au café et demande le code wifi et une prise.', en: 'Sami works on his laptop at a café and asks for Wi-Fi and a power outlet.' },
    dialogue: [
      { speaker: 'Sami', darijaLatin: 'Sme7 liya a khouya! Chnou lkod d lwifi 3afak? Bghit nsifet wahd lmisaj mouhimm.', darijaArabic: 'سمح ليا أخويا! شنو الكود د الويفي عافاك؟ بغيت نصيفط واحد الميساج مهم.', tr: { fr: 'Excuse-moi frère ! Quel est le code du wifi s’il te plaît ? Je dois envoyer un message important.', en: 'Excuse me brother! What’s the Wi-Fi password please? I need to send an important message.' } },
      { speaker: 'Serveur', darijaLatin: 'Lkod houwa « maroc2026 » b sghir! W wash 7tajiti lpriz d ddew?', darijaArabic: 'الكود هو ماروك ألفين وستة وعشرين بالصغير! وواش حتاجيتي البريز د الضو؟', tr: { fr: 'Le code c’est « maroc2026 » en minuscules ! Et as-tu besoin d’une prise électrique ?', en: 'The password is "maroc2026" in lowercase! Do you need a power outlet too?' } },
      { speaker: 'Sami', darijaLatin: 'Iyyeh 3afak, lbatri dyali qerbat ttfa w nsit lcharjour f ddar… ah la ha houwa f ssak!', darijaArabic: 'إييه عافاك، الباطري ديالي قربات تطفى ونسيت الشارجور فالدار… آه لا ها هو فالصاك!', tr: { fr: 'Oui s’il te plaît, ma batterie va bientôt s’éteindre et j’ai oublié mon chargeur… ah non le voilà dans mon sac !', en: 'Yes please, my battery is almost dead and I forgot my charger… oh no, here it is in my bag!' } },
      { speaker: 'Serveur', darijaLatin: 'L7amdoullah! Kayn priz 7da l7it 3la liser. Khdem 3la khatrek!', darijaArabic: 'الحمد لله! كاين بريز حدا الحيط على ليسر. خدم على خاطرك!', tr: { fr: 'Dieu merci ! Il y a une prise près du mur à gauche. Travaille tranquillement !', en: 'Thank goodness! There’s an outlet by the wall on the left. Work comfortably!' } },
    ],
    questions: [
      { q: { fr: 'Pourquoi Sami demande-t-il le code wifi ?', en: 'Why does Sami ask for the Wi-Fi code?' }, opts: { fr: ['Pour envoyer un message important', 'Pour regarder un match', 'Pour acheter un billet'], en: ['To send an important message', 'To watch a match', 'To buy a ticket'] }, correct: 0, exp: { fr: '« Nsifet wahd lmisaj mouhimm ».', en: 'Send an important message.' } },
      { q: { fr: 'Que craint Sami au sujet de sa batterie ?', en: 'What worries Sami about his battery?' }, opts: { fr: ['Qu’elle est neuve', 'Qu’elle va bientôt s’éteindre (qerbat ttfa)', 'Qu’elle chauffe'], en: ['It’s brand new', 'It’s almost dead (qerbat ttfa)', 'It’s overheating'] }, correct: 1, exp: { fr: '« Lbatri qerbat ttfa » = la batterie est presque vide.', en: 'Battery about to die.' } },
      { q: { fr: 'Où retrouve-t-il finalement son chargeur ?', en: 'Where does he find his charger?' }, opts: { fr: ['Dans son sac (f ssak)', 'À la maison', 'Dans la voiture'], en: ['In his bag (f ssak)', 'At home', 'In the car'] }, correct: 0, exp: { fr: '« Ha houwa f ssak! » = le voilà dans le sac !', en: 'Right in his bag!' } },
      { q: { fr: 'Où se trouve la prise électrique ?', en: 'Where is the power outlet located?' }, opts: { fr: ['Dehors sur la terrasse', 'Près du mur à gauche (7da l7it 3la liser)', 'Derrière le comptoir'], en: ['Outside on the terrace', 'By the wall on the left (7da l7it 3la liser)', 'Behind the counter'] }, correct: 1, exp: { fr: '« 7da l7it 3la liser » = à côté du mur à gauche.', en: 'By the wall on the left.' } },
    ],
  },
  // 42. À la moqata3a : légaliser un document
  {
    id: 'sit_moqataa_papiers',
    theme: 'practical',
    levelTag: 68,
    accent: 'majorelle',
    title: { fr: 'À la moqata3a : légaliser un papier', en: 'At the local office: legalizing a paper', es: 'En la administración: legalizar papel', it: 'In municipio: legalizzare un atto', de: 'Beim Bürgeramt: Dokument beglaubigen', nl: 'Bij het loket: document legaliseren' },
    setting: { fr: 'Khalid vient faire tamponner un contrat et prendre un acte de naissance.', en: 'Khalid gets a contract stamped and requests a birth certificate.' },
    dialogue: [
      { speaker: 'Khalid', darijaLatin: 'Salam! Wash hna sseff d llegalizasyon? Bghit nkachi had lkontra.', darijaArabic: 'السلام! واش هنا الصف د الليڭاليزاسيون؟ بغيت نكاشي هاد الكونطرا.', tr: { fr: 'Bonjour ! Est-ce ici la file pour la légalisation ? Je veux faire tamponner ce contrat.', en: 'Hello! Is this the line for legalization? I need to stamp this contract.' } },
      { speaker: 'Agent', darijaLatin: 'Iyyeh a sidi! 3emmer had lwerqa w jib tanber d jouj derhem w lakart nasyonal.', darijaArabic: 'إييه أسيدي! عمر هاد الورقة وجيب تنبر د جوج درهم ولاكارط ناسيونال.', tr: { fr: 'Oui monsieur ! Remplis cette feuille et apporte un timbre fiscal de 2 dirhams et ta carte nationale.', en: 'Yes sir! Fill out this form and bring a 2-dirham fiscal stamp and your ID card.' } },
      { speaker: 'Khalid', darijaLatin: 'W bghit 7tta jouj nouskhat d 3eqd lizdiyad, 3endi l7ala lmadaniya m3aya.', darijaArabic: 'وبغيت حتى جوج نسخات د عقد الازدياد، عندي الحالة المدنية معايا.', tr: { fr: 'Et je voudrais aussi deux copies d’acte de naissance, j’ai le livret de famille avec moi.', en: 'And I also need two birth certificate copies, I have the family booklet with me.' } },
      { speaker: 'Agent', darijaLatin: 'Koulchi kamel! Tsenna khemsa d dqayeq, ha sinyatour w lkachi wajdin.', darijaArabic: 'كلشي كامل! تسنى خمسة د الدقايق، ها السينياتور والكاشي واجدين.', tr: { fr: 'Tout est complet ! Attends cinq minutes, signature et tampon seront prêts.', en: 'Everything’s in order! Wait five minutes, signature and stamp will be ready.' } },
    ],
    questions: [
      { q: { fr: 'Quel document Khalid veut-il faire tamponner ?', en: 'Which document does Khalid want stamped?' }, opts: { fr: ['Un contrat (lkontra)', 'Un billet d’avion', 'Une facture d’eau'], en: ['A contract (lkontra)', 'A plane ticket', 'A water bill'] }, correct: 0, exp: { fr: '« Nkachi had lkontra » = tamponner ce contrat.', en: '"Lkachi" = stamp.' } },
      { q: { fr: 'Combien coûte le timbre fiscal demandé ?', en: 'How much is the required fiscal stamp?' }, opts: { fr: ['2 dirhams (jouj derhem)', '20 dirhams', '50 dirhams'], en: ['2 dirhams (jouj derhem)', '20 dirhams', '50 dirhams'] }, correct: 0, exp: { fr: '« Tanber d jouj derhem » = timbre de 2 dirhams.', en: '2-dirham stamp.' } },
      { q: { fr: 'Combien de copies d’acte de naissance demande-t-il ?', en: 'How many birth certificate copies does he ask for?' }, opts: { fr: ['Une seule', 'Deux copies (jouj nouskhat)', 'Cinq copies'], en: ['One', 'Two copies (jouj nouskhat)', 'Five copies'] }, correct: 1, exp: { fr: '« Jouj nouskhat d 3eqd lizdiyad ».', en: 'Two birth certificate copies.' } },
      { q: { fr: 'Quel livret apporte-t-il pour les obtenir ?', en: 'Which booklet did he bring to get them?' }, opts: { fr: ['Le livret de famille (l7ala lmadaniya)', 'Un cahier de cours', 'Un passeport expiré'], en: ['The family booklet (l7ala lmadaniya)', 'A school notebook', 'An expired passport'] }, correct: 0, exp: { fr: '« L7ala lmadaniya » = état civil / livret de famille.', en: 'Civil registry / family booklet.' } },
    ],
  },
  // 43. Réparer un téléphone et acheter une recharge
  {
    id: 'sit_telephone_reparation',
    theme: 'practical',
    levelTag: 37,
    accent: 'terracotta',
    title: { fr: 'Téléphone cassé et recharge', en: 'Broken phone & mobile top-up', es: 'Móvil roto y recarga', it: 'Telefono rotto e ricarica', de: 'Handyreparatur und Guthaben', nl: 'Kapotte telefoon en beltegoed' },
    setting: { fr: 'Rania achète une recharge internet et fait poser un verre protecteur sur son portable.', en: 'Rania buys a data top-up and gets a screen protector on her phone.' },
    dialogue: [
      { speaker: 'Rania', darijaLatin: 'Salam! Ta7 liya lportabl lyoum w t-herres zjaj d lfouq, wash tqder tbeddlo?', darijaArabic: 'السلام! طاح ليا البورطابل اليوم وتهرس الزاج د لفوق، واش تقدر تبدلو؟', tr: { fr: 'Bonjour ! Mon téléphone est tombé aujourd’hui et le verre du dessus s’est cassé, peux-tu le changer ?', en: 'Hello! My phone fell today and the top glass cracked, can you replace it?' } },
      { speaker: 'Technicien', darijaLatin: 'Choufi… l7amdoullah ghir lprotiksyon lli t-herres! Lchacha mezyana.', darijaArabic: 'شوفي… الحمد لله غير البروتيكسيون اللي تهرس! الشاشة مزيانة.', tr: { fr: 'Regarde… Dieu merci c’est seulement le verre protecteur qui a cassé ! L’écran va bien.', en: 'Look… thank God only the screen protector cracked! The display is fine.' } },
      { speaker: 'Rania', darijaLatin: 'Oh l7amdoullah! Beddlo liya 3afak, w 3tini m3ah rocharj d 3echrin derhem internet.', darijaArabic: 'أوه الحمد لله! بدلو ليا عافاك، وعطيني معاه روشارج د عشرين درهم إنترنت.', tr: { fr: 'Oh Dieu merci ! Change-le-moi s’il te plaît, et donne-moi avec une recharge internet de 20 dirhams.', en: 'Thank goodness! Replace it please, and give me a 20-dirham data top-up too.' } },
      { speaker: 'Technicien', darijaLatin: 'Ha houwa b7al jdid! Koulchi b khemsin derhem. Redd balek 3lih!', darijaArabic: 'ها هو بحال جديد! كلشي بخمسين درهم. رد بالك عليه!', tr: { fr: 'Le voilà comme neuf ! Le tout fait 50 dirhams. Fais-y attention !', en: 'Good as new! Everything is 50 dirhams. Take care of it!' } },
    ],
    questions: [
      { q: { fr: 'Qu’est-il arrivé au téléphone de Rania ?', en: 'What happened to Rania’s phone?' }, opts: { fr: ['Il est tombé (ta7 liya lportabl)', 'Il est tombé dans la mer', 'On le lui a volé'], en: ['It fell (ta7 liya lportabl)', 'It fell in the sea', 'It was stolen'] }, correct: 0, exp: { fr: '« Ta7 liya lportabl » = mon portable est tombé.', en: 'Her phone dropped.' } },
      { q: { fr: 'Quelle bonne nouvelle annonce le technicien ?', en: 'What good news does the technician share?' }, opts: { fr: ['Seule la protection est cassée, l’écran est intact', 'C’est gratuit', 'Elle gagne un téléphone'], en: ['Only the protector broke, the screen is fine', 'It’s free', 'She won a phone'] }, correct: 0, exp: { fr: '« Lchacha mezyana » = l’écran est en bon état.', en: 'Screen is undamaged.' } },
      { q: { fr: 'Quelle recharge achète-t-elle en plus ?', en: 'What top-up does she buy?' }, opts: { fr: ['Une recharge internet de 20 dirhams', 'Une recharge de 200 dirhams', 'Une carte SIM'], en: ['A 20-dirham internet top-up', 'A 200-dirham top-up', 'A SIM card'] }, correct: 0, exp: { fr: '« Rocharj d 3echrin derhem internet ».', en: '20-dirham data recharge.' } },
      { q: { fr: 'Combien paie-t-elle au total ?', en: 'How much does she pay in total?' }, opts: { fr: ['20 dirhams', '50 dirhams (khemsin)', '150 dirhams'], en: ['20 dirhams', '50 dirhams (khemsin)', '150 dirhams'] }, correct: 1, exp: { fr: '« Koulchi b khemsin derhem » = 50 dirhams.', en: '50 dirhams total.' } },
    ],
  },
  // 44. À la poste : envoyer un colis
  {
    id: 'sit_poste_colis',
    theme: 'practical',
    levelTag: 57,
    accent: 'emerald',
    title: { fr: 'À la poste : envoyer un colis', en: 'At the post office: sending a parcel', es: 'En correos: enviar un paquete', it: 'In posta: spedire un pacco', de: 'Bei der Post: Paket verschicken', nl: 'Op het postkantoor: pakket versturen' },
    setting: { fr: 'Hamza envoie un colis d’huile d’argan et d’amlou à sa sœur en Belgique.', en: 'Hamza ships a parcel of argan oil and amlou to his sister in Belgium.' },
    dialogue: [
      { speaker: 'Hamza', darijaLatin: 'Salam! Bghit nsifet had lkartona l khti f Beljika 3afak.', darijaArabic: 'السلام! بغيت نصيفط هاد الكارطونة لختي فبلجيكا عافاك.', tr: { fr: 'Bonjour ! Je veux envoyer ce carton à ma sœur en Belgique s’il vous plaît.', en: 'Hello! I want to send this box to my sister in Belgium please.' } },
      { speaker: 'Postier', darijaLatin: '7ett-ha 3la lmizan nchoufou ch7al tqila! Chnou kayn ldakhel?', darijaArabic: 'حطها على الميزان نشوفو شحال تقيلة! شنو كاين الداخل؟', tr: { fr: 'Pose-la sur la balance qu’on voie le poids ! Qu’y a-t-il à l’intérieur ?', en: 'Put it on the scale to check the weight! What’s inside?' } },
      { speaker: 'Hamza', darijaLatin: 'Fiha zit argan, amlou w wahd ljellaba. Ch7al d lweqt bach tousel?', darijaArabic: 'فيها زيت أرڭان، أملو وواحد الجلابة. شحال د الوقت باش توصل؟', tr: { fr: 'Il y a de l’huile d’argan, de l’amlou et une djellaba. Combien de temps pour arriver ?', en: 'Argan oil, amlou and a djellaba. How long will delivery take?' } },
      { speaker: 'Postier', darijaLatin: 'Fiha tlata kilou! Tousel f simana nchallah. Kteb l3ounwan w nnemra d tilifoun hna.', darijaArabic: 'فيها تلاتة كيلو! توصل فسيمانة إن شاء الله. كتب العنوان والنمرة د التيليفون هنا.', tr: { fr: 'Elle pèse trois kilos ! Elle arrivera en une semaine si Dieu le veut. Écris l’adresse et le numéro de téléphone ici.', en: 'It weighs three kilos! Arrives in a week God willing. Write the address and phone number here.' } },
    ],
    questions: [
      { q: { fr: 'À qui Hamza envoie-t-il le colis ?', en: 'Who is Hamza sending the parcel to?' }, opts: { fr: ['À sa sœur en Belgique (khti f Beljika)', 'À son oncle au Canada', 'À son professeur'], en: ['His sister in Belgium (khti f Beljika)', 'His uncle in Canada', 'His professor'] }, correct: 0, exp: { fr: '« L khti f Beljika » = à ma sœur en Belgique.', en: 'To his sister in Belgium.' } },
      { q: { fr: 'Quels trois articles contient le colis ?', en: 'Which three items are in the box?' }, opts: { fr: ['Huile d’argan, amlou et une djellaba', 'Livres, stylos et cahiers', 'Thé, sucre et menthe'], en: ['Argan oil, amlou and a djellaba', 'Books, pens and notebooks', 'Tea, sugar and mint'] }, correct: 0, exp: { fr: '« Zit argan, amlou w wahd ljellaba ».', en: 'Argan oil, amlou and a djellaba.' } },
      { q: { fr: 'Combien pèse le colis sur la balance ?', en: 'How much does the parcel weigh?' }, opts: { fr: ['1 kilo', '3 kilos (tlata kilou)', '10 kilos'], en: ['1 kilo', '3 kilos (tlata kilou)', '10 kilos'] }, correct: 1, exp: { fr: '« Fiha tlata kilou » = il fait 3 kilos.', en: '3 kilos.' } },
      { q: { fr: 'Quel délai de livraison annonce le postier ?', en: 'What delivery time does the clerk give?' }, opts: { fr: ['Une semaine (f simana)', 'Le soir même', 'Deux mois'], en: ['One week (f simana)', 'Same evening', 'Two months'] }, correct: 0, exp: { fr: '« Tousel f simana » = arrive en une semaine.', en: 'In one week.' } },
    ],
  },
  // 45. Parler de la météo du week-end
  {
    id: 'sit_meteo_week_end',
    theme: 'practical',
    levelTag: 19,
    accent: 'saffron',
    title: { fr: 'Parler de la météo du week-end', en: 'Talking about weekend weather', es: 'Hablar del tiempo el fin de semana', it: 'Parlare del meteo del weekend', de: 'Über das Wochenendwetter reden', nl: 'Praten over het weekendweer' },
    setting: { fr: 'Imane et Younes regardent le ciel et adaptent leurs plans entre plage et montagne.', en: 'Imane and Younes check the weather and plan between beach and mountains.' },
    dialogue: [
      { speaker: 'Imane', darijaLatin: 'A Younes, kif dayr ljew lyoum? Kayban liya ssehd bezzaf berra!', darijaArabic: 'أيونس، كيف داير الجو اليوم؟ كيبان ليا الصهد بزاف برا!', tr: { fr: 'Younes, quel temps fait-il aujourd’hui ? J’ai l’impression qu’il fait très chaud dehors !', en: 'Younes, how’s the weather today? Looks super hot outside!' } },
      { speaker: 'Younes', darijaLatin: 'Iyyeh, chchems 7arra w ssma safya! Walakin ghedda l7edd kayn chwiya d rri7.', darijaArabic: 'إييه، الشمس حارة والسما صافية! ولكن غدا الحد كاين شوية د الريح.', tr: { fr: 'Oui, le soleil tape fort et le ciel est dégagé ! Mais demain dimanche il y aura un peu de vent.', en: 'Yes, blazing sun and clear skies! But tomorrow Sunday will be a bit windy.' } },
      { speaker: 'Imane', darijaLatin: 'Mzyan! Yallah nemchiw lplaj lyoum bach n3oumou chwiya w nberdoul.', darijaArabic: 'مزيان! يالاه نمشيو للبلاج اليوم باش نعومو شوية ونبردو.', tr: { fr: 'Parfait ! Allons à la plage aujourd’hui pour nager un peu et nous rafraîchir.', en: 'Great! Let’s go to the beach today to swim and cool off.' } },
      { speaker: 'Younes', darijaLatin: 'Wakha! Matnsaych lmdell w lma lbared, w 3endak men chchems!', darijaArabic: 'واخا! ماتنسايش المضل والما البارد، وعنداك من الشمس!', tr: { fr: 'D’accord ! N’oublie pas le parasol et l’eau fraîche, et attention au soleil !', en: 'Okay! Don’t forget the sun umbrella and cold water, and watch out for the sun!' } },
    ],
    questions: [
      { q: { fr: 'Quel temps fait-il aujourd’hui ?', en: 'What is the weather like today?' }, opts: { fr: ['Très chaud et ensoleillé (ssehd w chchems)', 'Il neige', 'Il y a du brouillard'], en: ['Very hot and sunny (ssehd w chchems)', 'Snowing', 'Foggy'] }, correct: 0, exp: { fr: '« Ssehd » = forte chaleur, « chchems » = soleil.', en: 'Hot and sunny.' } },
      { q: { fr: 'Qu’annonce la météo pour demain dimanche ?', en: 'What is forecast for tomorrow Sunday?' }, opts: { fr: ['De la neige', 'Un peu de vent (chwiya d rri7)', 'Un orage'], en: ['Snow', 'A bit of wind (chwiya d rri7)', 'A thunderstorm'] }, correct: 1, exp: { fr: '« Ghedda l7edd kayn chwiya d rri7 ».', en: 'A little wind on Sunday.' } },
      { q: { fr: 'Que propose Imane pour aujourd’hui ?', en: 'What does Imane suggest for today?' }, opts: { fr: ['Aller à la plage nager (lplaj bach n3oumou)', 'Rester au bureau', 'Aller au cinéma'], en: ['Go swim at the beach (lplaj bach n3oumou)', 'Stay at the office', 'Go to the cinema'] }, correct: 0, exp: { fr: '« Lplaj bach n3oumou » = la plage pour nager.', en: 'Beach for a swim.' } },
      { q: { fr: 'Quels deux objets Younes lui rappelle-t-il de prendre ?', en: 'Which two things does Younes remind her to pack?' }, opts: { fr: ['Parasol et eau fraîche (lmdell w lma lbared)', 'Manteau et gants', 'Livre et stylo'], en: ['Parasol and cold water (lmdell w lma lbared)', 'Coat and gloves', 'Book and pen'] }, correct: 0, exp: { fr: '« Lmdell » = parasol/parapluie, « lma lbared » = eau fraîche.', en: 'Sun umbrella and cold water.' } },
    ],
  },
  // 46. Avec le gardien de parking
  {
    id: 'sit_gardien_parking',
    theme: 'practical',
    levelTag: 27,
    accent: 'terracotta',
    title: { fr: 'Se garer avec le gardien de parking', en: 'Parking with the street attendant', es: 'Aparcar con el vigilante', it: 'Parcheggiare col custode', de: 'Parken mit dem Parkwächter', nl: 'Parkeren met de parkeerwachter' },
    setting: { fr: 'Walid se gare près de la corniche sous les indications du gardien de parking.', en: 'Walid parks near the seafront guided by the friendly parking attendant.' },
    dialogue: [
      { speaker: 'Gardien', darijaLatin: 'Zid, zid chwiya 3la limen! Dour rrwida… safi wqef hna! Blasa wa3ra!', darijaArabic: 'زيد، زيد شوية على ليمن! دور الرويضة… صافي وقف هنا! بلاصة واعرة!', tr: { fr: 'Avance, avance un peu à droite ! Braque la roue… stop ici ! Super place !', en: 'Go ahead, a bit to the right! Turn the wheel… stop here! Great spot!' } },
      { speaker: 'Walid', darijaLatin: 'Choukran a chrif! Ghadi nbqa ghir sa3a, redd balek 3la ttomobil.', darijaArabic: 'شكرا الشريف! غادي نبقى غير ساعة، رد بالك على الطوموبيل.', tr: { fr: 'Merci monsieur ! Je reste seulement une heure, garde un œil sur la voiture.', en: 'Thanks sir! I’ll only be an hour, keep an eye on the car.' } },
      { speaker: 'Gardien', darijaLatin: 'Hanya a khouya, f l2aman! Siri 3la khatrek w rta7!', darijaArabic: 'هانيا أخويا، فالأمان! سير على خاطرك ورتاح!', tr: { fr: 'T’inquiète mon frère, elle est en sécurité ! Vas-y tranquille !', en: 'No worries brother, it’s safe! Go relax!' } },
      { speaker: 'Walid', darijaLatin: 'Ha khemsa derhem daba, w melli nrje3 nchoufek. Llah y3awen!', darijaArabic: 'ها خمسة درهم دابا، وملي نرجع نشوفك. الله يعاون!', tr: { fr: 'Voilà 5 dirhams maintenant, et on se revoit à mon retour. Bon courage !', en: 'Here’s 5 dirhams now, see you when I’m back. Good luck!' } },
    ],
    questions: [
      { q: { fr: 'De quel côté le gardien dit-il d’avancer ?', en: 'Which side does the attendant guide Walid toward?' }, opts: { fr: ['À droite (3la limen)', 'À gauche', 'En arrière'], en: ['To the right (3la limen)', 'To the left', 'Backwards'] }, correct: 0, exp: { fr: '« Zid chwiya 3la limen » = avance un peu à droite.', en: 'Move a bit to the right.' } },
      { q: { fr: 'Combien de temps Walid compte-t-il rester garé ?', en: 'How long does Walid plan to stay parked?' }, opts: { fr: ['Toute la nuit', 'Une heure seulement (ghir sa3a)', 'Dix minutes'], en: ['All night', 'Just one hour (ghir sa3a)', 'Ten minutes'] }, correct: 1, exp: { fr: '« Ghir sa3a » = juste une heure.', en: 'Only one hour.' } },
      { q: { fr: 'Que signifie « Redd balek 3la ttomobil » ?', en: 'What does "Redd balek 3la ttomobil" mean?' }, opts: { fr: ['Lave la voiture', 'Surveille la voiture', 'Vends la voiture'], en: ['Wash the car', 'Watch over the car', 'Sell the car'] }, correct: 1, exp: { fr: '« Redd balek 3la… » = fais attention à / surveille.', en: 'Keep an eye on the car.' } },
      { q: { fr: 'Combien Walid donne-t-il au gardien ?', en: 'How much does Walid give the attendant?' }, opts: { fr: ['5 dirhams (khemsa derhem)', '50 dirhams', '1 dirham'], en: ['5 dirhams (khemsa derhem)', '50 dirhams', '1 dirham'] }, correct: 0, exp: { fr: '« Ha khemsa derhem » = voilà 5 dirhams.', en: '5 dirhams.' } },
    ],
  },
  // 47. Journée à la plage d'Agadir
  {
    id: 'sit_plage_ete_agadir',
    theme: 'culture_100',
    levelTag: 31,
    accent: 'majorelle',
    title: { fr: 'Journée à la plage à Agadir', en: 'Beach day in Agadir', es: 'Día de playa en Agadir', it: 'Giornata al mare ad Agadir', de: 'Strandtag in Agadir', nl: 'Dagje strand in Agadir' },
    setting: { fr: 'Une famille loue un parasol sur la plage d’Agadir et achète des glaces aux enfants.', en: 'A family rents a beach umbrella in Agadir and gets ice cream for the kids.' },
    dialogue: [
      { speaker: 'Papa', darijaLatin: 'Choufou rremla ch7al nqiya f Agadir! Bch7al lkra d lmdell w jouj krasa?', darijaArabic: 'شوفو الرملة شحال نقية فأڭادير! بشحال الكرا د المضل وجوج كراسة؟', tr: { fr: 'Regardez comme le sable est propre à Agadir ! Combien la location du parasol et de deux chaises ?', en: 'Look how clean the sand is in Agadir! How much to rent an umbrella and two chairs?' } },
      { speaker: 'Loueur', darijaLatin: 'Tlatin derhem l nnhar kamel a sidi! W lmouj hady lyoum, mezyan l ddrari.', darijaArabic: 'تلاتين درهم للنهار كامل أسيدي! والموج هادي اليوم، مزيان للدراري.', tr: { fr: 'Trente dirhams pour toute la journée monsieur ! Et les vagues sont calmes aujourd’hui, parfait pour les enfants.', en: 'Thirty dirhams for the whole day sir! And the waves are calm today, great for kids.' } },
      { speaker: 'Maman', darijaLatin: 'Safi khoudou! Ajiw a wladi, qbel ma t3oumou dirou lkrima d chchems!', darijaArabic: 'صافي خودو! أجيو أولادي، قبل ما تعومو ديرو الكريمة د الشمس!', tr: { fr: 'Parfait prends-le ! Venez mes enfants, avant de nager mettez de la crème solaire !', en: 'Great take it! Come here kids, put on sunscreen before swimming!' } },
      { speaker: 'Papa', darijaLatin: 'W melli tkherjou men lb7er, nchri likoum laglas d lfriz w choklat!', darijaArabic: 'وملي تخرجو من البحر، نشري ليكم لاڭلاص د الفريز والشكلاط!', tr: { fr: 'Et quand vous sortirez de la mer, je vous achèterai des glaces à la fraise et au chocolat !', en: 'And when you come out of the sea, I’ll buy you strawberry and chocolate ice cream!' } },
    ],
    questions: [
      { q: { fr: 'Combien coûte la location du parasol et des deux chaises pour la journée ?', en: 'How much is the umbrella and two chairs for the whole day?' }, opts: { fr: ['10 dirhams', '30 dirhams (tlatin)', '100 dirhams'], en: ['10 dirhams', '30 dirhams (tlatin)', '100 dirhams'] }, correct: 1, exp: { fr: '« Tlatin derhem l nnhar kamel » = 30 dirhams la journée.', en: '30 dirhams for the day.' } },
      { q: { fr: 'Comment sont les vagues aujourd’hui ?', en: 'How are the waves today?' }, opts: { fr: ['Calmes (hady)', 'Très dangereuses', 'Gelées'], en: ['Calm (hady)', 'Very dangerous', 'Freezing'] }, correct: 0, exp: { fr: '« Lmouj hady lyoum » = les vagues sont calmes.', en: 'Calm waves.' } },
      { q: { fr: 'Que demande la maman aux enfants avant d’aller nager ?', en: 'What does mom ask the kids to do before swimming?' }, opts: { fr: ['Mettre de la crème solaire', 'Faire leurs devoirs', 'Boire du thé chaud'], en: ['Put on sunscreen', 'Do homework', 'Drink hot tea'] }, correct: 0, exp: { fr: '« Dirou lkrima d chchems » = mettez la crème solaire.', en: 'Apply sunscreen.' } },
      { q: { fr: 'Quels parfums de glace le papa promet-il ?', en: 'Which ice cream flavors does dad promise?' }, opts: { fr: ['Fraise et chocolat (lfriz w choklat)', 'Citron et menthe', 'Vanille seule'], en: ['Strawberry and chocolate (lfriz w choklat)', 'Lemon and mint', 'Plain vanilla'] }, correct: 0, exp: { fr: '« Lfriz w choklat » = fraise et chocolat.', en: 'Strawberry and chocolate.' } },
    ],
  },
  // 48. Au festival Gnaoua d'Essaouira
  {
    id: 'sit_concert_gnawa',
    theme: 'culture_100',
    levelTag: 75,
    accent: 'terracotta',
    title: { fr: 'Au festival Gnaoua d’Essaouira', en: 'At the Essaouira Gnaoua Festival', es: 'En el festival Gnawa de Esauira', it: 'Al festival Gnawa di Essaouira', de: 'Beim Gnaoua-Festival in Essaouira', nl: 'Op het Gnaoua-festival in Essaouira' },
    setting: { fr: 'Sami et Chaimae assistent à un concert Gnaoua en plein air sur la place Moulay Hassan.', en: 'Sami and Chaimae enjoy an open-air Gnaoua concert in Essaouira.' },
    dialogue: [
      { speaker: 'Chaimae', darijaLatin: 'Sme3 had lmousiqa d gnawa a Sami! Lguembri w lqraqeb kay3tiw wahd ljew s7ri!', darijaArabic: 'سمع هاد الموسيقى د ڭناوة أسامي! الڭمبري والقراقب كيعطيو واحد الجو سحري!', tr: { fr: 'Écoute cette musique gnaoua Sami ! Le guembri et les qraqeb créent une ambiance magique !', en: 'Listen to this Gnaoua music Sami! The guembri and qraqeb create a magical vibe!' } },
      { speaker: 'Sami', darijaLatin: 'Wellahila! Ch7al d nnas jaw men lmghrib w men berra bach ytferejou f lm3ellemin!', darijaArabic: 'واللهيلا! شحال د الناس جاو من المغرب ومن برا باش يتفرجو فالمعلمين!', tr: { fr: 'Carrément ! Que de gens venus du Maroc et de l’étranger pour voir les maâlems !', en: 'Totally! So many people came from Morocco and abroad to watch the maâlems!' } },
      { speaker: 'Chaimae', darijaLatin: 'W had rri7 d sswira f llil bared chwiya, mezyan lli jebbt jakita!', darijaArabic: 'وهاد الريح د الصويرة فالليل بارد شوية، مزيان اللي جبت جاكيطة!', tr: { fr: 'Et ce vent d’Essaouira le soir est un peu frais, heureusement que j’ai pris une veste !', en: 'And this evening Essaouira wind is a bit chilly, good thing I brought a jacket!' } },
      { speaker: 'Sami', darijaLatin: 'Aji nqerbou chwiya l lmenassa w nsewwrou chi vidyou zwin l l3a2ila!', darijaArabic: 'أجي نقربو شوية للمنصة ونصورو شي فيديو زوين للعائلة!', tr: { fr: 'Viens on se rapproche un peu de la scène et on filme une belle vidéo pour la famille !', en: 'Let’s move closer to the stage and shoot a nice video for the family!' } },
    ],
    questions: [
      { q: { fr: 'Quels deux instruments gnaoua Chaimae mentionne-t-elle ?', en: 'Which two Gnaoua instruments does Chaimae mention?' }, opts: { fr: ['Guembri et qraqeb', 'Piano et violon', 'Guitare et flûte'], en: ['Guembri and qraqeb', 'Piano and violin', 'Guitar and flute'] }, correct: 0, exp: { fr: 'Le guembri (luth basse) et les qraqeb (crotales métalliques).', en: 'Guembri and metal qraqeb castanets.' } },
      { q: { fr: 'D’où vient le public du festival ?', en: 'Where does the festival crowd come from?' }, opts: { fr: ['Du Maroc et de l’étranger', 'Uniquement du quartier', 'Seulement des écoles'], en: ['From Morocco and abroad', 'Only the neighborhood', 'Only schools'] }, correct: 0, exp: { fr: '« Men lmghrib w men berra » = du Maroc et de l’étranger.', en: 'Morocco and abroad.' } },
      { q: { fr: 'Pourquoi Chaimae est-elle contente d’avoir pris une veste ?', en: 'Why is Chaimae glad she brought a jacket?' }, opts: { fr: ['Le vent d’Essaouira est frais le soir', 'Il pleut des cordes', 'C’est la mode'], en: ['Essaouira’s evening wind is chilly', 'It’s pouring rain', 'For fashion'] }, correct: 0, exp: { fr: '« Rri7 d sswira f llil bared chwiya ».', en: 'Evening wind is cool.' } },
      { q: { fr: 'Que propose Sami à la fin ?', en: 'What does Sami suggest at the end?' }, opts: { fr: ['S’approcher de la scène et filmer une vidéo', 'Quitter le concert', 'Acheter un tapis'], en: ['Move closer to the stage and record a video', 'Leave the concert', 'Buy a carpet'] }, correct: 0, exp: { fr: '« Nsewwrou chi vidyou zwin l l3a2ila ».', en: 'Film a video for the family.' } },
    ],
  },
  // 49. Randonnée dans le Haut Atlas
  {
    id: 'sit_randonnee_atlas',
    theme: 'culture_100',
    levelTag: 82,
    accent: 'emerald',
    title: { fr: 'Randonnée dans le Haut Atlas', en: 'Hiking in the High Atlas', es: 'Senderismo en el Alto Atlas', it: 'Trekking nell’Alto Atlante', de: 'Wandern im Hohen Atlas', nl: 'Wandelen in de Hoge Atlas' },
    setting: { fr: 'Un guide amazigh accompagne deux randonneurs vers un village de montagne près du Toubkal.', en: 'An Amazigh mountain guide leads two hikers toward a High Atlas village.' },
    dialogue: [
      { speaker: 'Guide', darijaLatin: 'Mer7ba bikoum f jbel lAtlas! Ttriq kat-tle3 chwiya, walakin lmender lfouq khayali!', darijaArabic: 'مرحبا بيكم فجبل الأطلس! الطريق كتطلع شوية، ولكن المنظر لفوق خيالي!', tr: { fr: 'Bienvenue dans les montagnes de l’Atlas ! Le chemin monte un peu, mais la vue là-haut est magique !', en: 'Welcome to the Atlas Mountains! The trail climbs a bit, but the view up top is surreal!' } },
      { speaker: 'Randonneur', darijaLatin: 'Tbarkellah, lhawa nqi bezzaf! Ch7al baqi lina bach nousslo l ddowwar?', darijaArabic: 'تبارك الله، الهوا نقي بزاف! شحال باقي لينا باش نوصلو للدوار؟', tr: { fr: 'Superbe, l’air est tellement pur ! Combien de temps nous reste-t-il pour atteindre le village ?', en: 'Amazing, the air is so fresh! How much longer until we reach the village?' } },
      { speaker: 'Guide', darijaLatin: 'Ghir sa3a d lmchi bchwiya! Temma ghadi nerta7ou 7da l3in dyal lma w ncherbo atay b z3ter.', darijaArabic: 'غير ساعة د المشي بشوية! تما غادي نرتاحو حدا العين ديال الما ونشربو أتاي بالزعتر.', tr: { fr: 'Juste une heure de marche tranquille ! Là-bas on se reposera près de la source et on boira du thé au thym.', en: 'Just one hour of easy walking! There we’ll rest by the spring and drink wild thyme tea.' } },
      { speaker: 'Randonneur', darijaLatin: 'Wa3er! W lghda ghadi ykoun tajin d lkhodra 3la l3afya d l3oud, yak?', darijaArabic: 'واعر! والغدا غادي يكون طاجين د الخضرة على العافية د العود، ياك؟', tr: { fr: 'Génial ! Et le déjeuner sera un tajine de légumes au feu de bois, n’est-ce pas ?', en: 'Awesome! And lunch will be a vegetable tagine cooked over a wood fire, right?' } },
    ],
    questions: [
      { q: { fr: 'Combien de marche reste-t-il avant le village ?', en: 'How much walking remains to the village?' }, opts: { fr: ['Une heure tranquille (sa3a d lmchi bchwiya)', 'Cinq heures', 'Dix minutes'], en: ['One easy hour (sa3a d lmchi bchwiya)', 'Five hours', 'Ten minutes'] }, correct: 0, exp: { fr: '« Ghir sa3a d lmchi bchwiya ».', en: 'Just one hour of relaxed walking.' } },
      { q: { fr: 'Près de quoi vont-ils se reposer ?', en: 'Where will they rest?' }, opts: { fr: ['Près de la source d’eau (l3in dyal lma)', 'Dans un centre commercial', 'Près d’une autoroute'], en: ['By the water spring (l3in dyal lma)', 'In a mall', 'By a highway'] }, correct: 0, exp: { fr: '« 7da l3in dyal lma » = près de la source d’eau.', en: 'Next to the natural spring.' } },
      { q: { fr: 'Avec quelle herbe le thé sera-t-il parfumé ?', en: 'Which herb will flavor their tea?' }, opts: { fr: ['Du thym (z3ter)', 'De la cannelle', 'Du persil'], en: ['Thyme (z3ter)', 'Cinnamon', 'Parsley'] }, correct: 0, exp: { fr: '« Atay b z3ter » = thé au thym de montagne.', en: '"Z3ter" = wild thyme.' } },
      { q: { fr: 'Comment le tajine du déjeuner est-il cuit ?', en: 'How is the lunch tagine cooked?' }, opts: { fr: ['Au feu de bois (l3afya d l3oud)', 'Au micro-ondes', 'Froid'], en: ['Over a wood fire (l3afya d l3oud)', 'In a microwave', 'Served cold'] }, correct: 0, exp: { fr: '« 3la l3afya d l3oud » = sur feu de bois.', en: 'Wood fire.' } },
    ],
  },
  // 50. À la salle de sport
  {
    id: 'sit_salle_de_sport',
    theme: 'culture_100',
    levelTag: 39,
    accent: 'saffron',
    title: { fr: 'S’inscrire à la salle de sport', en: 'Joining the gym', es: 'Apuntarse al gimnasio', it: 'Iscriversi in palestra', de: 'Im Fitnessstudio anmelden', nl: 'Inschrijven bij de sportschool' },
    setting: { fr: 'Nassim se renseigne sur les horaires et l’abonnement d’une salle de sport.', en: 'Nassim asks about opening hours and membership fees at a local gym.' },
    dialogue: [
      { speaker: 'Nassim', darijaLatin: 'Salam! Bghit ntsejjel f lasal, ch7al lkhlas f chher?', darijaArabic: 'السلام! بغيت نتسجل فلاصال، شحال الخلاص فالشهر؟', tr: { fr: 'Bonjour ! Je veux m’inscrire à la salle de sport, combien c’est par mois ?', en: 'Hello! I want to join the gym, how much is it per month?' } },
      { speaker: 'Coach', darijaLatin: 'Mer7ba! B myatin derhem f chher, w lasal me7loula men sseb3a d ssba7 7tta l 3echra d llil.', darijaArabic: 'مرحبا! بميتين درهم فالشهر، ولاصال محلولة من السبعة د الصباح حتى للعشرة د الليل.', tr: { fr: 'Bienvenue ! 200 dirhams par mois, et la salle est ouverte de 7h du matin à 22h le soir.', en: 'Welcome! 200 dirhams a month, open from 7am to 10pm.' } },
      { speaker: 'Nassim', darijaLatin: 'Wa3er! W wash kayn chi kotch kay3awen nnas lli yallah bdaou?', darijaArabic: 'واعر! وواش كاين شي كوتش كيعاون الناس اللي يالاه بداو؟', tr: { fr: 'Super ! Est-ce qu’il y a un coach qui aide les débutants ?', en: 'Awesome! Is there a coach to help beginners?' } },
      { speaker: 'Coach', darijaLatin: 'Iyyeh, ana dima hna! Jib sberdila nqiya, fouta w qer3a d lma, w nbdaou ghedda!', darijaArabic: 'إييه، أنا ديما هنا! جيب سبرديلة نقية، فوطة وقرعة د الما، ونبداو غدا!', tr: { fr: 'Oui, je suis toujours là ! Apporte des baskets propres, une serviette et une bouteille d’eau, et on commence demain !', en: 'Yes, I’m always here! Bring clean sneakers, a towel and a water bottle, and we start tomorrow!' } },
    ],
    questions: [
      { q: { fr: 'Quel est le prix mensuel de la salle de sport ?', en: 'What is the monthly gym fee?' }, opts: { fr: ['100 dirhams', '200 dirhams (myatin)', '500 dirhams'], en: ['100 dirhams', '200 dirhams (myatin)', '500 dirhams'] }, correct: 1, exp: { fr: '« B myatin derhem f chher » = 200 dirhams par mois.', en: '200 dirhams per month.' } },
      { q: { fr: 'Quels sont les horaires d’ouverture ?', en: 'What are the opening hours?' }, opts: { fr: ['De 7h à 22h', 'De 10h à 14h', 'Uniquement le dimanche'], en: ['7am to 10pm', '10am to 2pm', 'Sundays only'] }, correct: 0, exp: { fr: '« Men sseb3a d ssba7 7tta l 3echra d llil ».', en: '7am to 10pm.' } },
      { q: { fr: 'Quels trois objets le coach demande-t-il d’apporter ?', en: 'Which three items does the coach ask him to bring?' }, opts: { fr: ['Baskets propres, serviette et bouteille d’eau', 'Costume, cravate et parapluie', 'Cahier, stylo et gomme'], en: ['Clean sneakers, towel and water bottle', 'Suit, tie and umbrella', 'Notebook, pen and eraser'] }, correct: 0, exp: { fr: '« Sberdila nqiya, fouta w qer3a d lma ».', en: 'Clean sneakers, towel and water bottle.' } },
      { q: { fr: 'Quand Nassim commence-t-il son entraînement ?', en: 'When does Nassim start training?' }, opts: { fr: ['Demain (ghedda)', 'Le mois prochain', 'Dans un an'], en: ['Tomorrow (ghedda)', 'Next month', 'Next year'] }, correct: 0, exp: { fr: '« Nbdaou ghedda » = on commence demain.', en: 'Starting tomorrow.' } },
    ],
  },
  // 51. Sortie cinéma entre amis
  {
    id: 'sit_cinema_film',
    theme: 'culture_100',
    levelTag: 43,
    accent: 'majorelle',
    title: { fr: 'Soirée cinéma à Casablanca', en: 'Movie night in Casablanca', es: 'Noche de cine en Casablanca', it: 'Serata al cinema a Casablanca', de: 'Kinoabend in Casablanca', nl: 'Filmavond in Casablanca' },
    setting: { fr: 'Deux amies choisissent un film marocain drôle pour leur sortie du samedi soir.', en: 'Two friends pick a Moroccan comedy film for Saturday night.' },
    dialogue: [
      { speaker: 'Dounia', darijaLatin: 'Achmen film bghiti nchoufou lyoum f ssinima a Manal?', darijaArabic: 'أشمن فيلم بغيتي نشوفو اليوم فالسينيما أمنال؟', tr: { fr: 'Quel film veux-tu voir aujourd’hui au cinéma Manal ?', en: 'Which movie do you want to see at the cinema today Manal?' } },
      { speaker: 'Manal', darijaLatin: 'Kayn wahd lfilm meghribi jdid d dde7k! Koulchi kaygoul 3lih wa3er!', darijaArabic: 'كاين واحد الفيلم مغربي جديد د الضحك! كلشي كيقول عليه واعر!', tr: { fr: 'Il y a une nouvelle comédie marocaine ! Tout le monde dit qu’elle est géniale !', en: 'There’s a new Moroccan comedy! Everyone says it’s hilarious!' } },
      { speaker: 'Dounia', darijaLatin: 'Yallah nakhdou jouj wraq d sseb3a w ness! W nchriw chwiya d lpopkorn.', darijaArabic: 'يالاه ناخدو جوج وراق د السبعة ونص! ونشريو شوية د البوبكورن.', tr: { fr: 'Allez prenons deux billets pour 19h30 ! Et achetons un peu de pop-corn.', en: 'Let’s get two tickets for 7:30pm! And buy some popcorn.' } },
      { speaker: 'Manal', darijaLatin: 'Zrebi chwiya, rah lfilm ghadi ybda men be3d 3echra d dqayeq!', darijaArabic: 'زربي شوية، راه الفيلم غادي يبدا من بعد عشرة د الدقايق!', tr: { fr: 'Dépêche-toi un peu, le film commence dans dix minutes !', en: 'Hurry up a bit, the movie starts in ten minutes!' } },
    ],
    questions: [
      { q: { fr: 'Quel genre de film choisissent-elles ?', en: 'What kind of movie do they pick?' }, opts: { fr: ['Une comédie marocaine (film d dde7k)', 'Un film d’horreur', 'Un documentaire historique'], en: ['A Moroccan comedy (film d dde7k)', 'A horror movie', 'A history documentary'] }, correct: 0, exp: { fr: '« Film meghribi jdid d dde7k » = nouvelle comédie marocaine.', en: 'Moroccan comedy.' } },
      { q: { fr: 'Pour quelle séance prennent-elles les billets ?', en: 'Which showtime do they buy tickets for?' }, opts: { fr: ['15h00', '19h30 (sseb3a w ness)', 'Minuit'], en: ['3:00pm', '7:30pm (sseb3a w ness)', 'Midnight'] }, correct: 1, exp: { fr: '« Sseb3a w ness » = sept heures et demie.', en: '7:30.' } },
      { q: { fr: 'Qu’achètent-elles à grignoter ?', en: 'What snack do they buy?' }, opts: { fr: ['Du pop-corn', 'Des sardines', 'Des olives'], en: ['Popcorn', 'Sardines', 'Olives'] }, correct: 0, exp: { fr: '« Nchriw chwiya d lpopkorn ».', en: 'Popcorn.' } },
      { q: { fr: 'Dans combien de minutes commence la séance ?', en: 'In how many minutes does the movie start?' }, opts: { fr: ['Dans 10 minutes (3echra d dqayeq)', 'Dans 1 heure', 'Demain'], en: ['In 10 minutes (3echra d dqayeq)', 'In 1 hour', 'Tomorrow'] }, correct: 0, exp: { fr: '« Men be3d 3echra d dqayeq » = dans 10 minutes.', en: 'In 10 minutes.' } },
    ],
  },
  // 52. Conseils de sagesse · Niveau 100
  {
    id: 'sit_conseil_sagesse_100',
    theme: 'culture_100',
    levelTag: 100,
    accent: 'emerald',
    title: { fr: 'Proverbes et sagesse · Niveau 100', en: 'Proverbs & wisdom · Level 100', es: 'Refranes y sabiduría · Nivel 100', it: 'Proverbi e saggezza · Livello 100', de: 'Sprichwörter & Weisheit · Level 100', nl: 'Spreekwoorden & wijsheid · Niveau 100' },
    setting: { fr: 'Un grand-père partage trois grands proverbes marocains sur le travail, l’amitié et la patience.', en: 'A grandfather shares three classic Moroccan proverbs on work, friendship and patience.' },
    dialogue: [
      { speaker: 'Grand-père', darijaLatin: 'Sme3 a weldi: qbel ma takhoud chrik f lkhedma, qelleb 3la lm3qoul w ssedq.', darijaArabic: 'سمع أولدي: قبل ما تاخد شريك فالخدمة، قلب على المعقول والصدق.', tr: { fr: 'Écoute mon fils : avant de choisir un associé au travail, cherche le sérieux et l’honnêteté.', en: 'Listen son: before choosing a work partner, look for integrity and honesty.' } },
      { speaker: 'Petit-fils', darijaLatin: '3endek sse77 a jeddi! Kima kangoulou: « Ljar qbel ddar, w rrafiq qbel ttriq ».', darijaArabic: 'عندك الصح أجدي! كيما كنقولو: الجار قبل الدار، والرفيق قبل الطريق.', tr: { fr: 'Tu as raison grand-père ! Comme on dit : « Choisis le voisin avant la maison, et le compagnon avant la route ».', en: 'You’re right grandpa! As we say: "Choose the neighbor before the house, and the companion before the road".' } },
      { speaker: 'Grand-père', darijaLatin: 'Tbarkellah 3lik! W zid 3liha: « Qetra b qetra kay7mel lwad », matzrebch 3la rrezq.', darijaArabic: 'تبارك الله عليك! وزيد عليها: قطرة بقطرة كيحمل الواد، ماتزربش على الرزق.', tr: { fr: 'Bravo à toi ! Et ajoute : « Goutte après goutte la rivière se remplit », ne sois pas pressé pour la réussite.', en: 'Well said! And add: "Drop by drop the river fills", don’t rush prosperity.' } },
      { speaker: 'Petit-fils', darijaLatin: 'Llah ytewwel f 3omrek a jeddi, klamk dheb w dima kanstafed mennek!', darijaArabic: 'الله يطول فعمرك أجدي، كلامك دهب وديما كنستافد منك!', tr: { fr: 'Que Dieu te donne longue vie grand-père, tes paroles sont de l’or et j’apprends toujours de toi !', en: 'May God grant you long life grandpa, your words are gold and I always learn from you!' } },
    ],
    questions: [
      { q: { fr: 'Quelles qualités le grand-père conseille-t-il chez un associé ?', en: 'Which qualities does grandpa advise looking for in a partner?' }, opts: { fr: ['Le sérieux et l’honnêteté (lm3qoul w ssedq)', 'La richesse uniquement', 'La rapidité'], en: ['Integrity and honesty (lm3qoul w ssedq)', 'Wealth only', 'Speed'] }, correct: 0, exp: { fr: '« Lm3qoul » = sérieux/droit, « ssedq » = honnêteté.', en: 'Integrity and honesty.' } },
      { q: { fr: 'Que signifie « Ljar qbel ddar » ?', en: 'What does "Ljar qbel ddar" mean?' }, opts: { fr: ['Choisis le voisin avant la maison', 'Achète une grande maison', 'Construis près du marché'], en: ['Choose the neighbor before the house', 'Buy a big house', 'Build near the market'] }, correct: 0, exp: { fr: '« Ljar » = le voisin, « ddar » = la maison.', en: 'Neighbor before house.' } },
      { q: { fr: 'Quelle leçon enseigne « Qetra b qetra kay7mel lwad » ?', en: 'What lesson does "Qetra b qetra kay7mel lwad" teach?' }, opts: { fr: ['Les petits efforts réguliers mènent à de grands résultats', 'Il faut éviter les rivières', 'Il ne pleut jamais en été'], en: ['Small steady efforts build big results', 'Avoid rivers', 'It never rains in summer'] }, correct: 0, exp: { fr: '« Goutte à goutte la rivière déborde » = la constance paie.', en: 'Consistency pays off.' } },
      { q: { fr: 'Comment le petit-fils qualifie-t-il les paroles de son grand-père ?', en: 'How does the grandson describe grandpa’s words?' }, opts: { fr: ['De l’or (klamk dheb)', 'De l’argent', 'Trop longues'], en: ['Gold (klamk dheb)', 'Silver', 'Too long'] }, correct: 0, exp: { fr: '« Klamk dheb » = tes paroles sont de l’or.', en: '"Dheb" = gold.' } },
    ],
  },
];

export const SITUATIONS_BATCH_B: ListeningSituation[] = SPECS_B.map(buildSituation);
