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
 * ACTE II — NIVEAUX 101 → 200 : LA MÉCANIQUE FINE DE LA DARIJA
 * Unités 11 à 15 : Négation, Temps verbaux, Pronoms attachés, Pluriels/Diminutifs, Connecteurs logiques.
 */
export const MASTERY_ACT_2_UNITS: CurriculumUnitSpec[] = [
  // ============================================================================
  // UNITÉ 11 (NIV. 101–120) : LA NÉGATION ET SES PIÈGES
  // ============================================================================
  {
    id: 'u11_negation',
    order: 11,
    minLevel: 101,
    maxLevel: 120,
    targetTier: 3,
    accent: 'emerald',
    title: t(
      'La Négation & ses pièges',
      'Negation & Its Subtleties',
      'La negación y sus matices',
      'La negazione e le sue sfumature',
      'Verneinung & Feinheiten',
      'Ontkenning & nuances'
    ),
    subtitle: t(
      'Ma...ch, machi, walou, ga3 et la double négation marocaine',
      'Ma...ch, machi, walou, ga3 and Moroccan double negation',
      'Ma...ch, machi, walou, ga3 y la doble negación marroquí',
      'Ma...ch, machi, walou, ga3 e la doppia negazione marocchina',
      'Ma...ch, machi, walou, ga3 und doppelte Verneinung',
      'Ma...ch, machi, walou, ga3 en dubbele ontkenning'
    ),
    lessons: [
      {
        id: 'u11_l1',
        levelNumber: 105,
        title: t('Ma...ch vs Machi', 'Ma...ch vs Machi', 'Ma...ch vs Machi', 'Ma...ch vs Machi', 'Ma...ch vs Machi', 'Ma...ch vs Machi'),
        subtitle: t('Verbe encadré ou nom/adjectif nié', 'Verb wrap vs noun/adjective negation', 'Verbo rodeado vs nombre negado', 'Verbo vs nome negato', 'Verb-Klammer vs Nomen', 'Werkwoord vs zelfstandig naamwoord'),
        entries: [
          e(
            'u11_l1_e1',
            'Ma-fhemtch',
            'ما فْهَمْتْشْ',
            t('Je n’ai pas compris', 'I did not understand', 'No entendí', 'Non ho capito', 'Ich habe nicht verstanden', 'Ik heb het niet begrepen'),
            'Sma7 liya, ma-fhemtch had l-kelma',
            'سْمَحْ لِيَا، ما فْهَمْتْشْ هاد الكَلْمة',
            t('Excuse-moi, je n’ai pas compris ce mot', 'Excuse me, I did not understand this word', 'Perdona, no entendí esta palabra', 'Scusa, non ho capito questa parola', 'Entschuldigung, ich habe dieses Wort nicht verstanden', 'Sorry, ik begreep dit woord niet'),
            t('Pour nier un verbe en darija, on l’encadre avec « ma- » devant et « -ch » à la fin.', 'To negate a verb in Darija, wrap it with "ma-" in front and "-ch" at the end.', 'Para negar un verbo en dariya, rodéalo con "ma-" delante y "-ch" al final.', 'Per negare un verbo in darija, racchiudilo tra "ma-" e "-ch".', 'Um ein Verb zu verneinen, umklammere es mit „ma-“ und „-ch“.', 'Om een werkwoord te ontkennen, zet je "ma-" ervoor en "-ch" erachter.'),
            {
              latin: 'Wach fhemti chno galt lik?',
              arabic: 'واشْ فْهَمْتِي شْنو گُلْتْ ليكْ؟',
              tr: t('Tu as compris ce que je t’ai dit ?', 'Did you understand what I told you?', '¿Entendiste lo que te dije?', 'Hai capito cosa ti ho detto?', 'Hast du verstanden, was ich dir gesagt habe?', 'Begreep je wat ik je zei?'),
            }
          ),
          e(
            'u11_l1_e2',
            'Machi b7al hakka',
            'ماشِي بْحالْ هاكّا',
            t('Pas comme ça', 'Not like this', 'No así', 'Non così', 'Nicht so', 'Niet zo'),
            'La, machi b7al hakka kat-tdar',
            'لا، ماشِي بْحالْ هاكّا كاتّْدارْ',
            t('Non, ce n’est pas comme ça que ça se fait', 'No, that is not how it is done', 'No, así no se hace', 'No, non si fa così', 'Nein, so macht man das nicht', 'Nee, zo doe je dat niet'),
            t('Devant un nom, un adjectif ou une préposition, on utilise toujours « machi » (jamais ma...ch).', 'Before nouns, adjectives, or prepositions, always use "machi".', 'Delante de nombres, adjetivos o preposiciones se usa siempre "machi".', 'Davanti a nomi, aggettivi o preposizioni si usa sempre "machi".', 'Vor Nomen, Adjektiven oder Präpositionen nutzt man immer „machi“.', 'Voor zelfstandige naamwoorden of bijvoeglijke naamwoorden gebruik je altijd "machi".')
          ),
          e(
            'u11_l1_e3',
            'Ma-kaynch',
            'ما كايْنْشْ',
            t('Il n’y a pas / absent', 'There is not / not here', 'No hay / no está', 'Non c’è', 'Es gibt nicht / nicht da', 'Er is geen / niet aanwezig'),
            'Ma-kaynch l-ma l-bared f-tellaja',
            'ما كايْنْشْ الما البَارْدْ فالتّلّاجة',
            t('Il n’y a pas d’eau fraîche dans le frigo', 'There is no cold water in the fridge', 'No hay agua fría en la nevera', 'Non c’è acqua fredda in frigo', 'Im Kühlschrank ist kein kaltes Wasser', 'Er is geen koud water in de koelkast'),
            t('« Kayn » (il y a) devient « ma-kaynch » au masculin et « ma-kaynach » au féminin.', '"Kayn" becomes "ma-kaynch" (m) and "ma-kaynach" (f).', '"Kayn" pasa a "ma-kaynch" (m) y "ma-kaynach" (f).', '"Kayn" diventa "ma-kaynch" (m) e "ma-kaynach" (f).', '„Kayn“ wird zu „ma-kaynch“ (m) und „ma-kaynach“ (f).', '"Kayn" wordt "ma-kaynch" (m) en "ma-kaynach" (v).')
          ),
          e(
            'u11_l1_e4',
            'Ma-3endich',
            'ما عَنْدِيشْ',
            t('Je n’ai pas', 'I do not have', 'No tengo', 'Non ho', 'Ich habe nicht', 'Ik heb niet'),
            'Sma7 liya, ma-3endich s-serf daba',
            'سْمَحْ لِيَا، ما عَنْدِيشْ الصّْرْفْ دابا',
            t('Désolé, je n’ai pas de monnaie maintenant', 'Sorry, I have no change right now', 'Perdona, no tengo cambio ahora', 'Scusa, non ho spiccioli adesso', 'Sorry, ich habe gerade kein Kleingeld', 'Sorry, ik heb nu geen wisselgeld'),
            t('« 3endi » (j’ai) s’encadre exactement comme un verbe : ma-3endich, ma-3endekch, ma-3endouch.', '"3endi" negates just like a verb: ma-3endich, ma-3endekch, ma-3endouch.', '"3endi" se niega como un verbo: ma-3endich, ma-3endekch.', '"3endi" si nega come un verbo: ma-3endich, ma-3endekch.', '„3endi“ wird wie ein Verb verneint: ma-3endich, ma-3endekch.', '"3endi" wordt als een werkwoord ontkend: ma-3endich.')
          ),
          e(
            'u11_l1_e5',
            'Machi mochkil',
            'ماشِي مُشْكيلْ',
            t('Pas de problème', 'No problem', 'No hay problema', 'Nessun problema', 'Kein Problem', 'Geen probleem'),
            'Haniya a khouya, machi mochkil',
            'هانْيا أ خُويا، ماشِي مُشْكيلْ',
            t('Tranquille mon frère, pas de problème', 'All good brother, no problem', 'Tranquilo hermano, no hay problema', 'Tranquillo fratello, nessun problema', 'Alles gut Bruder, kein Problem', 'Geen punt broer, geen probleem'),
            t('« Haniya » + « machi mochkil » est le duo le plus rassurant du quotidien marocain.', '"Haniya" + "machi mochkil" is the most reassuring everyday combo.', '"Haniya" + "machi mochkil" es el dúo más tranquilo de Marruecos.', '"Haniya" + "machi mochkil" è la coppia più rassicurante in Marocco.', '„Haniya“ + „machi mochkil“ beruhigt sofort jede Situation.', '"Haniya" + "machi mochkil" stelt meteen gerust.')
          ),
        ],
      },
      {
        id: 'u11_l2',
        levelNumber: 112,
        title: t('Walou, Ga3 & 3emmer', 'Walou, Ga3 & 3emmer', 'Walou, Ga3 y 3emmer', 'Walou, Ga3 e 3emmer', 'Walou, Ga3 & 3emmer', 'Walou, Ga3 & 3emmer'),
        subtitle: t('Quand le « -ch » disparaît !', 'When the "-ch" disappears!', '¡Cuando desaparece el "-ch"!', 'Quando il "-ch" scompare!', 'Wenn das „-ch“ wegfällt!', 'Wanneer "-ch" verdwijnt!'),
        entries: [
          e(
            'u11_l2_e1',
            'Ma-cheft walou',
            'ما شْفْتْ والُو',
            t('Je n’ai rien vu', 'I saw nothing', 'No vi nada', 'Non ho visto niente', 'Ich habe nichts gesehen', 'Ik heb niets gezien'),
            'Dkhalt l-bit w ma-cheft walou',
            'دْخَلْتْ للْبِيتْ وْ ما شْفْتْ والُو',
            t('Je suis entré dans la pièce et je n’ai rien vu', 'I entered the room and saw nothing', 'Entré en la habitación y no vi nada', 'Sono entrato in stanza e non ho visto nulla', 'Ich betrat das Zimmer und sah nichts', 'Ik kwam de kamer binnen en zag niets'),
            t('Règle d’or : avec « walou » (rien) ou « 7etta wa7ed » (personne), on supprime le « -ch » !', 'Golden rule: with "walou" (nothing) or "7etta wa7ed" (nobody), drop the "-ch"!', 'Regla de oro: con "walou" (nada) se quita el "-ch".', 'Regola d’oro: con "walou" (niente) si toglie il "-ch".', 'Goldene Regel: mit „walou“ (nichts) fällt das „-ch“ weg!', 'Gouden regel: bij "walou" (niets) valt "-ch" weg!'),
            {
              latin: 'Chno lgiti f-d-dar?',
              arabic: 'شْنو لْگِيتِي فالدّارْ؟',
              tr: t('Qu’est-ce que tu as trouvé à la maison ?', 'What did you find at home?', '¿Qué encontraste en casa?', 'Cosa hai trovato a casa?', 'Was hast du zu Hause gefunden?', 'Wat vond je thuis?'),
            }
          ),
          e(
            'u11_l2_e2',
            'Ma-fhemtch ga3',
            'ما فْهَمْتْشْ گاعْ',
            t('Je n’ai pas du tout compris', 'I did not understand at all', 'No entendí nada en absoluto', 'Non ho capito proprio niente', 'Ich habe überhaupt nichts verstanden', 'Ik heb er helemaal niets van begrepen'),
            'Had l-film s3ib, ma-fhemtch ga3',
            'هاد الفِيلْمْ صْعِيبْ، ما فْهَمْتْشْ گاعْ',
            t('Ce film est dur, je n’ai rien compris du tout', 'This film is hard, I did not understand at all', 'Esta película es difícil, no entendí nada', 'Questo film è difficile, non ho capito nulla', 'Dieser Film ist schwer, ich verstand gar nichts', 'Deze film is moeilijk, ik begreep er niets van'),
            t('« Ga3 » avec un G dur marocain (گاعْ) signifie « du tout » dans une phrase négative.', '"Ga3" with a hard Moroccan G means "at all" in a negative sentence.', '"Ga3" con G fuerte marroquí significa "en absoluto".', '"Ga3" con G dura significa "affatto" in frasi negative.', '„Ga3“ mit hartem G bedeutet „überhaupt nicht“.', '"Ga3" met harde G betekent "helemaal niet".')
          ),
          e(
            'u11_l2_e3',
            '3emmerni ma-mchit',
            'عَمّْرْنِي ما مْشِيتْ',
            t('Je ne suis jamais allé', 'I have never been', 'Nunca he ido', 'Non sono mai andato', 'Ich war noch nie dort', 'Ik ben er nog nooit geweest'),
            '3emmerni ma-mchit l-Dakhla',
            'عَمّْرْنِي ما مْشِيتْ للدّاخْلة',
            t('Je ne suis jamais allé à Dakhla', 'I have never been to Dakhla', 'Nunca he ido a Dajla', 'Non sono mai stato a Dakhla', 'Ich war noch nie in Dakhla', 'Ik ben nog nooit in Dakhla geweest'),
            t('« 3emmer » se conjugue avec le pronom (3emmerni, 3emmrek, 3emmrou) suivi de « ma- » SANS « -ch » !', '"3emmer" takes a pronoun suffix + "ma-" WITHOUT "-ch"!', '"3emmer" lleva pronombre + "ma-" SIN "-ch".', '"3emmer" prende il pronome + "ma-" SENZA "-ch".', '„3emmer“ + Pronomen + „ma-“ OHNE „-ch“!', '"3emmer" + voornaamwoord + "ma-" ZONDER "-ch"!')
          ),
          e(
            'u11_l2_e4',
            'Ma-ja 7etta wa7ed',
            'ما جا حْتّى واحْدْ',
            t('Personne n’est venu', 'Nobody came', 'No vino nadie', 'Non è venuto nessuno', 'Niemand ist gekommen', 'Niemand is gekomen'),
            'Tsennit sa3a w ma-ja 7etta wa7ed',
            'تْسَنّيتْ ساعَة وْ ما جا حْتّى واحْدْ',
            t('J’ai attendu une heure et personne n’est venu', 'I waited an hour and nobody came', 'Esperé una hora y no vino nadie', 'Ho aspettato un’ora e non è venuto nessuno', 'Ich wartete eine Stunde und niemand kam', 'Ik wachtte een uur en niemand kwam'),
            t('« 7etta wa7ed » (pas un seul) remplace le « -ch » final pour exprimer « personne ».', '"7etta wa7ed" replaces "-ch" to express "nobody".', '"7etta wa7ed" sustituye a "-ch" para decir "nadie".', '"7etta wa7ed" sostituisce "-ch" per dire "nessuno".', '„7etta wa7ed“ ersetzt „-ch“ für „niemand“.', '"7etta wa7ed" vervangt "-ch" voor "niemand".')
          ),
          e(
            'u11_l2_e5',
            'La hada la hadak',
            'لا هادا لا هاداكْ',
            t('Ni celui-ci ni celui-là', 'Neither this one nor that one', 'Ni este ni aquel', 'Né questo né quello', 'Weder dies noch das', 'Noch deze noch die'),
            'Ma-bghit la atay la 9ahwa',
            'ما بْغِيتْ لا أتايْ لا قَهْوَة',
            t('Je ne veux ni thé ni café', 'I want neither tea nor coffee', 'No quiero ni té ni café', 'Non voglio né tè né caffè', 'Ich möchte weder Tee noch Kaffee', 'Ik wil noch thee noch koffie'),
            t('Dans « ma-bghit la X la Y », le « -ch » saute aussi grâce au « la... la ».', 'In "ma-bghit la X la Y", "-ch" is also dropped.', 'En "ma-bghit la X la Y", tampoco se pone "-ch".', 'In "ma-bghit la X la Y", il "-ch" cade.', 'Bei „ma-bghit la X la Y“ entfällt „-ch“ ebenfalls.', 'Bij "ma-bghit la X la Y" valt "-ch" ook weg.')
          ),
        ],
      },
      {
        id: 'u11_l3',
        levelNumber: 120,
        title: t('Plus jamais, pas encore', 'No Longer, Not Yet', 'Ya no, todavía no', 'Non più, non ancora', 'Nicht mehr, noch nicht', 'Niet meer, nog niet'),
        subtitle: t('Ma-b9ach, ba9i ma et nuances d’état', 'Ma-b9ach, ba9i ma and state nuances', 'Ma-b9ach, ba9i ma y matices', 'Ma-b9ach, ba9i ma e sfumature', 'Ma-b9ach, ba9i ma und Zustände', 'Ma-b9ach, ba9i ma en nuances'),
        entries: [
          e(
            'u11_l3_e1',
            'Ma-b9ach',
            'ما بْقاشْ',
            t('Il n’y en a plus / ne... plus', 'No longer / no more left', 'Ya no queda / ya no', 'Non c’è più / non più', 'Nicht mehr / alle', 'Niet meer / op'),
            'Ma-b9ach l-khobz f-l-ferran',
            'ما بْقاشْ الخُبْزْ فالفَرّانْ',
            t('Il n’y a plus de pain à la boulangerie', 'There is no bread left at the bakery', 'Ya no queda pan en la panadería', 'Non c’è più pane al forno', 'Es gibt kein Brot mehr beim Bäcker', 'Er is geen brood meer bij de bakker'),
            t('« B9a » (rester) mis à la négation (« ma-b9ach ») traduit parfaitement « ne... plus » !', 'Negating "b9a" (to remain) gives "no longer / no more left"!', 'Negar "b9a" (quedar) expresa perfectamente "ya no".', 'Negare "b9a" (restare) esprime "non più".', 'Verneintes „b9a“ bedeutet „nicht mehr“.', 'Ontkend "b9a" betekent "niet meer".'),
            {
              latin: 'Wach ba9i chi khobz skhoun?',
              arabic: 'واشْ باقِي شِي خُبْزْ سْخُونْ؟',
              tr: t('Il reste encore du pain chaud ?', 'Is there still warm bread left?', '¿Queda pan caliente?', 'C’è ancora pane caldo?', 'Gibt es noch warmes Brot?', 'Is er nog warm brood?'),
            }
          ),
          e(
            'u11_l3_e2',
            'Ba9i ma-wseltch',
            'باقِي ما وْصَلْتْشْ',
            t('Je ne suis pas encore arrivé', 'I have not arrived yet', 'Todavía no he llegado', 'Non sono ancora arrivato', 'Ich bin noch nicht angekommen', 'Ik ben nog niet aangekomen'),
            'Sber chwiya, ba9i ma-wseltch',
            'صْبَرْ شْوِيّا، باقِي ما وْصَلْتْشْ',
            t('Patiente un peu, je ne suis pas encore arrivé', 'Wait a bit, I have not arrived yet', 'Espera un poco, aún no llego', 'Aspetta un po’, non sono ancora arrivato', 'Warte kurz, ich bin noch nicht da', 'Wacht even, ik ben er nog niet'),
            t('« Ba9i ma-...ch » (m.) / « Ba9a ma-...ch » (f.) = « pas encore ».', '"Ba9i ma-...ch" (m) / "Ba9a ma-...ch" (f) = "not yet".', '"Ba9i ma-...ch" = "todavía no".', '"Ba9i ma-...ch" = "non ancora".', '„Ba9i ma-...ch“ = „noch nicht“.', '"Ba9i ma-...ch" = "nog niet".')
          ),
          e(
            'u11_l3_e3',
            'Ma-kayn 7etta bass',
            'ما كايْنْ حْتّى باسْ',
            t('Il n’y a absolument aucun mal / Pas le moindre souci', 'No harm at all / Zero worry', 'No hay ningún problema en absoluto', 'Non c’è proprio nessun problema', 'Gar kein Problem / Überhaupt kein Schaden', 'Helemaal geen probleem'),
            'Ila nssiti, ma-kayn 7etta bass',
            'إلا نْسِيتِي، ما كايْنْ حْتّى باسْ',
            t('Si tu as oublié, il n’y a absolument aucun mal', 'If you forgot, there is zero harm done', 'Si lo olvidaste, no pasa absolutamente nada', 'Se l’hai dimenticato, nessun problema', 'Wenn du es vergessen hast, überhaupt kein Problem', 'Als je het vergat, geeft dat helemaal niets'),
            t('Avec « 7etta » (pas même un), le « -ch » de « ma-kaynch » disparaît !', 'With "7etta" (not even one), "-ch" drops from "ma-kaynch"!', 'Con "7etta", desaparece el "-ch" de "ma-kaynch".', 'Con "7etta", il "-ch" di "ma-kaynch" cade.', 'Mit „7etta“ fällt das „-ch“ von „ma-kaynch“ weg!', 'Met "7etta" valt "-ch" van "ma-kaynch" weg!')
          ),
          e(
            'u11_l3_e4',
            'Ma-3endi ma ndir',
            'ما عَنْدِي ما نْدِيرْ',
            t('Je n’y peux rien / rien à faire', 'There is nothing I can do', 'No puedo hacer nada', 'Non ci posso fare niente', 'Da kann ich nichts machen', 'Ik kan er niets aan doen'),
            'Ch-ta kat-ti7, ma-3endi ma ndir',
            'الشّْتا كاتّْطِيحْ، ما عَنْدِي ما نْدِيرْ',
            t('Il pleut, je n’y peux rien', 'It is raining, there is nothing I can do', 'Está lloviendo, no puedo hacer nada', 'Piove, non ci posso fare niente', 'Es regnet, da kann ich nichts machen', 'Het regent, ik kan er niets aan doen'),
            t('Littéralement « je n’ai pas quoi faire » — très utilisé pour accepter une situation.', 'Literally "I have nothing to do about it" — expresses calm acceptance.', 'Literalmente "no tengo qué hacer" — expresa resignación.', 'Letteralmente "non ho cosa fare" — esprime rassegnazione.', 'Wörtlich „ich habe nichts zu tun“ — drückt Gelassenheit aus.', 'Letterlijk "ik heb niets te doen" — drukt berusting uit.')
          ),
          e(
            'u11_l3_e5',
            'Ma-b9itch kan-mchi',
            'ما بْقِيتْشْ كانْمْشِي',
            t('Je n’y vais plus', 'I do not go anymore', 'Ya no voy', 'Non ci vado più', 'Ich gehe nicht mehr hin', 'Ik ga er niet meer heen'),
            'Ma-b9itch kan-mchi l-dak l-9ahwa',
            'ما بْقِيتْشْ كانْمْشِي لْداكْ القَهْوَة',
            t('Je ne vais plus dans ce café', 'I do not go to that café anymore', 'Ya no voy a esa cafetería', 'Non vado più in quel bar', 'Ich gehe nicht mehr in dieses Café', 'Ik ga niet meer naar dat café'),
            t('« Ma-b9itch » + présent en « ka- » traduit une habitude abandonnée.', '"Ma-b9itch" + ka- verb expresses a habit you stopped.', '"Ma-b9itch" + verbo con ka- indica un hábito abandonado.', '"Ma-b9itch" + verbo con ka- indica un’abitudine smessa.', '„Ma-b9itch“ + ka-Verb drückt eine aufgegebene Gewohnheit aus.', '"Ma-b9itch" + ka-werkwoord drukt een gestopte gewoonte uit.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 12 (NIV. 121–140) : LES TEMPS VERBAUX DE A À Z
  // ============================================================================
  {
    id: 'u12_verb_tenses',
    order: 12,
    minLevel: 121,
    maxLevel: 140,
    targetTier: 3,
    accent: 'majorelle',
    title: t(
      'Les Temps Verbaux de A à Z',
      'Verb Tenses from A to Z',
      'Los tiempos verbales de la A a la Z',
      'I tempi verbali dalla A alla Z',
      'Zeitformen von A bis Z',
      'Werkwoordstijden van A tot Z'
    ),
    subtitle: t(
      'Présent ka-, futur ghadi, imparfait kount kan-, yallah et participes',
      'Present ka-, future ghadi, past habitual kount kan-, yallah & participles',
      'Presente ka-, futuro ghadi, imperfecto kount kan-, yallah y participios',
      'Presente ka-, futuro ghadi, imperfetto kount kan-, yallah e participi',
      'Präsens ka-, Futur ghadi, Imperfekt kount kan-, yallah & Partizipien',
      'Tegenwoordige tijd ka-, toekomst ghadi, kount kan-, yallah & deelwoorden'
    ),
    lessons: [
      {
        id: 'u12_l1',
        levelNumber: 126,
        title: t('Présent ka- & Futur ghadi', 'Present ka- & Future ghadi', 'Presente ka- y Futuro ghadi', 'Presente ka- e Futuro ghadi', 'Präsens ka- & Futur ghadi', 'Ka- & Toekomst ghadi'),
        subtitle: t('Distinguer l’habitude, le projet et le subjonctif', 'Habit, future plan, and bare subjunctive', 'Hábito, futuro y subjuntivo', 'Abitudine, futuro e congiuntivo', 'Gewohnheit, Zukunft & Konjunktiv', 'Gewoonte, toekomst & aanvoegende wijs'),
        entries: [
          e(
            'u12_l1_e1',
            'Kan-khdem koul nhar',
            'كانْخْدَمْ كُلّ نْهارْ',
            t('Je travaille tous les jours', 'I work every day', 'Trabajo todos los días', 'Lavoro tutti i giorni', 'Ich arbeite jeden Tag', 'Ik werk elke dag'),
            'Kan-khdem men t-tmenya 7etta l-khamsa',
            'كانْخْدَمْ مْن التّْمَنْيا حْتّى للْخَمْسة',
            t('Je travaille de huit heures à cinq heures', 'I work from eight to five', 'Trabajo de ocho a cinco', 'Lavoro dalle otto alle cinque', 'Ich arbeite von acht bis fünf', 'Ik werk van acht tot vijf'),
            t('Le préfixe « ka- » (ou « ta- » dans certaines régions) marque l’action habituelle ou en cours.', 'Prefix "ka-" (or "ta-") marks habitual or ongoing actions.', 'El prefijo "ka-" indica acción habitual o en curso.', 'Il prefisso "ka-" indica azione abituale o in corso.', 'Das Präfix „ka-“ markiert Gewohnheit oder laufende Handlung.', 'Voorvoegsel "ka-" geeft een gewoonte of bezigheid aan.'),
            {
              latin: 'Wach kat-khdem f-weekend?',
              arabic: 'واشْ كاتْخْدَمْ فالويكاندْ؟',
              tr: t('Tu travailles le week-end ?', 'Do you work on weekends?', '¿Trabajas el fin de semana?', 'Lavori nel fine settimana?', 'Arbeitest du am Wochenende?', 'Werk je in het weekend?'),
            }
          ),
          e(
            'u12_l1_e2',
            'Ghadi nsafer ghedda',
            'غادِي نْسافْرْ غَدّا',
            t('Je vais voyager demain', 'I am going to travel tomorrow', 'Voy a viajar mañana', 'Viaggerò domani', 'Ich werde morgen reisen', 'Ik ga morgen reizen'),
            'Ghadi nsafer l-Fes b-t-tran',
            'غادِي نْسافْرْ لفاسْ بالطّْرانْ',
            t('Je vais voyager à Fès en train', 'I am going to travel to Fez by train', 'Voy a viajar a Fez en tren', 'Andrò a Fes in treno', 'Ich werde mit dem Zug nach Fès fahren', 'Ik ga met de trein naar Fez reizen'),
            t('« Ghadi » (m.) / « Ghada » (f.) / « Ghadin » (pl.) + verbe SANS « ka- » forme le futur proche.', '"Ghadi" (m) / "Ghada" (f) / "Ghadin" (pl) + bare verb forms the future.', '"Ghadi" + verbo SIN "ka-" forma el futuro cercano.', '"Ghadi" + verbo SENZA "ka-" forma il futuro.', '„Ghadi“ + Verb OHNE „ka-“ bildet das Futur.', '"Ghadi" + werkwoord ZONDER "ka-" vormt de toekomst.')
          ),
          e(
            'u12_l1_e3',
            'Bghit net3ellem',
            'بْغِيتْ نْتْعَلّمْ',
            t('Je veux apprendre', 'I want to learn', 'Quiero aprender', 'Voglio imparare', 'Ich möchte lernen', 'Ik wil leren'),
            'Bghit net3ellem darija mezyan',
            'بْغِيتْ نْتْعَلّمْ الدّارِجة مَزْيانْ',
            t('Je veux bien apprendre la darija', 'I want to learn Darija well', 'Quiero aprender bien el dariya', 'Voglio imparare bene la darija', 'Ich möchte gut Darija lernen', 'Ik wil goed Darija leren'),
            t('Après « bghit » (je veux), « khassni » (je dois) ou « n9der » (je peux), on retire toujours « ka- » !', 'After "bghit", "khassni", or "n9der", always drop "ka-"!', 'Después de "bghit", "khassni" o "n9der", se quita "ka-".', 'Dopo "bghit", "khassni" o "n9der", si toglie "ka-".', 'Nach „bghit“, „khassni“ oder „n9der“ fällt „ka-“ weg!', 'Na "bghit", "khassni" of "n9der" valt "ka-" weg!')
          ),
          e(
            'u12_l1_e4',
            'Khassni nemchi',
            'خاصّْنِي نْمْشِي',
            t('Je dois partir', 'I have to leave', 'Tengo que irme', 'Devo andare', 'Ich muss gehen', 'Ik moet gaan'),
            'L-wa9t mcha, khassni nemchi daba',
            'الوَقْتْ مْشا، خاصّْنِي نْمْشِي دابا',
            t('Le temps a filé, je dois partir maintenant', 'Time flew, I have to leave now', 'Se pasó el tiempo, debo irme ya', 'Il tempo è volato, devo andare ora', 'Die Zeit verflog, ich muss jetzt los', 'De tijd vloog, ik moet nu weg'),
            t('« Khass » + pronom (khassni, khassek, khassou, khassha, khassna) = « il faut que... ».', '"Khass" + pronoun = "I/you/he/she/we must".', '"Khass" + pronombre = "tener que".', '"Khass" + pronome = "dovere".', '„Khass“ + Pronomen = „müssen“.', '"Khass" + voornaamwoord = "moeten".')
          ),
          e(
            'u12_l1_e5',
            'Ha ana jay',
            'ها أنا جايْ',
            t('Me voilà, j’arrive !', 'Here I come!', '¡Ya voy!', 'Eccomi, arrivo!', 'Ich komme schon!', 'Ik kom eraan!'),
            'Ghir d9i9a, ha ana jay!',
            'غِيرْ دْقِيقة، ها أنا جايْ!',
            t('Juste une minute, j’arrive !', 'Just a minute, I am on my way!', '¡Solo un minuto, ya voy!', 'Solo un minuto, arrivo!', 'Nur eine Minute, ich komme!', 'Even een minuutje, ik kom eraan!'),
            t('« Ha ana » (me voici) + participe « jay » (m.) / « jaya » (f.) indique une action immédiate.', '"Ha ana" + "jay/jaya" signals you are literally on the way right now.', '"Ha ana" + "jay/jaya" indica que ya estás yendo.', '"Ha ana" + "jay/jaya" indica che stai arrivando proprio ora.', '„Ha ana“ + „jay/jaya“ heißt „bin schon auf dem Weg“.', '"Ha ana" + "jay/jaya" betekent "ik ben al onderweg".')
          ),
        ],
      },
      {
        id: 'u12_l2',
        levelNumber: 133,
        title: t('Imparfait & Passé récent', 'Past Habitual & Just Did', 'Imperfecto y pasado reciente', 'Imperfetto e passato recente', 'Imperfekt & Gerade eben', 'Verleden tijd & Net gedaan'),
        subtitle: t('Kount kan- (je faisais) et yallah (je viens de)', 'Kount kan- (used to) & yallah (just did)', 'Kount kan- (hacía) y yallah (acabo de)', 'Kount kan- (facevo) e yallah (appena)', 'Kount kan- (machte) & yallah (gerade)', 'Kount kan- (deed) & yallah (net)'),
        entries: [
          e(
            'u12_l2_e1',
            'Kount kan-l3eb',
            'كُنْتْ كانْلْعَبْ',
            t('Je jouais (avant / en train de)', 'I used to play / was playing', 'Jugaba / estaba jugando', 'Giocavo / stavo giocando', 'Ich spielte / war am Spielen', 'Ik speelde vroeger / was aan het spelen'),
            'Melli kount sghir, kount kan-l3eb l-kora',
            'مَلّي كُنْتْ صْغِيرْ، كُنْتْ كانْلْعَبْ الكُورَة',
            t('Quand j’étais petit, je jouais au foot', 'When I was little, I used to play football', 'Cuando era pequeño, jugaba al fútbol', 'Quando ero piccolo, giocavo a calcio', 'Als ich klein war, spielte ich Fußball', 'Toen ik klein was, voetbalde ik'),
            t('« Kount » (j’étais) + verbe en « kan- » forme l’imparfait (habitude passée ou action en cours dans le passé).', '"Kount" + ka-verb forms the imperfect (used to / was doing).', '"Kount" + verbo en ka- forma el imperfecto.', '"Kount" + verbo in ka- forma l’imperfetto.', '„Kount“ + ka-Verb bildet das Imperfekt.', '"Kount" + ka-werkwoord vormt de onvoltooid verleden tijd.'),
            {
              latin: 'Chno kounti kat-dir melli 3eyyet lik?',
              arabic: 'شْنو كُنْتِي كاتْدِيرْ مَلّي عَيّطْتْ ليكْ؟',
              tr: t('Qu’est-ce que tu faisais quand je t’ai appelé ?', 'What were you doing when I called you?', '¿Qué hacías cuando te llamé?', 'Cosa stavi facendo quando ti ho chiamato?', 'Was hast du gemacht, als ich anrief?', 'Wat deed je toen ik je belde?'),
            }
          ),
          e(
            'u12_l2_e2',
            'Kount ghadi nssa',
            'كُنْتْ غادِي نْنْسى',
            t('J’allais oublier', 'I was about to forget', 'Iba a olvidar', 'Stavo per dimenticare', 'Ich hätte fast vergessen', 'Ik zou bijna vergeten'),
            'Lhamdoulillah fekkertini, kount ghadi nssa',
            'الحَمْدُ للّه فَكّْرْتِينِي، كُنْتْ غادِي نْنْسى',
            t('Heureusement que tu m’as rappelé, j’allais oublier', 'Glad you reminded me, I was about to forget', 'Menos mal que me recordaste, iba a olvidar', 'Meno male che me l’hai ricordato, stavo per dimenticare', 'Gut, dass du mich erinnert hast, ich hätte es fast vergessen', 'Gelukkig herinnerde je me, ik was het bijna vergeten'),
            t('« Kount ghadi » + verbe = « j’allais faire / j’ai failli faire » — hyper naturel !', '"Kount ghadi" + verb = "I was going to / almost did" — super idiomatic!', '"Kount ghadi" + verbo = "iba a / casi".', '"Kount ghadi" + verbo = "stavo per".', '„Kount ghadi“ + Verb = „wollte gerade / hätte fast“.', '"Kount ghadi" + werkwoord = "stond op het punt".')
          ),
          e(
            'u12_l2_e3',
            'Yallah wselt',
            'يَالله وْصَلْتْ',
            t('Je viens tout juste d’arriver', 'I just arrived', 'Acabo de llegar', 'Sono appena arrivato', 'Ich bin gerade angekommen', 'Ik ben net aangekomen'),
            'Yallah wselt l-dar daba chwiya',
            'يَالله وْصَلْتْ للدّارْ دابا شْوِيّا',
            t('Je viens juste d’arriver à la maison', 'I just got home a moment ago', 'Acabo de llegar a casa ahora mismo', 'Sono appena arrivato a casa', 'Ich bin gerade erst nach Hause gekommen', 'Ik ben net thuisgekomen'),
            t('« Yallah » devant un verbe au passé signifie « venir tout juste de » (et devant l’impératif : « allez ! »).', '"Yallah" + past verb = "just did" (whereas alone it means "let’s go!").', '"Yallah" + pasado = "acabar de".', '"Yallah" + passato = "appena".', '„Yallah“ + Vergangenheit = „gerade eben“.', '"Yallah" + verleden tijd = "net gedaan".')
          ),
          e(
            'u12_l2_e4',
            'Aji choufi',
            'أجِي شُوفِي',
            t('Viens voir (à une femme)', 'Come see (to a woman)', 'Ven a ver (a una mujer)', 'Vieni a vedere (a una donna)', 'Komm schauen (zu einer Frau)', 'Kom kijken (tegen een vrouw)'),
            'Aji choufi had z-zerbiya ch7al zwina',
            'أجِي شُوفِي هاد الزّْرْبِية شْحالْ زْوِينة',
            t('Viens voir comme ce tapis est magnifique', 'Come see how gorgeous this rug is', 'Ven a ver qué bonita es esta alfombra', 'Vieni a vedere com’è bello questo tappeto', 'Komm schauen, wie schön dieser Teppich ist', 'Kom kijken hoe mooi dit tapijt is'),
            t('À l’impératif : « chouf » (m.), « choufi » (f.), « choufou » (pl.) — on ajoute -i pour une femme et -ou au pluriel.', 'Imperative: chouf (m), choufi (f), choufou (pl).', 'Imperativo: chouf (m), choufi (f), choufou (pl).', 'Imperativo: chouf (m), choufi (f), choufou (pl).', 'Imperativ: chouf (m), choufi (f), choufou (pl).', 'Gebiedende wijs: chouf (m), choufi (v), choufou (mv).')
          ),
          e(
            'u12_l2_e5',
            'T-tbadel l-7al',
            'تْبَدّلْ الحالْ',
            t('Le temps / la situation a changé', 'The weather / situation changed', 'Ha cambiado el tiempo / la situación', 'La situazione è cambiata', 'Das Wetter / die Lage hat sich geändert', 'Het weer / de situatie is veranderd'),
            'B-l-lil t-tbadel l-7al w ja l-berd',
            'باللّيلْ تْبَدّلْ الحالْ وْ جا البَرْدْ',
            t('La nuit le temps a changé et le froid est arrivé', 'At night the weather changed and cold came', 'Por la noche cambió el tiempo y vino el frío', 'Di notte il tempo è cambiato ed è arrivato il freddo', 'Nachts änderte sich das Wetter und Kälte kam', '’s Nachts sloeg het weer om en werd het koud'),
            t('Le préfixe « t- » transforme un verbe actif en réfléchi/passif : beddel (changer) → tbeddel (se changer).', 'Prefix "t-" turns active verbs passive/reflexive: beddel → tbeddel.', 'El prefijo "t-" hace el verbo reflexivo o pasivo.', 'Il prefisso "t-" rende il verbo riflessivo/passivo.', 'Das Präfix „t-“ macht Verben reflexiv/passiv.', 'Voorvoegsel "t-" maakt werkwoorden wederkerend/lijdend.')
          ),
        ],
      },
      {
        id: 'u12_l3',
        levelNumber: 140,
        title: t('Les Participes Actifs', 'Active Participles', 'Participios activos', 'Participi attivi', 'Aktive Partizipien', 'Tegenwoordige deelwoorden'),
        subtitle: t('Gales, wa9ef, na3es, fay9, 3aref : parler comme un natif', 'Gales, wa9ef, na3es, fay9, 3aref: sound native', 'Gales, wa9ef, na3es, fay9, 3aref: habla nativo', 'Gales, wa9ef, na3es, fay9, 3aref: parla da nativo', 'Gales, wa9ef, na3es, fay9, 3aref: echt marokkanisch', 'Gales, wa9ef, na3es, fay9, 3aref: klink als een native'),
        entries: [
          e(
            'u12_l3_e1',
            'Gales f-d-dar',
            'گالْسْ فالدّارْ',
            t('Assis / resté à la maison', 'Sitting / staying at home', 'Sentado / en casa', 'Seduto / a casa', 'Sitzend / zu Hause', 'Zittend / thuis'),
            'L-youm ana gales f-d-dar kan-rta7',
            'اليُومْ أنا گالْسْ فالدّارْ كانْرْتاحْ',
            t('Aujourd’hui je reste tranquille à la maison à me reposer', 'Today I am staying home resting', 'Hoy me quedo en casa descansando', 'Oggi resto a casa a riposarmi', 'Heute bleibe ich zu Hause und ruhe mich aus', 'Vandaag blijf ik thuis uitrusten'),
            t('En darija, pour les états (assis, debout, endormi, éveillé), on utilise le participe actif plutôt que « kan- » !', 'For states (sitting, standing, asleep, awake), Darija uses active participles instead of "ka-"!', 'Para estados (sentado, de pie, dormido), la dariya usa participios.', 'Per gli stati (seduto, in piedi, sveglio) la darija usa i participi.', 'Für Zustände nutzt Darija Partizipien statt „ka-“.', 'Voor toestanden gebruikt Darija deelwoorden in plaats van "ka-".'),
            {
              latin: 'Fin nta daba a sa7bi?',
              arabic: 'فِينْ نْتا دابا أ صاحْبِي؟',
              tr: t('Tu es où là mon ami ?', 'Where are you right now my friend?', '¿Dónde estás ahora amigo?', 'Dove sei adesso amico?', 'Wo bist du gerade, mein Freund?', 'Waar ben je nu vriend?'),
            }
          ),
          e(
            'u12_l3_e2',
            'Wa9ef hna',
            'واقْفْ هْنا',
            t('Debout ici (en train d’attendre)', 'Standing here', 'De pie aquí', 'In piedi qui', 'Stehend hier', 'Staand hier'),
            'Ana wa9ef 9eddam l-bab kan-tsennak',
            'أنا واقْفْ قُدّامْ البابْ كانْتْسَنّاكْ',
            t('Je suis debout devant la porte à t’attendre', 'I am standing in front of the door waiting for you', 'Estoy de pie frente a la puerta esperándote', 'Sono davanti alla porta che ti aspetto', 'Ich stehe vor der Tür und warte auf dich', 'Ik sta voor de deur op je te wachten'),
            t('Masculin « wa9ef », féminin « wa9fa », pluriel « wa9fin ».', 'Masculine "wa9ef", feminine "wa9fa", plural "wa9fin".', 'Masculino "wa9ef", femenino "wa9fa", plural "wa9fin".', 'Maschile "wa9ef", femminile "wa9fa", plurale "wa9fin".', 'Männlich „wa9ef“, weiblich „wa9fa“, Plural „wa9fin“.', 'Mannelijk "wa9ef", vrouwelijk "wa9fa", meervoud "wa9fin".')
          ),
          e(
            'u12_l3_e3',
            'Ba9i fay9',
            'باقِي فايْقْ',
            t('Encore réveillé', 'Still awake', 'Todavía despierto', 'Ancora sveglio', 'Noch wach', 'Nog wakker'),
            'Wach ba9i fay9 f-had l-wa9t?',
            'واشْ باقِي فايْقْ فهاد الوَقْتْ؟',
            t('Tu es encore réveillé à cette heure-ci ?', 'Are you still awake at this hour?', '¿Sigues despierto a estas horas?', 'Sei ancora sveglio a quest’ora?', 'Bist du um diese Zeit noch wach?', 'Ben je nog wakker op dit uur?'),
            t('« Fay9 » (réveillé) s’oppose à « na3es » (endormi). Au féminin : « fay9a » / « na3sa ».', '"Fay9" (awake) vs "na3es" (asleep). Feminine: fay9a / na3sa.', '"Fay9" (despierto) frente a "na3es" (dormido).', '"Fay9" (sveglio) contro "na3es" (addormentato).', '„Fay9“ (wach) vs „na3es“ (schlafend).', '"Fay9" (wakker) tegenover "na3es" (slapend).')
          ),
          e(
            'u12_l3_e4',
            'Ana 3aref',
            'أنا عارْفْ',
            t('Je sais (je suis au courant)', 'I know (I am aware)', 'Lo sé (estoy al tanto)', 'Lo so (ne sono al corrente)', 'Ich weiß Bescheid', 'Ik weet het'),
            'Ana 3aref t-tri9 l-l-medina l-9dima',
            'أنا عارْفْ الطّْرِيقْ للْمْدِينة القْدِيمة',
            t('Je connais le chemin vers la médina', 'I know the way to the old medina', 'Conozco el camino a la medina', 'Conosco la strada per la medina', 'Ich kenne den Weg in die Medina', 'Ik ken de weg naar de oude medina'),
            t('On dit rarement « kan-3ref » pour un fait précis : « 3aref / 3arfa / 3arfin » est beaucoup plus naturel !', 'For knowing a fact, "3aref/3arfa/3arfin" sounds far more Moroccan than "kan-3ref"!', '"3aref/3arfa" suena mucho más marroquí que "kan-3ref".', '"3aref/3arfa" suona molto più naturale di "kan-3ref".', '„3aref/3arfa“ klingt viel authentischer als „kan-3ref“.', '"3aref/3arfa" klinkt veel natuurlijker dan "kan-3ref".')
          ),
          e(
            'u12_l3_e5',
            'Chadd t-tri9',
            'شادّْ الطّْرِيقْ',
            t('En route (ayant pris la route)', 'On the road / heading out', 'En camino / en carretera', 'In viaggio / in strada', 'Unterwegs auf der Straße', 'Onderweg op de weg'),
            'Hna chaddin t-tri9 l-Marrakech daba',
            'حْنا شادّينْ الطّْرِيقْ لمَرّاكْشْ دابا',
            t('Nous sommes en route pour Marrakech là', 'We are on the road to Marrakech right now', 'Estamos en camino a Marrakech ahora', 'Siamo in strada verso Marrakech adesso', 'Wir sind gerade auf dem Weg nach Marrakesch', 'We zijn nu onderweg naar Marrakesh'),
            t('« Chedd t-tri9 » (tenir la route) → participe « chadd / chadda / chaddin » = être en route.', '"Chadd t-tri9" literally means "holding the road" = on the way.', '"Chadd t-tri9" significa estar en carretera.', '"Chadd t-tri9" significa essere già in viaggio.', '„Chadd t-tri9“ heißt „unterwegs sein“.', '"Chadd t-tri9" betekent onderweg zijn.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 13 (NIV. 141–160) : PRONOMS ATTACHÉS & DOUBLES OBJETS
  // ============================================================================
  {
    id: 'u13_pronouns',
    order: 13,
    minLevel: 141,
    maxLevel: 160,
    targetTier: 3,
    accent: 'terracotta',
    title: t(
      'Pronoms Attachés & Doubles Objets',
      'Attached Pronouns & Double Objects',
      'Pronombres unidos y dobles objetos',
      'Pronomi attaccati e doppi oggetti',
      'Angehängte Pronomen & Doppelobjekte',
      'Aangehechte voornaamwoorden'
    ),
    subtitle: t(
      'Goulha liya, 3tihalo, dyali, fih, m3ak et toute la colle de la phrase',
      'Goulha liya, 3tihalo, dyali, fih, m3ak — the glue of fluent speech',
      'Goulha liya, 3tihalo, dyali, fih, m3ak — el pegamento de la frase',
      'Goulha liya, 3tihalo, dyali, fih, m3ak — la colla della frase',
      'Goulha liya, 3tihalo, dyali, fih, m3ak — flüssig sprechen',
      'Goulha liya, 3tihalo, dyali, fih, m3ak — vloeiend spreken'
    ),
    lessons: [
      {
        id: 'u13_l1',
        levelNumber: 146,
        title: t('Possession : Dyal & suffixes', 'Possession: Dyal & Suffixes', 'Posesión: Dyal y sufijos', 'Possesso: Dyal e suffissi', 'Besitz: Dyal & Endungen', 'Bezit: Dyal & achtervoegsels'),
        subtitle: t('Dyali, dyalek, dyalou vs suffixe direct', 'Dyali, dyalek, dyalou vs direct suffix', 'Dyali, dyalek vs sufijo directo', 'Dyali, dyalek vs suffisso diretto', 'Dyali, dyalek vs direkte Endung', 'Dyali, dyalek vs direct achtervoegsel'),
        entries: [
          e(
            'u13_l1_e1',
            'T-tilifon dyali',
            'التّيليفُونْ دْيالِي',
            t('Mon téléphone', 'My phone', 'Mi teléfono', 'Il mio telefono', 'Mein Telefon', 'Mijn telefoon'),
            'Nssit t-tilifon dyali f-tomobil',
            'نْسِيتْ التّيليفُونْ دْيالِي فالطّومُوبِيلْ',
            t('J’ai oublié mon téléphone dans la voiture', 'I forgot my phone in the car', 'Olvidé mi teléfono en el coche', 'Ho dimenticato il telefono in macchina', 'Ich habe mein Handy im Auto vergessen', 'Ik vergat mijn telefoon in de auto'),
            t('« Dyal » (de) s’accorde avec le possesseur : dyali (mon), dyalek (ton), dyalou (son), dyalha (sa), dyalna (notre).', '"Dyal" takes possessive endings: dyali, dyalek, dyalou, dyalha, dyalna.', '"Dyal" se conjuga con el poseedor: dyali, dyalek, dyalou.', '"Dyal" si accorda con il possessore: dyali, dyalek, dyalou.', '„Dyal“ trägt die Besitzendung: dyali, dyalek, dyalou.', '"Dyal" krijgt bezitsuitgangen: dyali, dyalek, dyalou.'),
            {
              latin: 'Dyal men had s-sak?',
              arabic: 'دْيالْ مَنْ هاد الصّاكْ؟',
              tr: t('À qui est ce sac ?', 'Whose bag is this?', '¿De quién es este bolso?', 'Di chi è questa borsa?', 'Wem gehört diese Tasche?', 'Van wie is deze tas?'),
            }
          ),
          e(
            'u13_l1_e2',
            'Dar-na kbira',
            'دارْنا كْبِيرَة',
            t('Notre maison est grande', 'Our house is big', 'Nuestra casa es grande', 'La nostra casa è grande', 'Unser Haus ist groß', 'Ons huis is groot'),
            'Dar-na f-l-7ouma l-9dima',
            'دارْنا فالحُومَة القْدِيمة',
            t('Notre maison est dans le vieux quartier', 'Our house is in the old neighborhood', 'Nuestra casa está en el barrio antiguo', 'La nostra casa è nel vecchio quartiere', 'Unser Haus liegt im alten Viertel', 'Ons huis staat in de oude wijk'),
            t('Pour la famille, le corps et la maison, on colle souvent le suffixe direct : dar-na (notre maison), baba-k (ton père).', 'For family, body, and home, direct suffixes are preferred: dar-na, baba-k.', 'Para familia, cuerpo y casa se suele pegar el sufijo directo.', 'Per famiglia, corpo e casa si attacca il suffisso diretto.', 'Bei Familie, Körper und Haus hängt man die Endung direkt an.', 'Bij familie, lichaam en huis plak je het achtervoegsel direct vast.')
          ),
          e(
            'u13_l1_e3',
            'Dyal-houm',
            'دْيالْهُمْ',
            t('Le leur / à eux', 'Theirs / belonging to them', 'Suyo / de ellos', 'Il loro / di loro', 'Ihres / ihnen gehörend', 'Van hen / hun'),
            'Had l-machrou3 dyal-houm b-jouj',
            'هاد المَشْرُوعْ دْيالْهُمْ بْجُوجْ',
            t('Ce projet est à eux deux', 'This project belongs to both of them', 'Este proyecto es de los dos', 'Questo progetto è di entrambi', 'Dieses Projekt gehört beiden', 'Dit project is van hen beiden'),
            t('« B-jouj » (tous les deux) est une formule marocaine très fréquente après un pluriel.', '"B-jouj" (both of them) is super common in Darija.', '"B-jouj" (los dos) es muy frecuente en dariya.', '"B-jouj" (entrambi) è frequentissimo in darija.', '„B-jouj“ (beide) hört man ständig.', '"B-jouj" (allebei) hoor je voortdurend.')
          ),
          e(
            'u13_l1_e4',
            'Rassi / Rassek',
            'راسِي / راسْكْ',
            t('Moi-même / Toi-même', 'Myself / Yourself', 'Yo mismo / Tú mismo', 'Me stesso / Te stesso', 'Mich selbst / Dich selbst', 'Mijzelf / Jezelf'),
            'T-hella f-rassek mezyan!',
            'تْهَلّا فْراسْكْ مَزْيانْ!',
            t('Prends bien soin de toi !', 'Take good care of yourself!', '¡Cuídate mucho!', 'Abbi cura di te!', 'Pass gut auf dich auf!', 'Zorg goed voor jezelf!'),
            t('« Ras » (tête) + suffixe sert de pronom réfléchi : rassi (moi-même), rassek (toi-même), rasou (lui-même).', '"Ras" (head) + suffix acts as the reflexive pronoun: myself, yourself...', '"Ras" (cabeza) + sufijo funciona como pronombre reflexivo.', '"Ras" (testa) + suffisso funge da pronome riflessivo.', '„Ras“ (Kopf) + Endung dient als Reflexivpronomen.', '"Ras" (hoofd) + uitgang werkt als wederkerend voornaamwoord.')
          ),
          e(
            'u13_l1_e5',
            'Ba3diyat-na',
            'بَعْضِيّاتْنا',
            t('L’un l’autre / entre nous', 'Each other / one another', 'El uno al otro / entre nosotros', 'L’un l’altro / tra di noi', 'Einander / unter uns', 'Elkaar / onderling'),
            'Khassna n3awnou ba3diyat-na',
            'خاصّْنا نْعاوْنو بَعْضِيّاتْنا',
            t('On doit s’entraider les uns les autres', 'We should help each other', 'Debemos ayudarnos mutuamente', 'Dobbiamo aiutarci a vicenda', 'Wir müssen einander helfen', 'We moeten elkaar helpen'),
            t('« Ba3diyatna » (nous entre nous), « ba3diyatkoum » (vous entre vous), « ba3diyathoum » (eux entre eux).', '"Ba3diyatna / -koum / -houm" means each other.', '"Ba3diyatna / -koum / -houm" significa mutuamente.', '"Ba3diyatna / -koum / -houm" significa a vicenda.', '„Ba3diyatna / -koum / -houm“ heißt einander.', '"Ba3diyatna / -koum / -houm" betekent elkaar.')
          ),
        ],
      },
      {
        id: 'u13_l2',
        levelNumber: 153,
        title: t('Doubles objets soudés', 'Fused Double Objects', 'Dobles objetos unidos', 'Doppi oggetti fusi', 'Verschmolzene Doppelobjekte', 'Samengevoegde voorwerpen'),
        subtitle: t('Goulha liya, 3tihalo, jibhali : un seul bloc fluide !', 'Goulha liya, 3tihalo, jibhali: one smooth word!', 'Goulha liya, 3tihalo, jibhali: ¡en un solo bloque!', 'Goulha liya, 3tihalo, jibhali: un solo blocco!', 'Goulha liya, 3tihalo, jibhali: flüssig verbunden!', 'Goulha liya, 3tihalo, jibhali: één vloeiend blok!'),
        entries: [
          e(
            'u13_l2_e1',
            'Goulha liya',
            'گُولْها لِيَا',
            t('Dis-le-moi', 'Tell it to me', 'Dímelo', 'Dimmelo', 'Sag es mir', 'Zeg het me'),
            'Ila 3refti chi 7aja, goulha liya',
            'إلا عْرَفْتِي شِي حاجَة، گُولْها لِيَا',
            t('Si tu sais quelque chose, dis-le-moi', 'If you know something, tell me', 'Si sabes algo, dímelo', 'Se sai qualcosa, dimmelo', 'Wenn du etwas weißt, sag es mir', 'Als je iets weet, zeg het me'),
            t('En darija, « le / la » (« -ha » ou « -ou ») s’attache au verbe, suivi de « liya » (à moi), « lik » (à toi), « lih » (à lui).', 'Attach "-ha/-ou" (it) to the verb, then "liya/lik/lih" (to me/you/him).', 'Se pega "-ha/-ou" al verbo, seguido de "liya/lik/lih".', 'Si attacca "-ha/-ou" al verbo, seguito da "liya/lik/lih".', 'Hänge „-ha/-ou“ ans Verb, dann „liya/lik/lih“.', 'Plak "-ha/-ou" aan het werkwoord, dan "liya/lik/lih".'),
            {
              latin: 'Wach bghiti ngoul lik s-serr?',
              arabic: 'واشْ بْغِيتِي نْگُولْ ليكْ السّْرّ؟',
              tr: t('Tu veux que je te dise le secret ?', 'Do you want me to tell you the secret?', '¿Quieres que te diga el secreto?', 'Vuoi che ti dica il segreto?', 'Willst du, dass ich dir das Geheimnis verrate?', 'Wil je dat ik je het geheim vertel?'),
            }
          ),
          e(
            'u13_l2_e2',
            '3tihali',
            'عْطِيهالِي',
            t('Donne-la-moi / Donne-le-moi', 'Give it to me', 'Dámelo / Dámela', 'Dammelo / Dammela', 'Gib es mir', 'Geef het me'),
            '3afak 3tihali ghir d9i9a',
            'عافاكْ عْطِيهالِي غِيرْ دْقِيقة',
            t('S’il te plaît donne-la-moi juste une minute', 'Please give it to me just for a minute', 'Por favor dámela solo un minuto', 'Per favore dammela solo un minuto', 'Bitte gib es mir nur eine Minute', 'Geef het me alsjeblieft even een minuutje'),
            t('« 3ti » (donne) + « -ha » (la) + « -li » (à moi) = « 3tihali » en un seul souffle !', '"3ti" (give) + "-ha" (it) + "-li" (to me) = "3tihali" in one breath!', '"3ti" + "-ha" + "-li" = "3tihali" en una sola palabra.', '"3ti" + "-ha" + "-li" = "3tihali" in una sola parola.', '„3ti“ + „-ha“ + „-li“ = „3tihali“ in einem Wort!', '"3ti" + "-ha" + "-li" = "3tihali" in één vloeiend woord!')
          ),
          e(
            'u13_l2_e3',
            'Jibhoum lina',
            'جِيبْهُمْ لِينا',
            t('Apporte-les-nous', 'Bring them to us', 'Tráenoslos', 'Portaceli', 'Bring sie uns', 'Breng ze ons'),
            'Jibhoum lina l-t-tabla 3afak',
            'جِيبْهُمْ لِينا للطّابْلة عافاكْ',
            t('Apporte-les-nous à table s’il te plaît', 'Bring them to our table please', 'Tráenoslos a la mesa por favor', 'Portaceli al tavolo per favore', 'Bring sie uns bitte an den Tisch', 'Breng ze alsjeblieft naar onze tafel'),
            t('« Jib » (apporte) + « -houm » (les) + « lina » (à nous).', '"Jib" (bring) + "-houm" (them) + "lina" (to us).', '"Jib" (trae) + "-houm" (los) + "lina" (a nosotros).', '"Jib" (porta) + "-houm" (li) + "lina" (a noi).', '„Jib“ (bring) + „-houm“ (sie) + „lina“ (uns).', '"Jib" (breng) + "-houm" (ze) + "lina" (ons).')
          ),
          e(
            'u13_l2_e4',
            'Werrini',
            'وَرّينِي',
            t('Montre-moi', 'Show me', 'Enséñame / Muéstrame', 'Mostrami', 'Zeig mir', 'Laat me zien'),
            'Werrini fin kayn l-bab dyal l-khrouj',
            'وَرّينِي فِينْ كايْنْ البابْ دْيالْ الخْرُوجْ',
            t('Montre-moi où est la porte de sortie', 'Show me where the exit door is', 'Enséñame dónde está la salida', 'Mostrami dov’è l’uscita', 'Zeig mir, wo der Ausgang ist', 'Laat me zien waar de uitgang is'),
            t('« Werri » (montrer) prend le pronom direct : werrini (montre-moi), werrih (montre-lui), werrina (montre-nous).', '"Werri" (show) takes direct suffixes: werrini, werrih, werrina.', '"Werri" toma sufijos directos: werrini, werrih, werrina.', '"Werri" prende suffissi diretti: werrini, werrih, werrina.', '„Werri“ nimmt direkte Endungen: werrini, werrih, werrina.', '"Werri" krijgt directe uitgangen: werrini, werrih, werrina.')
          ),
          e(
            'u13_l2_e5',
            'Sift-ha lik',
            'صِيفْطْها ليكْ',
            t('Je te l’ai envoyée', 'I sent it to you', 'Te la envié', 'Te l’ho mandata', 'Ich habe es dir geschickt', 'Ik heb het je gestuurd'),
            'Sift-ha lik f-WhatsApp daba',
            'صِيفْطْها ليكْ فواتْسابْ دابا',
            t('Je te l’ai envoyée sur WhatsApp à l’instant', 'I just sent it to you on WhatsApp', 'Te la acabo de enviar por WhatsApp', 'Te l’ho appena mandata su WhatsApp', 'Ich habe es dir gerade per WhatsApp geschickt', 'Ik heb het je net op WhatsApp gestuurd'),
            t('« Sift » (envoyer) est l’un des verbes les plus utilisés au Maroc : « sifet liya l-localisation » !', '"Sift" (send) is everywhere in Morocco: "sifet liya l-localisation"!', '"Sift" (enviar) es uno de los verbos más usados hoy.', '"Sift" (inviare) è uno dei verbi più usati oggi.', '„Sift“ (schicken) ist extrem häufig im Alltag.', '"Sift" (sturen) wordt dagelijks veel gebruikt.')
          ),
        ],
      },
      {
        id: 'u13_l3',
        levelNumber: 160,
        title: t('Prépositions conjuguées', 'Conjugated Prepositions', 'Preposiciones conjugadas', 'Preposizioni coniugate', 'Konjugierte Präpositionen', 'Vervoegde voorzetsels'),
        subtitle: t('Fih, bih, 3lih, mennou, m3ah : 5 petits mots, 100 usages', 'Fih, bih, 3lih, mennou, m3ah: 5 tiny words, 100 uses', 'Fih, bih, 3lih, mennou, m3ah: 100 usos', 'Fih, bih, 3lih, mennou, m3ah: 100 usi', 'Fih, bih, 3lih, mennou, m3ah: 100 Bedeutungen', 'Fih, bih, 3lih, mennou, m3ah: 100 toepassingen'),
        entries: [
          e(
            'u13_l3_e1',
            'Fiya n-n3as',
            'فِيّا النّْعاسْ',
            t('J’ai sommeil (litt. le sommeil est en moi)', 'I am sleepy (lit. sleep is in me)', 'Tengo sueño', 'Ho sonno', 'Ich bin schläfrig', 'Ik heb slaap'),
            'Fiya n-n3as bezzaf, khassni n-mchi n-n3es',
            'فِيّا النّْعاسْ بْزّافْ، خاصّْنِي نْمْشِي نّْعَسْ',
            t('J’ai très sommeil, je dois aller dormir', 'I am very sleepy, I need to go to sleep', 'Tengo mucho sueño, debo ir a dormir', 'Ho molto sonno, devo andare a dormire', 'Ich bin sehr müde, ich muss schlafen gehen', 'Ik heb erge slaap, ik moet gaan slapen'),
            t('Pour sommeil, soif, fièvre ou froid, le marocain utilise « fiya / fik / fih / fiha » (en moi/toi/lui/elle) !', 'For sleep, thirst, fever, cold, Darija uses "fiya/fik/fih" (in me/you/him)!', 'Para sueño, sed, fiebre o frío se usa "fiya/fik/fih".', 'Per sonno, sete, febbre o freddo si usa "fiya/fik/fih".', 'Für Schlaf, Durst, Fieber, Kälte nutzt Darija „fiya/fik/fih“!', 'Voor slaap, dorst, koorts of kou gebruikt Darija "fiya/fik/fih"!'),
            {
              latin: 'Malek a khouya? Fik n-n3as?',
              arabic: 'مالْكْ أ خُويا؟ فيكْ النّْعاسْ؟',
              tr: t('Qu’est-ce que tu as mon frère ? Tu as sommeil ?', 'What’s up brother? Are you sleepy?', '¿Qué te pasa hermano? ¿Tienes sueño?', 'Che hai fratello? Hai sonno?', 'Was ist los Bruder? Bist du müde?', 'Wat is er broer? Heb je slaap?'),
            }
          ),
          e(
            'u13_l3_e2',
            '3liha / 3lih',
            'عْلِيها / عْلِيهْ',
            t('Sur elle / à son sujet / pour cela', 'About her / on him / that is why', 'Sobre ella / por eso', 'Su di lei / per questo', 'Über sie / deshalb', 'Over haar / daarom'),
            'Hderna 3lih l-bare7 f-l-3chiya',
            'هْدَرْنا عْلِيهْ البارْحْ فالعْشِيّة',
            t('On a parlé de lui hier soir', 'We talked about him yesterday evening', 'Hablamos de él ayer por la tarde', 'Abbiamo parlato di lui ieri sera', 'Wir sprachen gestern Abend über ihn', 'We spraken gisteravond over hem'),
            t('« 3la » + pronom donne : 3liya, 3lik, 3lih, 3liha, 3lina. « 3liha ! » seul veut aussi dire « C’est pour ça ! ».', '"3liha!" alone also means "That is why / no wonder!".', '"¡3liha!" solo también significa "¡Por eso!".', '"3liha!" da solo significa anche "Ecco perché!".', '„3liha!“ allein heißt auch „Deshalb also!“.', '"3liha!" alleen betekent ook "Daarom dus!".')
          ),
          e(
            'u13_l3_e3',
            'M3ak s-sa7',
            'مَعاكْ الصّْحّ',
            t('Tu as raison (la vérité est avec toi)', 'You are right', 'Tienes razón', 'Hai ragione', 'Du hast recht', 'Je hebt gelijk'),
            'Wllahila m3ak s-sa7 f-had l-hedra',
            'واللّهِيلا مَعاكْ الصّْحّ فهاد الهَضْرَة',
            t('Franchement tu as raison sur ce point', 'Honestly you are right about this', 'Sinceramente tienes razón en esto', 'Davvero hai ragione su questo', 'Ehrlich gesagt hast du damit recht', 'Eerlijk gezegd heb je hierin gelijk'),
            t('« M3a » (avec) conjugué : m3aya, m3ak, m3ah, m3aha, m3ana, m3akoum, m3ahoum.', '"M3a" conjugated: m3aya, m3ak, m3ah, m3aha, m3ana...', '"M3a" conjugado: m3aya, m3ak, m3ah, m3aha, m3ana...', '"M3a" coniugato: m3aya, m3ak, m3ah, m3aha, m3ana...', '„M3a“ konjugiert: m3aya, m3ak, m3ah, m3aha, m3ana...', '"M3a" vervoegd: m3aya, m3ak, m3ah, m3aha, m3ana...')
          ),
          e(
            'u13_l3_e4',
            'A7sen mennou',
            'أحْسَنْ مْنّو',
            t('Meilleur que lui', 'Better than him / it', 'Mejor que él', 'Migliore di lui', 'Besser als er / es', 'Beter dan hij / het'),
            'Had t-tajin a7sen mennou b-bezzaf',
            'هاد الطّاجِينْ أحْسَنْ مْنّو بْبْزّافْ',
            t('Ce tajine est bien meilleur que l’autre', 'This tajine is much better than it', 'Este tajín es mucho mejor que aquel', 'Questo tajine è molto meglio di quello', 'Diese Tajine ist viel besser als jene', 'Deze tajine is veel beter dan die'),
            t('« Men » (de / que) + pronom : menni, mennek, mennou, mennha, menna — indispensable pour comparer !', '"Men" + pronoun: menni, mennek, mennou, mennha — essential for comparisons!', '"Men" + pronombre sirve para comparar: menni, mennek, mennou.', '"Men" + pronome serve per i paragoni: menni, mennek, mennou.', '„Men“ + Pronomen braucht man für Vergleiche!', '"Men" + voornaamwoord gebruik je om te vergelijken!')
          ),
          e(
            'u13_l3_e5',
            'Mar7ba bik',
            'مَرْحْبا بِيكْ',
            t('Bienvenue à toi (litt. avec toi)', 'Welcome to you', 'Bienvenido seas', 'Benvenuto a te', 'Herzlich willkommen', 'Welkom'),
            'Mar7ba bikoum f-ay wa9t',
            'مَرْحْبا بِيكُمْ فْأيْ وَقْتْ',
            t('Vous êtes les bienvenus à tout moment', 'You are welcome anytime', 'Sois bienvenidos en cualquier momento', 'Siete i benvenuti in qualsiasi momento', 'Ihr seid jederzeit willkommen', 'Jullie zijn altijd welkom'),
            t('« B- » (avec / par) + pronom : biya, bik, bih, biha, bina, bikoum, bihoum.', '"B-" + pronoun: biya, bik, bih, biha, bina, bikoum, bihoum.', '"B-" + pronombre: biya, bik, bih, biha, bina, bikoum.', '"B-" + pronome: biya, bik, bih, biha, bina, bikoum.', '„B-“ + Pronomen: biya, bik, bih, biha, bina, bikoum.', '"B-" + voornaamwoord: biya, bik, bih, biha, bina, bikoum.')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 14 (NIV. 161–180) : DUELS, PLURIELS BRISÉS & DIMINUTIFS AFFECTUEUX
  // ============================================================================
  {
    id: 'u14_plurals_diminutives',
    order: 14,
    minLevel: 161,
    maxLevel: 180,
    targetTier: 3,
    accent: 'saffron',
    title: t(
      'Duels, Pluriels & Diminutifs Affectueux',
      'Duals, Broken Plurals & Diminutives',
      'Duales, plurales rotos y diminutivos',
      'Duali, plurali fratti e diminutivi',
      'Dual, Pluralformen & Koseformen',
      'Tweevoud, meervouden & verkleinwoorden'
    ),
    subtitle: t(
      'Kwiys d-atay, 9hiwa, bnita, yeddine et la tendresse typiquement marocaine',
      'Kwiys d-atay, 9hiwa, bnita, yeddine — warmth in Moroccan speech',
      'Kwiys d-atay, 9hiwa, bnita, yeddine — el cariño marroquí',
      'Kwiys d-atay, 9hiwa, bnita, yeddine — il calore marocchino',
      'Kwiys d-atay, 9hiwa, bnita, yeddine — marokkanische Herzlichkeit',
      'Kwiys d-atay, 9hiwa, bnita, yeddine — Marokkaanse warmte'
    ),
    lessons: [
      {
        id: 'u14_l1',
        levelNumber: 166,
        title: t('La Magie des Diminutifs', 'The Magic of Diminutives', 'La magia de los diminutivos', 'La magia dei diminutivi', 'Die Magie der Koseformen', 'De magie van verkleinwoorden'),
        subtitle: t('Un petit thé, un petit café, un petit pain : l’art de l’affection', 'A little tea, coffee, bread: the art of warmth', 'Un tecito, un cafecito: el arte del cariño', 'Un tè, un caffè: l’arte dell’affetto', 'Ein kleiner Tee, ein kleiner Kaffee: Herzlichkeit', 'Een theetje, koffietje: de kunst van warmte'),
        entries: [
          e(
            'u14_l1_e1',
            'Kwiys d-atay',
            'كْوِيّْسْ دْأتايْ',
            t('Un bon petit verre de thé', 'A nice little glass of tea', 'Un vasito de té', 'Un bel bicchierino di tè', 'Ein feines Gläschen Tee', 'Een lekker glaasje thee'),
            'Gles t-chreb m3ana chi kwiys d-atay',
            'گْلَسْ تْشْرَبْ مَعانا شِي كْوِيّْسْ دْأتايْ',
            t('Assieds-toi boire un bon petit verre de thé avec nous', 'Sit and drink a nice glass of tea with us', 'Siéntate a tomar un vasito de té con nosotros', 'Siediti a bere un bicchierino di tè con noi', 'Setz dich und trink ein Gläschen Tee mit uns', 'Ga zitten en drink een glaasje thee met ons'),
            t('Au Maroc, le diminutif (« kas » → « kwiys ») ne veut pas dire « minuscule », mais chaleureux et savoureux !', 'In Morocco, diminutives ("kas" → "kwiys") express warmth and pleasure, not tiny size!', 'En Marruecos, el diminutivo expresa cariño y placer, no tamaño.', 'In Marocco il diminutivo esprime calore e piacere.', 'Koseformen drücken in Marokko Herzlichkeit und Genuss aus!', 'Verkleinwoorden drukken in Marokko warmte en gezelligheid uit!'),
            {
              latin: 'Chno n-wjjed lik t-chreb?',
              arabic: 'شْنو نْوْجّْدْ ليكْ تْشْرَبْ؟',
              tr: t('Qu’est-ce que je te prépare à boire ?', 'What shall I make you to drink?', '¿Qué te preparo para beber?', 'Cosa ti preparo da bere?', 'Was darf ich dir zu trinken machen?', 'Wat zal ik voor je te drinken maken?'),
            }
          ),
          e(
            'u14_l1_e2',
            '9hiwa k7la',
            'قْهِيوا كَحْلَة',
            t('Un petit café noir', 'A nice little black coffee', 'Un cafecito solo', 'Un bel caffè nero', 'Ein feiner schwarzer Kaffee', 'Een lekker zwart koffietje'),
            'Aji n-cherbou chi 9hiwa f-l-b7er',
            'أجِي نْشْرْبو شِي قْهِيوا فالبْحَرْ',
            t('Viens on boit un petit café face à la mer', 'Come let’s grab a coffee by the sea', 'Ven a tomar un cafecito frente al mar', 'Vieni a prendere un caffè sul mare', 'Komm, trinken wir einen Kaffee am Meer', 'Kom, laten we een koffietje aan zee drinken'),
            t('« 9ahwa » → « 9hiwa » : inviter quelqu’un à une « 9hiwa » est le rituel social numéro un au Maroc.', '"9ahwa" → "9hiwa": inviting someone for a "9hiwa" is Morocco’s #1 social ritual.', '"9ahwa" → "9hiwa": invitar a un cafecito es el ritual social n.º 1.', '"9ahwa" → "9hiwa": invitare a un caffè è il rito sociale n. 1.', '„9ahwa“ → „9hiwa“: zum Kaffee einladen ist das soziale Ritual Nr. 1.', '"9ahwa" → "9hiwa": samen koffie drinken is hét sociale ritueel.')
          ),
          e(
            'u14_l1_e3',
            'Khbiyez skhoun',
            'خْبِيّْزْ سْخُونْ',
            t('Un bon petit pain chaud', 'A nice warm loaf of bread', 'Un pancito caliente', 'Un bel panino caldo', 'Ein warmes kleines Brot', 'Een lekker warm broodje'),
            'Chrit khbiyez skhoun w z-zit l-beldiya',
            'شْرِيتْ خْبِيّْزْ سْخُونْ وْ الزّيتْ البَلْدِيّة',
            t('J’ai acheté du bon pain chaud et de l’huile d’olive', 'I bought warm bread and olive oil', 'Compré pancito caliente y aceite de oliva', 'Ho comprato pane caldo e olio d’oliva', 'Ich kaufte warmes Brot und Olivenöl', 'Ik kocht warm brood en olijfolie'),
            t('« Khobz » → « khbiyez » : le schéma C1C2iC3 est le modèle classique des diminutifs en darija !', '"Khobz" → "khbiyez": pattern C1C2iC3 is the classic Darija diminutive!', '"Khobz" → "khbiyez": el patrón C1C2iC3 es el diminutivo clásico.', '"Khobz" → "khbiyez": lo schema C1C2iC3 è il diminutivo classico.', '„Khobz“ → „khbiyez“ folgt dem klassischen Diminutiv-Muster.', '"Khobz" → "khbiyez" volgt het klassieke verkleinwoordpatroon.')
          ),
          e(
            'u14_l1_e4',
            'Bnita / Wliyed',
            'بْنِيتَة / وْلِيّْدْ',
            t('Petite fille / Petit garçon (affectueux)', 'Little girl / Little boy (affectionate)', 'Niñita / Niñito', 'Bambina / Bambino (affettuoso)', 'Kleines Mädchen / Kleiner Junge', 'Meisje / Jongetje (liefkozend)'),
            '3endhoum bnita zwina tbarkellah',
            'عَنْدْهُمْ بْنِيتَة زْوِينة تْبارْكْ اللّه',
            t('Ils ont une adorable petite fille, mashallah', 'They have a lovely little girl, bless her', 'Tienen una niñita preciosa, bendita sea', 'Hanno una bimba bellissima', 'Sie haben ein bezauberndes kleines Mädchen', 'Ze hebben een schattig dochtertje'),
            t('« Bent » → « bnita », « weld » → « wliyed », « wlad » → « wlidat » (nos chers enfants).', '"Bent" → "bnita", "weld" → "wliyed", "wlad" → "wlidat".', '"Bent" → "bnita", "weld" → "wliyed", "wlad" → "wlidat".', '"Bent" → "bnita", "weld" → "wliyed", "wlad" → "wlidat".', '„Bent“ → „bnita“, „weld“ → „wliyed“, „wlad“ → „wlidat“.', '"Bent" → "bnita", "weld" → "wliyed", "wlad" → "wlidat".')
          ),
          e(
            'u14_l1_e5',
            'Chwiya b-chwiya',
            'شْوِيّا بْشْوِيّا',
            t('Petit à petit / doucement', 'Little by little / step by step', 'Poco a poco', 'Piano piano / poco a poco', 'Nach und nach / langsam', 'Beetje bij beetje / rustig aan'),
            'Chwiya b-chwiya kat-t3ellem koulchi',
            'شْوِيّا بْشْوِيّا كاتّْعَلّمْ كُلْشِي',
            t('Petit à petit tu apprends tout', 'Little by little you learn everything', 'Poco a poco lo aprendes todo', 'Piano piano impari tutto', 'Nach und nach lernst du alles', 'Beetje bij beetje leer je alles'),
            t('« Chwiya » est lui-même un diminutif ! Doublé en « chwiya b-chwiya », il encourage la patience.', '"Chwiya b-chwiya" is the Moroccan mantra of steady progress.', '"Chwiya b-chwiya" es el mantra marroquí de la paciencia.', '"Chwiya b-chwiya" è il mantra marocchino della pazienza.', '„Chwiya b-chwiya“ ist das marokkanische Motto der Geduld.', '"Chwiya b-chwiya" is het Marokkaanse motto van geduld.')
          ),
        ],
      },
      {
        id: 'u14_l2',
        levelNumber: 173,
        title: t('Le Duel (par deux)', 'The Dual (Pairs)', 'El dual (de a dos)', 'Il duale (a coppie)', 'Der Dual (Paare)', 'Het tweevoud (paren)'),
        subtitle: t('Yeddine, 3eynine, sa3tayn, youmayn : compter par paire', 'Yeddine, 3eynine, sa3tayn, youmayn: counting in pairs', 'Yeddine, 3eynine, sa3tayn, youmayn', 'Yeddine, 3eynine, sa3tayn, youmayn', 'Yeddine, 3eynine, sa3tayn, youmayn', 'Yeddine, 3eynine, sa3tayn, youmayn'),
        entries: [
          e(
            'u14_l2_e1',
            'Youmayn',
            'يُومَيْنْ',
            t('Deux jours', 'Two days', 'Dos días', 'Due giorni', 'Zwei Tage', 'Twee dagen'),
            'Ghadi neb9a f-Essaouira youmayn',
            'غادِي نْبْقى فالصّْوِيرَة يُومَيْنْ',
            t('Je vais rester deux jours à Essaouira', 'I will stay in Essaouira for two days', 'Me quedaré dos días en Esauira', 'Resterò due giorni a Essaouira', 'Ich bleibe zwei Tage in Essaouira', 'Ik blijf twee dagen in Essaouira'),
            t('Le suffixe « -ayn » (duel) s’utilise pour le temps et les mesures : youmayn (2 jours), chahrayn (2 mois), 3amayn (2 ans).', 'Dual suffix "-ayn" is used for time/measures: youmayn, chahrayn, 3amayn.', 'El sufijo dual "-ayn" se usa para tiempo: youmayn, chahrayn, 3amayn.', 'Il suffisso duale "-ayn" si usa per il tempo: youmayn, chahrayn, 3amayn.', 'Die Dual-Endung „-ayn“ gilt für Zeitangaben: youmayn, chahrayn, 3amayn.', 'Tweevoud "-ayn" geldt voor tijd: youmayn, chahrayn, 3amayn.'),
            {
              latin: 'Ch7al ghadi t-gles f-l-mdina?',
              arabic: 'شْحالْ غادِي تْگْلَسْ فالمْدِينة؟',
              tr: t('Combien de temps vas-tu rester en ville ?', 'How long will you stay in town?', '¿Cuánto tiempo te quedarás en la ciudad?', 'Quanto tempo resterai in città?', 'Wie lange bleibst du in der Stadt?', 'Hoe lang blijf je in de stad?'),
            }
          ),
          e(
            'u14_l2_e2',
            'Sa3tayn',
            'ساعْتَيْنْ',
            t('Deux heures', 'Two hours', 'Dos horas', 'Due ore', 'Zwei Stunden', 'Twee uur'),
            'T-tri9 kat-akhod sa3tayn b-tomobil',
            'الطّْرِيقْ كاتّاخُدْ ساعْتَيْنْ بالطّومُوبِيلْ',
            t('La route prend deux heures en voiture', 'The drive takes two hours by car', 'El trayecto tarda dos horas en coche', 'Il viaggio dura due ore in macchina', 'Die Fahrt dauert zwei Stunden mit dem Auto', 'De rit duurt twee uur met de auto'),
            t('« Sa3a » (1 heure) → « sa3tayn » (2 heures) → « tlata d-s-swaye3 » (3 heures).', '"Sa3a" (1h) → "sa3tayn" (2h) → "tlata d-s-swaye3" (3h).', '"Sa3a" (1h) → "sa3tayn" (2h) → "tlata d-s-swaye3" (3h).', '"Sa3a" (1h) → "sa3tayn" (2h) → "tlata d-s-swaye3" (3h).', '„Sa3a“ (1h) → „sa3tayn“ (2h) → „tlata d-s-swaye3“ (3h).', '"Sa3a" (1u) → "sa3tayn" (2u) → "tlata d-s-swaye3" (3u).')
          ),
          e(
            'u14_l2_e3',
            'Yeddin / 3eynin',
            'يَدّينْ / عَيْنِينْ',
            t('Les mains / Les yeux', 'Hands / Eyes', 'Las manos / Los ojos', 'Le mani / Gli occhi', 'Die Hände / Die Augen', 'De handen / De ogen'),
            'Ghssel yeddik 9bel l-makla',
            'غْسّلْ يَدّيكْ قْبَلْ الماكْلة',
            t('Lave-toi les mains avant de manger', 'Wash your hands before eating', 'Lávate las manos antes de comer', 'Lavati le mani prima di mangiare', 'Wasch dir vor dem Essen die Hände', 'Was je handen voor het eten'),
            t('Les parties doubles du corps prennent « -in » (yeddin, 3eynin, rejlin, wednin) ; le « n » disparaît devant un possessif (yeddik).', 'Paired body parts take "-in", and drop "n" before possessives (yeddik = your hands).', 'Partes dobles del cuerpo llevan "-in" y pierden la "n" con posesivo.', 'Le parti doppie del corpo prendono "-in" e perdono "n" col possessivo.', 'Paarige Körperteile enden auf „-in“ und verlieren „n“ vor Possessiv.', 'Paarsgewijze lichaamsdelen krijgen "-in" en verliezen "n" bij bezit.')
          ),
          e(
            'u14_l2_e4',
            'Jouj dyal l-kissan',
            'جُوجْ دْيالْ الكِيسانْ',
            t('Deux verres', 'Two glasses', 'Dos vasos', 'Due bicchieri', 'Zwei Gläser', 'Twee glazen'),
            '3tina jouj dyal l-kissan d-l-3assir',
            'عْطِينا جُوجْ دْيالْ الكِيسانْ دْالعَصِيرْ',
            t('Donne-nous deux verres de jus', 'Give us two glasses of juice', 'Danos dos vasos de zumo', 'Dacci due bicchieri di succo', 'Gib uns zwei Gläser Saft', 'Geef ons twee glazen sap'),
            t('De 2 à 10, on emploie presque toujours « nombre + dyal + nom défini au pluriel » : jouj dyal l-kissan !', 'From 2 to 10, Darija uses "number + dyal + definite plural": jouj dyal l-kissan!', 'Del 2 al 10 se usa "número + dyal + plural definido".', 'Da 2 a 10 si usa "numero + dyal + plurale definito".', 'Von 2 bis 10: „Zahl + dyal + bestimmter Plural“.', 'Van 2 tot 10: "getal + dyal + bepaald meervoud".')
          ),
          e(
            'u14_l2_e5',
            'Mertayn f-s-simana',
            'مَرّتَيْنْ فالسّيمانَة',
            t('Deux fois par semaine', 'Twice a week', 'Dos veces por semana', 'Due volte a settimana', 'Zweimal pro Woche', 'Twee keer per week'),
            'Kan-mchi l-l-salle mertayn f-s-simana',
            'كانْمْشِي للصّالْ مَرّتَيْنْ فالسّيمانَة',
            t('Je vais à la salle deux fois par semaine', 'I go to the gym twice a week', 'Voy al gimnasio dos veces por semana', 'Vado in palestra due volte a settimana', 'Ich gehe zweimal pro Woche ins Studio', 'Ik ga twee keer per week naar de sportschool'),
            t('« Merra » (une fois) → « mertayn » (deux fois) → « tlata d-l-merrat » (trois fois).', '"Merra" (once) → "mertayn" (twice) → "tlata d-l-merrat" (3 times).', '"Merra" (una vez) → "mertayn" (dos veces).', '"Merra" (una volta) → "mertayn" (due volte).', '„Merra“ (einmal) → „mertayn“ (zweimal).', '"Merra" (een keer) → "mertayn" (twee keer).')
          ),
        ],
      },
      {
        id: 'u14_l3',
        levelNumber: 180,
        title: t('Les Pluriels Brisés Clés', 'Essential Broken Plurals', 'Plurales rotos clave', 'Plurali fratti chiave', 'Wichtige gebrochene Plurale', 'Belangrijke gebroken meervouden'),
        subtitle: t('Ktab→ktoub, dar→dyour, chari3→chawari3 : reconnaître les rythmes', 'Ktab→ktoub, dar→dyour, chari3→chawari3: spot the patterns', 'Ktab→ktoub, dar→dyour: reconoce los ritmos', 'Ktab→ktoub, dar→dyour: riconosci i ritmi', 'Ktab→ktoub, dar→dyour: Muster erkennen', 'Ktab→ktoub, dar→dyour: patronen herkennen'),
        entries: [
          e(
            'u14_l3_e1',
            'Ktoub / Dyour',
            'كْتُوبْ / دْيُورْ',
            t('Livres / Maisons', 'Books / Houses', 'Libros / Casas', 'Libri / Case', 'Bücher / Häuser', 'Boeken / Huizen'),
            'Had l-mdina fiha dyour 9dam w zwinin',
            'هاد المْدِينة فِيها دْيُورْ قْدامْ وْ زْوِينِينْ',
            t('Cette ville a de vieilles et belles maisons', 'This city has old and beautiful houses', 'Esta ciudad tiene casas antiguas y bonitas', 'Questa città ha case antiche e belle', 'Diese Stadt hat alte und schöne Häuser', 'Deze stad heeft oude en mooie huizen'),
            t('Les pluriels en « C1C2ouC3 » sont fréquents : ktab→ktoub, dar→dyour, qelb→qloub, chher→chhour.', 'Broken plural pattern C1C2ouC3: ktab→ktoub, dar→dyour, qelb→qloub.', 'El plural roto C1C2ouC3 es clave: ktab→ktoub, dar→dyour.', 'Il plurale fratto C1C2ouC3: ktab→ktoub, dar→dyour.', 'Häufiges Pluralmuster: ktab→ktoub, dar→dyour, qelb→qloub.', 'Veelvoorkomend meervoud: ktab→ktoub, dar→dyour, qelb→qloub.'),
            {
              latin: 'Kifach kat-ban lik l-medina?',
              arabic: 'كِيفاشْ كاتْبانْ ليكْ المْدِينة؟',
              tr: t('Comment trouves-tu la médina ?', 'How do you find the medina?', '¿Qué te parece la medina?', 'Come trovi la medina?', 'Wie findest du die Medina?', 'Wat vind je van de medina?'),
            }
          ),
          e(
            'u14_l3_e2',
            'Chawari3 / Mdan',
            'شَوارِعْ / مْدُنْ',
            t('Avenues / Villes', 'Avenues / Cities', 'Avenidas / Ciudades', 'Viali / Città', 'Alleen / Städte', 'Lanen / Steden'),
            'Zert bezzaf d-l-mdan f-l-Maghrib',
            'زُرْتْ بْزّافْ دْالمْدُنْ فالمَغْرِبْ',
            t('J’ai visité beaucoup de villes au Maroc', 'I visited many cities in Morocco', 'Visité muchas ciudades en Marruecos', 'Ho visitato molte città in Marocco', 'Ich habe viele Städte in Marokko besucht', 'Ik heb veel steden in Marokko bezocht'),
            t('« Mdina » → « mdan » (villes), « chari3 » → « chawari3 » (avenues), « zen9a » → « zna9i » (ruelles).', '"Mdina"→"mdan", "chari3"→"chawari3", "zen9a"→"zna9i" (alleys).', '"Mdina"→"mdan", "chari3"→"chawari3", "zen9a"→"zna9i".', '"Mdina"→"mdan", "chari3"→"chawari3", "zen9a"→"zna9i".', '„Mdina“→„mdan“, „chari3“→„chawari3“, „zen9a“→„zna9i“.', '"Mdina"→"mdan", "chari3"→"chawari3", "zen9a"→"zna9i".')
          ),
          e(
            'u14_l3_e3',
            'S7ab / Nas',
            'صْحابْ / ناسْ',
            t('Amis / Les gens', 'Friends / People', 'Amigos / La gente', 'Amici / La gente', 'Freunde / Die Leute', 'Vrienden / De mensen'),
            'S7abi w nas d-l-7ouma drayfin',
            'صْحابِي وْ ناسْ الحُومَة ضْرايْفِينْ',
            t('Mes amis et les gens du quartier sont gentils', 'My friends and neighborhood people are kind', 'Mis amigos y la gente del barrio son amables', 'I miei amici e la gente del quartiere sono gentili', 'Meine Freunde und die Nachbarn sind nett', 'Mijn vrienden en buurtgenoten zijn aardig'),
            t('« Sa7eb » → « s7ab » (amis), « rajel » → « rjal » (hommes), « mra » → « 3yalat » (femmes).', '"Sa7eb"→"s7ab", "rajel"→"rjal", "mra"→"3yalat".', '"Sa7eb"→"s7ab", "rajel"→"rjal", "mra"→"3yalat".', '"Sa7eb"→"s7ab", "rajel"→"rjal", "mra"→"3yalat".', '„Sa7eb“→„s7ab“, „rajel“→„rjal“, „mra“→„3yalat“.', '"Sa7eb"→"s7ab", "rajel"→"rjal", "mra"→"3yalat".')
          ),
          e(
            'u14_l3_e4',
            'Swaret / Tbasel',
            'سْوارْتْ / طْباسْلْ',
            t('Clés / Assiettes', 'Keys / Plates', 'Llaves / Platos', 'Chiavi / Piatti', 'Schlüssel / Teller', 'Sleutels / Borden'),
            'Fin 7ettiti s-swaret dyal d-dar?',
            'فِينْ حَطّيتِي السّْوارْتْ دْيالْ الدّارْ؟',
            t('Où as-tu posé les clés de la maison ?', 'Where did you put the house keys?', '¿Dónde pusiste las llaves de casa?', 'Dove hai messo le chiavi di casa?', 'Wo hast du die Hausschlüssel hingelegt?', 'Waar heb je de huissleutels gelegd?'),
            t('« Sarout » (clé) → « swaret », « tebsil » (assiette) → « tbasel », « 7anout » (boutique) → « 7wanet ».', '"Sarout"→"swaret", "tebsil"→"tbasel", "7anout"→"7wanet".', '"Sarout"→"swaret", "tebsil"→"tbasel", "7anout"→"7wanet".', '"Sarout"→"swaret", "tebsil"→"tbasel", "7anout"→"7wanet".', '„Sarout“→„swaret“, „tebsil“→„tbasel“, „7anout“→„7wanet“.', '"Sarout"→"swaret", "tebsil"→"tbasel", "7anout"→"7wanet".')
          ),
          e(
            'u14_l3_e5',
            '7wayej / Mwa3en',
            'حْوايْجْ / مْواعْنْ',
            t('Affaires-vêtements / Vaisselle', 'Clothes-things / Dishes', 'Ropa-cosas / Platos-vajilla', 'Vestiti-cose / Stoviglie', 'Sachen-Kleidung / Geschirr', 'Kleren-spullen / Vaat'),
            'Jme3t 7wayji w ghsselt l-mwa3en',
            'جْمَعْتْ حْوايْجِي وْ غْسَلْتْ المْواعْنْ',
            t('J’ai rangé mes affaires et lavé la vaisselle', 'I packed my things and washed the dishes', 'Recogí mis cosas y lavé los platos', 'Ho sistemato le mie cose e lavato i piatti', 'Ich räumte meine Sachen auf und spülte das Geschirr', 'Ik ruimde mijn spullen op en deed de afwas'),
            t('« 7aja » (chose) → « 7wayej » signifie à la fois « affaires » et « vêtements » selon le contexte !', '"7wayej" means both "clothes" and "belongings" depending on context!', '"7wayej" significa tanto "ropa" como "cosas".', '"7wayej" significa sia "vestiti" che "cose".', '„7wayej“ bedeutet sowohl „Kleidung“ als auch „Sachen“.', '"7wayej" betekent zowel "kleren" als "spullen".')
          ),
        ],
      },
    ],
  },

  // ============================================================================
  // UNITÉ 15 (NIV. 181–200) : CONNECTEURS LOGIQUES & HYPOTHÈSES
  // ============================================================================
  {
    id: 'u15_connectors',
    order: 15,
    minLevel: 181,
    maxLevel: 200,
    targetTier: 4,
    accent: 'emerald',
    title: t(
      'Connecteurs Logiques & Hypothèses',
      'Logical Connectors & Conditionals',
      'Conectores lógicos e hipótesis',
      'Connettori logici e ipotesi',
      'Logische Konnektoren & Hypothesen',
      'Logische verbindingswoorden & voorwaarden'
    ),
    subtitle: t(
      '7it, wakha, walakin, bach, ila, kon kount : bâtir des phrases complexes',
      '7it, wakha, walakin, bach, ila, kon kount: build rich sentences',
      '7it, wakha, walakin, bach, ila, kon kount: frases complejas',
      '7it, wakha, walakin, bach, ila, kon kount: frasi complesse',
      '7it, wakha, walakin, bach, ila, kon kount: komplexe Sätze',
      '7it, wakha, walakin, bach, ila, kon kount: rijke zinnen bouwen'
    ),
    lessons: [
      {
        id: 'u15_l1',
        levelNumber: 186,
        title: t('Cause, But & Opposition', 'Cause, Purpose & Contrast', 'Causa, fin y contraste', 'Causa, scopo e contrasto', 'Grund, Ziel & Gegensatz', 'Oorzaak, doel & tegenstelling'),
        subtitle: t('7it, bach, walakin, wakha', '7it, bach, walakin, wakha', '7it, bach, walakin, wakha', '7it, bach, walakin, wakha', '7it, bach, walakin, wakha', '7it, bach, walakin, wakha'),
        entries: [
          e(
            'u15_l1_e1',
            '7it / 3la 7a9ach',
            'حِيتْ / عْلى حَقّاشْ',
            t('Parce que', 'Because', 'Porque', 'Perché', 'Weil', 'Omdat'),
            'Ma-jitch l-bare7 7it kount 3eyyan',
            'ما جِيتْشْ البارْحْ حِيتْ كُنْتْ عَيّانْ',
            t('Je ne suis pas venu hier parce que j’étais fatigué', 'I did not come yesterday because I was tired', 'No vine ayer porque estaba cansado', 'Non sono venuto ieri perché ero stanco', 'Ich kam gestern nicht, weil ich müde war', 'Ik kwam gisteren niet omdat ik moe was'),
            t('« 7it » est le « parce que » le plus court et courant ; « 3la 7a9ach » insiste davantage sur la raison.', '"7it" is the shortest everyday "because"; "3la 7a9ach" adds emphasis.', '"7it" es el "porque" más usado; "3la 7a9ach" enfatiza.', '"7it" è il "perché" più comune; "3la 7a9ach" enfatizza.', '„7it“ ist das häufigste „weil“; „3la 7a9ach“ betont stärker.', '"7it" is het kortste "omdat"; "3la 7a9ach" legt nadruk.'),
            {
              latin: '3lach ma-jitich m3ana l-bare7?',
              arabic: 'عْلاشْ ما جِيتِيشْ مَعانا البارْحْ؟',
              tr: t('Pourquoi tu n’es pas venu avec nous hier ?', 'Why didn’t you come with us yesterday?', '¿Por qué no viniste con nosotros ayer?', 'Perché non sei venuto con noi ieri?', 'Warum bist du gestern nicht mitgekommen?', 'Waarom kwam je gisteren niet met ons mee?'),
            }
          ),
          e(
            'u15_l1_e2',
            'Bach',
            'باشْ',
            t('Pour / Afin de', 'In order to / So that', 'Para / Con el fin de', 'Per / Affinché', 'Um zu / Damit', 'Om te / Zodat'),
            'Kan-t3ellem darija bach nehder m3a l-3a2ila',
            'كانْتْعَلّمْ الدّارِجة باشْ نْهْدَرْ مْعا العائِلة',
            t('J’apprends la darija pour parler avec la famille', 'I learn Darija in order to speak with family', 'Aprendo dariya para hablar con la familia', 'Imparo la darija per parlare con la famiglia', 'Ich lerne Darija, um mit der Familie zu sprechen', 'Ik leer Darija om met de familie te praten'),
            t('Après « bach », le verbe est toujours conjugué SANS « ka- » : bach nehder, bach t-fhem, bach n-mchiw.', 'After "bach", always use the bare verb without "ka-".', 'Tras "bach", el verbo va siempre SIN "ka-".', 'Dopo "bach", il verbo va sempre SENZA "ka-".', 'Nach „bach“ steht das Verb immer OHNE „ka-“.', 'Na "bach" staat het werkwoord altijd ZONDER "ka-".')
          ),
          e(
            'u15_l1_e3',
            'Reghma had chi',
            'رَغْمَ هاد الشّي',
            t('Malgré tout / En dépit de cela', 'Despite all this / Nevertheless', 'A pesar de todo esto', 'Nonostante tutto ciò', 'Trotz alledem', 'Ondanks dit alles'),
            'L-jaw bared, reghma had chi khrejna',
            'الجَوّ بارْدْ، رَغْمَ هاد الشّي خْرَجْنا',
            t('Il fait froid, mais malgré tout on est sortis', 'It is cold, yet despite this we went out', 'Hace frío, pero a pesar de esto salimos', 'Fa freddo, ma nonostante ciò siamo usciti', 'Es ist kalt, trotzdem sind wir rausgegangen', 'Het is koud, ondanks dit zijn we uitgegaan'),
            t('Connecteur soutenu et très apprécié dans les discussions pour nuancer un contraste.', 'Polished connector to express contrast with elegance.', 'Conector elegante para marcar contraste.', 'Connettore curato per esprimere contrasto.', 'Eleganter Konnektor für Gegensätze.', 'Stijlvol verbindingswoord voor tegenstellingen.')
          ),
          e(
            'u15_l1_e4',
            'Walakin',
            'وَلٰكِنْ',
            t('Mais / Cependant', 'But / However', 'Pero / Sin embargo', 'Ma / Tuttavia', 'Aber / Jedoch', 'Maar / Echter'),
            'Bghit n-ji walakin ma-3endich l-wa9t',
            'بْغِيتْ نْجِي وَلٰكِنْ ما عَنْدِيشْ الوَقْتْ',
            t('Je voulais venir mais je n’ai pas le temps', 'I wanted to come but I have no time', 'Quería venir pero no tengo tiempo', 'Volevo venire ma non ho tempo', 'Ich wollte kommen, aber ich habe keine Zeit', 'Ik wilde komen maar ik heb geen tijd'),
            t('Le connecteur d’opposition incontournable : « walakin » (parfois raccourci en « lakin »).', 'The essential "but" connector in everyday Darija.', 'El conector de contraste indispensable.', 'Il connettore avversativo essenziale.', 'Der wichtigste Gegensatz-Konnektor.', 'Het onmisbare verbindingswoord voor "maar".')
          ),
          e(
            'u15_l1_e5',
            'Be-l-3aks',
            'بالعَكْسْ',
            t('Au contraire', 'On the contrary', 'Al contrario', 'Al contrario', 'Im Gegenteil', 'Integendeel'),
            'Ma-t9elle9tch, be-l-3aks fer7t bezzaf',
            'ما تْقَلّقْتْشْ، بالعَكْسْ فْرَحْتْ بْزّافْ',
            t('Je ne me suis pas vexé, au contraire j’ai été très heureux', 'I was not upset; on the contrary I was very happy', 'No me enfadé, al contrario me alegré mucho', 'Non mi sono arrabbiato, anzi sono stato felicissimo', 'Ich war nicht sauer, im Gegenteil, ich freute mich sehr', 'Ik was niet boos, integendeel ik was heel blij'),
            t('Très utile dans les discussions pour nuancer poliment un malentendu.', 'Great for politely clarifying a misunderstanding.', 'Muy útil para aclarar un malentendido con tacto.', 'Ottimo per chiarire un malinteso con garbo.', 'Super, um Missverständnisse höflich aufzulösen.', 'Handig om beleefd een misverstand recht te zetten.')
          ),
        ],
      },
      {
        id: 'u15_l2',
        levelNumber: 193,
        title: t('Conditions & Hypothèses', 'Conditions & Hypotheticals', 'Condiciones e hipótesis', 'Condizioni e ipotesi', 'Bedingungen & Hypothesen', 'Voorwaarden & hypothesen'),
        subtitle: t('Ila (si réel) vs Kon (si irréel / regret)', 'Ila (real if) vs Kon (unreal if / wish)', 'Ila (si real) vs Kon (si irreal)', 'Ila (se reale) vs Kon (se irreale)', 'Ila (reales Wenn) vs Kon (irreales Wenn)', 'Ila (echte als) vs Kon (onwerkelijke als)'),
        entries: [
          e(
            'u15_l2_e1',
            'Ila bghiti',
            'إلا بْغِيتِي',
            t('Si tu veux', 'If you want', 'Si quieres', 'Se vuoi', 'Wenn du möchtest', 'Als je wilt'),
            'Ila bghiti, n-tla9aw f-l-3chiya',
            'إلا بْغِيتِي، نْتْلاقاوْ فالعْشِيّة',
            t('Si tu veux, on se retrouve ce soir', 'If you want, let’s meet this evening', 'Si quieres, quedamos esta tarde', 'Se vuoi, ci vediamo stasera', 'Wenn du willst, treffen wir uns heute Abend', 'Als je wilt, spreken we vanavond af'),
            t('Astuce clé : après « ila » (si), on met souvent le verbe au PASSÉ même pour parler du futur (ila bghiti, ila jiti) !', 'Key trick: after "ila" (if), Darija uses the PAST verb even for the future!', 'Truco clave: tras "ila" se usa el pasado incluso para el futuro.', 'Trucco chiave: dopo "ila" si usa il passato anche per il futuro.', 'Trick: Nach „ila“ steht oft die Vergangenheitsform auch für die Zukunft!', 'Truc: na "ila" gebruikt Darija de verleden tijd, ook voor de toekomst!'),
            {
              latin: 'Wach n-kherjou n-t3achaw b-l-lil?',
              arabic: 'واشْ نْخْرْجو نْتْعَشّاوْ باللّيلْ؟',
              tr: t('On sort dîner ce soir ?', 'Shall we go out for dinner tonight?', '¿Salimos a cenar esta noche?', 'Usciamo a cena stasera?', 'Gehen wir heute Abend essen?', 'Gaan we vanavond uit eten?'),
            }
          ),
          e(
            'u15_l2_e2',
            'Kon kount f-blastek',
            'كُونْ كُنْتْ فْبْلاصْتْكْ',
            t('Si j’étais à ta place', 'If I were in your shoes', 'Si estuviera en tu lugar', 'Se fossi al tuo posto', 'Wenn ich an deiner Stelle wäre', 'Als ik in jouw schoenen stond'),
            'Kon kount f-blastek, kon 9belt l-3erd',
            'كُونْ كُنْتْ فْبْلاصْتْكْ، كُونْ قْبَلْتْ العَرْضْ',
            t('Si j’étais à ta place, j’accepterais l’offre', 'If I were in your place, I would accept the offer', 'Si estuviera en tu lugar, aceptaría la oferta', 'Se fossi al tuo posto, accetterei l’offerta', 'An deiner Stelle würde ich das Angebot annehmen', 'In jouw plaats zou ik het aanbod aannemen'),
            t('« Kon ... kon ... » est le conditionnel irréel marocain : « si X avait été, alors Y aurait été » !', '"Kon ... kon ..." builds unreal conditionals ("If X were..., then Y would...").', '"Kon ... kon ..." construye el condicional irreal.', '"Kon ... kon ..." forma il periodo ipotetico dell’irrealtà.', '„Kon ... kon ...“ bildet irreale Bedingungssätze.', '"Kon ... kon ..." vormt de onwerkelijke voorwaarde.')
          ),
          e(
            'u15_l2_e3',
            'Kon ghir jiti!',
            'كُونْ غِيرْ جِيتِي!',
            t('Si seulement tu étais venu !', 'If only you had come!', '¡Ojalá hubieras venido!', 'Magari fossi venuto!', 'Wärst du doch nur gekommen!', 'Was je maar gekomen!'),
            'Kon ghir jiti, l-7afla kanet wa3ra',
            'كُونْ غِيرْ جِيتِي، الحَفْلة كانْتْ واعْرَة',
            t('Si seulement tu étais venu, la fête était géniale', 'If only you had come, the party was awesome', '¡Ojalá hubieras venido, la fiesta fue genial!', 'Magari fossi venuto, la festa era fantastica', 'Wärst du nur gekommen, die Party war toll', 'Was je maar gekomen, het feest was geweldig'),
            t('« Kon ghir » exprime le souhait ou le regret affectueux (« si seulement ! »).', '"Kon ghir" expresses a heartfelt wish or regret ("if only!").', '"Kon ghir" expresa un deseo o pena cariñosa.', '"Kon ghir" esprime desiderio o rimpianto.', '„Kon ghir“ drückt Bedauern aus („wenn doch nur!“).', '"Kon ghir" drukt wens of spijt uit ("was maar!").')
          ),
          e(
            'u15_l2_e4',
            'Melli / Minin',
            'مَلّي / مْنِينْ',
            t('Quand / Dès que', 'When / As soon as', 'Cuando / En cuanto', 'Quando / Appena', 'Als / Sobald', 'Wanneer / Zodra'),
            '3eyyet liya melli t-wsel l-l-matar',
            'عَيّطْ لِيَا مَلّي تْوْصَلْ للْمَطارْ',
            t('Appelle-moi quand tu arrives à l’aéroport', 'Call me when you reach the airport', 'Llámame cuando llegues al aeropuerto', 'Chiamami quando arrivi in aeroporto', 'Ruf mich an, sobald du am Flughafen bist', 'Bel me wanneer je op de luchthaven bent'),
            t('« Melli » est le « quand » de liaison (conjonction), alors que « fo9ach » est le « quand ? » de question !', '"Melli" = "when" (conjunction), while "fo9ach" = "when?" (question)!', '"Melli" es "cuando" conjunción; "fo9ach" es "¿cuándo?".', '"Melli" è "quando" congiunzione; "fo9ach" è "quando?".', '„Melli“ = „wenn/als“ (Konjunktion), „fo9ach“ = „wann?“.', '"Melli" = "wanneer" (voegwoord), "fo9ach" = "wanneer?".')
          ),
          e(
            'u15_l2_e5',
            '9bel ma / Men ba3d ma',
            'قْبَلْ ما / مْن بَعْدْ ما',
            t('Avant que / Après que', 'Before / After (clause)', 'Antes de que / Después de que', 'Prima che / Dopo che', 'Bevor / Nachdem', 'Voordat / Nadat'),
            '9bel ma t-khrej, sdd ch-cherjem',
            'قْبَلْ ما تْخْرَجْ، سْدّ الشّْرْجَمْ',
            t('Avant de sortir, ferme la fenêtre', 'Before going out, close the window', 'Antes de salir, cierra la ventana', 'Prima di uscire, chiudi la finestra', 'Bevor du rausgehst, mach das Fenster zu', 'Sluit het raam voordat je naar buiten gaat'),
            t('Ajouter « ma » après « 9bel » ou « men ba3d » permet de connecter directement un verbe !', 'Adding "ma" after "9bel" or "men ba3d" links directly to a verb!', 'Añadir "ma" tras "9bel" o "men ba3d" permite enlazar un verbo.', 'Aggiungere "ma" dopo "9bel" o "men ba3d" collega un verbo.', 'Mit „ma“ nach „9bel“/„men ba3d“ schließt man ein Verb an.', 'Met "ma" na "9bel"/"men ba3d" koppel je een werkwoord.')
          ),
        ],
      },
      {
        id: 'u15_l3',
        levelNumber: 200,
        title: t('Comparer & Nuancer (Cap 200)', 'Compare & Nuance (Lv. 200)', 'Comparar y matizar (Nv. 200)', 'Confrontare e sfumare (Lv. 200)', 'Vergleichen & Nuancieren', 'Vergelijken & nuanceren'),
        subtitle: t('B7al, 7etta, ghir, ama... wla : cap du Niveau 200 !', 'B7al, 7etta, ghir, ama... wla: Level 200 milestone!', 'B7al, 7etta, ghir, ama... wla: ¡hito Nivel 200!', 'B7al, 7etta, ghir, ama... wla: traguardo Livello 200!', 'B7al, 7etta, ghir, ama... wla: Meilenstein Level 200!', 'B7al, 7etta, ghir, ama... wla: mijlpaal Niveau 200!'),
        entries: [
          e(
            'u15_l3_e1',
            'B7al b7al',
            'بْحالْ بْحالْ',
            t('Pareil / C’est la même chose', 'The same / Identical', 'Igual / Lo mismo', 'Uguale / La stessa cosa', 'Gleich / Dasselbe', 'Hetzelfde / Gelijk'),
            'B-jouj mezyanin, 3endi b7al b7al',
            'بْجُوجْ مَزْيانِينْ، عَنْدِي بْحالْ بْحالْ',
            t('Les deux sont bien, pour moi c’est pareil', 'Both are good, either is the same to me', 'Los dos están bien, para mí es igual', 'Vanno bene entrambi, per me è uguale', 'Beide sind gut, mir ist es gleich', 'Allebei zijn goed, voor mij is het gelijk'),
            t('« B7al » = « comme » ; doublé en « b7al b7al », il signifie « exactement pareil / peu importe ».', '"B7al" = "like"; doubled "b7al b7al" = "all the same".', '"B7al b7al" significa "exactamente igual".', '"B7al b7al" significa "esattamente uguale".', '„B7al b7al“ bedeutet „genau gleich / egal“.', '"B7al b7al" betekent "precies hetzelfde".'),
            {
              latin: 'Bghiti t-gles d-dakhel wla b-berra?',
              arabic: 'بْغِيتِي تْگْلَسْ الدّاخْلْ وْلا بَرّا؟',
              tr: t('Tu veux t’asseoir dedans ou dehors ?', 'Do you want to sit inside or outside?', '¿Quieres sentarte dentro o fuera?', 'Vuoi sederti dentro o fuori?', 'Möchtest du drinnen oder draußen sitzen?', 'Wil je binnen of buiten zitten?'),
            }
          ),
          e(
            'u15_l3_e2',
            '7etta ana',
            'حْتّى أنا',
            t('Moi aussi / Même moi', 'Me too / Even me', 'Yo también / Hasta yo', 'Anch’io / Persino io', 'Ich auch / Sogar ich', 'Ik ook / Zelfs ik'),
            '7etta ana kan-bghi l-moussi9a l-andaloussiya',
            'حْتّى أنا كانْبْغِي المُوسِيقى الأنْدَلُسِيّة',
            t('Moi aussi j’aime la musique andalouse', 'I also love Andalusian music', 'Yo también amo la música andalusí', 'Anch’io amo la musica andalusa', 'Ich mag auch andalusische Musik', 'Ik houd ook van Andalusische muziek'),
            t('« 7etta » veut dire « aussi / même » devant un pronom (7etta ana) et « jusqu’à » devant un temps/lieu.', '"7etta" = "also/even" before pronouns, and "until/up to" before time/place.', '"7etta" significa "también/incluso" y "hasta".', '"7etta" significa "anche/persino" e "fino a".', '„7etta“ heißt „auch/sogar“ sowie „bis“.', '"7etta" betekent "ook/zelfs" én "tot".')
          ),
          e(
            'u15_l3_e3',
            'Ama ... wla ...',
            'إمّا ... وْلا ...',
            t('Soit ... soit ...', 'Either ... or ...', 'O bien ... o ...', 'O ... oppure ...', 'Entweder ... oder ...', 'Ofwel ... of ...'),
            'Ama n-mchiw b-s-sba7 wla b-l-3chiya',
            'إمّا نْمْشِيوْ بالصّْباحْ وْلا بالعْشِيّة',
            t('Soit on y va le matin, soit l’après-midi', 'Either we go in the morning or the afternoon', 'O vamos por la mañana o por la tarde', 'O andiamo al mattino o al pomeriggio', 'Entweder fahren wir morgens oder nachmittags', 'Ofwel gaan we ’s ochtends of ’s middags'),
            t('Structure claire pour proposer une alternative nette dans une conversation.', 'Clean way to frame a clear two-way choice.', 'Estructura clara para proponer una alternativa.', 'Struttura chiara per proporre un’alternativa.', 'Klare Struktur für eine klare Alternative.', 'Duidelijke structuur voor een heldere keuze.')
          ),
          e(
            'u15_l3_e4',
            'Ghir b-chwiya',
            'غِيرْ بْشْوِيّا',
            t('Tout doucement / Seulement calmement', 'Just take it slowly / Gently', 'Solo despacito / Con calma', 'Solo con calma / Piano', 'Ganz ruhig / Langsam', 'Gewoon rustig aan'),
            'Soug ghir b-chwiya, t-tri9 3amra',
            'سُوگْ غِيرْ بْشْوِيّا، الطّْرِيقْ عامْرَة',
            t('Conduis tout doucement, la route est chargée', 'Drive gently, the road is busy', 'Conduce despacito, la carretera está llena', 'Guida piano, la strada è piena', 'Fahr ganz ruhig, die Straße ist voll', 'Rijd rustig aan, de weg is druk'),
            t('« Ghir » (seulement / juste) adoucit les ordres et rend le ton amical et posé.', '"Ghir" (just/only) softens commands and makes your tone warm.', '"Ghir" suaviza las órdenes y hace el tono amable.', '"Ghir" addolcisce gli ordini rendendo il tono amichevole.', '„Ghir“ macht Bitten weicher und freundlicher.', '"Ghir" verzacht verzoeken en maakt de toon vriendelijk.')
          ),
          e(
            'u15_l3_e5',
            'B-sabab had chi',
            'بْسَبَبْ هاد الشّي',
            t('À cause de cela', 'Because of this', 'Por culpa de esto', 'A causa di questo', 'Deswegen / Aus diesem Grund', 'Vanwege dit'),
            'B-sabab had chi t-3ettelna chwiya',
            'بْسَبَبْ هاد الشّي تْعَطّلْنا شْوِيّا',
            t('À cause de cela on a pris un peu de retard', 'Because of this we got a little delayed', 'Por esto nos retrasamos un poco', 'A causa di questo abbiamo fatto un po’ tardi', 'Deswegen haben wir uns etwas verspätet', 'Hierdoor liepen we wat vertraging op'),
            t('« Had chi » (ceci / cette affaire) est l’un des mots les plus pratiques de toute la darija !', '"Had chi" (this thing/matter) is one of the handiest phrases in Darija!', '"Had chi" (esto) es una de las expresiones más útiles.', '"Had chi" (questa cosa) è utilissimo in ogni frase.', '„Had chi“ (diese Sache) ist extrem vielseitig!', '"Had chi" (dit alles) is super handig!')
          ),
        ],
      },
    ],
  },
];
