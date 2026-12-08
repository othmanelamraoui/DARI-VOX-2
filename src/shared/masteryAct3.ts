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
 * ACTE III — NIVEAUX 201 → 300 : LA VIE MAROCAINE EN PROFONDEUR
 * Unités 16 à 20 : Bénédictions & Politesse, Souk & Immobilier, Travail & Admin, Mariage & Codes sociaux, Santé précise.
 */
export const MASTERY_ACT_3_UNITS: CurriculumUnitSpec[] = [
  // ============================================================================
  // UNITÉ 16 (NIV. 201–220) : BÉNÉDICTIONS & CODES DE POLITESSE MAROCAINS
  // ============================================================================
  {
    id: 'u16_blessings',
    order: 16,
    minLevel: 201,
    maxLevel: 220,
    targetTier: 4,
    accent: 'majorelle',
    title: t(
      'Bénédictions & Codes de Politesse',
      'Blessings & Politeness Codes',
      'Bendiciones y códigos de cortesía',
      'Benedizioni e codici di cortesia',
      'Segenswünsche & Höflichkeitscodes',
      'Zegeningen & beleefdheidscodes'
    ),
    subtitle: t(
      'La formule exacte ET sa réponse réflexe pour chaque moment de la vie',
      'The exact blessing AND its reflex reply for every occasion',
      'La bendición exacta y su respuesta refleja para cada ocasión',
      'La benedizione esatta e la risposta riflessa per ogni momento',
      'Der richtige Segen UND die passende Antwort im Alltag',
      'De juiste zegen EN het vaste antwoord voor elk moment'
    ),
    lessons: [
      {
        id: 'u16_l1',
        levelNumber: 206,
        title: t('Gratitude & Respect profond', 'Deep Gratitude & Respect', 'Gratitud y respeto profundo', 'Gratitudine e rispetto', 'Dankbarkeit & Respekt', 'Dankbaarheid & respect'),
        subtitle: t('Allah y7afdek, Allah yr7am lwalidin, 3la ras w l-3in', 'Allah y7afdek, Allah yr7am lwalidin, 3la ras w l-3in', 'Allah y7afdek, Allah yr7am lwalidin', 'Allah y7afdek, Allah yr7am lwalidin', 'Allah y7afdek, Allah yr7am lwalidin', 'Allah y7afdek, Allah yr7am lwalidin'),
        entries: [
          e(
            'u16_l1_e1',
            'Allah yr7am lwalidin',
            'اللّه يَرْحَمْ الوالِدِينْ',
            t('Que Dieu bénisse tes parents (merci profond)', 'May God bless your parents (deep thanks)', 'Que Dios bendiga a tus padres (muchas gracias)', 'Che Dio benedica i tuoi genitori (grazie di cuore)', 'Möge Gott deine Eltern segnen (tiefer Dank)', 'Moge God je ouders zegenen (diepe dank)'),
            'Chokran bezzaf a khouya, Allah yr7am lwalidin',
            'شُكْراً بْزّافْ أ خُويا، اللّه يَرْحَمْ الوالِدِينْ',
            t('Merci beaucoup mon frère, que Dieu bénisse tes parents', 'Thank you so much brother, God bless your parents', 'Muchas gracias hermano, Dios bendiga a tus padres', 'Grazie mille fratello, Dio benedica i tuoi genitori', 'Vielen Dank Bruder, Gott segne deine Eltern', 'Heel erg bedankt broer, God zegene je ouders'),
            t('La plus belle façon de dire merci au Maroc ! Réponse classique : « Walidina w walidik » (nos parents et les tiens).', 'The warmest thank-you in Morocco! Classic reply: "Walidina w walidik".', 'La forma más emotiva de dar las gracias. Respuesta: "Walidina w walidik".', 'Il ringraziamento più bello in Marocco. Risposta: "Walidina w walidik".', 'Der herzlichste Dank Marokkos! Antwort: „Walidina w walidik“.', 'De mooiste manier om te bedanken! Antwoord: "Walidina w walidik".'),
            {
              latin: 'Hadi hiyya t-tri9 l-sa7i7a, sir nichan!',
              arabic: 'هادِي هِيّ الطّْرِيقْ الصّْحِيحة، سِيرْ نِيشانْ!',
              tr: t('C’est le bon chemin, va tout droit !', 'This is the right way, go straight!', 'Este es el camino correcto, ¡sigue recto!', 'Questa è la strada giusta, vai dritto!', 'Das ist der richtige Weg, geh geradeaus!', 'Dit is de juiste weg, ga rechtdoor!'),
            }
          ),
          e(
            'u16_l1_e2',
            'Allah y7afdek',
            'اللّه يَحْفْظْكْ',
            t('Que Dieu te protège (merci chaleureux)', 'May God protect you', 'Que Dios te proteja', 'Che Dio ti protegga', 'Möge Gott dich schützen', 'Moge God je beschermen'),
            'Barak Allahou fik, Allah y7afdek',
            'بارَكْ اللّهُ فيكْ، اللّه يَحْفْظْكْ',
            t('Merci infiniment, que Dieu te protège', 'Thank you deeply, may God protect you', 'Muchas gracias, que Dios te proteja', 'Grazie infinite, che Dio ti protegga', 'Herzlichen Dank, möge Gott dich schützen', 'Ontzettend bedankt, moge God je beschermen'),
            t('Utilisé autant pour remercier que pour dire au revoir avec affection. Réponse : « Amin, w y7afdek 7etta nta ».', 'Used to thank or say goodbye warmly. Reply: "Amin, w y7afdek 7etta nta".', 'Sirve para agradecer o despedirse con cariño.', 'Usato per ringraziare o salutare con calore.', 'Für Dank und liebevollen Abschied.', 'Voor dank én een warm afscheid.')
          ),
          e(
            'u16_l1_e3',
            '3la ras w l-3in',
            'عْلى الرّاسْ وْ العَيْنْ',
            t('Avec grand plaisir (litt. sur la tête et l’œil)', 'With utmost pleasure (lit. on head & eye)', 'Con mucho gusto (en la cabeza y el ojo)', 'Con immenso piacere', 'Sehr gerne (auf Kopf und Auge)', 'Met alle plezier (op hoofd en oog)'),
            'Bghiti chi 7aja? 3la ras w l-3in!',
            'بْغِيتِي شِي حاجَة؟ عْلى الرّاسْ وْ العَيْنْ!',
            t('Tu as besoin de quelque chose ? Avec grand plaisir !', 'Need anything? With all my pleasure!', '¿Necesitas algo? ¡Con todo gusto!', 'Hai bisogno di qualcosa? Con immenso piacere!', 'Brauchst du etwas? Sehr gerne!', 'Heb je iets nodig? Met alle plezier!'),
            t('Image magnifique d’hospitalité : ton souhait passe avant tout, aussi précieux que mes yeux.', 'A poetic hospitality expression: your request is as precious as my own eyes.', 'Imagen poética de hospitalidad marroquí.', 'Immagine poetica dell’ospitalità marocchina.', 'Poetisches Bild marokkanischer Gastfreundschaft.', 'Poëtische uitdrukking van Marokkaanse gastvrijheid.')
          ),
          e(
            'u16_l1_e4',
            'Allah ykhellef',
            'اللّه يْخَلّفْ',
            t('Que Dieu te rende ta générosité (après un repas/cadeau)', 'May God replenish your generosity (after meal/gift)', 'Que Dios te lo multiplique (tras comida/regalo)', 'Che Dio ti ricompensi (dopo un pasto)', 'Möge Gott deine Großzügigkeit vergelten', 'Moge God je vrijgevigheid belonen'),
            'L-makla kanet bnina bezzaf, Allah ykhellef',
            'الماكْلة كانْتْ بْنِينة بْزّافْ، اللّه يْخَلّفْ',
            t('Le repas était délicieux, merci pour ta générosité', 'The meal was delicious, may God reward you', 'La comida estuvo riquísima, que Dios te lo pague', 'Il pasto era squisito, grazie per l’ospitalità', 'Das Essen war köstlich, Gott vergelte es dir', 'Het eten was heerlijk, bedankt voor je gastvrijheid'),
            t('Indispensable quand on est invité à dîner au Maroc ! Réponse de l’hôte : « Bssa7a w ra7a ».', 'Essential when invited to dinner in Morocco! Host replies: "Bssa7a w ra7a".', 'Imprescindible tras ser invitado a comer en Marruecos.', 'Indispensabile quando si è ospiti a cena in Marocco.', 'Unverzichtbar, wenn man zum Essen eingeladen ist.', 'Onmisbaar als je te gast bent bij een maaltijd.')
          ),
          e(
            'u16_l1_e5',
            'Allah y3tik ssa7a',
            'اللّه يَعْطِيكْ الصّْحّة',
            t('Que Dieu te donne la santé (bravo / merci)', 'May God grant you health (well done / thanks)', 'Que Dios te dé salud (bravo / gracias)', 'Che Dio ti dia salute (bravo / grazie)', 'Möge Gott dir Gesundheit geben (bravo / danke)', 'Moge God je gezondheid geven (knap / bedankt)'),
            'Had t-tajin ja wa3er, Allah y3tik ssa7a!',
            'هاد الطّاجِينْ جا واعْرْ، اللّه يَعْطِيكْ الصّْحّة!',
            t('Ce tajine est incroyable, bravo à tes mains !', 'This tajine turned out amazing, well done!', 'Este tajín salió increíble, ¡bravo!', 'Questo tajine è venuto benissimo, bravissimo!', 'Diese Tajine ist fantastisch geworden, Bravo!', 'Deze tajine is geweldig gelukt, chapeau!'),
            t('Sert à féliciter quelqu’un pour un plat, un travail bien fait, ET à répondre à « Bssa7a » !', 'Used to praise good cooking/work AND as the exact reply to "Bssa7a"!', 'Sirve para felicitar un trabajo bien hecho y responder a "Bssa7a".', 'Usato per elogiare un lavoro e rispondere a "Bssa7a".', 'Für Lob und als direkte Antwort auf „Bssa7a“!', 'Voor complimenten én als antwoord op "Bssa7a"!')
          ),
        ],
      },
      {
        id: 'u16_l2',
        levelNumber: 213,
        title: t('Fêtes, Succès & Nouveautés', 'Celebrations & Good News', 'Fiestas y buenas noticias', 'Feste e belle notizie', 'Feste & Gute Nachrichten', 'Feesten & goed nieuws'),
        subtitle: t('Bssa7a, Tbarkellah, L3o9ba lik, Allah ybarek fik', 'Bssa7a, Tbarkellah, L3o9ba lik, Allah ybarek fik', 'Bssa7a, Tbarkellah, L3o9ba lik', 'Bssa7a, Tbarkellah, L3o9ba lik', 'Bssa7a, Tbarkellah, L3o9ba lik', 'Bssa7a, Tbarkellah, L3o9ba lik'),
        entries: [
          e(
            'u16_l2_e1',
            'Bssa7a l-jdid',
            'بالصّْحّة الجْدِيدْ',
            t('Profite bien de ton habit/objet neuf !', 'Enjoy your new item / outfit!', '¡Que estrenes con salud!', 'Goditi il tuo nuovo acquisto!', 'Viel Freude an deinem neuen Stück!', 'Geniet van je nieuwe aanwinst!'),
            'Bssa7a l-jellaba j-jdida, jat m3ak!',
            'بالصّْحّة الجَلّابة الجْدِيدة، جاتْ مَعاكْ!',
            t('Profite bien de ta nouvelle djellaba, elle te va à merveille !', 'Enjoy your new djellaba, it suits you!', '¡Disfruta tu nueva chilaba, te queda genial!', 'Goditi la nuova djellaba, ti sta benissimo!', 'Viel Freude mit deiner neuen Djellaba, sie steht dir!', 'Geniet van je nieuwe djellaba, hij staat je geweldig!'),
            t('Au Maroc, on dit « Bssa7a l-jdid » dès qu’un ami porte un vêtement neuf ou achète quelque chose. Réponse : « Allah y3tik ssa7a » !', 'Say "Bssa7a l-jdid" whenever someone wears or buys something new. Reply: "Allah y3tik ssa7a"!', 'Se dice cuando alguien estrena algo. Respuesta: "Allah y3tik ssa7a".', 'Si dice quando qualcuno indossa qualcosa di nuovo.', 'Sagt man bei neuen Kleidern oder Käufen. Antwort: „Allah y3tik ssa7a“!', 'Zeg je bij iets nieuws. Antwoord: "Allah y3tik ssa7a"!'),
            {
              latin: 'Chouf, chrit sbbat jdid l-youm!',
              arabic: 'شُوفْ، شْرِيتْ صْبّاطْ جْدِيدْ اليُومْ!',
              tr: t('Regarde, j’ai acheté des chaussures neuves aujourd’hui !', 'Look, I bought new shoes today!', '¡Mira, compré zapatos nuevos hoy!', 'Guarda, ho comprato scarpe nuove oggi!', 'Schau, ich habe heute neue Schuhe gekauft!', 'Kijk, ik heb vandaag nieuwe schoenen gekocht!'),
            }
          ),
          e(
            'u16_l2_e2',
            'Tbarkellah 3lik',
            'تْبارْكْ اللّه عْلِيكْ',
            t('Bravo / Impressionnant (que Dieu te bénisse)', 'Well done / Amazing (God bless you)', '¡Bravo / Impresionante!', 'Bravo / Straordinario!', 'Großartig / Respekt!', 'Geweldig / Knap gedaan!'),
            'Tbarkellah 3lik, welliti kat-hder b7al l-maghariba!',
            'تْبارْكْ اللّه عْلِيكْ، وَلّيتِي كاتْهْدَرْ بْحالْ المَغارِبة!',
            t('Bravo à toi, tu parles maintenant comme un Marocain !', 'Well done, you speak like a Moroccan now!', '¡Bravo, ya hablas como un marroquí!', 'Bravo, ormai parli come un marocchino!', 'Respekt, du sprichst jetzt wie ein Marokkaner!', 'Knap hoor, je spreekt nu als een Marokkaan!'),
            t('Réponse réflexe à « Tbarkellah 3lik » : « Allah ybarek fik » (que Dieu te bénisse aussi).', 'Reflex reply to "Tbarkellah 3lik": "Allah ybarek fik".', 'Respuesta a "Tbarkellah 3lik": "Allah ybarek fik".', 'Risposta a "Tbarkellah 3lik": "Allah ybarek fik".', 'Antwort auf „Tbarkellah 3lik“: „Allah ybarek fik“.', 'Antwoord op "Tbarkellah 3lik": "Allah ybarek fik".')
          ),
          e(
            'u16_l2_e3',
            'Allah ybarek fik',
            'اللّه يْبارْكْ فيكْ',
            t('Que Dieu te bénisse (réponse à Mabrouk / Tbarkellah)', 'May God bless you (reply to Mabrouk / Tbarkellah)', 'Que Dios te bendiga (respuesta a Mabrouk)', 'Dio ti benedica (risposta a Mabrouk)', 'Gott segne dich (Antwort auf Mabrouk)', 'God zegene je (antwoord op Mabrouk)'),
            'Mabrouk l-khedma j-jdida! — Allah ybarek fik',
            'مَبْرُوكْ الخْدْمة الجْدِيدة! — اللّه يْبارْكْ فيكْ',
            t('Félicitations pour le nouveau travail ! — Merci beaucoup', 'Congrats on the new job! — God bless you', '¡Felicidades por el nuevo trabajo! — Gracias', 'Congratulazioni per il nuovo lavoro! — Grazie', 'Glückwunsch zum neuen Job! — Danke dir', 'Gefeliciteerd met de nieuwe baan! — Bedankt'),
            t('La réponse universelle dès que quelqu’un te félicite (« Mabrouk » ou « Tbarkellah »).', 'The universal reply whenever someone congratulates you.', 'La respuesta universal a cualquier felicitación.', 'La risposta universale a ogni congratulazione.', 'Die universelle Antwort auf Glückwünsche.', 'Het vaste antwoord op elke felicitatie.')
          ),
          e(
            'u16_l2_e4',
            'L-3o9ba lik',
            'العُقْبة ليكْ',
            t('À ton tour bientôt ! (mariage, diplôme, succès)', 'May you be next! (wedding, degree, success)', '¡Que te toque pronto a ti!', 'Che tocchi presto anche a te!', 'Mögest du als Nächstes dran sein!', 'Moge jij de volgende zijn!'),
            'Mabrouk z-zwaj! — Allah ybarek fik, l-3o9ba lik!',
            'مَبْرُوكْ الزّْواجْ! — اللّه يْبارْكْ فيكْ، العُقْبة ليكْ!',
            t('Félicitations pour le mariage ! — Merci, à ton tour bientôt !', 'Congrats on the wedding! — Thanks, you next!', '¡Felicidades por la boda! — ¡Que sea pronto la tuya!', 'Auguri per il matrimonio! — Presto tocca a te!', 'Glückwunsch zur Hochzeit! — Du als Nächstes!', 'Gefeliciteerd met het huwelijk! — Jij bent de volgende!'),
            t('Formule pleine de bonne humeur pour souhaiter le même bonheur à son interlocuteur.', 'A joyful way to wish the same good fortune on your friend.', 'Fórmula alegre para desear la misma suerte.', 'Formula affettuosa per augurare la stessa gioia.', 'Herzlicher Wunsch, dass der andere das gleiche Glück erlebt.', 'Vrolijke wens om hetzelfde geluk door te geven.')
          ),
          e(
            'u16_l2_e5',
            'Allah yssahel l-omour',
            'اللّه يْسَهّلْ الأُمُورْ',
            t('Que Dieu facilite tes projets / affaires', 'May God make things easy for you', 'Que Dios te facilite las cosas', 'Che Dio ti faciliti le cose', 'Möge Gott deine Wege ebnen', 'Moge God je zaken vergemakkelijken'),
            '3endek imti7an ghedda? Allah yssahel l-omour!',
            'عَنْدْكْ امْتِحانْ غَدّا؟ اللّه يْسَهّلْ الأُمُورْ!',
            t('Tu as un examen demain ? Bon courage, que tout se passe bien !', 'You have an exam tomorrow? May it go smoothly!', '¿Tienes examen mañana? ¡Que te salga fácil!', 'Hai un esame domani? In bocca al lupo!', 'Du hast morgen Prüfung? Viel Erfolg!', 'Heb je morgen examen? Veel succes!'),
            t('C’est le vrai « bonne chance » marocain, plus chaleureux et profond que « bon courage ».', 'This is the authentic Moroccan "good luck"!', 'Es el auténtico "¡mucha suerte!" marroquí.', 'È il vero "in bocca al lupo" marocchino.', 'Das echte marokkanische „Viel Glück!“.', 'Het echte Marokkaanse "veel succes!".')
          ),
        ],
      },
      {
        id: 'u16_l3',
        levelNumber: 220,
        title: t('Empathie & Moments Délicats', 'Empathy & Delicate Moments', 'Empatía y momentos delicados', 'Empatia e momenti delicati', 'Mitgefühl & Feingefühl', 'Empathie & gevoelige momenten'),
        subtitle: t('Allah ychafik, Allah yster, Allah yjib tissir, L-baraka f-rassek', 'Allah ychafik, Allah yster, Allah yjib tissir', 'Allah ychafik, Allah yster, Allah yjib tissir', 'Allah ychafik, Allah yster, Allah yjib tissir', 'Allah ychafik, Allah yster, Allah yjib tissir', 'Allah ychafik, Allah yster, Allah yjib tissir'),
        entries: [
          e(
            'u16_l3_e1',
            'Allah yjib ch-chifa',
            'اللّه يْجِيبْ الشّْفا',
            t('Que Dieu apporte une prompte guérison', 'May God bring swift healing', 'Que Dios traiga pronta curación', 'Che Dio porti pronta guarigione', 'Möge Gott rasche Heilung schenken', 'Moge God spoedig herstel brengen'),
            'Sme3t belli mrida chwiya, Allah yjib ch-chifa!',
            'سْمَعْتْ بَلّي مْرِيضَة شْوِيّا، اللّه يْجِيبْ الشّْفا!',
            t('J’ai entendu que tu es un peu malade, prompt rétablissement !', 'I heard you are unwell, wishing you swift healing!', 'Oí que estás algo enferma, ¡pronta curación!', 'Ho sentito che non stai bene, pronta guarigione!', 'Ich hörte, dir geht es nicht gut, rasche Genesung!', 'Ik hoorde dat je ziek bent, spoedig herstel!'),
            t('Formule encore plus douce et soutenue pour souhaiter la guérison à un proche ou un aîné.', 'An even warmer, elevated blessing for recovery.', 'Fórmula aún más cálida y respetuosa para desear salud.', 'Formula ancora più calorosa per augurare guarigione.', 'Besonders herzlicher Genesungswunsch.', 'Extra warme beterschapswens.'),
            {
              latin: 'L-youm 3endi s-skhana w rassi kay-derrni.',
              arabic: 'اليُومْ عَنْدِي السّْخانَة وْ راسِي كايْضَرّْنِي.',
              tr: t('Aujourd’hui j’ai de la fièvre et mal à la tête.', 'Today I have a fever and a headache.', 'Hoy tengo fiebre y dolor de cabeza.', 'Oggi ho la febbre e mal di testa.', 'Heute habe ich Fieber und Kopfschmerzen.', 'Vandaag heb ik koorts en hoofdpijn.'),
            }
          ),
          e(
            'u16_l3_e2',
            'Allah yster',
            'اللّه يْسْتَرْ',
            t('Dieu nous en préserve ! / Quelle frayeur !', 'God forbid! / What a close call!', '¡Dios nos libre! / ¡Qué susto!', 'Dio ce ne guardi! / Che spavento!', 'Gott bewahre! / Was für ein Schreck!', 'God verhoede! / Wat een schrik!'),
            'Kount ghadi n-dir ksida, Allah yster!',
            'كُنْتْ غادِي نْدِيرْ كْسِيدَة، اللّه يْسْتَرْ!',
            t('J’ai failli avoir un accident, heureusement que non !', 'I almost had an accident, thank goodness!', '¡Casi tengo un accidente, menos mal!', 'Stavo per fare un incidente, per fortuna no!', 'Ich hätte fast einen Unfall gehabt, Gott sei Dank nicht!', 'Ik had bijna een ongeluk, gelukkig niet!'),
            t('S’emploie face à une mauvaise nouvelle ou un danger évité de justesse.', 'Used when reacting to danger or a narrow escape.', 'Se usa ante un susto o peligro evitado.', 'Usato davanti a uno spavento o pericolo evitato.', 'Bei einem Schreck oder knapp vermiedener Gefahr.', 'Bij schrik of een net vermeden gevaar.')
          ),
          e(
            'u16_l3_e3',
            'Allah yselmek',
            'اللّه يْسَلّمْكْ',
            t('Que Dieu te garde sain et sauf (réponse à « 3la slamtek »)', 'May God keep you safe (reply to "3la slamtek")', 'Que Dios te guarde bien (respuesta a "3la slamtek")', 'Che Dio ti protegga (risposta a "3la slamtek")', 'Möge Gott dich bewahren (Antwort auf „3la slamtek“)', 'Moge God je veilig houden (antwoord op "3la slamtek")'),
            '3la slamtek! — Allah yselmek w y7afdek!',
            'عْلى سْلامْتْكْ! — اللّه يْسَلّمْكْ وْ يَحْفْظْكْ!',
            t('Bon retour ! — Merci, que Dieu te garde et te protège !', 'Welcome back safely! — Thank you, may God keep you safe!', '¡Me alegro de verte bien! — ¡Gracias, que Dios te guarde!', 'Bentornato! — Grazie, che Dio ti custodisca!', 'Schön, dass du heil da bist! — Danke, Gott schütze dich!', 'Fijn dat je veilig terug bent! — Bedankt, moge God je beschermen!'),
            t('La réponse réflexe incontournable dès qu’on te dit « 3la slamtek » ou « sellem liya 3la... » !', 'The exact reflex reply whenever someone says "3la slamtek"!', 'La respuesta refleja exacta a "3la slamtek".', 'La risposta esatta a "3la slamtek".', 'Die genaue Antwort auf „3la slamtek“!', 'Het exacte antwoord op "3la slamtek"!')
          ),
          e(
            'u16_l3_e4',
            'Allah yjib tissir',
            'اللّه يْجِيبْ التّيسِيرْ',
            t('Que Dieu apporte la réussite / l’ouverture', 'May God bring ease & success', 'Que Dios traiga éxito y facilidad', 'Che Dio porti successo e serenità', 'Möge Gott Gelingen schenken', 'Moge God voorspoed brengen'),
            'Bditi machrou3 jdid? Allah yjib tissir!',
            'بْدِيتِي مَشْرُوعْ جْدِيدْ؟ اللّه يْجِيبْ التّيسِيرْ!',
            t('Tu as lancé un nouveau projet ? Plein de réussite !', 'Started a new project? Wishing you full success!', '¿Empezaste un proyecto? ¡Mucho éxito!', 'Hai iniziato un progetto? Ti auguro successo!', 'Neues Projekt gestartet? Viel Erfolg!', 'Nieuw project gestart? Veel voorspoed!'),
            t('Souhait très respectueux pour un commerce, un mariage ou une recherche d’emploi.', 'A warm blessing for a business, job hunt, or wedding.', 'Deseo muy respetuoso para negocios o proyectos.', 'Augurio sentito per affari, lavoro o matrimonio.', 'Herzlicher Wunsch für Geschäft, Job oder Hochzeit.', 'Warme wens voor een zaak, baan of huwelijk.')
          ),
          e(
            'u16_l3_e5',
            'L-baraka f-rassek',
            'البَرَكة فْراسْكْ',
            t('Toutes mes condoléances', 'My deepest condolences', 'Mi más sentido pésame', 'Le mie più sentite condoglianze', 'Mein herzliches Beileid', 'Gecondoleerd'),
            'L-baraka f-rassek a khouya, Allah yr7mou',
            'البَرَكة فْراسْكْ أ خُويا، اللّه يَرْحْمو',
            t('Toutes mes condoléances mon frère, que Dieu lui fasse miséricorde', 'My condolences brother, may he rest in peace', 'Mi pésame hermano, que en paz descanse', 'Condoglianze fratello, che riposi in pace', 'Mein Beileid Bruder, möge er in Frieden ruhen', 'Gecondoleerd broer, moge hij in vrede rusten'),
            t('Expression digne et essentielle pour soutenir un proche endeuillé. Réponse : « Ma-ymchi m3ak bas ».', 'Dignified condolence phrase. Reply: "Ma-ymchi m3ak bas".', 'Fórmula respetuosa de pésame en Marruecos.', 'Formula dignitosa di condoglianze in Marocco.', 'Würdevolle Beileidsformel in Marokko.', 'Waardige condoleanceformule in Marokko.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 17 (NIV. 221–240) : NÉGOCIATION AVANCÉE, SOUK & IMMOBILIER
  // ============================================================================
  {
    id: 'u17_souk_realestate',
    order: 17,
    minLevel: 221,
    maxLevel: 240,
    targetTier: 4,
    accent: 'terracotta',
    title: t(
      'Négociation, Souk & Immobilier',
      'Bargaining, Souk & Real Estate',
      'Regateo, zoco e inmobiliaria',
      'Trattativa, souk e immobiliare',
      'Verhandeln, Souk & Wohnen',
      'Onderhandelen, soek & wonen'
    ),
    subtitle: t(
      'Négocier avec humour et respect, louer un appartement et éviter les pièges',
      'Bargain with humor & respect, rent an apartment and discuss leases',
      'Regatear con humor y respeto, alquilar piso y hablar de contratos',
      'Trattare con sorriso e rispetto, affittare casa e capire le spese',
      'Mit Charme verhandeln, Wohnung mieten und Kaution klären',
      'Met charme onderhandelen, een woning huren en borg bespreken'
    ),
    lessons: [
      {
        id: 'u17_l1',
        levelNumber: 226,
        title: t('L’Art de Négocier au Souk', 'The Art of Souk Bargaining', 'El arte de regatear', 'L’arte di trattare al souk', 'Die Kunst des Verhandelns', 'De kunst van onderhandelen'),
        subtitle: t('Taman akher, n9ess chwiya, Allah yrebba7', 'Taman akher, n9ess chwiya, Allah yrebba7', 'Taman akher, n9ess chwiya, Allah yrebba7', 'Taman akher, n9ess chwiya, Allah yrebba7', 'Taman akher, n9ess chwiya, Allah yrebba7', 'Taman akher, n9ess chwiya, Allah yrebba7'),
        entries: [
          e(
            'u17_l1_e1',
            'T-taman l-akher',
            'التّمَنْ الآخِرْ',
            t('Le dernier prix', 'The final price', 'El último precio', 'L’ultimo prezzo', 'Der letzte Preis', 'De laagste prijs'),
            'Goul liya t-taman l-akher bla ma n-tewlou',
            'گُولْ لِيَا التّمَنْ الآخِرْ بْلا ما نْطَوّْلو',
            t('Dis-moi ton dernier prix sans qu’on y passe des heures', 'Tell me your final price without dragging it out', 'Dime tu último precio sin alargarlo', 'Dimmi l’ultimo prezzo senza tirarla lunga', 'Sag mir deinen letzten Preis ohne Umwege', 'Zeg me je laatste prijs zonder gedoe'),
            t('Au Maroc, négocier est un jeu courtois : toujours avec le sourire, jamais avec agressivité !', 'Bargaining in Morocco is a friendly dance — always smile!', 'Regatear en Marruecos es un juego cordial: ¡siempre con sonrisa!', 'Trattare al souk è un gioco cordiale: sempre col sorriso!', 'Verhandeln ist ein freundliches Spiel — immer lächeln!', 'Onderhandelen is een vriendelijk spel — altijd met een glimlach!'),
            {
              latin: 'Had z-zerbiya b-alf derhem a sidi!',
              arabic: 'هاد الزّْرْبِية بْألْفْ دِرْهَمْ أ سِيدِي!',
              tr: t('Ce tapis est à mille dirhams monsieur !', 'This rug is 1,000 dirhams sir!', '¡Esta alfombra vale mil dírhams señor!', 'Questo tappeto costa mille dirham signore!', 'Dieser Teppich kostet 1000 Dirham!', 'Dit tapijt kost duizend dirham meneer!'),
            }
          ),
          e(
            'u17_l1_e2',
            'N9ess liya chwiya',
            'نْقَصْ لِيَا شْوِيّا',
            t('Baisse-moi un peu le prix', 'Lower the price a little for me', 'Bájame un poco el precio', 'Abbassami un po’ il prezzo', 'Geh bitte etwas mit dem Preis runter', 'Doe er een beetje vanaf voor mij'),
            'N9ess liya chwiya, ana z-zboun dyalek',
            'نْقَصْ لِيَا شْوِيّا، أنا الزّْبُونْ دْيالْكْ',
            t('Fais-moi un petit prix, je suis ton client fidèle', 'Give me a small discount, I am your regular customer', 'Bájame un poco, soy tu cliente', 'Fammi uno sconto, sono tuo cliente', 'Mach mir einen guten Preis, ich bin dein Stammkunde', 'Geef me wat korting, ik ben je vaste klant'),
            t('« Zboun » (client fidèle) ou « kliyane » fait toujours sourire le commerçant !', 'Calling yourself "zboun" (loyal customer) always wins a warm smile!', 'Llamarte "zboun" (cliente fiel) siempre arranca una sonrisa.', 'Chiamarti "zboun" (cliente fedele) strappa sempre un sorriso.', 'Sich „zboun“ (Stammkunde) zu nennen zaubert ein Lächeln hervor.', 'Jezelf "zboun" (vaste klant) noemen scoort altijd een glimlach.')
          ),
          e(
            'u17_l1_e3',
            'Khelliha b-...',
            'خَلّيها بْ...',
            t('Laisse-la-moi à...', 'Let me have it for...', 'Déjamela en...', 'Lasciamela a...', 'Überlass es mir für...', 'Laat het me voor...'),
            'Khelliha b-miyatayn derhem w n-akhodha daba',
            'خَلّيها بْمِيّتَيْنْ دِرْهَمْ وْ ناخُدْها دابا',
            t('Laisse-la-moi à 200 dirhams et je la prends tout de suite', 'Let me have it for 200 dirhams and I take it now', 'Déjamela en 200 dírhams y me la llevo ya', 'Lasciamela a 200 dirham e la prendo subito', 'Gib sie mir für 200 Dirham und ich nehme sie sofort', 'Laat het voor 200 dirham en ik neem het direct'),
            t('« Khelliha b- » (f.) / « Khellih b- » (m.) est LA phrase qui conclut la vente.', '"Khelliha b-" (f) / "Khellih b-" (m) is THE deal-closing phrase.', '"Khelliha b-" es la frase clave para cerrar el trato.', '"Khelliha b-" è la frase perfetta per chiudere l’affare.', '„Khelliha b-“ schließt den Handel charmant ab.', '"Khelliha b-" is dé zin om de deal te sluiten.')
          ),
          e(
            'u17_l1_e4',
            'Sal3a 7orra',
            'سَلْعَة حُرّة',
            t('Marchandise authentique / pure', 'Authentic / genuine goods', 'Mercancía auténtica / pura', 'Merce autentica / pura', 'Echte / reine Ware', 'Echte / zuivere waar'),
            'Wach had z-zit d-argan sal3a 7orra?',
            'واشْ هاد الزّيتْ دْأرْگانْ سَلْعَة حُرّة؟',
            t('Cette huile d’argan est-elle vraiment pure ?', 'Is this argan oil truly genuine?', '¿Este aceite de argán es realmente puro?', 'Quest’olio di argan è davvero puro?', 'Ist dieses Arganöl wirklich rein?', 'Is deze arganolie echt puur?'),
            t('« 7orr / 7orra » signifie « pur, authentique, de qualité » (l-3sel l-7orr = miel pur, z-za3fran l-7orr = vrai safran).', '"7orr / 7orra" means pure/genuine: l-3sel l-7orr (pure honey), z-za3fran l-7orr (real saffron).', '"7orr / 7orra" significa puro y auténtico.', '"7orr / 7orra" significa puro e autentico.', '„7orr / 7orra“ heißt echt und unverfälscht.', '"7orr / 7orra" betekent echt en puur.')
          ),
          e(
            'u17_l1_e5',
            'Allah yrebba7',
            'اللّه يْرَبّحْ',
            t('Marché conclu ! (Que Dieu fasse fructifier)', 'Deal! (May God bring profit)', '¡Trato hecho! (Que Dios te dé ganancia)', 'Affare fatto! (Che Dio porti guadagno)', 'Abgemacht! (Möge es dir Gewinn bringen)', 'Deal! (Moge God winst geven)'),
            'Safi t-tafa9na, Allah yrebba7!',
            'صافِي تّافَقْنا، اللّه يْرَبّحْ!',
            t('C’est bon on est d’accord, marché conclu !', 'All set we agree, deal!', '¡Listo, de acuerdo, trato hecho!', 'Perfetto, d’accordo, affare fatto!', 'Abgemacht, wir sind uns einig!', 'Akkoord, deal gesloten!'),
            t('La formule noble qui scelle un achat au Maroc : le vendeur ET l’acheteur se souhaitent bénédiction.', 'The noble phrase sealing a deal: both buyer and seller bless each other.', 'La fórmula noble que sella un trato en Marruecos.', 'La formula elegante che sigilla un acquisto.', 'Die edle Formel zum Besiegeln eines Kaufs.', 'De stijlvolle formule om een koop te bezegelen.')
          ),
        ],
      },
      {
        id: 'u17_l2',
        levelNumber: 233,
        title: t('Louer un Appartement', 'Renting an Apartment', 'Alquilar un apartamento', 'Affittare un appartamento', 'Eine Wohnung mieten', 'Een appartement huren'),
        subtitle: t('L-kra, l-bertema, mefroucha, t-tasbi9, d-damana', 'L-kra, l-bertema, mefroucha, t-tasbi9, d-damana', 'L-kra, l-bertema, mefroucha, t-tasbi9', 'L-kra, l-bertema, mefroucha, t-tasbi9', 'L-kra, l-bertema, mefroucha, t-tasbi9', 'L-kra, l-bertema, mefroucha, t-tasbi9'),
        entries: [
          e(
            'u17_l2_e1',
            'L-kra',
            'الكْرا',
            t('Le loyer / La location', 'Rent / Rental', 'El alquiler', 'L’affitto', 'Die Miete', 'De huur'),
            'Ch7al l-kra dyal had l-bertema f-ch-hhar?',
            'شْحالْ الكْرا دْيالْ هاد البَرْطْمة فالشّْهَرْ؟',
            t('Combien coûte le loyer de cet appartement par mois ?', 'How much is the monthly rent for this apartment?', '¿Cuánto cuesta el alquiler de este piso al mes?', 'Quanto costa l’affitto di questo appartamento al mese?', 'Wie hoch ist die Monatsmiete dieser Wohnung?', 'Hoeveel is de huur van dit appartement per maand?'),
            t('« Kra » = louer (un appartement ou une voiture : « kra d-tomobil »). « L-bertema » vient de « appartement ».', '"Kra" = rent (apartment or car). "L-bertema" = apartment.', '"Kra" = alquiler; "l-bertema" = apartamento.', '"Kra" = affitto; "l-bertema" = appartamento.', '„Kra“ = Miete; „l-bertema“ = Wohnung.', '"Kra" = huur; "l-bertema" = appartement.'),
            {
              latin: 'Wach kat-9elleb 3la chi dar l-l-kra?',
              arabic: 'واشْ كاتْقَلّبْ عْلى شِي دارْ للْكْرا؟',
              tr: t('Tu cherches un logement à louer ?', 'Are you looking for a place to rent?', '¿Buscas piso para alquilar?', 'Cerchi casa in affitto?', 'Suchst du eine Mietwohnung?', 'Zoek je een woning te huur?'),
            }
          ),
          e(
            'u17_l2_e2',
            'Mefroucha / Khawya',
            'مَفْرُوشَة / خاوْيَة',
            t('Meublée / Vide', 'Furnished / Unfurnished', 'Amueblado / Vacío', 'Arredato / Vuoto', 'Möbliert / Unmöbliert', 'Gemeubileerd / Ongemeubileerd'),
            'Bghit bertema mefroucha 9riba men t-tram',
            'بْغِيتْ بَرْطْمة مَفْرُوشَة قْرِيبة مْن الطّْرامْ',
            t('Je cherche un appartement meublé près du tram', 'I want a furnished apartment near the tram', 'Quiero un piso amueblado cerca del tranvía', 'Cerco un appartamento arredato vicino al tram', 'Ich suche eine möblierte Wohnung nahe der Tram', 'Ik zoek een gemeubileerd appartement bij de tram'),
            t('« Frach » = meubles/literie → « mefroucha » (meublée) vs « khawya » (vide).', '"Mefroucha" (furnished) vs "khawya" (empty/unfurnished).', '"Mefroucha" (amueblado) frente a "khawya" (vacío).', '"Mefroucha" (arredato) contro "khawya" (vuoto).', '„Mefroucha“ (möbliert) vs „khawya“ (leer).', '"Mefroucha" (gemeubileerd) vs "khawya" (leeg).')
          ),
          e(
            'u17_l2_e3',
            'T-tasbi9 w d-damana',
            'التّْسْبِيقْ وْ الضّْمانَة',
            t('L’avance et la caution', 'Advance payment & security deposit', 'Adelanto y fianza', 'Anticipo e cauzione', 'Vorauszahlung & Kaution', 'Voorschot & borg'),
            'Ch7al khass f-t-tasbi9 w d-damana?',
            'شْحالْ خاصّْ فالتّْسْبِيقْ وْ الضّْمانَة؟',
            t('Combien faut-il verser d’avance et de caution ?', 'How much is needed for advance and deposit?', '¿Cuánto hay que pagar de adelanto y fianza?', 'Quanto serve per anticipo e cauzione?', 'Wie viel braucht man für Anzahlung und Kaution?', 'Hoeveel is nodig voor voorschot en borg?'),
            t('Deux mots essentiels pour tout bail au Maroc : « tasbi9 » (avance) et « damana » (caution remboursable).', 'Two key lease words in Morocco: "tasbi9" (advance) and "damana" (deposit).', 'Dos palabras clave de alquiler: "tasbi9" (adelanto) y "damana" (fianza).', 'Due parole chiave per l’affitto: "tasbi9" e "damana".', 'Wichtig bei jedem Mietvertrag: „tasbi9“ und „damana“.', 'Twee kernwoorden bij huren: "tasbi9" en "damana".')
          ),
          e(
            'u17_l2_e4',
            'L-ma w d-do',
            'الما وْ الضّو',
            t('L’eau et l’électricité (charges)', 'Water and electricity (utilities)', 'El agua y la luz', 'Acqua e luce', 'Wasser und Strom', 'Water en elektriciteit'),
            'Wach l-ma w d-do dakhlin f-l-kra?',
            'واشْ الما وْ الضّو داخْلِينْ فالكْرا؟',
            t('Est-ce que l’eau et l’électricité sont compris dans le loyer ?', 'Are water and electricity included in the rent?', '¿El agua y la luz están incluidos en el alquiler?', 'Acqua e luce sono inclusi nell’affitto?', 'Sind Wasser und Strom in der Miete enthalten?', 'Zijn water en licht inbegrepen in de huur?'),
            t('« Dakhlin » (inclus) — question réflexe avant de signer un bail ou réserver un riad !', '"Dakhlin" (included) — always ask before signing a lease!', '"Dakhlin" (incluidos) — pregunta clave antes de firmar.', '"Dakhlin" (inclusi) — domanda fondamentale prima di firmare.', '„Dakhlin“ (inbegriffen) — immer vor Unterschrift fragen!', '"Dakhlin" (inbegrepen) — altijd vragen voor je tekent!')
          ),
          e(
            'u17_l2_e5',
            'S-semsar',
            'السّْمْسارْ',
            t('L’agent immobilier / intermédiaire', 'Real estate broker / middleman', 'El agente inmobiliario / intermediario', 'L’agente immobiliare / mediatore', 'Der Makler / Vermittler', 'De makelaar / bemiddelaar'),
            'Hderna m3a s-semsar bach n-choufou d-dar',
            'هْدَرْنا مْعا السّْمْسارْ باشْ نْشُوفو الدّارْ',
            t('On a parlé avec l’intermédiaire pour visiter l’appartement', 'We talked to the broker to view the apartment', 'Hablamos con el agente para ver el piso', 'Abbiamo parlato col mediatore per visitare casa', 'Wir sprachen mit dem Makler zur Besichtigung', 'We spraken de makelaar om het huis te bekijken'),
            t('Au Maroc, le « semsar » de quartier connaît tous les appartements disponibles avant même Internet !', 'The neighborhood "semsar" knows every available home before it hits online!', 'El "semsar" del barrio conoce todos los pisos disponibles.', 'Il "semsar" di quartiere conosce tutte le case libere.', 'Der lokale „semsar“ kennt jede freie Wohnung im Viertel.', 'De lokale "semsar" kent elk vrij huis in de buurt.')
          ),
        ],
      },
      {
        id: 'u17_l3',
        levelNumber: 240,
        title: t('Paiement, Qualité & Réparation', 'Payment, Quality & Repairs', 'Pago, calidad y arreglos', 'Pagamento, qualità e riparazioni', 'Zahlung, Qualität & Reparatur', 'Betaling, kwaliteit & reparatie'),
        subtitle: t('L-khlas, l-garanti, s-sla7, l-m3ellem', 'L-khlas, l-garanti, s-sla7, l-m3ellem', 'L-khlas, s-sla7, l-m3ellem', 'L-khlas, s-sla7, l-m3ellem', 'L-khlas, s-sla7, l-m3ellem', 'L-khlas, s-sla7, l-m3ellem'),
        entries: [
          e(
            'u17_l3_e1',
            'Khassou ytselle7',
            'خاصّو يْتْصَلّحْ',
            t('Il a besoin d’être réparé', 'It needs to be repaired', 'Necesita reparación', 'Ha bisogno di essere riparato', 'Es muss repariert werden', 'Het moet gerepareerd worden'),
            'R-robini d-l-kousina khassou ytselle7',
            'الرّوبِينِي دْالكُوزِينة خاصّو يْتْصَلّحْ',
            t('Le robinet de la cuisine doit être réparé', 'The kitchen faucet needs to be fixed', 'El grifo de la cocina necesita arreglo', 'Il rubinetto della cucina va riparato', 'Der Wasserhahn in der Küche muss repariert werden', 'De keukenkraan moet gerepareerd worden'),
            t('« Selle7 » (réparer) → passif « tselle7 » (être réparé). Utile pour la maison et la voiture !', '"Selle7" (fix) → passive "tselle7" (be fixed).', '"Selle7" (reparar) → pasivo "tselle7".', '"Selle7" (riparare) → passivo "tselle7".', '„Selle7“ (reparieren) → Passiv „tselle7“.', '"Selle7" (repareren) → passief "tselle7".'),
            {
              latin: 'Chno l-mochkil f-d-dar?',
              arabic: 'شْنو المُشْكيلْ فالدّارْ؟',
              tr: t('Quel est le problème dans l’appartement ?', 'What is the issue in the apartment?', '¿Cuál es el problema en el piso?', 'Qual è il problema in casa?', 'Was ist das Problem in der Wohnung?', 'Wat is het probleem in huis?'),
            }
          ),
          e(
            'u17_l3_e2',
            'L-m3ellem',
            'المْعَلّمْ',
            t('Le maître artisan / technicien', 'Master craftsman / skilled pro', 'El maestro artesano / técnico', 'Il maestro artigiano / tecnico', 'Der Handwerksmeister / Profi', 'De vakman / meester'),
            '3eyyetna l-l-m3ellem d-d-do yji ghedda',
            'عَيّطْنا للْمْعَلّمْ دْالضّو يْجِي غَدّا',
            t('On a appelé l’électricien pour qu’il vienne demain', 'We called the electrician to come tomorrow', 'Llamamos al electricista para mañana', 'Abbiamo chiamato l’elettricista per domani', 'Wir riefen den Elektriker für morgen', 'We belden de elektricien voor morgen'),
            t('Au Maroc, « m3ellem » est un titre de respect pour tout artisan doué (plombier, menuisier, zellige, musicien Gnaoua) !', '"M3ellem" is a title of respect for any master craftsperson or Gnaoua musician!', '"M3ellem" es un título de respeto para todo maestro artesano.', '"M3ellem" è un titolo di rispetto per ogni maestro artigiano.', '„M3ellem“ ist ein Ehrentitel für Meister ihres Fachs.', '"M3ellem" is een eretitel voor elke meester-vakman.')
          ),
          e(
            'u17_l3_e3',
            'Khellest b-l-karta',
            'خَلّصْتْ بالكَرْطَة',
            t('J’ai payé par carte', 'I paid by card', 'Pagué con tarjeta', 'Ho pagato con carta', 'Ich habe mit Karte gezahlt', 'Ik heb met kaart betaald'),
            'Wach n9der n-khelles b-l-karta wla ghir espece?',
            'واشْ نْقْدَرْ نْخَلّصْ بالكَرْطَة وْلا غِيرْ إسْبِيسْ؟',
            t('Je peux payer par carte ou seulement en espèces ?', 'Can I pay by card or cash only?', '¿Puedo pagar con tarjeta o solo efectivo?', 'Posso pagare con carta o solo contanti?', 'Kann ich mit Karte oder nur bar zahlen?', 'Kan ik pinnen of alleen contant betalen?'),
            t('« Khelles » = payer (une facture, un achat, un loyer). « L-khlas » = le paiement / le salaire.', '"Khelles" = pay. "L-khlas" = payment or salary.', '"Khelles" = pagar; "l-khlas" = pago o sueldo.', '"Khelles" = pagare; "l-khlas" = pagamento o stipendio.', '„Khelles“ = zahlen; „l-khlas“ = Zahlung/Gehalt.', '"Khelles" = betalen; "l-khlas" = betaling/salaris.')
          ),
          e(
            'u17_l3_e4',
            'Mezyan b-nisba l-t-taman',
            'مَزْيانْ بْنِسْبة للتّمَنْ',
            t('Bien par rapport au prix (bon rapport qualité-prix)', 'Good value for the price', 'Bueno en relación al precio', 'Buono rispetto al prezzo', 'Gutes Preis-Leistungs-Verhältnis', 'Goede prijs-kwaliteitverhouding'),
            'Had l-hotel n9i w mezyan b-nisba l-t-taman',
            'هاد الأُوتِيلْ نْقِي وْ مَزْيانْ بْنِسْبة للتّمَنْ',
            t('Cet hôtel est propre et d’un bon rapport qualité-prix', 'This hotel is clean and great value for the price', 'Este hotel es limpio y bueno para su precio', 'Questo hotel è pulito e conveniente', 'Dieses Hotel ist sauber und preiswert', 'Dit hotel is schoon en goed geprijsd'),
            t('« B-nisba l- » = « par rapport à / concernant » — connecteur très élégant !', '"B-nisba l-" = "regarding / compared to" — very refined!', '"B-nisba l-" = "respecto a / en cuanto a".', '"B-nisba l-" = "rispetto a / riguardo a".', '„B-nisba l-“ = „in Bezug auf / verglichen mit“.', '"B-nisba l-" = "wat betreft / vergeleken met".')
          ),
          e(
            'u17_l3_e5',
            'Redd liya s-serf',
            'رَدّْ لِيَا الصّْرْفْ',
            t('Rends-moi la monnaie', 'Give me my change back', 'Devuélveme el cambio', 'Dammi il resto', 'Gib mir das Wechselgeld', 'Geef me het wisselgeld terug'),
            '3titk miyat derhem, redd liya s-serf 3afak',
            'عْطِيتْكْ مِيّة دِرْهَمْ، رَدّْ لِيَا الصّْرْفْ عافاكْ',
            t('Je t’ai donné 100 dirhams, rends-moi la monnaie s’il te plaît', 'I gave you 100 dirhams, please give me my change', 'Te di 100 dírhams, devuélveme el cambio por favor', 'Ti ho dato 100 dirham, dammi il resto per favore', 'Ich gab dir 100 Dirham, bitte gib mir Wechselgeld', 'Ik gaf je 100 dirham, geef me het wisselgeld alsjeblieft'),
            t('« Redd » (rendre) + « s-serf » (la monnaie). On dit aussi « sref liya had l-wer9a » (fais-moi la monnaie sur ce billet).', '"Redd s-serf" = give change back; "sref liya" = break this bill for me.', '"Redd s-serf" = devolver el cambio.', '"Redd s-serf" = dare il resto.', '„Redd s-serf“ = Wechselgeld geben.', '"Redd s-serf" = wisselgeld teruggeven.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 18 (NIV. 241–260) : ADMINISTRATION, BANQUE, TRAVAIL & BUSINESS
  // ============================================================================
  {
    id: 'u18_admin_business',
    order: 18,
    minLevel: 241,
    maxLevel: 260,
    targetTier: 4,
    accent: 'saffron',
    title: t(
      'Administration, Banque & Business',
      'Admin, Banking & Business',
      'Trámites, banca y negocios',
      'Burocrazia, banca e lavoro',
      'Behörden, Bank & Business',
      'Administratie, bank & zaken'
    ),
    subtitle: t(
      'Papiers, rendez-vous, virement, entretien d’embauche et partenariat',
      'Documents, appointments, transfers, job interviews & partnerships',
      'Papeles, citas, transferencias, entrevistas y proyectos',
      'Documenti, appuntamenti, bonifici, colloqui e progetti',
      'Dokumente, Termine, Überweisung, Vorstellungsgespräch',
      'Papieren, afspraken, overschrijving, sollicitatie & zaken'
    ),
    lessons: [
      {
        id: 'u18_l1',
        levelNumber: 246,
        title: t('Papiers & Administration', 'Documents & Paperwork', 'Papeles y trámites', 'Documenti e uffici', 'Papiere & Behörden', 'Papieren & loket'),
        subtitle: t('L-wra9, l-mo9ata3a, l-bita9a, t-tasdi9, l-mow3id', 'L-wra9, l-mo9ata3a, l-bita9a, l-mow3id', 'L-wra9, l-mo9ata3a, l-bita9a', 'L-wra9, l-mo9ata3a, l-bita9a', 'L-wra9, l-mo9ata3a, l-bita9a', 'L-wra9, l-mo9ata3a, l-bita9a'),
        entries: [
          e(
            'u18_l1_e1',
            'L-wra9 / L-wata2i9',
            'الوْراقْ / الوَثائِقْ',
            t('Les papiers / Les documents', 'Papers / Official documents', 'Los papeles / documentos', 'I documenti / le carte', 'Die Papiere / Dokumente', 'De papieren / documenten'),
            'Chno houma l-wra9 li khassni n-jib?',
            'شْنو هُما الوْراقْ لّي خاصّْنِي نْجِيبْ؟',
            t('Quels sont les documents que je dois apporter ?', 'Which documents do I need to bring?', '¿Qué papeles tengo que traer?', 'Quali documenti devo portare?', 'Welche Unterlagen muss ich mitbringen?', 'Welke papieren moet ik meenemen?'),
            t('« L-wra9 » est le mot de tous les jours pour tout dossier administratif, permis ou papiers de voiture.', '"L-wra9" is the everyday word for all official paperwork.', '"L-wra9" es la palabra diaria para cualquier trámite.', '"L-wra9" è il termine quotidiano per tutti i documenti.', '„L-wra9“ steht im Alltag für alle offiziellen Papiere.', '"L-wra9" is het alledaagse woord voor alle documenten.'),
            {
              latin: 'Mar7ba bik f-l-idara, kifach n-3awnek?',
              arabic: 'مَرْحْبا بِيكْ فالإدارَة، كِيفاشْ نْعاوْنْكْ؟',
              tr: t('Bienvenue au bureau, comment puis-je vous aider ?', 'Welcome to the office, how can I help?', 'Bienvenido a la oficina, ¿en qué le ayudo?', 'Benvenuto in ufficio, come posso aiutarla?', 'Willkommen im Amt, wie kann ich helfen?', 'Welkom op kantoor, hoe kan ik u helpen?'),
            }
          ),
          e(
            'u18_l1_e2',
            'L-mo9ata3a',
            'المُقاطَعة',
            t('La mairie d’arrondissement / annexe administrative', 'Local administrative office / district hall', 'La junta de distrito / oficina municipal', 'L’ufficio circoscrizionale', 'Das Bezirksamt / Bürgeramt', 'Het stadsdeelkantoor'),
            'Mchit l-l-mo9ata3a bach n-legalisi had l-wer9a',
            'مْشِيتْ للْمُقاطَعة باشْ نْلِيگالِيزِي هاد الوَرْقة',
            t('Je suis allé à l’arrondissement pour légaliser ce document', 'I went to the district office to legalize this paper', 'Fui al distrito para legalizar este documento', 'Sono andato in circoscrizione a legalizzare questo foglio', 'Ich ging zum Bezirksamt, um dieses Dokument zu beglaubigen', 'Ik ging naar het districtskantoor om dit papier te legaliseren'),
            t('Au Maroc, la « mo9ata3a » est le lieu où l’on fait légaliser signatures et copies conformes (« legalisation »).', 'In Morocco, the "mo9ata3a" handles signature authentication and certified copies.', 'En Marruecos, la "mo9ata3a" gestiona legalizaciones y trámites.', 'In Marocco la "mo9ata3a" gestisce autenticazioni e certificati.', 'In Marokko beglaubigt man Dokumente bei der „mo9ata3a“.', 'In Marokko regel je legalisaties bij de "mo9ata3a".')
          ),
          e(
            'u18_l1_e3',
            'L-bita9a l-wataniya',
            'البِطاقة الوَطَنِيّة',
            t('La carte d’identité nationale (CIN)', 'National ID card', 'El documento nacional de identidad', 'La carta d’identità nazionale', 'Der Personalausweis', 'De nationale identiteitskaart'),
            '3afak jib m3ak l-bita9a l-wataniya w photocopie',
            'عافاكْ جِيبْ مَعاكْ البِطاقة الوَطَنِيّة وْ فُوطُوكُوبِي',
            t('Apporte s’il te plaît ta carte nationale et une photocopie', 'Please bring your national ID and a photocopy', 'Trae tu DNI y una fotocopia por favor', 'Porta la carta d’identità e una fotocopia', 'Bitte bring deinen Ausweis und eine Kopie mit', 'Neem je ID-kaart en een kopie mee'),
            t('On dit aussi très souvent « la carte » ou « la CIN » dans le langage courant.', 'People also say "la carte" or "la CIN" in daily speech.', 'También se dice "la carte" o "la CIN".', 'Si dice anche spesso "la carte".', 'Im Alltag sagt man auch oft „la carte“.', 'In het dagelijks leven zegt men ook "la carte".')
          ),
          e(
            'u18_l1_e4',
            'Mow3id / Randivou',
            'مَوْعِدْ / رُونْدِيفُو',
            t('Un rendez-vous', 'An appointment', 'Una cita', 'Un appuntamento', 'Ein Termin', 'Een afspraak'),
            'Bghit n-akhod mow3id m3a l-modir',
            'بْغِيتْ ناخُدْ مَوْعِدْ مْعا المُدِيرْ',
            t('Je voudrais prendre rendez-vous avec le directeur', 'I would like to book an appointment with the manager', 'Quiero pedir cita con el director', 'Vorrei fissare un appuntamento col direttore', 'Ich möchte einen Termin beim Direktor vereinbaren', 'Ik wil graag een afspraak met de directeur'),
            t('« Mow3id » est la forme soignée ; « randivou » est très répandu à l’oral.', '"Mow3id" is polished; "randivou" is super common in speech.', '"Mow3id" es más formal; "randivou" es muy coloquial.', '"Mow3id" è più curato; "randivou" è molto comune.', '„Mow3id“ klingt gepflegt; „randivou“ sehr umgangssprachlich.', '"Mow3id" is netter; "randivou" is heel gewoon.')
          ),
          e(
            'u18_l1_e5',
            'S-siniyatour / L-imda2',
            'السّينْياتُورْ / الإمْضاء',
            t('La signature', 'The signature', 'La firma', 'La firma', 'Die Unterschrift', 'De handtekening'),
            'Khassna s-siniyatour dyalek hna l-te7t',
            'خاصّْنا السّينْياتُورْ دْيالْكْ هْنا التّْحْتْ',
            t('Il nous faut ta signature ici en bas', 'We need your signature here at the bottom', 'Necesitamos tu firma aquí abajo', 'Ci serve la tua firma qui in basso', 'Wir brauchen deine Unterschrift hier unten', 'We hebben uw handtekening hier onderaan nodig'),
            t('« Sini » (signer) / « l-imda2 » (signature officielle) + « t-taba3 » (le cachet/tampon).', '"Sini" (sign) + "t-taba3" (official stamp).', '"Sini" (firmar) + "t-taba3" (sello).', '"Sini" (firmare) + "t-taba3" (timbro).', '„Sini“ (unterschreiben) + „t-taba3“ (Stempel).', '"Sini" (tekenen) + "t-taba3" (stempel).')
          ),
        ],
      },
      {
        id: 'u18_l2',
        levelNumber: 253,
        title: t('Banque, Virements & Factures', 'Banking, Transfers & Bills', 'Banca, transferencias y facturas', 'Banca, bonifici e bollette', 'Bank, Überweisung & Rechnungen', 'Bank, overschrijving & facturen'),
        subtitle: t('L-7issab, t-ta7wil, l-fattoura, s-serf, l-fayda', 'L-7issab, t-ta7wil, l-fattoura', 'L-7issab, t-ta7wil, l-fattoura', 'L-7issab, t-ta7wil, l-fattoura', 'L-7issab, t-ta7wil, l-fattoura', 'L-7issab, t-ta7wil, l-fattoura'),
        entries: [
          e(
            'u18_l2_e1',
            '7issab banki',
            'حِسابْ بَنْكِي',
            t('Un compte bancaire', 'A bank account', 'Una cuenta bancaria', 'Un conto bancario', 'Ein Bankkonto', 'Een bankrekening'),
            'Bghit n-7ell 7issab banki jdid',
            'بْغِيتْ نْحَلّ حِسابْ بَنْكِي جْدِيدْ',
            t('Je voudrais ouvrir un nouveau compte bancaire', 'I would like to open a new bank account', 'Quiero abrir una cuenta bancaria nueva', 'Vorrei aprire un nuovo conto bancario', 'Ich möchte ein neues Bankkonto eröffnen', 'Ik wil een nieuwe bankrekening openen'),
            t('« 7ell » = ouvrir (une porte, un compte, une entreprise : « 7ell charika »).', '"7ell" = open (a door, a bank account, a company).', '"7ell" = abrir (puerta, cuenta o empresa).', '"7ell" = aprire (porta, conto o azienda).', '„7ell“ = öffnen/eröffnen (Tür, Konto, Firma).', '"7ell" = openen (deur, rekening, bedrijf).'),
            {
              latin: 'Achno l-khedma li bghiti f-l-banka?',
              arabic: 'أشْنو الخْدْمة لّي بْغِيتِي فالبَنْكة؟',
              tr: t('Quel service souhaitez-vous à la banque ?', 'Which banking service do you need?', '¿Qué servicio necesita en el banco?', 'Di quale servizio bancario ha bisogno?', 'Welchen Bankservice wünschen Sie?', 'Welke bankdienst heeft u nodig?'),
            }
          ),
          e(
            'u18_l2_e2',
            'Ta7wil / Virman',
            'تَحْوِيلْ / فِيرْمانْ',
            t('Un virement bancaire', 'A bank transfer', 'Una transferencia bancaria', 'Un bonifico bancario', 'Eine Überweisung', 'Een overboeking'),
            'Dert lik ta7wil l-l-7issab dyalek l-youm',
            'دَرْتْ ليكْ تَحْوِيلْ للْحِسابْ دْيالْكْ اليُومْ',
            t('Je t’ai fait un virement sur ton compte aujourd’hui', 'I sent a transfer to your account today', 'Te hice una transferencia hoy', 'Ti ho fatto un bonifico oggi', 'Ich habe dir heute überwiesen', 'Ik heb vandaag geld naar je overgemaakt'),
            t('Au bureau on entend « virman » autant que « ta7wil banki ».', 'In Morocco you will hear both "ta7wil" and "virman".', 'Se oyen tanto "ta7wil" como "virman".', 'Si usano sia "ta7wil" che "virman".', 'Man hört sowohl „ta7wil“ als auch „virman“.', 'Men gebruikt zowel "ta7wil" als "virman".')
          ),
          e(
            'u18_l2_e3',
            'L-fattoura',
            'الفاتُورَة',
            t('La facture', 'The invoice / bill', 'La factura', 'La fattura / bolletta', 'Die Rechnung', 'De factuur'),
            'Khassni n-khelles l-fattoura d-l-internet',
            'خاصّْنِي نْخَلّصْ الفاتُورَة دْالأنْتِرْنِيتْ',
            t('Je dois payer la facture d’Internet', 'I have to pay the Internet bill', 'Tengo que pagar la factura de internet', 'Devo pagare la bolletta di internet', 'Ich muss die Internetrechnung bezahlen', 'Ik moet de internetrekening betalen'),
            t('Pour payer au restaurant on dit « l-7ssab » ; pour eau/électricité/business on dit « l-fattoura ».', 'Restaurant check = "l-7ssab"; utility/business invoice = "l-fattoura".', 'Cuenta de restaurante = "l-7ssab"; factura = "l-fattoura".', 'Conto al ristorante = "l-7ssab"; bolletta = "l-fattoura".', 'Restaurantrechnung = „l-7ssab“; Rechnung/Rechnungsbeleg = „l-fattoura“.', 'Rekening in restaurant = "l-7ssab"; factuur = "l-fattoura".')
          ),
          e(
            'u18_l2_e4',
            'L-guichet / L-makina',
            'الگِيشِي / الماكِينة',
            t('Le distributeur automatique (GAB)', 'ATM / Cash machine', 'El cajero automático', 'Il bancomat', 'Der Geldautomat', 'De geldautomaat'),
            'Fin kayn chi guichet 9rib bach n-jbed l-flous?',
            'فِينْ كايْنْ شِي گِيشِي قْرِيبْ باشْ نْجْبَدْ الفْلُوسْ؟',
            t('Où y a-t-il un distributeur proche pour retirer de l’argent ?', 'Where is a nearby ATM to withdraw cash?', '¿Dónde hay un cajero cerca para sacar dinero?', 'Dov’è un bancomat vicino per prelevare?', 'Wo ist ein Geldautomat zum Abheben?', 'Waar is een pinautomaat om geld op te nemen?'),
            t('« Jbed l-flous » = retirer de l’argent (litt. tirer l’argent).', '"Jbed l-flous" = withdraw cash (lit. pull money).', '"Jbed l-flous" = sacar dinero.', '"Jbed l-flous" = prelevare denaro.', '„Jbed l-flous“ = Geld abheben.', '"Jbed l-flous" = geld opnemen.')
          ),
          e(
            'u18_l2_e5',
            'T-tawfir / L-mizaniya',
            'التّوْفِيرْ / المِيزانِيّة',
            t('L’épargne / Le budget', 'Savings / Budget', 'El ahorro / El presupuesto', 'Il risparmio / Il budget', 'Ersparnisse / Budget', 'Spaargeld / Budget'),
            'Khassna n-3erfou n-seyrou l-mizaniya dyalna',
            'خاصّْنا نْعَرْفو نْسَيّْرو المِيزانِيّة دْيالْنا',
            t('On doit savoir bien gérer notre budget', 'We need to know how to manage our budget', 'Debemos saber gestionar nuestro presupuesto', 'Dobbiamo saper gestire il nostro budget', 'Wir müssen unser Budget gut verwalten', 'We moeten ons budget goed beheren'),
            t('« Seyyer » = gérer / piloter (un budget, une équipe, une entreprise).', '"Seyyer" = manage/run (a budget, a team, a company).', '"Seyyer" = gestionar o dirigir.', '"Seyyer" = gestire o amministrare.', '„Seyyer“ = verwalten/leiten.', '"Seyyer" = beheren/leiden.')
          ),
        ],
      },
      {
        id: 'u18_l3',
        levelNumber: 260,
        title: t('Travail, Entretien & Business', 'Work, Interviews & Business', 'Trabajo, entrevistas y negocios', 'Lavoro, colloqui e affari', 'Arbeit, Gespräch & Business', 'Werk, sollicitatie & zaken'),
        subtitle: t('L-mo9abala, charika, l-khalssa, l-3a9d, ch-charaka', 'L-mo9abala, charika, l-khalssa, l-3a9d', 'L-mo9abala, charika, l-khalssa', 'L-mo9abala, charika, l-khalssa', 'L-mo9abala, charika, l-khalssa', 'L-mo9abala, charika, l-khalssa'),
        entries: [
          e(
            'u18_l3_e1',
            'Mo9abala d-l-khedma',
            'مُقابَلة دْالخْدْمة',
            t('Un entretien d’embauche', 'A job interview', 'Una entrevista de trabajo', 'Un colloquio di lavoro', 'Ein Vorstellungsgespräch', 'Een sollicitatiegesprek'),
            '3endi mo9abala d-l-khedma ghedda f-s-sba7',
            'عَنْدِي مُقابَلة دْالخْدْمة غَدّا فالصّْباحْ',
            t('J’ai un entretien d’embauche demain matin', 'I have a job interview tomorrow morning', 'Tengo una entrevista de trabajo mañana', 'Ho un colloquio di lavoro domani mattina', 'Ich habe morgen früh ein Vorstellungsgespräch', 'Ik heb morgenochtend een sollicitatiegesprek'),
            t('« Mo9abala » désigne à la fois un entretien professionnel et… un match de foot !', '"Mo9abala" means both a job interview AND a football match!', '"Mo9abala" significa entrevista y también partido de fútbol.', '"Mo9abala" significa sia colloquio che partita di calcio.', '„Mo9abala“ heißt Bewerbungsgespräch UND Fußballspiel!', '"Mo9abala" betekent zowel sollicitatie als voetbalwedstrijd!'),
            {
              latin: '3lach bghiti t-khdem f-had ch-charika?',
              arabic: 'عْلاشْ بْغِيتِي تْخْدَمْ فهاد الشّْرِكة؟',
              tr: t('Pourquoi veux-tu travailler dans cette entreprise ?', 'Why do you want to work at this company?', '¿Por qué quieres trabajar en esta empresa?', 'Perché vuoi lavorare in questa azienda?', 'Warum möchtest du in dieser Firma arbeiten?', 'Waarom wil je bij dit bedrijf werken?'),
            }
          ),
          e(
            'u18_l3_e2',
            'L-khibra / Tajriba',
            'الخِبْرَة / التّجْرِبة',
            t('L’expérience professionnelle', 'Work experience', 'La experiencia laboral', 'L’esperienza lavorativa', 'Die Berufserfahrung', 'De werkervaring'),
            '3endi khams snin d-l-khibra f-had l-majal',
            'عَنْدِي خَمْسْ سْنِينْ دْالخِبْرَة فهاد المَجالْ',
            t('J’ai cinq ans d’expérience dans ce domaine', 'I have five years of experience in this field', 'Tengo cinco años de experiencia en este sector', 'Ho cinque anni di esperienza in questo settore', 'Ich habe fünf Jahre Erfahrung in diesem Bereich', 'Ik heb vijf jaar ervaring in dit vakgebied'),
            t('« Majal » = domaine / secteur. Une phrase en or pour briller dans un cadre pro au Maroc !', '"Majal" = field/sector — great phrase for professional conversations!', '"Majal" = sector o ámbito profesional.', '"Majal" = settore professionale.', '„Majal“ = Fachbereich — ideal für den Beruf.', '"Majal" = vakgebied — ideaal op het werk.')
          ),
          e(
            'u18_l3_e3',
            'L-khalssa / S-saler',
            'الخَلْصَة / الصّالِيرْ',
            t('Le salaire / La paie', 'Salary / Pay', 'El sueldo / salario', 'Lo stipendio', 'Das Gehalt', 'Het salaris'),
            'L-khalssa kat-tla7 f-akher ch-hhar',
            'الخَلْصَة كاتّْلاحْ فآخِرْ الشّْهَرْ',
            t('Le salaire tombe à la fin du mois', 'The salary arrives at the end of the month', 'El sueldo entra a fin de mes', 'Lo stipendio arriva a fine mese', 'Das Gehalt kommt am Monatsende', 'Het salaris wordt eind van de maand gestort'),
            t('« L-khalssa » est 100% darija ; « s-saler » est l’emprunt courant au bureau.', '"L-khalssa" is pure Darija; "s-saler" is common in offices.', '"L-khalssa" es dariya puro; "s-saler" es habitual en oficina.', '"L-khalssa" è pura darija; "s-saler" si usa in ufficio.', '„L-khalssa“ ist reines Darija; „s-saler“ im Büro üblich.', '"L-khalssa" is puur Darija; "s-saler" op kantoor.')
          ),
          e(
            'u18_l3_e4',
            'L-3a9d / L-kontra',
            'العَقْدْ / الكُونْطْرا',
            t('Le contrat', 'The contract', 'El contrato', 'Il contratto', 'Der Vertrag', 'Het contract'),
            '9ra l-3a9d mezyan 9bel ma t-sini',
            'قْرا العَقْدْ مَزْيانْ قْبَلْ ما تْسِينِي',
            t('Lis bien le contrat avant de signer', 'Read the contract carefully before signing', 'Lee bien el contrato antes de firmar', 'Leggi bene il contratto prima di firmare', 'Lies den Vertrag gut, bevor du unterschreibst', 'Lees het contract goed voor je tekent'),
            t('« L-3a9d » s’emploie aussi pour le contrat de mariage (« 3a9d z-zwaj ») et l’acte de vente !', '"L-3a9d" also means marriage contract ("3a9d z-zwaj") or deed of sale.', '"L-3a9d" también se usa para acta matrimonial o compra.', '"L-3a9d" vale anche per contratto di matrimonio o vendita.', '„L-3a9d“ gilt auch für Ehe- und Kaufverträge.', '"L-3a9d" geldt ook voor huwelijks- en koopcontracten.')
          ),
          e(
            'u18_l3_e5',
            'Ch-charaka / L-ittifa9',
            'الشّْراكة / الاتّفاقْ',
            t('Le partenariat / L’accord', 'Partnership / Agreement', 'La sociedad / El acuerdo', 'La partnership / L’accordo', 'Partnerschaft / Vereinbarung', 'Samenwerking / Akkoord'),
            'Derna ittifa9 m3a charika f-Tanja',
            'دَرْنا اتّفاقْ مْعا شْرِكة فطَنْجَة',
            t('Nous avons conclu un accord avec une entreprise à Tanger', 'We reached an agreement with a company in Tangier', 'Cerramos un acuerdo con una empresa en Tánger', 'Abbiamo stretto un accordo con un’azienda a Tangeri', 'Wir haben eine Vereinbarung mit einer Firma in Tanger geschlossen', 'We sloten een akkoord met een bedrijf in Tanger'),
            t('« Chrik » = associé / partenaire d’affaires, « charika » = entreprise.', '"Chrik" = business partner, "charika" = company.', '"Chrik" = socio, "charika" = empresa.', '"Chrik" = socio, "charika" = azienda.', '„Chrik“ = Geschäftspartner, „charika“ = Firma.', '"Chrik" = zakenpartner, "charika" = bedrijf.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 19 (NIV. 261–280) : AMOUR, MARIAGE, FAMILLE & CODES SOCIAUX
  // ============================================================================
  {
    id: 'u19_marriage_codes',
    order: 19,
    minLevel: 261,
    maxLevel: 280,
    targetTier: 4,
    accent: 'emerald',
    title: t(
      'Mariage, Famille & Codes Sociaux',
      'Marriage, Family & Social Codes',
      'Bodas, familia y códigos sociales',
      'Matrimonio, famiglia e codici sociali',
      'Hochzeit, Familie & Gesellschaft',
      'Huwelijk, familie & sociale codes'
    ),
    subtitle: t(
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin : l’âme de la société marocaine',
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin: the heart of Moroccan culture',
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin: el alma de Marruecos',
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin: l’anima del Marocco',
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin: Herz Marokkos',
      'Khotba, 3ers, 7chouma, niya, rdat lwalidin: ziel van Marokko'
    ),
    lessons: [
      {
        id: 'u19_l1',
        levelNumber: 266,
        title: t('Fiançailles & Mariage Marocain', 'Moroccan Engagement & Wedding', 'Compromiso y boda marroquí', 'Fidanzamento e nozze marocchine', 'Verlobung & Hochzeit', 'Verloving & Marokkaanse bruiloft'),
        subtitle: t('L-khotba, l-3ers, l-3aroussa, l-3ammariya, l-7enna', 'L-khotba, l-3ers, l-3aroussa, l-3ammariya, l-7enna', 'L-khotba, l-3ers, l-3aroussa, l-7enna', 'L-khotba, l-3ers, l-3aroussa, l-7enna', 'L-khotba, l-3ers, l-3aroussa, l-7enna', 'L-khotba, l-3ers, l-3aroussa, l-7enna'),
        entries: [
          e(
            'u19_l1_e1',
            'L-khotba',
            'الخُطْبة',
            t('La demande en mariage / fiançailles', 'Engagement / marriage proposal', 'La pedida de mano / compromiso', 'Il fidanzamento ufficiale', 'Die Verlobung / Brautwerbung', 'De verloving / huwelijksaanzoek'),
            'Ghadi n-mchiw l-l-khotba dyal khouya s-sebt j-jay',
            'غادِي نْمْشِيوْ للْخُطْبة دْيالْ خُويا السّْبْتْ الجايْ',
            t('On va aux fiançailles de mon frère samedi prochain', 'We are going to my brother’s engagement next Saturday', 'Vamos al compromiso de mi hermano el próximo sábado', 'Andiamo al fidanzamento di mio fratello sabato prossimo', 'Wir gehen nächsten Samstag zur Verlobung meines Bruders', 'We gaan zaterdag naar de verloving van mijn broer'),
            t('Lors de la « khotba », la famille du futur marié apporte cadeaux, sucre, fleurs et dattes à la famille de la mariée.', 'During "khotba", the groom’s family brings gifts, sugar cones, flowers, and dates.', 'En la "khotba", la familia del novio lleva dulces, dátiles y regalos.', 'Nella "khotba" la famiglia dello sposo porta doni, datteri e fiori.', 'Bei der „khotba“ bringt die Familie des Bräutigams Geschenke und Datteln.', 'Bij de "khotba" brengt de familie van de bruidegom geschenken en dadels.'),
            {
              latin: 'Wach m3roud l-l-3ers had s-simana?',
              arabic: 'واشْ مَعْرُوضْ للْعُرْسْ هاد السّيمانَة؟',
              tr: t('Tu es invité au mariage cette semaine ?', 'Are you invited to the wedding this week?', '¿Estás invitado a la boda esta semana?', 'Sei invitato al matrimonio questa settimana?', 'Bist du diese Woche zur Hochzeit eingeladen?', 'Ben je deze week uitgenodigd voor de bruiloft?'),
            }
          ),
          e(
            'u19_l1_e2',
            'L-3aroussa w l-3ariss',
            'العْرُوسَة وْ العْرِيسْ',
            t('La mariée et le marié', 'The bride and groom', 'La novia y el novio', 'La sposa e lo sposo', 'Die Braut und der Bräutigam', 'De bruid en de bruidegom'),
            'L-3aroussa labsa t-tekchita w mnewra',
            'العْرُوسَة لابْسَة التّكْشِيطة وْ مْنَوّرَة',
            t('La mariée porte la takchita et rayonne', 'The bride wears the takchita and glows', 'La novia lleva takchita y brilla', 'La sposa indossa la takchita e splende', 'Die Braut trägt eine Takchita und strahlt', 'De bruid draagt een takchita en straalt'),
            t('« Mnewer / Mnewra » (rayonnant/e, illuminé/e) est un magnifique compliment marocain !', '"Mnewer/mnewra" (radiant) is a gorgeous Moroccan compliment!', '"Mnewra" (radiante) es un piropo precioso en Marruecos.', '"Mnewra" (radiosa) è un bellissimo complimento.', '„Mnewra“ (strahlend) ist ein wunderschönes Kompliment.', '"Mnewra" (stralend) is een prachtig compliment.')
          ),
          e(
            'u19_l1_e3',
            'L-7enna',
            'الحَنّا',
            t('La soirée du henné', 'The henna night', 'La noche de la henna', 'La serata dell’henné', 'Der Henna-Abend', 'De henna-avond'),
            'L-lil dyal l-7enna fih ghena w zgharit',
            'اللّيلْ دْيالْ الحَنّا فِيهْ غْنا وْ زْغارِيتْ',
            t('La nuit du henné est remplie de chants et de youyous', 'Henna night is filled with songs and ululations', 'La noche de henna está llena de cantos y gritos de alegría', 'La notte dell’henné è piena di canti e trilli di gioia', 'Die Henna-Nacht ist voller Gesang und Freudenrufe', 'De henna-avond zit vol gezang en vreugdekreten'),
            t('« Zgharit » (youyous) célèbrent les grandes joies : mariage, naissance, réussite au bac !', '"Zgharit" (ululations) celebrate major joys: weddings, births, exams!', '"Zgharit" celebra bodas, nacimientos y grandes alegrías.', '"Zgharit" celebra nozze, nascite e grandi gioie.', '„Zgharit“ feiert Hochzeiten, Geburten und Erfolge.', '"Zgharit" viert bruiloften, geboortes en successen.')
          ),
          e(
            'u19_l1_e4',
            'L-3ammariya',
            'العَمّارِيّة',
            t('Le palanquin royal du mariage', 'The royal wedding palanquin', 'El palanquín nupcial marroquí', 'La portantina nuziale marocchina', 'Die königliche Hochzeitssänfte', 'De koninklijke bruidsdraagstoel'),
            'Hezzou l-3aroussa f-l-3ammariya b-d-de99a l-merrakchiya',
            'هَزّو العْرُوسَة فالعَمّارِيّة بالدّقّة المَرّاكْشِيّة',
            t('Ils ont porté la mariée sur la ammariya au son de la dakka marrakchia', 'They lifted the bride on the ammariya to dakka marrakchia drums', 'Alzaron a la novia en la ammariya al ritmo de la dakka', 'Hanno portato la sposa sulla ammariya al ritmo della dakka', 'Sie trugen die Braut auf der Ammariya zur Dakka-Musik', 'Ze droegen de bruid op de ammariya op het ritme van dakka'),
            t('Moment magique du mariage marocain où les mariés sont portés comme roi et reine !', 'The iconic moment when bride and groom are carried like royalty!', 'Momento icónico en que los novios son llevados como reyes.', 'Momento iconico in cui gli sposi vengono portati come re e regina.', 'Der magische Moment, in dem das Paar wie König und Königin getragen wird.', 'Het iconische moment waarop het bruidspaar op handen wordt gedragen.')
          ),
          e(
            'u19_l1_e5',
            'N-nsab',
            'النّْسابْ',
            t('La belle-famille (par alliance)', 'In-laws (extended family by marriage)', 'La familia política', 'I parenti acquisiti / suoceri', 'Die Schwiegerfamilie', 'De schoonfamilie'),
            'N-nsab dyalna nas d-l-kheir w l-karam',
            'النّْسابْ دْيالْنا ناسْ الخِيرْ وْ الكَرَمْ',
            t('Notre belle-famille sont des gens de bien et de générosité', 'Our in-laws are kind and generous people', 'Nuestra familia política es gente generosa', 'I nostri consuoceri sono persone generose', 'Unsere Schwiegerfamilie sind herzensgute Menschen', 'Onze schoonfamilie zijn warme, gulle mensen'),
            t('Au Maroc, le mariage unit deux familles entières — « n-nsab » est un lien sacré.', 'In Morocco, marriage unites two whole families — "n-nsab" is cherished.', 'En Marruecos, el matrimonio une a dos familias enteras.', 'In Marocco il matrimonio unisce due intere famiglie.', 'In Marokko verbindet eine Ehe zwei ganze Familien.', 'In Marokko verbindt een huwelijk twee hele families.')
          ),
        ],
      },
      {
        id: 'u19_l2',
        levelNumber: 273,
        title: t('Valeurs Invisibles du Maroc', 'Invisible Values of Morocco', 'Valores invisibles de Marruecos', 'Valori invisibili del Marocco', 'Unsichtbare Werte Marokkos', 'Onzichtbare waarden van Marokko'),
        subtitle: t('7chouma, Niya, Rdat lwalidin, L-karam, L-adab', '7chouma, Niya, Rdat lwalidin, L-karam, L-adab', '7chouma, Niya, Rdat lwalidin, L-karam', '7chouma, Niya, Rdat lwalidin, L-karam', '7chouma, Niya, Rdat lwalidin, L-karam', '7chouma, Niya, Rdat lwalidin, L-karam'),
        entries: [
          e(
            'u19_l2_e1',
            '7chouma',
            'حْشُومَة',
            t('Pudeur / C’est gênant / Pas convenable', 'Modesty / Shame / Not proper', 'Vergüenza / No es apropiado', 'Pudore / Non sta bene', 'Scham / Das gehört sich nicht', 'Schaamte / Dat hoort niet'),
            '7chouma t-khelli d-dif wa9ef f-l-bab!',
            'حْشُومَة تْخَلّي الضّيفْ واقْفْ فالبابْ!',
            t('Ce ne serait pas convenable de laisser l’invité debout à la porte !', 'It would be improper to leave the guest standing at the door!', '¡Qué vergüenza dejar al invitado de pie en la puerta!', 'Non sta bene lasciare l’ospite in piedi sulla porta!', 'Es gehört sich nicht, den Gast an der Tür stehen zu lassen!', 'Het hoort niet om een gast bij de deur te laten staan!'),
            t('« 7chouma » est bien plus subtil que « honte » : c’est le sens de la pudeur, de la délicatesse et du respect social.', '"7chouma" is subtler than "shame": it is tact, modesty, and social grace.', '"7chouma" es tacto, pudor y elegancia social.', '"7chouma" è tatto, pudore e rispetto sociale.', '„7chouma“ bedeutet Taktgefühl, Anstand und Respekt.', '"7chouma" staat voor tact, bescheidenheid en fatsoen.'),
            {
              latin: 'Wach n-khelles ana had l-9ahwa?',
              arabic: 'واشْ نْخَلّصْ أنا هاد القَهْوَة؟',
              tr: t('C’est moi qui paie ce café ?', 'Shall I pay for this coffee?', '¿Pago yo este café?', 'Pago io questo caffè?', 'Bezahle ich diesen Kaffee?', 'Betaal ik deze koffie?'),
            }
          ),
          e(
            'u19_l2_e2',
            'N-niya',
            'النّيّة',
            t('La bonne intention / pureté du cœur', 'Pure intention / good faith', 'La buena intención / pureza', 'La buona intenzione / cuore puro', 'Die reine Absicht / Aufrichtigkeit', 'De zuivere intentie / goedheid'),
            'Dir n-niya w koulchi ghadi ydouz mezyan',
            'دِيرْ النّيّة وْ كُلْشِي غادِي يْدُوزْ مَزْيانْ',
            t('Aie confiance et bonne intention, tout ira bien', 'Have pure faith and intention, everything will go well', 'Ten buena intención y todo saldrá bien', 'Abbi fiducia e cuore puro, andrà tutto bene', 'Habe eine reine Absicht, alles wird gut', 'Heb vertrouwen en goede intenties, alles komt goed'),
            t('« Dir n-niya ! » — célèbre devise marocaine (rendue mondiale au Mondial 2022) : avancer avec foi et sincérité.', '"Dir n-niya!" — iconic Moroccan motto: move forward with sincere faith!', '"¡Dir n-niya!" — lema marroquí icónico de fe y sinceridad.', '"Dir n-niya!" — celebre motto marocchino di sincerità.', '„Dir n-niya!“ — berühmtes marokkanisches Motto für Aufrichtigkeit!', '"Dir n-niya!" — beroemd Marokkaans motto van oprecht vertrouwen!')
          ),
          e(
            'u19_l2_e3',
            'Rdat lwalidin',
            'رْضاة الوالِدِينْ',
            t('La bénédiction / satisfaction des parents', 'Parents’ blessing & approval', 'La bendición de los padres', 'La benedizione dei genitori', 'Der Segen der Eltern', 'De zegen van de ouders'),
            'Rdat lwalidin hiyya ahamm 7aja f-d-denya',
            'رْضاة الوالِدِينْ هِيّ أهَمّْ حاجَة فالدّنْيا',
            t('La bénédiction des parents est la chose la plus précieuse au monde', 'Parents’ blessing is the most precious thing in the world', 'La bendición de los padres es lo más valioso del mundo', 'La benedizione dei genitori è la cosa più preziosa', 'Der Segen der Eltern ist das Wertvollste auf Erden', 'De zegen van je ouders is het kostbaarste ter wereld'),
            t('Un pilier culturel absolu : réussir dans la vie commence par honorer ses parents.', 'A core Moroccan pillar: life’s blessings flow from honoring one’s parents.', 'Pilar cultural absoluto en Marruecos.', 'Pilastro culturale assoluto in Marocco.', 'Eine zentrale kulturelle Säule in Marokko.', 'Een absolute pijler in de Marokkaanse cultuur.')
          ),
          e(
            'u19_l2_e4',
            'D-diyafa w l-karam',
            'الضّيافَة وْ الكَرَمْ',
            t('L’hospitalité et la générosité', 'Hospitality and generosity', 'La hospitalidad y generosidad', 'L’ospitalità e la generosità', 'Gastfreundschaft und Großzügigkeit', 'Gastvrijheid en vrijgevigheid'),
            'L-Maghrib ma3rouf b-d-diyafa w l-karam',
            'المَغْرِبْ مَعْرُوفْ بالضّيافَة وْ الكَرَمْ',
            t('Le Maroc est célèbre pour son hospitalité et sa générosité', 'Morocco is famous for its hospitality and generosity', 'Marruecos es famoso por su hospitalidad', 'Il Marocco è famoso per la sua ospitalità', 'Marokko ist berühmt für seine Gastfreundschaft', 'Marokko staat bekend om zijn gastvrijheid'),
            t('Un invité (« dif ») est toujours accueilli comme un envoyé de grâce (« dif Allah »).', 'A guest ("dif") is honored as a guest of God ("dif Allah").', 'El invitado ("dif") es sagrado en cada hogar marroquí.', 'L’ospite ("dif") è sacro in ogni casa marocchina.', 'Ein Gast („dif“) gilt als besonderer Segen im Haus.', 'Een gast ("dif") wordt met open armen ontvangen.')
          ),
          e(
            'u19_l2_e5',
            'S-swab',
            'الصّْوابْ',
            t('Le savoir-vivre / les belles manières', 'Good manners / social tact', 'El saber estar / buenos modales', 'Le buone maniere / il garbo', 'Gute Manieren / Takt', 'Goede manieren / beleefdheid'),
            'Had s-sayed 3endou s-swab w l-adab',
            'هاد السّيّدْ عَنْدو الصّْوابْ وْ الأدَبْ',
            t('Ce monsieur a du savoir-vivre et de l’éducation', 'This gentleman has great manners and grace', 'Este señor tiene muy buenos modales', 'Questo signore ha grande garbo ed educazione', 'Dieser Herr hat ausgezeichnete Manieren', 'Deze meneer heeft uitstekende manieren'),
            t('« Mol s-swab » (celui qui a le savoir-vivre) est l’un des plus beaux éloges au Maroc.', '"Mol s-swab" (person of tact and grace) is high praise in Morocco.', '"Mol s-swab" es uno de los mayores elogios en Marruecos.', '"Mol s-swab" è uno dei più grandi elogi in Marocco.', '„Mol s-swab“ ist eines der schönsten Komplimente.', '"Mol s-swab" is een van de mooiste complimenten.')
          ),
        ],
      },
      {
        id: 'u19_l3',
        levelNumber: 280,
        title: t('Affection, Amitié & Réconciliation', 'Affection, Friendship & Peace', 'Afecto, amistad y reconciliación', 'Affetto, amicizia e pace', 'Zuneigung, Freundschaft & Frieden', 'Liefde, vriendschap & verzoening'),
        subtitle: t('Twe7echtek, l-3achra, l-mossama7a, 3ziz 3liya', 'Twe7echtek, l-3achra, l-mossama7a, 3ziz 3liya', 'Twe7echtek, l-3achra, 3ziz 3liya', 'Twe7echtek, l-3achra, 3ziz 3liya', 'Twe7echtek, l-3achra, 3ziz 3liya', 'Twe7echtek, l-3achra, 3ziz 3liya'),
        entries: [
          e(
            'u19_l3_e1',
            'Twe7echtek bezzaf',
            'تْوَحّشْتْكْ بْزّافْ',
            t('Tu m’as beaucoup manqué', 'I missed you so much', 'Te eché mucho de menos', 'Mi sei mancato tantissimo', 'Ich habe dich sehr vermisst', 'Ik heb je erg gemist'),
            'Ch7al hadi ma-cheftek, twe7echtek bezzaf!',
            'شْحالْ هادِي ما شْفْتْكْ، تْوَحّشْتْكْ بْزّافْ!',
            t('Ça fait si longtemps que je ne t’ai pas vu, tu m’as manqué !', 'It has been so long since I saw you, I missed you!', '¡Cuánto tiempo sin verte, te extrañé mucho!', 'Quanto tempo senza vederti, mi sei mancato!', 'So lange nicht gesehen, ich habe dich vermisst!', 'Wat lang geleden, ik heb je gemist!'),
            t('S’emploie avec la famille, les amis ET l’être aimé. « Twe7echtkoum » = vous m’avez manqué.', 'Used with family, friends, AND loved ones. Plural: "twe7echtkoum".', 'Válido para familia, amigos y pareja.', 'Valido per famiglia, amici e partner.', 'Für Familie, Freunde UND Partner.', 'Voor familie, vrienden EN geliefden.'),
            {
              latin: 'Ahlan a khouya! Ghberti 3lina!',
              arabic: 'أهْلاً أ خُويا! غْبَرْتِي عْلِينا!',
              tr: t('Salut mon frère ! Tu avais disparu !', 'Hey brother! You disappeared on us!', '¡Hola hermano! ¡Desapareciste!', 'Ciao fratello! Eri sparito!', 'Hallo Bruder! Du warst wie verschwunden!', 'Hé broer! Je was helemaal verdwenen!'),
            }
          ),
          e(
            'u19_l3_e2',
            '3ziz 3liya',
            'عْزِيزْ عْلِيّا',
            t('Il m’est très cher / Je l’adore', 'Dear to me / I love him or it', 'Lo quiero mucho / Me es querido', 'Mi è molto caro / Lo adoro', 'Er liegt mir sehr am Herzen', 'Hij is me dierbaar / Ik houd ervan'),
            '3ziz 3liya n-gles m3a j-jedda w n-sme3 7kayatha',
            'عْزِيزْ عْلِيّا نْگْلَسْ مْعا الجَدّة وْ نْسْمَعْ حْكاياتْها',
            t('J’adore m’asseoir avec grand-mère et écouter ses histoires', 'I love sitting with grandma and hearing her stories', 'Me encanta sentarme con la abuela y oír sus historias', 'Adoro sedermi con la nonna e ascoltare le sue storie', 'Ich liebe es, bei Oma zu sitzen und ihren Geschichten zu lauschen', 'Ik zit graag bij oma om naar haar verhalen te luisteren'),
            t('« 3ziz / 3ziza 3liya » marche pour une personne chère ET pour dire « j’adore faire quelque chose » !', '"3ziz/3ziza 3liya" works for dear people AND activities you love!', '"3ziz 3liya" sirve para personas queridas y gustos.', '"3ziz 3liya" vale sia per persone care che per passioni.', '„3ziz 3liya“ passt für liebe Menschen und Hobbys!', '"3ziz 3liya" werkt voor dierbaren én dingen die je graag doet!')
          ),
          e(
            'u19_l3_e3',
            'L-3achra',
            'العَشْرَة',
            t('La camaraderie / Les années vécues ensemble', 'Lifelong bond / shared years together', 'La convivencia / amistad de años', 'Il legame profondo di anni insieme', 'Tiefe Verbundenheit / gemeinsame Jahre', 'Diepe band / gedeelde jaren'),
            'L-3achra ma-kat-tba3ch b-l-flous',
            'العَشْرَة ما كاتّْباعْشْ بالفْلُوسْ',
            t('La vraie amitié de longue date ne s’achète pas avec de l’argent', 'True lifelong bond cannot be bought with money', 'La verdadera amistad no se compra con dinero', 'Il vero legame non si compra col denaro', 'Echte langjährige Freundschaft ist unbezahlbar', 'Echte vriendschap is met geen geld te koop'),
            t('Mot magnifique désignant le vécu commun entre amis, voisins ou époux.', 'A treasured word for shared life between friends, neighbors, or spouses.', 'Palabra preciosa para la amistad forjada con los años.', 'Parola splendida per il vissuto comune.', 'Wunderschönes Wort für gewachsene Verbundenheit.', 'Mooi woord voor jarenlange verbondenheid.')
          ),
          e(
            'u19_l3_e4',
            'T-sal7na',
            'تْصالَحْنا',
            t('Nous nous sommes réconciliés', 'We made up / reconciled', 'Nos reconciliamos', 'Abbiamo fatto pace', 'Wir haben uns versöhnt', 'We hebben het bijgelegd'),
            'Konna m-khasmin w l-youm t-sal7na',
            'كُنّا مْخاصْمِينْ وْ اليُومْ تْصالَحْنا',
            t('On était fâchés et aujourd’hui on s’est réconciliés', 'We were arguing and today we made up', 'Estábamos enfadados y hoy hicimos las paces', 'Avevamo litigato e oggi abbiamo fatto pace', 'Wir waren zerstritten und haben uns heute versöhnt', 'We hadden ruzie en vandaag hebben we het bijgelegd'),
            t('« M-khasmin » (fâchés l’un contre l’autre) ↔ « t-sal7na » (réconciliés).', '"M-khasmin" (on bad terms) ↔ "t-sal7na" (reconciled).', '"M-khasmin" (enfadados) ↔ "t-sal7na" (reconciliados).', '"M-khasmin" (arrabbiati) ↔ "t-sal7na" (rappacificati).', '„M-khasmin“ (zerstritten) ↔ „t-sal7na“ (versöhnt).', '"M-khasmin" (boos) ↔ "t-sal7na" (verzoend).')
          ),
          e(
            'u19_l3_e5',
            'Safi n-nsaw li fat',
            'صافِي نْنْساوْ لّي فاتْ',
            t('C’est bon, oublions le passé', 'Alright, let’s forget the past', 'Vale, olvidemos lo pasado', 'Dai, dimentichiamo il passato', 'Gut, vergessen wir, was war', 'Goed, laten we het verleden vergeten'),
            'Safi n-nsaw li fat w n-bdaw saf7a jdida',
            'صافِي نْنْساوْ لّي فاتْ وْ نْبْداوْ صَفْحَة جْدِيدة',
            t('Oublions le passé et ouvrons une nouvelle page', 'Let’s forget the past and start a new page', 'Olvidemos lo pasado y abramos página nueva', 'Dimentichiamo il passato e giriamo pagina', 'Vergessen wir das Vergangene und schlagen eine neue Seite auf', 'Laten we het verleden vergeten en opnieuw beginnen'),
            t('« Li fat mat » (ce qui est passé est mort) est aussi un dicton marocain très connu !', '"Li fat mat" (what is past is gone) is also a famous Moroccan saying!', '"Li fat mat" (lo pasado murió) es un dicho muy popular.', '"Li fat mat" (ciò che è passato è morto) è un noto detto.', '„Li fat mat“ (Vergangenes ist vorbei) ist ein beliebter Spruch.', '"Li fat mat" (voorbij is voorbij) is een bekend gezegde.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 20 (NIV. 281–300) : CORPS, SANTÉ PRÉCISE & URGENCES
  // ============================================================================
  {
    id: 'u20_health_emergencies',
    order: 20,
    minLevel: 281,
    maxLevel: 300,
    targetTier: 4,
    accent: 'majorelle',
    title: t(
      'Santé Précise & Urgences (Cap 300)',
      'Detailed Health & Emergencies (Lv. 300)',
      'Salud precisa y urgencias (Nv. 300)',
      'Salute precisa ed emergenze (Lv. 300)',
      'Gesundheit & Notfälle (Lv. 300)',
      'Gezondheid & noodgevallen (Niv. 300)'
    ),
    subtitle: t(
      'Décrire un symptôme au médecin, la pharmacie, allergies et secours',
      'Explain symptoms to a doctor, pharmacy, allergies & urgent care',
      'Explicar síntomas al médico, farmacia, alergias y urgencias',
      'Spiegare sintomi al medico, farmacia, allergie ed emergenze',
      'Symptome beim Arzt erklären, Apotheke, Allergien & Notfall',
      'Klachten uitleggen bij de dokter, apotheek, allergieën & spoed'
    ),
    lessons: [
      {
        id: 'u20_l1',
        levelNumber: 286,
        title: t('Symptômes Précis chez le Médecin', 'Exact Symptoms at the Doctor', 'Síntomas en el médico', 'Sintomi precisi dal medico', 'Symptome beim Arzt', 'Klachten bij de dokter'),
        subtitle: t('D-doukha, l-7assassiya, s-sakhfa, l-7ri9, t-tension', 'D-doukha, l-7assassiya, s-sakhfa, l-7ri9', 'D-doukha, l-7assassiya, s-sakhfa', 'D-doukha, l-7assassiya, s-sakhfa', 'D-doukha, l-7assassiya, s-sakhfa', 'D-doukha, l-7assassiya, s-sakhfa'),
        entries: [
          e(
            'u20_l1_e1',
            'D-doukha',
            'الدّوخة',
            t('Le vertige / L’étourdissement', 'Dizziness / Vertigo', 'Mareo / Vértigo', 'Capogiro / Vertigine', 'Schwindel', 'Duizeligheid'),
            'Kan-7ess b-d-doukha melli kan-noud',
            'كانْحَسّْ بالدّوخة مَلّي كانْنُوضْ',
            t('Je ressens des vertiges quand je me lève', 'I feel dizzy when I stand up', 'Siento mareos cuando me levanto', 'Sento le vertigini quando mi alzo', 'Mir wird schwindelig, wenn ich aufstehe', 'Ik word duizelig als ik opsta'),
            t('« Kan-7ess b-... » (je ressens...) est la formule clé pour décrire tout symptôme !', '"Kan-7ess b-..." (I feel...) is the key starter for describing any symptom!', '"Kan-7ess b-..." (siento...) sirve para describir cualquier síntoma.', '"Kan-7ess b-..." (sento...) apre ogni descrizione medica.', '„Kan-7ess b-...“ (ich spüre...) beschreibt jedes Symptom.', '"Kan-7ess b-..." (ik voel...) beschrijft elke klacht.'),
            {
              latin: 'Bach kat-7ess l-youm a sidi?',
              arabic: 'باشْ كاتْحَسّْ اليُومْ أ سِيدِي؟',
              tr: t('Que ressentez-vous aujourd’hui monsieur ?', 'What are you feeling today sir?', '¿Qué siente hoy señor?', 'Cosa sente oggi signore?', 'Was spüren Sie heute?', 'Wat voelt u vandaag meneer?'),
            }
          ),
          e(
            'u20_l1_e2',
            'L-7assassiya',
            'الحَسّاسِيّة',
            t('L’allergie', 'Allergy', 'La alergia', 'L’allergia', 'Die Allergie', 'De allergie'),
            '3endi l-7assassiya men l-kawkaw w l-ghobra',
            'عَنْدِي الحَسّاسِيّة مْن الكاوْكاوْ وْ الغُبْرَة',
            t('Je suis allergique aux cacahuètes et à la poussière', 'I am allergic to peanuts and dust', 'Tengo alergia a los cacahuetes y al polvo', 'Sono allergico alle arachidi e alla polvere', 'Ich bin allergisch gegen Erdnüsse und Staub', 'Ik ben allergisch voor pinda’s en stof'),
            t('Indispensable au restaurant ET à l’hôpital : « 3endi l-7assassiya men... ».', 'Crucial at restaurants AND hospitals: "3endi l-7assassiya men...".', 'Vital en restaurantes y hospitales.', 'Fondamentale al ristorante e in ospedale.', 'Wichtig im Restaurant und Krankenhaus.', 'Onmisbaar in restaurants én ziekenhuizen.')
          ),
          e(
            'u20_l1_e3',
            'S-sakhfa',
            'السّْخْفة',
            t('Le malaise / L’épuisement soudain', 'Faintness / Sudden exhaustion', 'Debilidad / Desmayo', 'Spossatezza / Mancamento', 'Schwächeanfall / Erschöpfung', 'Flauwte / Plotselinge moeheid'),
            'Chaddatni s-sakhfa b-sabab s-sahd',
            'شَدّاتْنِي السّْخْفة بْسَبَبْ الصّْهْدْ',
            t('J’ai eu un coup de faiblesse à cause de la grosse chaleur', 'I felt faint because of the intense heat', 'Me dio un bajón por el calor fuerte', 'Ho avuto un mancamento per il gran caldo', 'Die Hitze hat mir einen Schwächeanfall verursacht', 'Ik werd flauw door de hitte'),
            t('« S-sahd » = grosse chaleur sèche/étouffante (distinct de « s-skhana » = fièvre ou chaleur générale).', '"S-sahd" = scorching heat; "s-skhana" = fever or warmth.', '"S-sahd" = bochorno; "s-skhana" = fiebre.', '"S-sahd" = afa; "s-skhana" = febbre.', '„S-sahd“ = drückende Hitze; „s-skhana“ = Fieber.', '"S-sahd" = drukkende hitte; "s-skhana" = koorts.')
          ),
          e(
            'u20_l1_e4',
            'L-7ri9 f-l-me3da',
            'الحْرِيقْ فالمَعْدة',
            t('La douleur / brûlure à l’estomac', 'Stomach ache / pain', 'Dolor o ardor de estómago', 'Dolore allo stomaco', 'Magenschmerzen', 'Maagpijn'),
            '3endi l-7ri9 f-l-me3da men l-bare7',
            'عَنْدِي الحْرِيقْ فالمَعْدة مْن البارْحْ',
            t('J’ai mal à l’estomac depuis hier', 'I have had stomach pain since yesterday', 'Tengo dolor de estómago desde ayer', 'Ho mal di stomaco da ieri', 'Ich habe seit gestern Magenschmerzen', 'Ik heb sinds gisteren maagpijn'),
            t('« L-7ri9 » (litt. la brûlure) désigne toute douleur vive : 7ri9 d-dher (dos), 7ri9 d-darsa (dent).', '"L-7ri9" means sharp pain: back pain, toothache, stomach ache.', '"L-7ri9" designa un dolor agudo (espalda, muela, estómago).', '"L-7ri9" indica un dolore acuto (schiena, dente, stomaco).', '„L-7ri9“ bezeichnet stechende Schmerzen.', '"L-7ri9" staat voor felle pijn.')
          ),
          e(
            'u20_l1_e5',
            'T-tension / S-sokkar',
            'الطّونْسْيُونْ / السّْكّارْ',
            t('La tension artérielle / Le diabète', 'Blood pressure / Blood sugar', 'La tensión / El azúcar', 'La pressione / La glicemia', 'Blutdruck / Blutzucker', 'Bloeddruk / Bloedsuiker'),
            'T-tbib 3ber liya t-tension w l-7amdoulillah m9adda',
            'الطّْبِيبْ عْبَرْ لِيَا الطّونْسْيُونْ وْ الحَمْدُ للّه مْقادّة',
            t('Le médecin a pris ma tension et Dieu merci elle est équilibrée', 'The doctor checked my blood pressure and thankfully it is normal', 'El médico me tomó la tensión y está normal', 'Il medico mi ha misurato la pressione ed è regolare', 'Der Arzt maß meinen Blutdruck, er ist ausgeglichen', 'De dokter mat mijn bloeddruk en die is gelukkig goed'),
            t('« 3ber » = mesurer / peser ; « m9add / m9adda » = équilibré, bien réglé.', '"3ber" = measure; "m9adda" = balanced/normal.', '"3ber" = medir; "m9adda" = equilibrada.', '"3ber" = misurare; "m9adda" = regolare.', '„3ber“ = messen; „m9adda“ = ausgeglichen.', '"3ber" = meten; "m9adda" = in balans.')
          ),
        ],
      },
      {
        id: 'u20_l2',
        levelNumber: 293,
        title: t('Pharmacie & Analyses', 'Pharmacy & Lab Tests', 'Farmacia y análisis', 'Farmacia e analisi', 'Apotheke & Labor', 'Apotheek & onderzoek'),
        subtitle: t('L-wasfa, t-ta7alil, d-dwa, l-fanid, l-ibra', 'L-wasfa, t-ta7alil, d-dwa, l-fanid', 'L-wasfa, t-ta7alil, l-fanid', 'L-wasfa, t-ta7alil, l-fanid', 'L-wasfa, t-ta7alil, l-fanid', 'L-wasfa, t-ta7alil, l-fanid'),
        entries: [
          e(
            'u20_l2_e1',
            'L-wasfa / L-ordonnance',
            'الوَصْفة / الأُورْدُونُونْسْ',
            t('L’ordonnance médicale', 'Medical prescription', 'La receta médica', 'La ricetta medica', 'Das Rezept', 'Het recept'),
            'Ha hiyya l-wasfa li ktetb liya t-tbib',
            'ها هِيّ الوَصْفة لّي كْتَبْ لِيَا الطّْبِيبْ',
            t('Voici l’ordonnance que le médecin m’a prescrite', 'Here is the prescription the doctor wrote for me', 'Aquí está la receta que me escribió el médico', 'Ecco la ricetta che mi ha scritto il medico', 'Hier ist das Rezept vom Arzt', 'Hier is het recept dat de dokter schreef'),
            t('« L-wasfa » veut dire à la fois « ordonnance » à la pharmacie et « recette de cuisine » !', '"L-wasfa" means both medical prescription AND cooking recipe!', '"L-wasfa" significa receta médica y receta de cocina.', '"L-wasfa" significa sia ricetta medica che ricetta di cucina.', '„L-wasfa“ bedeutet Arztrezept UND Kochrezept!', '"L-wasfa" betekent zowel medisch recept als kookrecept!'),
            {
              latin: 'Wach 3endek l-wasfa d-t-tbib?',
              arabic: 'واشْ عَنْدْكْ الوَصْفة دْالطّْبِيبْ؟',
              tr: t('Avez-vous l’ordonnance du médecin ?', 'Do you have the doctor’s prescription?', '¿Tiene la receta médica?', 'Ha la ricetta del medico?', 'Haben Sie das Rezept vom Arzt?', 'Heeft u het recept van de dokter?'),
            }
          ),
          e(
            'u20_l2_e2',
            'L-fanid',
            'الفانِيدْ',
            t('Les comprimés / pilules', 'Pills / tablets', 'Las pastillas', 'Le compresse / pillole', 'Die Tabletten', 'De pillen / tabletten'),
            'Khod 7ebba d-l-fanid men ba3d l-makla',
            'خُودْ حَبّة دْالفانِيدْ مْن بَعْدْ الماكْلة',
            t('Prends un comprimé après le repas', 'Take one pill after eating', 'Toma una pastilla después de comer', 'Prendi una compressa dopo i pasti', 'Nimm eine Tablette nach dem Essen', 'Neem een tablet na de maaltijd'),
            t('« Fanid » = comprimé (mot 100% marocain !), « siro » = sirop, « pomada » = pommade.', '"Fanid" = tablet (classic Moroccan!), "siro" = syrup, "pomada" = ointment.', '"Fanid" = pastilla; "siro" = jarabe; "pomada" = pomada.', '"Fanid" = pillola; "siro" = sciroppo; "pomada" = pomata.', '„Fanid“ = Tablette; „siro“ = Sirup; „pomada“ = Salbe.', '"Fanid" = pil; "siro" = siroop; "pomada" = zalf.')
          ),
          e(
            'u20_l2_e3',
            'T-ta7alil',
            'التّحالِيلْ',
            t('Les analyses (sanguines / médicales)', 'Medical lab tests', 'Los análisis clínicos', 'Le analisi del sangue', 'Die Laboruntersuchungen', 'De bloedonderzoeken'),
            'Khassni n-dir t-ta7alil d-d-demm s-sba7 3la r-ri9',
            'خاصّْنِي نْدِيرْ التّحالِيلْ دْالدّمّ الصّْباحْ عْلى الرّيقْ',
            t('Je dois faire une prise de sang le matin à jeun', 'I need to do blood tests in the morning fasting', 'Debo hacerme análisis de sangre en ayunas', 'Devo fare le analisi del sangue a digiuno', 'Ich muss morgens nüchtern Blut abnehmen lassen', 'Ik moet ’s ochtends nuchter bloed laten prikken'),
            t('« 3la r-ri9 » = à jeun (litt. sur la salive, avant de manger). Expression 100% authentique !', '"3la r-ri9" = on an empty stomach (fasting). Super authentic!', '"3la r-ri9" = en ayunas.', '"3la r-ri9" = a digiuno.', '„3la r-ri9“ = auf nüchternen Magen.', '"3la r-ri9" = op een nuchtere maag.')
          ),
          e(
            'u20_l2_e4',
            'L-farmasiyan d-l-garda',
            'الفارْماسْيانْ دْالگارْدَة',
            t('La pharmacie de garde', '24-hour / on-duty pharmacy', 'La farmacia de guardia', 'La farmacia di turno', 'Die Notdienst-Apotheke', 'De nachtapotheek'),
            'Fin kayna l-farmasiyan d-l-garda had l-lila?',
            'فِينْ كايْنة الفارْماسْيانْ دْالگارْدَة هاد اللّيلة؟',
            t('Où se trouve la pharmacie de garde cette nuit ?', 'Where is the on-duty pharmacy tonight?', '¿Dónde está la farmacia de guardia esta noche?', 'Dov’è la farmacia di turno stanotte?', 'Wo ist heute Nacht die Notapotheke?', 'Waar is vanavond de dienstapotheek?'),
            t('Très utile en voyage au Maroc la nuit ou le dimanche !', 'Super handy when traveling in Morocco at night or on Sundays!', 'Muy útil viajando de noche o en domingo.', 'Utilissimo in viaggio di notte o la domenica.', 'Sehr hilfreich nachts oder sonntags auf Reisen.', 'Heel handig ’s nachts of op zondag op reis.')
          ),
          e(
            'u20_l2_e5',
            'L-bra / T-tel9i7',
            'البْرَة / التّلْقِيحْ',
            t('La piqûre / Le vaccin', 'Injection / Vaccine', 'La inyección / vacuna', 'L’iniezione / il vaccino', 'Die Spritze / Impfung', 'De prik / vaccinatie'),
            'Ma-t-khafch men l-bra, ma-kat-derrch',
            'ما تْخافْشْ مْن البْرَة، ما كاتْضَرّْشْ',
            t('N’aie pas peur de la piqûre, ça ne fait pas mal', 'Do not fear the shot, it does not hurt', 'No temas la inyección, no duele', 'Non temere la puntura, non fa male', 'Hab keine Angst vor der Spritze, es tut nicht weh', 'Wees niet bang voor de prik, het doet geen pijn'),
            t('« Bra » = aiguille (à coudre ou seringue) ; « ma-kat-derrch » = ça ne fait pas mal.', '"Bra" = needle/injection; "ma-kat-derrch" = it doesn’t hurt.', '"Bra" = aguja/inyección; "ma-kat-derrch" = no duele.', '"Bra" = ago/puntura; "ma-kat-derrch" = non fa male.', '„Bra“ = Nadel/Spritze; „ma-kat-derrch“ = tut nicht weh.', '"Bra" = naald/prik; "ma-kat-derrch" = doet geen pijn.')
          ),
        ],
      },
      {
        id: 'u20_l3',
        levelNumber: 300,
        title: t('Urgences & Premiers Secours (Cap 300)', 'Emergencies & First Aid (Lv. 300)', 'Urgencias y primeros auxilios', 'Emergenze e pronto soccorso', 'Notfälle & Erste Hilfe', 'Spoed & eerste hulp'),
        subtitle: t('L-musta3jalat, l-is3af, l-jra7, t-tbib l-mokhtass : Cap 300 !', 'L-musta3jalat, l-is3af, l-jra7: Level 300 milestone!', 'L-musta3jalat, l-is3af, l-jra7: ¡Nivel 300!', 'L-musta3jalat, l-is3af, l-jra7: Livello 300!', 'L-musta3jalat, l-is3af, l-jra7: Level 300!', 'L-musta3jalat, l-is3af, l-jra7: Niveau 300!'),
        entries: [
          e(
            'u20_l3_e1',
            'L-musta3jalat',
            'المُسْتَعْجَلاتْ',
            t('Les urgences (hôpital)', 'Emergency room (ER)', 'Urgencias (hospital)', 'Il pronto soccorso', 'Die Notaufnahme', 'De spoedeisende hulp'),
            'Ddina khouya l-l-musta3jalat b-zerba',
            'دّينا خُويا للْمُسْتَعْجَلاتْ بْزَرْبة',
            t('On a emmené mon frère aux urgences rapidement', 'We took my brother to the ER quickly', 'Llevamos a mi hermano a urgencias rápido', 'Abbiamo portato mio fratello al pronto soccorso', 'Wir brachten meinen Bruder schnell in die Notaufnahme', 'We brachten mijn broer snel naar de spoed'),
            t('« Ddina » (nous avons emmené) du verbe très utile « dda » (emmener/apporter).', '"Ddina" = we took (from "dda", to take someone/something along).', '"Ddina" = llevamos (del verbo "dda").', '"Ddina" = abbiamo portato (dal verbo "dda").', '„Ddina“ = wir brachten (von „dda“).', '"Ddina" = we brachten (van "dda").'),
            {
              latin: 'Wach kayna chi 7ala musta3jala?',
              arabic: 'واشْ كايْنة شِي حالة مُسْتَعْجَلة؟',
              tr: t('Y a-t-il une urgence ?', 'Is there an emergency?', '¿Hay alguna urgencia?', 'C’è un’emergenza?', 'Gibt es einen Notfall?', 'Is er een spoedgeval?'),
            }
          ),
          e(
            'u20_l3_e2',
            'L-is3af / L-amboulans',
            'الإسْعافْ / الأُنْبُولانْسْ',
            t('L’ambulance / Les secours', 'Ambulance / Rescue', 'La ambulancia / auxilio', 'L’ambulanza / soccorsi', 'Der Krankenwagen / Notruf', 'De ambulance / hulpdiensten'),
            '3eyytou l-l-is3af daba, had s-sayed ta7!',
            'عَيّطو للإسْعافْ دابا، هاد السّيّدْ طاحْ!',
            t('Appelez les secours tout de suite, cet homme est tombé !', 'Call the ambulance now, this man collapsed!', '¡Llamen a la ambulancia ya, este señor se cayó!', 'Chiamate l’ambulanza subito, quest’uomo è caduto!', 'Ruft sofort den Krankenwagen, der Mann ist gestürzt!', 'Bel meteen de ambulance, deze man is gevallen!'),
            t('Au Maroc : 15 pour les pompiers/ambulance (Protection Civile), 19 pour la police en ville, 177 gendarmerie !', 'Morocco emergency numbers: 15 (Ambulance/Fire), 19 (City Police), 177 (Gendarmerie).', 'Emergencias en Marruecos: 15 ambulancia, 19 policía, 177 gendarmería.', 'Numeri di emergenza in Marocco: 15 ambulanza, 19 polizia, 177 gendarmeria.', 'Notrufe Marokko: 15 Rettung, 19 Polizei, 177 Gendarmerie.', 'Noodnummers Marokko: 15 ambulance, 19 politie, 177 gendarmerie.')
          ),
          e(
            'u20_l3_e3',
            'T-jerre7 / T-hersat',
            'تْجَرّحْ / تْهَرّْسَتْ',
            t('Il s’est blessé / Elle s’est cassée', 'He got injured / It broke', 'Se hirió / Se rompió', 'Si è ferito / Si è rotta', 'Er verletzte sich / Es brach', 'Hij raakte gewond / Het brak'),
            'Ta7 f-l-match w t-hersat lih rejlou',
            'طاحْ فالماتْشْ وْ تْهَرّْسَتْ لِيهْ رَجْلو',
            t('Il est tombé pendant le match et s’est cassé la jambe', 'He fell during the match and broke his leg', 'Se cayó en el partido y se rompió la pierna', 'È caduto in partita e si è rotto la gamba', 'Er stürzte im Spiel und brach sich das Bein', 'Hij viel tijdens de wedstrijd en brak zijn been'),
            t('« Herres » (casser) → « therrsat » (s’est cassée). « Jerre7 » (blesser) → « tjerre7 » (se blesser).', '"Herres" (break) → "therrsat"; "jerre7" (wound) → "tjerre7".', '"Herres" → "therrsat"; "jerre7" → "tjerre7".', '"Herres" → "therrsat"; "jerre7" → "tjerre7".', '„Herres“ → „therrsat“; „jerre7“ → „tjerre7“.', '"Herres" → "therrsat"; "jerre7" → "tjerre7".')
          ),
          e(
            'u20_l3_e4',
            'T-tbib l-mokhtass',
            'الطّْبِيبْ المُخْتَصّ',
            t('Le médecin spécialiste', 'Medical specialist', 'El médico especialista', 'Il medico specialista', 'Der Facharzt', 'De medisch specialist'),
            'Khassni n-chouf t-tbib l-mokhtass f-l-3eynin',
            'خاصّْنِي نْشُوفْ الطّْبِيبْ المُخْتَصّ فالعَيْنِينْ',
            t('Je dois consulter un spécialiste des yeux', 'I need to see an eye specialist', 'Debo ver a un especialista de la vista', 'Devo vedere uno specialista degli occhi', 'Ich muss zum Augenarzt', 'Ik moet naar de oogarts'),
            t('T-tbib d-l-3eynin (ophtalmo), t-tbib d-s-snan (dentiste), t-tbib d-l-9elb (cardiologue).', 'Eye doctor (l-3eynin), dentist (s-snan), cardiologist (l-9elb).', 'Oculista (l-3eynin), dentista (s-snan), cardiólogo (l-9elb).', 'Oculista (l-3eynin), dentista (s-snan), cardiologo (l-9elb).', 'Augenarzt (l-3eynin), Zahnarzt (s-snan), Kardiologe (l-9elb).', 'Oogarts (l-3eynin), tandarts (s-snan), cardioloog (l-9elb).')
          ),
          e(
            'u20_l3_e5',
            'Lhamdoulillah dazet b-kheir',
            'الحَمْدُ للّه دازَتْ بْخِيرْ',
            t('Dieu merci, tout s’est bien passé', 'Thank goodness, it went safely', 'Gracias a Dios salió todo bien', 'Grazie a Dio è andato tutto bene', 'Gott sei Dank ging alles gut', 'Gelukkig is alles goed gegaan'),
            'L-3amaliya dazet b-kheir w daba rta7',
            'العَمَلِيّة دازَتْ بْخِيرْ وْ دابا رْتاحْ',
            t('L’opération s’est bien passée et maintenant il se repose', 'The surgery went well and now he is resting', 'La operación salió bien y ahora descansa', 'L’operazione è andata bene e ora riposa', 'Die Operation verlief gut und jetzt ruht er sich aus', 'De operatie verliep goed en nu rust hij uit'),
            t('Cap du Niveau 300 franchi ! Tu maîtrises désormais la grammaire et la vie concrète au Maroc.', 'Level 300 unlocked! You now master grammar and real-life Morocco.', '¡Nivel 300 superado! Ya dominas gramática y vida diaria.', 'Livello 300 raggiunto! Ora padroneggi grammatica e vita reale.', 'Level 300 erreicht! Du beherrschst Grammatik und Alltag.', 'Niveau 300 bereikt! Je beheerst grammatica en het dagelijks leven.')
          ),
        ],
      },
    ],
  },
];
