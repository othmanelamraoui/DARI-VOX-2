import type { SpokenLanguage } from './learningPath.ts';

type L6 = Record<SpokenLanguage, string>;

function t(fr: string, en: string, es: string, it: string, de: string, nl: string): L6 {
  return { fr, en, es, it, de, nl };
}

export type MoroccoRegionId =
  | 'nord'
  | 'oriental'
  | 'fes_meknes'
  | 'casa_rabat'
  | 'marrakech_atlas'
  | 'souss'
  | 'draa_tafilalet'
  | 'sahara';

export interface RegionalExpression {
  id: string;
  darijaLatin: string;
  darijaArabic: string;
  meaning: L6;
  note: L6;
}

export interface MoroccoRegionCulture {
  id: MoroccoRegionId;
  name: L6;
  cities: string[];
  tagline: L6;
  color: string;
  hoverColor: string;
  softBg: string;
  /** Coordonnées SVG sur viewBox 0 0 420 560 (Carte complète du Maroc, de Tanger à Lagouira) */
  svgPath: string;
  labelPoint: { x: number; y: number };
  cityDots: Array<{ name: string; x: number; y: number; labelDx?: number; labelDy?: number }>;
  clothing: {
    summary: L6;
    highlights: L6[];
  };
  speech: {
    summary: L6;
    expressions: RegionalExpression[];
  };
  food: {
    summary: L6;
    dishes: L6[];
  };
  music: {
    summary: L6;
    styles: L6[];
  };
  signature: {
    summary: L6;
    traits: L6[];
  };
  tips: L6[];
}

export const MOROCCO_CULTURE_UI = {
  title: t(
    'Culture marocaine par région',
    'Moroccan Culture by Region',
    'Cultura marroquí por región',
    'Cultura marocchina per regione',
    'Marokkanische Kultur nach Region',
    'Marokkaanse cultuur per regio'
  ),
  subtitle: t(
    'Clique sur une région de la carte complète du Maroc pour découvrir ses habits, son accent, sa cuisine, sa musique et les infos utiles.',
    'Tap any region on the complete map of Morocco to explore local clothing, accent, food, music, and practical cultural tips.',
    'Toca cualquier región del mapa completo de Marruecos para descubrir su vestimenta, acento, gastronomía, música y consejos útiles.',
    'Tocca una regione sulla mappa completa del Marocco per scoprire abiti, accento, cucina, musica e consigli utili.',
    'Tippe auf eine Region der vollständigen Marokko-Karte für Kleidung, Dialekt, Küche, Musik und Reisetipps.',
    'Tik op een regio op de volledige kaart van Marokko voor kleding, accent, eten, muziek en handige tips.'
  ),
  mapHint: t(
    'Carte complète du Maroc · 8 régions culturelles',
    'Complete Map of Morocco · 8 Cultural Regions',
    'Mapa completo de Marruecos · 8 regiones culturales',
    'Mappa completa del Marocco · 8 regioni culturali',
    'Vollständige Karte Marokkos · 8 Kulturregionen',
    'Volledige kaart van Marokko · 8 cultuurregio’s'
  ),
  sections: {
    clothing: t('Comment ils s’habillent', 'How they dress', 'Cómo visten', 'Come si vestono', 'Traditionelle Kleidung', 'Hoe ze zich kleden'),
    speech: t('Comment ils parlent', 'How they speak', 'Cómo hablan', 'Come parlano', 'Dialekt & Ausdrücke', 'Hoe ze praten'),
    food: t('Leur bouffe & spécialités', 'Food & specialties', 'Comida y especialidades', 'Cucina e specialità', 'Essen & Spezialitäten', 'Eten & specialiteiten'),
    music: t('Leur musique & rythmes', 'Music & rhythms', 'Música y ritmos', 'Musica e ritmi', 'Musik & Rhythmen', 'Muziek & ritmes'),
    signature: t('Ce qui les caractérise', 'What defines them', 'Lo que les caracteriza', 'Cosa li caratterizza', 'Was sie auszeichnet', 'Wat hen kenmerkt'),
    tips: t('Infos utiles pour découvrir', 'Useful tips for newcomers', 'Conseils útiles', 'Consigli utili', 'Hilfreiche Tipps', 'Handige tips'),
  },
  listenExpr: t('Écouter', 'Listen', 'Escuchar', 'Ascolta', 'Anhören', 'Luister'),
  slowExpr: t('Lent', 'Slow', 'Lento', 'Lento', 'Langsam', 'Langzaam'),
  mainCities: t('Villes phares :', 'Key cities:', 'Ciudades clave:', 'Città principali:', 'Wichtige Städte:', 'Belangrijkste steden:'),
};

export const MOROCCO_REGIONS: MoroccoRegionCulture[] = [
  {
    id: 'nord',
    name: t('Tanger · Tétouan · Rif', 'Tangier · Tetouan · Rif', 'Tánger · Tetuán · Rif', 'Tangeri · Tetouan · Rif', 'Tanger · Tetouan · Rif', 'Tanger · Tetouan · Rif'),
    cities: ['Tanger', 'Tétouan', 'Chefchaouen', 'Al Hoceima'],
    tagline: t(
      'Accent chamali chantant, ruelles bleues, influences andalouses et âme méditerranéenne',
      'Melodic Shamali accent, blue medinas, Andalusian heritage and Mediterranean spirit',
      'Acento chamali cantado, medinas azules, herencia andalusí y brisa mediterránea',
      'Accento chamali melodico, medine blu, eredità andalusa e anima mediterranea',
      'Melodischer Shamali-Akzent, blaue Gassen, andalusisches Erbe und Mittelmeerflair',
      'Zangerig Shamali-accent, blauwe straatjes, Andalusische sfeer en Middellandse Zee'
    ),
    color: '#1E60D5',
    hoverColor: '#174EB0',
    softBg: '#EDF3FE',
    svgPath: 'M 296 28 L 308 25 L 311 36 L 325 46 L 342 46 L 348 55 L 334 68 L 306 68 L 281 68 L 287 44 Z',
    labelPoint: { x: 312, y: 54 },
    cityDots: [
      { name: 'Tanger', x: 296, y: 31, labelDx: -42, labelDy: -2 },
      { name: 'Chefchaouen', x: 311, y: 49, labelDx: 6, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Le Nord est célèbre pour la djellaba jabaliya en laine tissée à la main, le chapeau de paille tressée (chachia) à pompons colorés, et la mendil (étoffe rayée rouge et blanc) portée par les femmes du Rif et des Jbala.',
        'The North is iconic for the handwoven wool Jbala djellaba, colorful tasseled straw hats (chachia), and the red-and-white striped mendil cloth worn by Jbala and Rif women.',
        'El Norte destaca por la chilaba jabaliya de lana tejida a mano, la chachia de paja con pompones y el mendil a rayas rojas y blancas.',
        'Il Nord è famoso per la djellaba jabaliya di lana tessuta a mano, la chachia di paglia con pompon e il mendil a righe rosse e bianche.',
        'Der Norden ist berühmt für die handgewebte Jbala-Djellaba, bunte Strohhüte (Chachia) und das rot-weiß gestreifte Mendil-Tuch.',
        'Het Noorden staat bekend om de handgeweven Jbala-djellaba, strooien chachia-hoeden met kwastjes en de rood-wit gestreepte mendil.'
      ),
      highlights: [
        t('Djellaba jabaliya courte à capuche pointue (hommes et femmes)', 'Handwoven Jbala djellaba with pointed hood', 'Chilaba jabaliya tejida a mano', 'Djellaba jabaliya con cappuccio', 'Handgewebte Jbala-Djellaba', 'Handgeweven Jbala-djellaba'),
        t('Mendil rayé rouge & blanc + chapeau chachia à pompons', 'Red-and-white striped mendil & tasseled chachia hat', 'Mendil rojo y blanco + sombrero chachia', 'Mendil a righe rosse e bianche + chachia', 'Rot-weißes Mendil + Chachia-Hut', 'Rood-witte mendil + chachia-hoed'),
        t('Caftan tétouanais brodé de fil d’or (chedda chamaliya pour les mariages)', 'Gold-embroidered Tetouan caftan & bridal chedda', 'Caftán tetuaní bordado en oro (chedda)', 'Caftano di Tetouan ricamato in oro', 'Goldbestickter Tetouan-Kaftan', 'Goudgeborduurde Tetouan-kaftan'),
      ],
    },
    speech: {
      summary: t(
        'L’accent « chamali » (du Nord) est immédiatement reconnaissable : très doux, chantant, souvent ponctué de mots venus de l’espagnol (simana = semaine, kozina, plaza) et d’un « ntina » au lieu de « nta/nti » ! Dans le Rif, on parle aussi le tarifit (amazigh).',
        'The melodic "Shamali" accent is instantly recognizable: gentle, sing-song, dotted with Spanish loanwords (simana, plaza), and using "ntina" for "you"! In the Rif mountains, Tarifit (Amazigh) is also widely spoken.',
        'El acento «chamali» es melodioso, suave, lleno de palabras del español (simana, plaza) y usa «ntina» para decir tú. En el Rif también se habla tarifit (amazigh).',
        'L’accento «chamali» è dolce e cantato, ricco di parole spagnole e usa «ntina» al posto di «nta/nti». Nel Rif si parla anche tarifit (amazigh).',
        'Der „Shamali“-Akzent klingt weich und singend, enthält spanische Lehnwörter und nutzt „ntina“ für „du“. Im Rif spricht man zudem Tarifit (Amazigh).',
        'Het zangerige "Shamali"-accent is zacht, bevat Spaanse leenwoorden en gebruikt "ntina" voor "jij". In de Rif spreekt men ook Tarifit (Amazigh).'
      ),
      expressions: [
        {
          id: 'nord_1',
          darijaLatin: 'Ntina labas a khawa?',
          darijaArabic: 'نتينا لاباس أخاوا؟',
          meaning: t('Tu vas bien mon frère ?', 'Are you doing well, brother?', '¿Estás bien, hermano?', 'Stai bene, fratello?', 'Geht es dir gut, Bruder?', 'Gaat het goed, broer?'),
          note: t('« Ntina » (toi) et « a khawa » (mon frère) sont la signature 100 % Tanger-Tétouan !', '"Ntina" (you) & "a khawa" (bro) are the signature Tangier-Tetouan markers!', '«Ntina» y «a khawa» son la firma de Tánger y Tetuán.', '«Ntina» e «a khawa» sono tipici di Tangeri e Tetouan.', '„Ntina“ und „a khawa“ sind typisch für Tanger & Tetouan!', '"Ntina" en "a khawa" zijn typisch Tanger-Tetouan!'),
        },
        {
          id: 'nord_2',
          darijaLatin: 'Mzyan bzzaf, a l-3ayel!',
          darijaArabic: 'مزيان بزاف أ العايل!',
          meaning: t('Super bien, mon gars !', 'Really great, buddy!', '¡Muy bien, chaval!', 'Benissimo, ragazzo!', 'Richtig gut, mein Freund!', 'Heel goed, maat!'),
          note: t('« L-3ayel » (garçon) et « L-3ayla » (fille) remplacent « derri/derriya » dans le Nord.', '"L-3ayel" (boy) and "L-3ayla" (girl) replace "derri/derriya" in the North.', '«L-3ayel» y «L-3ayla» se usan en todo el Norte.', '«L-3ayel» e «L-3ayla» sono tipici del Nord.', '„L-3ayel“ (Junge) und „L-3ayla“ (Mädchen) hört man überall im Norden.', '"L-3ayel" en "L-3ayla" worden overal in het Noorden gebruikt.'),
        },
      ],
    },
    food: {
      summary: t(
        'Cuisine raffinée mêlant poissons frais des deux mers, huile d’olive des montagnes du Rif et héritage andalou.',
        'Refined cuisine blending fresh fish from two seas, Rif mountain olive oil, and Andalusian flavors.',
        'Cocina refinada con pescado fresco de dos mares, aceite de oliva del Rif y herencia andalusí.',
        'Cucina raffinata con pesce fresco di due mari, olio d’oliva del Rif e sapori andalusi.',
        'Feine Küche aus frischem Fisch zweier Meere, Rif-Olivenöl und andalusischen Gewürzen.',
        'Verfijnde keuken met verse vis uit twee zeeën, Rif-olijfolie en Andalusische smaken.'
      ),
      dishes: [
        t('Bissara (soupe onctueuse de fèves à l’huile d’olive et cumin, idéale le matin)', 'Bissara (creamy fava bean soup with olive oil & cumin)', 'Bissara (crema de habas con aceite de oliva y comino)', 'Bissara (zuppa di fave con olio d’oliva e cumino)', 'Bissara (cremige Bohnensuppe mit Olivenöl & Kreuzkümmel)', 'Bissara (romige tuinbonensoep met olijfolie en komijn)'),
        t('Kalinti (flan salé de farine de pois chiches vendu chaud dans la rue)', 'Kalinti (warm savory chickpea flour tart sold on the street)', 'Kalinti (tarta salada caliente de harina de garbanzo)', 'Kalinti (sformato caldo di farina di ceci)', 'Kalinti (warmer Kichererbsen-Auflauf als Streetfood)', 'Kalinti (warme hartige kikkererwtentaart als streetfood)'),
        t('Pastilla tétouanaise au poulet citronné & poissons grillés de la Méditerranée', 'Tetouan lemon-chicken pastilla & grilled Mediterranean fish', 'Pastela tetuaní de pollo al limón y pescado a la brasa', 'Pastilla di Tetouan al pollo e pesce alla griglia', 'Tetouan-Pastilla mit Zitronenhuhn & gegrillter Fisch', 'Tetouan-pastilla met citroenkip & gegrilde vis'),
      ],
    },
    music: {
      summary: t(
        'Berceau de la musique arabo-andalouse (Al-Ala), du Gharnati et du Taqtoqa Jabaliya aux rythmes entraînants de violon et luth.',
        'Cradle of Arab-Andalusian music (Al-Ala), Gharnati, and festive Taqtoqa Jabaliya led by violins and oud.',
        'Cuna de la música andalusí (Al-Ala) y la alegre Taqtoqa Jabaliya de violín y laúd.',
        'Culla della musica arabo-andalusa (Al-Ala) e della festosa Taqtoqa Jabaliya.',
        'Wiege der arabisch-andalusischen Musik (Al-Ala) und der fröhlichen Taqtoqa Jabaliya.',
        'Bakermat van de Arabisch-Andalusische muziek (Al-Ala) en vrolijke Taqtoqa Jabaliya.'
      ),
      styles: [
        t('Musique andalouse (Al-Ala) de Tétouan & Chefchaouen', 'Andalusian classical music (Al-Ala)', 'Música andalusí (Al-Ala)', 'Musica andalusa (Al-Ala)', 'Andalusische Musik (Al-Ala)', 'Andalusische muziek (Al-Ala)'),
        t('Taqtoqa Jabaliya (chant populaire des montagnes du Nord)', 'Taqtoqa Jabaliya mountain folk', 'Taqtoqa Jabaliya', 'Taqtoqa Jabaliya', 'Taqtoqa Jabaliya', 'Taqtoqa Jabaliya'),
        t('Izran rifains (chants poétiques amazighs au bendir)', 'Rifian Izran poetic songs with bendir drum', 'Izran rifeños con bendir', 'Izran del Rif con bendir', 'Rif-Izran mit Bendir-Trommel', 'Rif-Izran met bendir-trommel'),
      ],
    },
    signature: {
      summary: t(
        'Carrefour entre l’Afrique et l’Europe : calme, élégance, goût pour les cafés face à la mer (Café Hafa) et fierté montagnarde du Rif.',
        'Crossroads of Africa and Europe: laid-back elegance, cliffside sea cafés like Café Hafa, and proud Rif mountain identity.',
        'Cruce entre África y Europa: elegancia serena, cafés frente al mar y orgullo del Rif.',
        'Crocevia tra Africa ed Europa: eleganza rilassata, caffè vista mare e orgoglio del Rif.',
        'Kreuzung zwischen Afrika und Europa: entspannte Eleganz, Meer-Cafés und stolze Rif-Kultur.',
        'Kruispunt van Afrika en Europa: ontspannen elegantie, zeecafés en trotse Rif-cultuur.'
      ),
      traits: [
        t('Le bleu iconique de Chefchaouen et les plages turquoise d’Al Hoceima', 'Chefchaouen’s blue alleys & Al Hoceima turquoise coves', 'Calles azules de Chefchaouen y calas de Alhucemas', 'Vicoli blu di Chefchaouen e mare di Al Hoceima', 'Blaue Gassen in Chefchaouen & Buchten von Al Hoceima', 'Blauwe straatjes van Chefchaouen & baaien van Al Hoceima'),
        t('La promenade du soir sur la corniche et les cafés panoramiques', 'Evening corniche strolls & panoramic mint tea cafés', 'Paseos al atardecer y cafés con vistas al estrecho', 'Passeggiate serali e caffè panoramici', 'Abendspaziergänge an der Corniche', 'Avondwandelingen langs de boulevard'),
      ],
    },
    tips: [
      t('Dire « a khawa » ou « ntina » à Tanger fait immédiatement sourire les locaux !', 'Saying "a khawa" or "ntina" in Tangier wins instant smiles!', 'Decir «a khawa» o «ntina» en Tánger saca una sonrisa al instante.', 'Dire «a khawa» o «ntina» a Tangeri fa subito sorridere.', '„A khawa“ oder „ntina“ in Tanger sorgt sofort für ein Lächeln!', '"A khawa" of "ntina" zeggen in Tanger levert direct een glimlach op!'),
      t('Goûte un bol de bissara fumante avec du pain chaud le matin pour quelques dirhams.', 'Try a steaming bowl of bissara with warm bread in the morning for just a few dirhams.', 'Prueba un bol de bissara caliente por la mañana con pan recién hecho.', 'Assaggia la bissara calda al mattino con pane fresco.', 'Probiere morgens eine heiße Schale Bissara mit frischem Brot.', 'Proef ’s ochtends een warme kom bissara met vers brood.'),
    ],
  },
  {
    id: 'oriental',
    name: t('L’Oriental', 'The Oriental (East)', 'La Región Oriental', 'L’Orientale', 'Der Orient (Osten)', 'De Oriëntale (Oosten)'),
    cities: ['Oujda', 'Nador', 'Berkane', 'Figuig'],
    tagline: t(
      'Hospitalité légendaire, capitale de la Reggada, clémentines de Berkane et oasis de Figuig',
      'Legendary hospitality, birthplace of Reggada dance, Berkane clementines and Figuig oasis',
      'Hospitalidad legendaria, cuna de la Reggada, clementinas de Berkane y oasis de Figuig',
      'Ospitalità leggendaria, culla della Reggada, clementine di Berkane e oasi di Figuig',
      'Legendäre Gastfreundschaft, Heimat der Reggada, Berkane-Mandarinen und Oase Figuig',
      'Legendarische gastvrijheid, bakermat van Reggada, Berkane-mandarijnen en Figuig-oase'
    ),
    color: '#0D8A6A',
    hoverColor: '#0A6E54',
    softBg: '#EBF8F2',
    svgPath: 'M 348 55 L 362 48 L 382 50 L 388 66 L 394 118 L 402 152 L 366 152 L 350 122 L 345 90 L 334 68 Z',
    labelPoint: { x: 371, y: 105 },
    cityDots: [
      { name: 'Nador', x: 362, y: 52, labelDx: -4, labelDy: -8 },
      { name: 'Oujda', x: 384, y: 69, labelDx: -40, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'On y retrouve la blouza oujdia (robe traditionnelle brillante et brodée de perles portée lors des fêtes), la gandoura fluide et les tenues amazighes rifaines autour de Nador.',
        'Famous for the sparkling beaded Blouza Oujdia worn at weddings, breezy gandouras, and Amazigh attire around Nador.',
        'Famosa por la blouza oujdia bordada con perlas para bodas, la gandura y el traje amazigh en Nador.',
        'Celebre per la blouza oujdia ricamata di perle, la gandoura leggera e gli abiti amazigh di Nador.',
        'Bekannt für die mit Perlen bestickte Blouza Oujdia bei Hochzeiten, luftige Gandouras und Amazigh-Trachten.',
        'Beroemd om de met parels geborduurde Blouza Oujdia, luchtige gandoura’s en Amazigh-kleding rond Nador.'
      ),
      highlights: [
        t('Blouza oujdia brodée de sequins et perles (symbole des mariages de l’Est)', 'Beaded Blouza Oujdia wedding gown', 'Blouza oujdia bordada con perlas', 'Blouza oujdia ricamata', 'Perlenbestickte Blouza Oujdia', 'Geborduurde Blouza Oujdia'),
        t('Gandoura estivale légère & chèche dans les oasis de Figuig', 'Light summer gandoura & desert scarf in Figuig', 'Gandura ligera y turbante en Figuig', 'Gandoura leggera e turbante a Figuig', 'Leichte Gandoura & Tuch in Figuig', 'Lichte gandoura & sjaal in Figuig'),
      ],
    },
    speech: {
      summary: t(
        'Le parler oujdi est vif, direct et chaleureux : il utilise beaucoup le son « G » (gal = il a dit), « wah » pour « oui », et « ki rak » pour « comment vas-tu » ! À Nador et Berkane, le tarifit et la darija orientale cohabitent au quotidien.',
        'Oujdi Darija is lively, warm, and direct: it favors a hard "G" ("gal" = he said), uses "wah" for "yes", and greets with "ki rak?"! Around Nador, Tarifit and Eastern Darija blend daily.',
        'El habla oujdi es directa y cálida: usa mucho la «G» («gal»), dice «wah» por sí y saluda con «ki rak?». En Nador convive con el tarifit.',
        'Il parlato di Oujda è vivace e diretto: usa la «G» («gal»), dice «wah» per sì e saluta con «ki rak?». A Nador convive col tarifit.',
        'Oujda-Darija ist lebhaft und direkt: man sagt „wah“ für Ja, „ki rak?“ für Wie geht’s, und spricht das Q oft als „G“.',
        'Oujda-Darija is levendig en direct: men zegt "wah" voor ja, "ki rak?" voor hoe gaat het, en gebruikt vaak een harde "G".'
      ),
      expressions: [
        {
          id: 'oriental_1',
          darijaLatin: 'Wah a khouya, ki rak dayr?',
          darijaArabic: 'واه أخويا، كي راك داير؟',
          meaning: t('Oui mon frère, comment tu vas ?', 'Yes brother, how are you doing?', 'Sí hermano, ¿cómo estás?', 'Sì fratello, come stai?', 'Ja Bruder, wie geht es dir?', 'Ja broer, hoe gaat het met je?'),
          note: t('« Wah » (oui) et « ki rak » sont typiques d’Oujda et Berkane !', '"Wah" (yes) and "ki rak" are pure Oujda & Berkane!', '«Wah» y «ki rak» son típicos de Oujda y Berkane.', '«Wah» e «ki rak» sono tipici di Oujda e Berkane.', '„Wah“ und „ki rak“ sind typisch für Oujda & Berkane!', '"Wah" en "ki rak" zijn typisch Oujda en Berkane!'),
        },
        {
          id: 'oriental_2',
          darijaLatin: 'Mer7ba bik, koulchi dyalek!',
          darijaArabic: 'مرحبا بيك، كلشي ديالك!',
          meaning: t('Bienvenue, tout est à toi !', 'Welcome, everything here is yours!', '¡Bienvenido, todo es tuyo!', 'Benvenuto, tutto è tuo!', 'Willkommen, alles gehört dir!', 'Welkom, alles is van jou!'),
          note: t('Reflète la générosité proverbiale de l’Oriental.', 'Captures the legendary generosity of Eastern Morocco.', 'Refleja la generosidad legendaria del Este.', 'Esprime la generosità leggendaria dell’Est.', 'Zeigt die legendäre Großzügigkeit des Ostens.', 'Weerspiegelt de beroemde gastvrijheid van het Oosten.'),
        },
      ],
    },
    food: {
      summary: t(
        'Terre de grillades, d’agrumes sucrés de Berkane, de Karan chaud et de Bakbouka parfumée aux herbes.',
        'Land of sizzling grills, sweet Berkane clementines, hot Karan chickpea pie, and herb-filled Bakbouka.',
        'Tierra de carnes a la brasa, clementinas de Berkane, Karan caliente y Bakbouka.',
        'Terra di grigliate, clementine di Berkane, Karan caldo e Bakbouka.',
        'Land der Grillgerichte, süßen Berkane-Mandarinen, warmem Karan und Bakbouka.',
        'Land van grillspecialiteiten, zoete Berkane-mandarijnen, warme Karan en Bakbouka.'
      ),
      dishes: [
        t('Karan + Barida (flan de pois chiches au cumin servi avec un jus de citron frais)', 'Karan & Barida (chickpea tart with cumin & fresh lemonade)', 'Karan y Barida (tarta de garbanzo con limonada)', 'Karan e Barida (torta di ceci con limonata)', 'Karan & Barida (Kichererbsenkuchen mit Limonade)', 'Karan & Barida (kikkererwtentaart met limonade)'),
        t('Berkoukech (gros grains de couscous roulés à la main en bouillon épicé)', 'Berkoukech (hand-rolled giant couscous in spiced broth)', 'Berkoukech (cuscús grueso en caldo especiado)', 'Berkoukech (cuscus grosso in brodo speziato)', 'Berkoukech (grober Couscous in würziger Brühe)', 'Berkoukech (grove couscous in kruidige bouillon)'),
        t('Clémentines de Berkane & dattes des palmeraies de Figuig', 'Berkane clementines & Figuig oasis dates', 'Clementinas de Berkane y dátiles de Figuig', 'Clementine di Berkane e datteri di Figuig', 'Berkane-Mandarinen & Datteln aus Figuig', 'Berkane-mandarijnen & dadels uit Figuig'),
      ],
    },
    music: {
      summary: t(
        'Impossible de rester assis ! L’Oriental fait vibrer tout le Maroc avec la Reggada (danse d’épaules guerrière festive), le Raï oujdi et le Gharnati.',
        'Impossible to sit still! The East electrifies Morocco with Reggada (festive shoulder dance), Oujdi Raï, and Gharnati.',
        '¡Imposible quedarse quieto! Reina la Reggada (baile de hombros), el Raï de Oujda y el Gharnati.',
        'Impossibile restare seduti: Reggada (danza delle spalle), Raï di Oujda e Gharnati.',
        'Unmöglich sitzen zu bleiben! Reggada (Schultertanz), Oujdi-Raï und Gharnati reißen alle mit.',
        'Onmogelijk stil te zitten! Reggada (schouderdans), Oujdi-Raï en Gharnati zorgen overal voor feest.'
      ),
      styles: [
        t('Reggada (bendir, zammar, gasba et mouvements d’épaules synchronisés)', 'Reggada (drums, flute & rhythmic shoulder dance)', 'Reggada (baile de hombros y percusión)', 'Reggada (danza delle spalle e percussioni)', 'Reggada (Schultertanz & Trommeln)', 'Reggada (schouderdans & trommels)'),
        t('Raï oujdi & Aarfa (chants festifs de mariage)', 'Oujdi Raï & Aarfa wedding songs', 'Raï oujdi y Aarfa', 'Raï oujdi e Aarfa', 'Oujdi-Raï & Aarfa', 'Oujdi-Raï & Aarfa'),
      ],
    },
    signature: {
      summary: t(
        'Sens aigu de la fête, accueil fraternel sans chichi, et contraste saisissant entre plages de Saïdia et dunes/palmeraies de Figuig.',
        'Electric sense of celebration, no-frills warmth, and striking contrast from Saïdia beaches to Figuig’s seven oases.',
        'Pasión por la fiesta, cercanía sincera y contraste entre playas de Saïdia y oasis de Figuig.',
        'Spirito festoso, accoglienza sincera e contrasto tra mare di Saïdia e oasi di Figuig.',
        'Lebensfreude, herzliche Direktheit und Kontraste von Saïdias Stränden bis zu den Oasen von Figuig.',
        'Feestvreugde, oprechte warmte en contrasten tussen de stranden van Saïdia en de oases van Figuig.'
      ),
      traits: [
        t('La danse Reggada présente dans presque tous les mariages marocains', 'Reggada dance performed at weddings nationwide', 'La danza Reggada presente en bodas de todo Marruecos', 'La danza Reggada nei matrimoni di tutto il Paese', 'Der Reggada-Tanz auf Hochzeiten im ganzen Land', 'De Reggada-dans op bruiloften in heel Marokko'),
        t('Les ksour centenaires et sources naturelles de l’oasis de Figuig', 'Centuries-old ksour & natural springs of Figuig', 'Antiguos ksour y manantiales de Figuig', 'Antichi ksour e sorgenti di Figuig', 'Jahrhundertealte Ksour in Figuig', 'Eeuwenoude ksour en bronnen van Figuig'),
      ],
    },
    tips: [
      t('Dans un mariage oriental, bouge les épaules en rythme dès que la Reggada démarre : succès garanti !', 'At an Oriental wedding, bounce your shoulders on beat when Reggada starts — instant applause!', 'En una boda oriental, mueve los hombros al ritmo de la Reggada: ¡éxito seguro!', 'A un matrimonio orientale muovi le spalle a ritmo di Reggada!', 'Bei einer Hochzeit im Osten einfach die Schultern zur Reggada bewegen!', 'Beweeg je schouders op het ritme zodra de Reggada begint: gegarandeerd succes!'),
      t('Demande un sandwich « Karan » bien chaud saupoudré de cumin dans la médina d’Oujda.', 'Grab a hot "Karan" sandwich dusted with cumin in Oujda’s medina.', 'Prueba un bocadillo de «Karan» caliente con comino en Oujda.', 'Prova un panino con «Karan» caldo e cumino a Oujda.', 'Probier ein warmes „Karan“-Sandwich mit Kreuzkümmel in Oujda.', 'Probeer een warm broodje "Karan" met komijn in Oujda.'),
    ],
  },
  {
    id: 'fes_meknes',
    name: t('Fès · Meknès · Moyen Atlas', 'Fez · Meknes · Middle Atlas', 'Fez · Mequinez · Atlas Medio', 'Fès · Meknès · Medio Atlante', 'Fès · Meknès · Mittlerer Atlas', 'Fez · Meknes · Midden-Atlas'),
    cities: ['Fès', 'Meknès', 'Ifrane', 'Taza'],
    tagline: t(
      'Capitale spirituelle et artisanale, tarbouche fassi d’Asad, haute gastronomie et cèdres d’Ifrane',
      'Spiritual & craft capital, Asad’s Fassi tarbouche, royal gastronomy and Ifrane’s cedar forests',
      'Capital espiritual y artesanal, tarbush fasi de Asad, alta cocina y cedros de Ifrane',
      'Capitale spirituale e artigiana, tarbush fassi di Asad, alta cucina e cedri di Ifrane',
      'Spirituelle & Handwerkshauptstadt, Asads Fassi-Tarbouche, Königsküche und Zedern von Ifrane',
      'Spirituele & ambachtshoofdstad, Asads Fassi-tarbouche, topgastronomie en ceders van Ifrane'
    ),
    color: '#C28200',
    hoverColor: '#9A6700',
    softBg: '#FFF6DF',
    svgPath: 'M 281 68 L 306 68 L 334 68 L 345 90 L 350 122 L 328 134 L 292 132 L 281 102 Z',
    labelPoint: { x: 314, y: 108 },
    cityDots: [
      { name: 'Fès', x: 317, y: 90, labelDx: 6, labelDy: -2 },
      { name: 'Meknès', x: 300, y: 95, labelDx: -46, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Le style impérial par excellence : tarbouche rouge fassi (exactement celui que porte Asad !), djellaba en soie ou laine fine, babouches jaunes en cuir souple (belgha) et caftan fassi brodé au fil de soie (tarz fassi).',
        'Imperial elegance at its finest: the red Fassi tarbouche (just like Asad wears!), fine silk or wool djellaba, soft yellow leather babouches (belgha), and Fassi silk embroidery (tarz fassi).',
        'Elegancia imperial: tarbush rojo fasi (¡como el de Asad!), chilaba fina, babuchas amarillas de cuero y bordado fasi.',
        'Eleganza imperiale: tarbush rosso fassi (come quello di Asad!), djellaba pregiata, babouche gialle e ricamo fassi.',
        'Königliche Eleganz: der rote Fassi-Tarbouche (wie Asad ihn trägt!), edle Djellaba, gelbe Leder-Babouches und Fassi-Stickerei.',
        'Keizerlijke elegantie: de rode Fassi-tarbouche (precies zoals Asad!), fijne djellaba, gele leren babouches en Fassi-borduurwerk.'
      ),
      highlights: [
        t('Tarbouche fassi rouge + djellaba & selham (cape cérémonielle)', 'Red Fassi tarbouche + djellaba & ceremonial selham cape', 'Tarbush fasi rojo + chilaba y selham', 'Tarbush fassi rosso + djellaba e selham', 'Roter Fassi-Tarbouche + Djellaba & Selham', 'Rode Fassi-tarbouche + djellaba & selham'),
        t('Babouches (belgha) en cuir artisanal des tanneries de Fès', 'Handcrafted leather babouches from Fez tanneries', 'Babuchas de cuero de las curtidurías de Fez', 'Babouche in pelle delle concerie di Fès', 'Handgefertigte Leder-Babouches aus Fès', 'Handgemaakte leren babouches uit Fez'),
        t('Caftan brodé « tarz fassi » (point compté géométrique très raffiné)', 'Refined "tarz fassi" geometric embroidered caftan', 'Caftán con bordado geométrico tarz fasi', 'Caftano con ricamo tarz fassi', 'Kaftan mit feiner Tarz-Fassi-Stickerei', 'Kaftan met verfijnd tarz fassi-borduurwerk'),
      ],
    },
    speech: {
      summary: t(
        'Le parler fassi est réputé pour sa grande politesse, ses formules de courtoisie (« Allah y-r7em l-walidin », « Lalla / Sidi ») et sa prononciation douce (le « R » parfois grasseyé et le « Q » qui devient un arrêt glottal « 2 »). Dans le Moyen Atlas (Ifrane, Khénifra), on parle aussi le tamazight.',
        'Fassi speech is renowned for aristocratic courtesy ("Lalla / Sidi") and a soft glottal "2" sound in place of "Q". In the Middle Atlas (Ifrane, Khenifra), Tamazight is also spoken.',
        'El habla fasi destaca por su cortesía («Lalla / Sidi») y su suavidad al pronunciar. En el Atlas Medio también se habla tamazight.',
        'La parlata di Fès è celebre per la cortesia («Lalla / Sidi») e la pronuncia raffinata. Nel Medio Atlante si parla anche tamazight.',
        'Fassi-Darija gilt als besonders höflich („Lalla / Sidi“) mit weichem Klang. Im Mittleren Atlas spricht man auch Tamazight.',
        'Fassi-Darija staat bekend om verfijnde beleefdheid ("Lalla / Sidi") en zachte klanken. In de Midden-Atlas spreekt men ook Tamazight.'
      ),
      expressions: [
        {
          id: 'fes_1',
          darijaLatin: 'Mer7ba bik a sidi, dar darek!',
          darijaArabic: 'مرحبا بيك أ سيدي، الدار دارك!',
          meaning: t('Bienvenue monsieur, fais comme chez toi !', 'Welcome sir, make yourself at home!', '¡Bienvenido señor, esta es su casa!', 'Benvenuto signore, fai come a casa tua!', 'Willkommen mein Herr, fühl dich wie zu Hause!', 'Welkom meneer, doe alsof je thuis bent!'),
          note: t('Formule d’hospitalité fassie élégante et chaleureuse.', 'Classic refined Fez hospitality greeting.', 'Fórmula clásica de hospitalidad en Fez.', 'Classica formula di ospitalità di Fès.', 'Klassische höfliche Begrüßung aus Fès.', 'Klassieke gastvrije begroeting uit Fez.'),
        },
        {
          id: 'fes_2',
          darijaLatin: 'Tbarkellah 3lik, bssa7a w ra7a!',
          darijaArabic: 'تبارك الله عليك، بالصحة والراحة!',
          meaning: t('Bravo à toi, profite bien !', 'Well done, enjoy in good health!', '¡Bravo, que lo disfrutes!', 'Complimenti, goditelo!', 'Toll gemacht, genieße es!', 'Knap gedaan, geniet ervan!'),
          note: t('Incontournable à table, après le hammam ou pour féliciter quelqu’un.', 'Essential at meals, after a hammam, or to praise someone.', 'Imprescindible en la mesa o para felicitar.', 'Essenziale a tavola o per fare complimenti.', 'Unverzichtbar beim Essen oder zum Loben.', 'Onmisbaar aan tafel of om iemand te complimenteren.'),
        },
      ],
    },
    food: {
      summary: t(
        'Fès est considérée comme la capitale gastronomique du Maroc : équilibre subtil du sucré-salé, épices rares (ras el hanout) et pâtisseries royales.',
        'Fez is Morocco’s culinary capital: delicate sweet-and-savory balance, noble spices (ras el hanout), and royal pastries.',
        'Fez es la capital gastronómica de Marruecos: equilibrio agridulce, especias y repostería real.',
        'Fès è la capitale gastronomica del Marocco: equilibrio dolce-salato, spezie pregiate e pasticceria reale.',
        'Fès gilt als kulinarische Hauptstadt Marokkos: feine süß-salzige Aromen, Ras el Hanout und edles Gebäck.',
        'Fez is de culinaire hoofdstad van Marokko: verfijnde zoet-hartige gerechten, ras el hanout en koninklijk gebak.'
      ),
      dishes: [
        t('Pastilla fassie (feuilleté croustillant poulet/pigeon, amandes, fleur d’oranger et cannelle)', 'Fez Pastilla (crispy pastry with chicken, almonds, cinnamon & orange blossom)', 'Pastela de Fez con almendras y canela', 'Pastilla di Fès con mandorle e cannella', 'Fès-Pastilla mit Mandeln & Zimt', 'Fez-pastilla met amandelen en kaneel'),
        t('Rfissa & Tajine de bœuf aux pruneaux caramélisés et amandes grillées', 'Rfissa & caramelized prune-and-almond beef tagine', 'Rfissa y tayín de ternera con ciruelas y almendras', 'Rfissa e tajine di manzo con prugne e mandorle', 'Rfissa & Rindfleisch-Tajine mit Pflaumen & Mandeln', 'Rfissa & rundvleestajine met pruimen en amandelen'),
        t('Kaab el Ghazal (cornes de gazelle) & Chebakia au miel', 'Gazelle horns (Kaab el Ghazal) & honey Chebakia', 'Cuernos de gacela y Chebakia con miel', 'Corni di gazzella e Chebakia al miele', 'Gazellenhörner & Honig-Chebakia', 'Gazellehoorntjes & honing-Chebakia'),
      ],
    },
    music: {
      summary: t(
        'Haut lieu du Malhoun (poésie chantée de Meknès et Fès), du Samaa soufi et de l’Ahidous du Moyen Atlas.',
        'Heartland of Malhoun sung poetry, Sufi Samaa, and Middle Atlas Ahidous circle dances.',
        'Cuna del Malhoun, cantos sufíes Samaa y danzas Ahidous del Atlas Medio.',
        'Patria del Malhoun, canti sufi Samaa e danze Ahidous del Medio Atlante.',
        'Zentrum von Malhoun-Poesie, Sufi-Samaa und Ahidous-Tänzen im Mittleren Atlas.',
        'Hart van Malhoun-poëzie, Sufi-Samaa en Ahidous-dansen uit de Midden-Atlas.'
      ),
      styles: [
        t('Malhoun & Musique sacrée (Festival de Fès des Musiques Sacrées)', 'Malhoun & Fez Sacred Music tradition', 'Malhoun y músicas sagradas de Fez', 'Malhoun e musiche sacre di Fès', 'Malhoun & Festival sakraler Musik', 'Malhoun & sacrale muziek van Fez'),
        t('Ahidous du Moyen Atlas (chants collectifs amazighs en cercle)', 'Middle Atlas Ahidous collective circle dance', 'Ahidous del Atlas Medio', 'Ahidous del Medio Atlante', 'Ahidous aus dem Mittleren Atlas', 'Ahidous uit de Midden-Atlas'),
      ],
    },
    signature: {
      summary: t(
        'La plus grande médina piétonne du monde (Fès el-Bali), l’université Al Quaraouiyine (859), les maîtres artisans du zellige et les forêts enneigées d’Ifrane.',
        'Home to the world’s largest car-free medina (Fez el-Bali), Al Quaraouiyine University (859), master zellige artisans, and snowy Ifrane.',
        'La medina peatonal más grande del mundo, la universidad Al Quaraouiyine (859) y los bosques de cedros de Ifrane.',
        'La più grande medina pedonale del mondo, l’università Al Quaraouiyine (859) e i boschi di Ifrane.',
        'Größte autofreie Medina der Welt, Universität Al-Qarawīyīn (859), Zellige-Meister und das verschneite Ifrane.',
        'Grootste autovrije medina ter wereld, Al Quaraouiyine-universiteit (859), zellige-meesters en het groene Ifrane.'
      ),
      traits: [
        t('Artisanat du zellige (mosaïque taillée à la main), cuivre ciselé et poterie bleue de Fès', 'Hand-chiseled zellige mosaic, brassware & blue Fez pottery', 'Zellige tallado a mano y cerámica azul de Fez', 'Zellige intagliato a mano e ceramica blu di Fès', 'Handgeschlagenes Zellige & blaue Fès-Keramik', 'Handgekapte zellige & blauw aardewerk uit Fez'),
        t('Cèdres millénaires d’Azrou et macaques de Barbarie dans le Moyen Atlas', 'Ancient cedar forests & Barbary macaques in Azrou', 'Bosques de cedros de Azrou y macacos', 'Foreste di cedri di Azrou e bertucce', 'Zedernwälder von Azrou & Berberaffen', 'Oude cederbossen van Azrou & berberapen'),
      ],
    },
    tips: [
      t('Dans les ruelles étroites de la médina de Fès, quand tu entends « Balak ! » (Attention !), serre-toi sur le côté pour laisser passer les ânes chargés.', 'In Fez medina, when you hear "Balak!" (Watch out!), step aside for loaded donkeys.', 'En la medina de Fez, si oyes «¡Balak!», apártate para dejar pasar los burros de carga.', 'Nella medina di Fès, quando senti «Balak!», fai spazio agli asini da carico.', 'Wenn du in der Medina „Balak!“ hörst, tritt kurz zur Seite für die Packesel.', 'Hoor je "Balak!" in de medina van Fez? Ga even opzij voor de lastezels.'),
      t('Emporte une veste si tu visites Ifrane : il peut y neiger en hiver !', 'Pack a warm jacket for Ifrane — it actually snows there in winter!', 'Lleva abrigo en Ifrane: ¡nieva en invierno!', 'Porta una giacca a Ifrane: d’inverno nevica!', 'Für Ifrane eine Jacke einpacken — im Winter liegt dort Schnee!', 'Neem een jas mee naar Ifrane: ’s winters sneeuwt het daar!'),
    ],
  },
  {
    id: 'casa_rabat',
    name: t('Rabat · Casablanca · Doukkala', 'Rabat · Casablanca · Doukkala', 'Rabat · Casablanca · Doukkala', 'Rabat · Casablanca · Doukkala', 'Rabat · Casablanca · Doukkala', 'Rabat · Casablanca · Doukkala'),
    cities: ['Rabat', 'Casablanca', 'El Jadida', 'Safi'],
    tagline: t(
      'Cœur économique et politique, darija « standard » moderne, passion du football et océan Atlantique',
      'Economic & royal capital axis, modern mainstream Darija, football fever and Atlantic coast',
      'Motor económico y capital, dariya moderna, pasión por el fútbol y costa atlántica',
      'Cuore economico e capitale, darija moderna, febbre da calcio e costa atlantica',
      'Wirtschafts- & Hauptstadtregion, modernes Standard-Darija, Fußballfieber und Atlantikküste',
      'Economisch & politiek hart, modern standaard-Darija, voetbalpassie en Atlantische kust'
    ),
    color: '#009966',
    hoverColor: '#007A52',
    softBg: '#EBF8F2',
    svgPath: 'M 281 68 L 281 102 L 292 132 L 254 148 L 220 146 L 239 114 L 257 102 L 274 89 Z',
    labelPoint: { x: 256, y: 124 },
    cityDots: [
      { name: 'Rabat', x: 274, y: 89, labelDx: -42, labelDy: -4 },
      { name: 'Casa', x: 257, y: 105, labelDx: -38, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Mélange vibrant entre mode urbaine contemporaine au quotidien et élégance traditionnelle le vendredi ou les jours de fête (djellaba moderne, jabador, caftan couture de Casablanca et broderie Rbati).',
        'A dynamic mix of contemporary street style by day and sharp tradition on Fridays and holidays: modern tailored djellaba, jabador, haute-couture Casablanca caftans, and Rbati embroidery.',
        'Mezcla vibrante de moda urbana actual y elegancia tradicional los viernes y fiestas (chilaba moderna, caftán y bordado rbati).',
        'Mix dinamico tra moda urbana moderna e tradizione il venerdì e nelle feste (djellaba moderna, caftano e ricamo rbati).',
        'Lebendiger Mix aus moderner Stadtmode und eleganter Tradition am Freitag (moderne Djellaba, Kaftan & Rbati-Stickerei).',
        'Levendige mix van moderne stadsmode en traditie op vrijdag en feestdagen (moderne djellaba, kaftan & Rbati-borduurwerk).'
      ),
      highlights: [
        t('Djellaba urbaine moderne portée le vendredi pour le couscous en famille', 'Modern tailored djellaba worn for Friday family couscous', 'Chilaba urbana moderna del viernes', 'Djellaba urbana moderna del venerdì', 'Moderne Djellaba für den Familien-Freitag', 'Moderne djellaba op vrijdag'),
        t('Broderie rbati (motifs floraux colorés) & haute couture marocaine', 'Floral Rbati embroidery & Moroccan haute couture', 'Bordado rbati floral y alta costura', 'Ricamo floreale rbati e alta moda', 'Florale Rbati-Stickerei & marokkanische Couture', 'Bloemrijk Rbati-borduurwerk'),
      ],
    },
    speech: {
      summary: t(
        'C’est la darija la plus comprise dans tout le Maroc (télé, cinéma, réseaux sociaux) ! Très rythmée à Casablanca (« khouya », « sat / sata », « wa3er ») et fluide dans le mélange naturel darija-français.',
        'The most universally understood Darija across Morocco (TV, cinema, social media)! Energetic in Casablanca ("khouya", "sat", "wa3er") with effortless Darija-French blending.',
        'Es la dariya más entendida en todo el país (tele, cine, redes): rápida y expresiva en Casablanca («khouya», «wa3er»).',
        'È il darija più compreso in tutto il Marocco (TV, cinema, social): ritmato a Casablanca («khouya», «wa3er»).',
        'Das landesweit verständlichste Darija (TV, Kino, Social Media): schnell und ausdrucksstark in Casablanca („khouya“, „wa3er“).',
        'Het meest begrepen Darija in heel Marokko (tv, film, social media): energiek in Casablanca ("khouya", "wa3er").'
      ),
      expressions: [
        {
          id: 'casa_1',
          darijaLatin: 'Safi a khouya, had chi wa3er bzzaf!',
          darijaArabic: 'صافي أخويا، هاد الشي واعر بزاف!',
          meaning: t('C’est bon mon frère, ce truc est trop bien !', 'Awesome bro, this is seriously amazing!', '¡Genial hermano, esto es increíble!', 'Perfetto fratello, questa cosa è pazzesca!', 'Alles klar Bruder, das ist richtig stark!', 'Top broer, dit is echt geweldig!'),
          note: t('« Safi » (c’est bon / ok) et « wa3er » (génial) sont les rois de Casa-Rabat !', '"Safi" (all good) & "wa3er" (awesome) rule Casablanca & Rabat!', '«Safi» y «wa3er» suenan a cada minuto en Casa y Rabat.', '«Safi» e «wa3er» dominano a Casa e Rabat.', '„Safi“ und „wa3er“ hört man in Casa & Rabat überall!', '"Safi" en "wa3er" hoor je overal in Casa en Rabat!'),
        },
        {
          id: 'casa_2',
          darijaLatin: 'Dima Maroc, dima l-Mountakhab!',
          darijaArabic: 'ديما المغرب، ديما المنتخب!',
          meaning: t('Toujours le Maroc, vive l’équipe nationale !', 'Morocco forever, go national team!', '¡Siempre Marruecos, viva la selección!', 'Sempre Marocco, forza nazionale!', 'Immer Marokko, auf geht’s Nationalelf!', 'Altijd Marokko, hup nationale elftal!'),
          note: t('À Casa, la passion du foot (derby Wydad / Raja et Lions de l’Atlas) est électrique.', 'In Casablanca, football passion (Wydad/Raja derby & Atlas Lions) is electric.', 'En Casablanca la pasión por el fútbol es legendaria.', 'A Casablanca la passione calcistica è elettrica.', 'In Casablanca ist die Fußballbegeisterung legendär.', 'In Casablanca is de voetbalpassie ongekend.'),
        },
      ],
    },
    food: {
      summary: t(
        'Sardines grillées au port de Safi et Casablanca, grands plateaux de fruits de mer atlantiques, street-food créative et couscous royal du vendredi.',
        'Grilled sardines in Safi & Casablanca, Atlantic seafood platters, vibrant street food, and Friday royal couscous.',
        'Sardinas a la brasa en Safi y Casablanca, mariscos del Atlántico, comida callejera y cuscús del viernes.',
        'Sardine alla griglia a Safi e Casablanca, pesce dell’Atlantico, street food e cuscus del venerdì.',
        'Gegrillte Sardinen aus Safi & Casablanca, Atlantik-Meeresfrüchte, Streetfood und Freitags-Couscous.',
        'Gegrilde sardines uit Safi & Casablanca, Atlantische zeevruchten, streetfood en vrijdagscouscous.'
      ),
      dishes: [
        t('Sardines farcies à la chermoula (Safi est la capitale mondiale de la sardine !)', 'Chermoula-stuffed sardines (Safi is the sardine capital!)', 'Sardinas rellenas con chermoula de Safi', 'Sardine ripiene alla chermoula di Safi', 'Mit Chermoula gefüllte Sardinen aus Safi', 'Met chermoula gevulde sardines uit Safi'),
        t('Couscous aux sept légumes (l-kouskous b seb3a khdari) du vendredi', 'Friday seven-vegetable couscous', 'Cuscús de siete verduras del viernes', 'Cuscus alle sette verdure del venerdì', 'Freitags-Couscous mit sieben Gemüsesorten', 'Vrijdagscouscous met zeven groenten'),
        t('Maakouda (beignets de pommes de terre) & jus d’avocat aux fruits secs (Zaazaa)', 'Maakouda potato fritters & Zaazaa avocado smoothie', 'Maakouda y batido Zaazaa de aguacate', 'Maakouda e frullato Zaazaa di avocado', 'Maakouda-Kartoffelpuffer & Zaazaa-Avocado-Shake', 'Maakouda & Zaazaa-avocadoshake'),
      ],
    },
    music: {
      summary: t(
        'Chaâbi populaire survolté, grands classiques de Nass El Ghiwane (nés à Hay Mohammadi à Casablanca), et nouvelle scène rap/fusion marocaine.',
        'High-energy Chaabi, legendary Nass El Ghiwane (born in Casablanca’s Hay Mohammadi), and Morocco’s thriving modern rap & fusion scene.',
        'Chaâbi popular, el legendario grupo Nass El Ghiwane (de Casablanca) y el rap marroquí actual.',
        'Chaâbi festoso, i leggendari Nass El Ghiwane e la nuova scena rap/fusion marocchina.',
        'Mitreißender Chaabi, die Legenden Nass El Ghiwane und Marokkos moderne Rap- & Fusion-Szene.',
        'Opzwepende Chaabi, de legendarische Nass El Ghiwane en de moderne Marokkaanse rap- en fusionscene.'
      ),
      styles: [
        t('Chaâbi marocain & Aïta des plaines de Doukkala-Abda', 'Moroccan Chaabi & Doukkala-Abda Aïta', 'Chaâbi y Aïta de Doukkala', 'Chaâbi e Aïta di Doukkala', 'Chaabi & Aïta aus Doukkala', 'Chaabi & Aïta uit Doukkala'),
        t('Nass El Ghiwane & scène urbaine casablancaise', 'Nass El Ghiwane & Casablanca urban music', 'Nass El Ghiwane y música urbana', 'Nass El Ghiwane e scena urbana', 'Nass El Ghiwane & urbane Musik', 'Nass El Ghiwane & stadsmuziek'),
      ],
    },
    signature: {
      summary: t(
        'Le Maroc moderne et dynamique : la monumentale Mosquée Hassan II sur l’océan, la Kasbah des Oudayas à Rabat, la poterie de Safi et la ferveur du football.',
        'Modern, energetic Morocco: Hassan II Mosque rising over the Atlantic, Rabat’s Kasbah of the Udayas, Safi ceramics, and unmatched football fervor.',
        'El Marruecos moderno: Mezquita Hassan II sobre el océano, Kasbah de los Oudayas en Rabat y pasión futbolera.',
        'Il Marocco moderno: Moschea Hassan II sull’oceano, Kasbah degli Oudaya a Rabat e passione per il calcio.',
        'Das moderne Marokko: Hassan-II.-Moschee am Atlantik, Kasbah der Udayas in Rabat, Keramik aus Safi und Fußballfieber.',
        'Modern Marokko: Hassan II-moskee aan zee, Kasbah van de Oudayas in Rabat, aardewerk uit Safi en voetbalgekte.'
      ),
      traits: [
        t('Le TGV Al Boraq (plus rapide d’Afrique) relie Tanger, Rabat et Casablanca', 'Al Boraq high-speed rail linking Tangier, Rabat & Casablanca', 'Tren de alta velocidad Al Boraq', 'Treno ad alta velocità Al Boraq', 'Hochgeschwindigkeitszug Al Boraq', 'Hogesnelheidstrein Al Boraq'),
        t('Céramique polychrome de Safi & cité portugaise d’El Jadida', 'Safi colorful ceramics & El Jadida historic cistern', 'Cerámica de Safi y ciudad histórica de El Jadida', 'Ceramiche di Safi e cittadella di El Jadida', 'Bunte Keramik aus Safi & Festung El Jadida', 'Kleurrijk aardewerk uit Safi & El Jadida'),
      ],
    },
    tips: [
      t('Apprendre la darija de Casa-Rabat te permet d’être compris partout au Maroc sans effort !', 'Casa-Rabat Darija is understood effortlessly in every corner of Morocco!', 'Con la dariya de Casa-Rabat te entenderán en todo Marruecos.', 'Con il darija di Casa-Rabat ti capiranno in tutto il Marocco.', 'Mit Casa-Rabat-Darija wirst du überall in Marokko mühelos verstanden.', 'Met Casa-Rabat-Darija word je overal in Marokko direct begrepen.'),
      t('À Rabat, bois un thé à la menthe au Café Maure de la Kasbah des Oudayas face à l’embouchure du Bouregreg.', 'In Rabat, sip mint tea at Café Maure inside the Kasbah of the Udayas overlooking the river.', 'En Rabat, toma un té en el Café Maure de los Oudayas.', 'A Rabat bevi un tè al Café Maure nella Kasbah degli Oudaya.', 'Trinke in Rabat einen Minztee im Café Maure in der Kasbah der Udayas.', 'Drink in Rabat muntthee bij Café Maure in de Kasbah van de Oudayas.'),
    ],
  },
  {
    id: 'marrakech_atlas',
    name: t('Marrakech · Haut Atlas · Essaouira', 'Marrakech · High Atlas · Essaouira', 'Marrakech · Alto Atlas · Esauira', 'Marrakech · Alto Atlante · Essaouira', 'Marrakesch · Hoher Atlas · Essaouira', 'Marrakech · Hoge Atlas · Essaouira'),
    cities: ['Marrakech', 'Essaouira', 'Béni Mellal', 'Toubkal'],
    tagline: t(
      'Humour bahjaoui, souks flamboyants, Tanjia de Marrakech, sommets du Haut Atlas et Gnaoua d’Essaouira',
      'Joyful Bahja humor, vibrant souks, slow-cooked Tanjia, High Atlas peaks and Essaouira Gnaoua',
      'Humor bahjaoui, zocos vibrantes, Tanjia, cumbres del Alto Atlas y Gnaoua en Esauira',
      'Umorismo bahjaoui, souk vivaci, Tanjia, vette dell’Alto Atlante e Gnaoua a Essaouira',
      'Fröhlicher Bahja-Humor, bunte Souks, Tanjia, Hoher Atlas und Gnaoua aus Essaouira',
      'Vrolijke Bahja-humor, levendige soeks, Tanjia, Hoge Atlas en Gnaoua uit Essaouira'
    ),
    color: '#D44D27',
    hoverColor: '#B03D1C',
    softBg: '#FDF0EB',
    svgPath: 'M 220 146 L 254 148 L 292 132 L 306 144 L 292 168 L 258 186 L 224 192 L 208 174 Z',
    labelPoint: { x: 252, y: 168 },
    cityDots: [
      { name: 'Marrakech', x: 251, y: 169, labelDx: 6, labelDy: -6 },
      { name: 'Essaouira', x: 211, y: 173, labelDx: -58, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Couleurs chaudes et savoir-faire ancestral : djellaba légère et gandoura estivale à Marrakech, capes de laine tissée (handira / azennar) et bijoux en argent amazighs dans les vallées du Haut Atlas.',
        'Warm colors and ancestral craft: airy summer gandouras in Marrakech, woven wool capes (handira / azennar) and silver Amazigh jewelry in the High Atlas valleys.',
        'Colores cálidos: ganduras ligeras en Marrakech, capas de lana handira y joyería de plata amazigh en el Alto Atlas.',
        'Colori caldi: gandoura leggere a Marrakech, mantelli handira in lana e gioielli d’argento amazigh nell’Alto Atlante.',
        'Warme Farben: luftige Gandouras in Marrakesch, gewebte Wollumhänge (Handira) und Silberschmuck im Hohen Atlas.',
        'Warme kleuren: luchtige gandoura’s in Marrakech, geweven wollen capes (handira) en zilveren Amazigh-sieraden in de Hoge Atlas.'
      ),
      highlights: [
        t('Gandoura ample en coton léger (idéale sous le soleil marrakchi)', 'Breezy cotton gandoura for warm Marrakech days', 'Gandura ligera de algodón', 'Gandoura leggera in cotone', 'Luftige Baumwoll-Gandoura', 'Luchtige katoenen gandoura'),
        t('Handira (cape/couverture tissée à la main) & bijoux d’argent du Haut Atlas', 'Handwoven handira wool cape & High Atlas silver jewelry', 'Capa handira tejida y plata del Atlas', 'Mantello handira e argento dell’Atlante', 'Handgewebte Handira & Silberschmuck', 'Handgeweven handira & zilveren sieraden'),
      ],
    },
    speech: {
      summary: t(
        'L’accent marrakchi (« bahjaoui ») respire la bonne humeur et la taquinerie ! On y adore les blagues, les surnoms affectueux (« a l-3echran », « a sat ») et les négociations pleines d’esprit. Dans le Haut Atlas, le tachelhit (amazigh) est omniprésent.',
        'The Marrakech ("Bahjaoui") accent radiates cheerfulness and wit! Locals love jokes, warm banter, and playful souk haggling. In the High Atlas villages, Tashelhit (Amazigh) is widely spoken.',
        'El acento marrakchi («bahjaoui») rebosa alegría, bromas e ingenio en el zoco. En el Alto Atlas se habla tachelhit (amazigh).',
        'L’accento marrakchi («bahjaoui») sprigiona gioia, battute e ironia. Nell’Alto Atlante si parla tachelhit (amazigh).',
        'Der Marrakesch-Akzent („Bahjaoui“) steckt voller Humor und Schlagfertigkeit. Im Hohen Atlas spricht man zudem Taschelhit (Amazigh).',
        'Het Marrakech-accent ("Bahjaoui") bruist van humor en gevatheid. In de Hoge Atlas spreekt men ook Tashelhit (Amazigh).'
      ),
      expressions: [
        {
          id: 'marrakech_1',
          darijaLatin: 'Mer7ba b l-bahja, koulchi mferfech!',
          darijaArabic: 'مرحبا بالبهجة، كلشي مفرفش!',
          meaning: t('Bienvenue dans la joie, tout le monde est de bonne humeur !', 'Welcome to the joy, everyone is in high spirits!', '¡Bienvenido a la alegría, todo está animado!', 'Benvenuto nella gioia, tutti di buon umore!', 'Willkommen in der Lebensfreude, alle sind gut drauf!', 'Welkom in de vrolijkheid, iedereen is goed gehumeurd!'),
          note: t('« L-Bahja » (la Joie) est le surnom officiel de Marrakech !', '"Al-Bahja" (The Joyful) is Marrakech’s beloved nickname!', '«Al-Bahja» (la Alegría) es el apodo de Marrakech.', '«Al-Bahja» (la Gioia) è il soprannome di Marrakech.', '„Al-Bahja“ (die Fröhliche) ist Marrakeschs Spitzname!', '"Al-Bahja" (de Vrolijke) is de bijnaam van Marrakech!'),
        },
        {
          id: 'marrakech_2',
          darijaLatin: 'Chwiya 3lik a sa7bi, dir liya taman zwin!',
          darijaArabic: 'شوية عليك أصاحبي، دير ليا ثمن زوين!',
          meaning: t('Doucement mon ami, fais-moi un bon prix !', 'Easy my friend, give me a nice price!', '¡Tranquilo amigo, hazme un buen precio!', 'Piano amico, fammi un buon prezzo!', 'Immer mit der Ruhe mein Freund, mach mir einen guten Preis!', 'Rustig aan vriend, maak er een mooie prijs van!'),
          note: t('Phrase magique pour négocier au souk avec le sourire !', 'Magic phrase to haggle at the souk with a big smile!', 'Frase clave para regatear con una sonrisa en el zoco.', 'Frase d’oro per contrattare al souk col sorriso.', 'Der Zaubersatz fürs Handeln im Souk mit Lächeln!', 'Dé zin om met een glimlach af te dingen op de soek!'),
        },
      ],
    },
    food: {
      summary: t(
        'Cuisine généreuse et conviviale : la mythique Tanjia cuite toute la nuit dans les cendres du hammam, les jus d’oranges pressées de Jemaa el-Fna et les poissons grillés d’Essaouira.',
        'Hearty and festive food: iconic Tanjia slow-cooked overnight in hammam embers, fresh orange juice on Jemaa el-Fna, and Essaouira grilled fish.',
        'Cocina generosa: la mítica Tanjia cocida a fuego lento, zumos de Jemaa el-Fna y pescado de Esauira.',
        'Cucina generosa: la celebre Tanjia cotta lentamente nelle braci, spremute di Jemaa el-Fna e pesce di Essaouira.',
        'Herzhafte Küche: legendäre Tanjia über Nacht in der Glut gegart, frische Säfte am Jemaa el-Fna und Fisch in Essaouira.',
        'Royale keuken: beroemde Tanjia langzaam gegaard in de as, verse sappen op Jemaa el-Fna en gegrilde vis in Essaouira.'
      ),
      dishes: [
        t('Tanjia marrakchia (jarre en terre cuite : bœuf ou agneau, citron confit, smen, safran et cumin)', 'Tanjia Marrakchia (clay urn slow-cooked with preserved lemon, saffron & cumin)', 'Tanjia marrakchia en vasija de barro con azafrán y limón', 'Tanjia marrakchia in anfora con zafferano e limone', 'Tanjia Marrakchia aus dem Tontopf mit Safran & Zitrone', 'Tanjia Marrakchia uit een aardewerken kruik met saffraan'),
        t('Méchoui (agneau rôti fondant) & soupe Harira le soir sur la place', 'Slow-roasted Mechoui lamb & evening Harira soup', 'Mechoui de cordero y sopa Harira por la noche', 'Mechoui d’agnello e zuppa Harira la sera', 'Zartes Mechoui-Lamm & Harira-Suppe am Abend', 'Mals Mechoui-lam & Harira-soep in de avond'),
        t('Poissons et crustacés grillés au port d’Essaouira', 'Freshly grilled fish at Essaouira harbor', 'Pescado a la brasa en el puerto de Esauira', 'Pesce grigliato al porto di Essaouira', 'Frisch gegrillter Fisch am Hafen von Essaouira', 'Vers gegrilde vis bij de haven van Essaouira'),
      ],
    },
    music: {
      summary: t(
        'Rythmes hypnotiques de la Daqqa Marrakchia (percussions collectives), spiritualité profonde du Gnaoua (Essaouira) et contes de la place Jemaa el-Fna.',
        'Hypnotic Daqqa Marrakchia drumming, soulful Gnaoua music in Essaouira (guembri & qraqeb), and open-air storytelling on Jemaa el-Fna.',
        'Percusión hipnótica de la Daqqa Marrakchia, música espiritual Gnaoua en Esauira y narradores en Jemaa el-Fna.',
        'Ritmi ipnotici della Daqqa Marrakchia, musica spirituale Gnaoua a Essaouira e cantastorie in piazza.',
        'Hypnotische Daqqa-Marrakchia-Trommeln, spirituelle Gnaoua-Musik in Essaouira und Geschichtenerzähler.',
        'Hypnotische Daqqa Marrakchia, spirituele Gnaoua-muziek in Essaouira en verhalenvertellers op het plein.'
      ),
      styles: [
        t('Gnaoua d’Essaouira (guembri à 3 cordes, castagnettes qraqeb & Festival mondial)', 'Essaouira Gnaoua (guembri lute, qraqeb castanets & world festival)', 'Gnaoua de Esauira (guembri y qraqeb)', 'Gnaoua di Essaouira (guembri e qraqeb)', 'Gnaoua aus Essaouira (Guembri & Qraqeb)', 'Gnaoua uit Essaouira (guembri & qraqeb)'),
        t('Daqqa Marrakchia & Ahwach des montagnes du Haut Atlas', 'Daqqa Marrakchia drums & High Atlas Ahwach', 'Daqqa Marrakchia y Ahwach del Alto Atlas', 'Daqqa Marrakchia e Ahwach dell’Alto Atlante', 'Daqqa Marrakchia & Ahwach im Hohen Atlas', 'Daqqa Marrakchia & Ahwach uit de Hoge Atlas'),
      ],
    },
    signature: {
      summary: t(
        'Ville ocre au pied des sommets enneigés du Toubkal (4 167 m), art de la « Halqa » (théâtre de rue vivant) et brise océanique artistique d’Essaouira.',
        'Ochre-red city beneath snow-capped Mount Toubkal (4,167 m), UNESCO-listed Halqa street theater, and breezy artistic Essaouira.',
        'Ciudad ocre bajo el monte Toubkal (4.167 m), teatro callejero Halqa y la artística Esauira.',
        'Città ocra ai piedi del Toubkal (4.167 m), teatro di strada Halqa e la ventosa Essaouira.',
        'Ockerfarbene Stadt vor dem schneebedeckten Toubkal (4.167 m), Halqa-Straßentheater und windiges Essaouira.',
        'Okerrode stad onder de besneeuwde Toubkal (4.167 m), Halqa-straattheater en kunstzinnig Essaouira.'
      ),
      traits: [
        t('La place Jemaa el-Fna, patrimoine immatériel vivant qui s’anime dès le coucher du soleil', 'Jemaa el-Fna square coming alive every sunset', 'Plaza Jemaa el-Fna al caer la tarde', 'Piazza Jemaa el-Fna viva al tramonto', 'Der Platz Jemaa el-Fna bei Sonnenuntergang', 'Het Jemaa el-Fna-plein bij zonsondergang'),
        t('Le mont Toubkal, toit de l’Afrique du Nord, à seulement 1h30 de Marrakech', 'Mount Toubkal, North Africa’s highest peak, just 90 min away', 'El monte Toubkal, techo del norte de África', 'Il monte Toubkal, tetto del Nord Africa', 'Der Toubkal, höchster Berg Nordafrikas', 'De Toubkal, hoogste berg van Noord-Afrika'),
      ],
    },
    tips: [
      t('Au souk, la négociation est un jeu courtois : garde toujours le sourire et ne te fâche jamais !', 'Souk haggling is a friendly social game — keep smiling and stay relaxed!', 'En el zoco, regatear es un juego amable: ¡siempre con una sonrisa!', 'Al souk contrattare è un gioco cordiale: sorridi sempre!', 'Handeln im Souk ist ein freundliches Spiel — bleib immer entspannt und freundlich!', 'Afdingen op de soek is een vriendelijk spel: blijf altijd glimlachen!'),
      t('À Essaouira, prévois un coupe-vent même en été : c’est la « Cité des Alizés ».', 'Bring a light windbreaker in Essaouira even in summer — the Atlantic breeze is lively!', 'Lleva cortavientos en Esauira incluso en verano.', 'Porta una giacca antivento a Essaouira anche d’estate.', 'Nimm in Essaouira auch im Sommer eine leichte Windjacke mit.', 'Neem in Essaouira ook in de zomer een windjack mee.'),
    ],
  },
  {
    id: 'souss',
    name: t('Souss · Massa · Anti-Atlas', 'Souss · Massa · Anti-Atlas', 'Souss · Massa · Anti-Atlas', 'Souss · Massa · Anti-Atlante', 'Souss · Massa · Anti-Atlas', 'Souss · Massa · Anti-Atlas'),
    cities: ['Agadir', 'Taroudant', 'Tiznit', 'Tafraoute'],
    tagline: t(
      'Cœur amazigh chleuh, huile d’argan dorée, Amlou gourmand, bijoux d’argent de Tiznit et spots de surf',
      'Amazigh Soussi heartland, golden argan oil, rich Amlou, Tiznit silver craft and world-class surf',
      'Corazón amazigh soussi, aceite de argán, Amlou, plata de Tiznit y playas de surf',
      'Cuore amazigh soussi, olio di argan, Amlou, argenti di Tiznit e spiagge da surf',
      'Amazigh-Herzland, goldenes Arganöl, köstliches Amlou, Silber aus Tiznit und Surfstrände',
      'Amazigh-hartland, gouden arganolie, heerlijke Amlou, zilver uit Tiznit en surfstranden'
    ),
    color: '#2D7A5B',
    hoverColor: '#226147',
    softBg: '#EBF8F2',
    svgPath: 'M 208 174 L 224 192 L 258 186 L 254 212 L 262 240 L 228 252 L 200 244 L 212 210 Z',
    labelPoint: { x: 230, y: 222 },
    cityDots: [
      { name: 'Agadir', x: 212, y: 210, labelDx: -46, labelDy: 4 },
      { name: 'Taroudant', x: 235, y: 207, labelDx: 6, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Célèbre pour les babouches brodées de Tafraoute (Idoukan), les fibules et colliers en argent ciselé de Tiznit, les voiles colorés (tamelhaft / lizar) et la djellaba blanche soussie des hommes.',
        'Renowned for embroidered Tafraoute slippers (Idoukan), finely engraved Tiznit silver jewelry, vibrant draped fabrics, and crisp white Soussi men’s djellabas.',
        'Famosa por las babuchas bordadas de Tafraoute (Idoukan), la plata de Tiznit y la chilaba blanca soussi.',
        'Celebre per le babouche ricamate di Tafraoute (Idoukan), l’argento di Tiznit e la djellaba bianca soussi.',
        'Berühmt für bestickte Tafraoute-Pantoffeln (Idoukan), Tiznit-Silberschmuck und weiße Soussi-Djellabas.',
        'Beroemd om geborduurde Tafraoute-slippers (Idoukan), Tiznit-zilverwerk en witte Soussi-djellaba’s.'
      ),
      highlights: [
        t('Idoukan de Tafraoute (babouches colorées en cuir brodé à la main)', 'Hand-embroidered Tafraoute leather slippers (Idoukan)', 'Babuchas bordadas Idoukan de Tafraoute', 'Babouche ricamate Idoukan di Tafraoute', 'Handbestickte Tafraoute-Pantoffeln (Idoukan)', 'Handgeborduurde Tafraoute-slippers'),
        t('Bijoux en argent finement gravés de Tiznit (fibules tizerzay, bracelets)', 'Engraved Tiznit silver jewelry & fibulas', 'Joyería de plata de Tiznit', 'Gioielli in argento di Tiznit', 'Gravierter Silberschmuck aus Tiznit', 'Gegraveerde zilveren sieraden uit Tiznit'),
      ],
    },
    speech: {
      summary: t(
        'Le Souss est le grand foyer de la langue amazighe tachelhit ! Tout le monde parle aussi une darija très claire, posée et accueillante. Dire un mot de tachelhit comme « Azul » ou « Tanmmirt » (merci) touche droit au cœur.',
        'The Souss is the vibrant home of Tashelhit (Amazigh)! Locals also speak super clear, welcoming Darija. Dropping a Tashelhit word like "Azul" (hello) or "Tanmmirt" (thank you) warms hearts immediately.',
        'El Souss es el gran hogar del amazigh tachelhit, y su dariya es muy clara y pausada. Decir «Azul» o «Tanmmirt» (gracias) llega al corazón.',
        'Il Souss è la grande patria del tachelhit (amazigh) e di un darija chiarissimo. Dire «Azul» o «Tanmmirt» (grazie) conquista subito.',
        'Der Souss ist das Zentrum des Taschelhit (Amazigh) und eines sehr klaren Darija. Ein „Azul“ oder „Tanmmirt“ (Danke) öffnet alle Herzen.',
        'De Souss is het hart van het Tashelhit (Amazigh) én een heel helder Darija. "Azul" of "Tanmmirt" (bedankt) raakt mensen direct.'
      ),
      expressions: [
        {
          id: 'souss_1',
          darijaLatin: 'Mer7ba bik f Agadir, kolchi bikhir!',
          darijaArabic: 'مرحبا بيك فأكادير، كلشي بخير!',
          meaning: t('Bienvenue à Agadir, tout va bien ici !', 'Welcome to Agadir, everything is great here!', '¡Bienvenido a Agadir, todo va bien aquí!', 'Benvenuto ad Agadir, qui va tutto bene!', 'Willkommen in Agadir, hier ist alles bestens!', 'Welkom in Agadir, alles is hier prima!'),
          note: t('L’atmosphère décontractée et ensoleillée du Souss (300 jours de soleil par an).', 'Captures the laid-back, sunny vibe of the Souss (300 sunny days/year).', 'Refleja el ambiente soleado y relajado del Souss.', 'Esprime il clima solare e sereno del Souss.', 'Spiegelt die sonnige Gelassenheit des Souss wider.', 'Weerspiegelt de zonnige, ontspannen sfeer van de Souss.'),
        },
        {
          id: 'souss_2',
          darijaLatin: 'Bghit chwiya d Amlou w zit l-argan!',
          darijaArabic: 'بغيت شوية د أملو وزيت الأركان!',
          meaning: t('Je voudrais un peu d’Amlou et d’huile d’argan !', 'I would like some Amlou and argan oil!', '¡Quiero un poco de Amlou y aceite de argán!', 'Vorrei un po’ di Amlou e olio di argan!', 'Ich möchte etwas Amlou und Arganöl!', 'Ik wil graag wat Amlou en arganolie!'),
          note: t('L’Amlou (amandes grillées + miel + argan) est le petit-déjeuner roi du Souss !', 'Amlou (roasted almonds + honey + argan oil) is the king of Moroccan breakfasts!', 'El Amlou es el desayuno rey del Souss.', 'L’Amlou è il re delle colazioni del Souss.', 'Amlou ist der König des marokkanischen Frühstücks!', 'Amlou is dé koning van het Marokkaanse ontbijt!'),
        },
      ],
    },
    food: {
      summary: t(
        'Le seul endroit au monde où pousse l’arganier à l’état naturel ! Gastronomie généreuse autour de l’argan, du miel de thym, des amandes et du tajine soussi.',
        'The only place on Earth where argan trees naturally thrive! Rich cuisine built on argan oil, thyme honey, almonds, and Soussi tagine.',
        'Único lugar del mundo con bosques naturales de argán: miel de tomillo, almendras, Amlou y tayín soussi.',
        'Unico luogo al mondo con foreste naturali di argan: miele di timo, mandorle, Amlou e tajine soussi.',
        'Einziger Ort der Welt mit natürlichen Arganwäldern: Thymianhonig, Mandeln, Amlou und Soussi-Tajine.',
        'Enige plek ter wereld met natuurlijke arganbossen: tijmhoning, amandelen, Amlou en Soussi-tajine.'
      ),
      dishes: [
        t('Amlou (pâte d’amandes grillées, huile d’argan culinaire et miel pur)', 'Amlou (roasted almond, culinary argan oil & pure honey dip)', 'Amlou de almendras, argán y miel', 'Amlou di mandorle, argan e miele', 'Amlou aus Mandeln, Arganöl & Honig', 'Amlou van amandelen, arganolie en honing'),
        t('Tajine soussi (viande et légumes en pyramide cuits doucement à l’huile d’argan)', 'Soussi pyramid tagine simmered with argan oil', 'Tayín soussi con verduras y aceite de argán', 'Tajine soussi con verdure e olio di argan', 'Soussi-Tajine mit Gemüse und Arganöl', 'Soussi-tajine met groenten en arganolie'),
        t('Tagoula (bouillie traditionnelle d’orge arrosée d’argan et de miel)', 'Tagoula (warm barley porridge topped with argan oil & honey)', 'Tagoula de cebada con argán y miel', 'Tagoula d’orzo con argan e miele', 'Tagoula-Gerstenbrei mit Arganöl & Honig', 'Tagoula-gerstepap met arganolie en honing'),
      ],
    },
    music: {
      summary: t(
        'Rythmes envoûtants des Rways (poètes-musiciens itinérants au ribab) et grands chœurs collectifs Ahwach sous les étoiles.',
        'Soulful Rways (traveling poet-musicians playing the ribab fiddle) and grand starlit Ahwach choirs.',
        'Poetas músicos Rways con ribab y grandes coros Ahwach bajo las estrellas.',
        'Poeti-musicisti Rways col ribab e grandi cori Ahwach sotto le stelle.',
        'Poetische Rways-Musiker mit der Ribab-Geige und große Ahwach-Chöre.',
        'Poëtische Rways-muzikanten met de ribab en grote Ahwach-koren onder de sterren.'
      ),
      styles: [
        t('Rways (poésie chantée en tachelhit accompagnée du ribab et du loutar)', 'Rways sung poetry with ribab & loutar', 'Rways con ribab y loutar', 'Rways con ribab e loutar', 'Rways mit Ribab & Loutar', 'Rways met ribab en loutar'),
        t('Ahwach du Souss et de l’Anti-Atlas (danse collective au bendir)', 'Souss & Anti-Atlas Ahwach circle dance', 'Ahwach del Souss', 'Ahwach del Souss', 'Ahwach aus dem Souss', 'Ahwach uit de Souss'),
      ],
    },
    signature: {
      summary: t(
        'Esprit travailleur, solidarité communautaire (les greniers collectifs Agadir/Ighrem), coopératives féminines d’argan et vagues mythiques de Taghazout.',
        'Hardworking spirit, community solidarity (historic Agadir collective granaries), women’s argan cooperatives, and Taghazout’s legendary surf waves.',
        'Espíritu trabajador, graneros colectivos (igoudar), cooperativas femeninas de argán y olas de Taghazout.',
        'Spirito laborioso, granai collettivi (igoudar), cooperative femminili di argan e surf a Taghazout.',
        'Fleiß, Gemeinschaftssinn (historische Speicherburgen), Frauen-Argankooperativen und Surfen in Taghazout.',
        'Werkzaamheid, gemeenschapszin (collectieve graanschuren), argan-coöperaties en surfen in Taghazout.'
      ),
      traits: [
        t('Les coopératives féminines d’huile d’argan (savoir-faire UNESCO)', 'Women’s argan oil cooperatives (UNESCO heritage)', 'Cooperativas femeninas de argán (UNESCO)', 'Cooperative femminili di argan (UNESCO)', 'Frauen-Argankooperativen (UNESCO-Erbe)', 'Vrouwelijke argancoöperaties (UNESCO)'),
        t('Taghazout & Imsouane (paradis du surf) + les rochers roses de Tafraoute', 'Taghazout surf coast & Tafraoute’s pink granite boulders', 'Surf en Taghazout y rocas rosas de Tafraoute', 'Surf a Taghazout e rocce rosa di Tafraoute', 'Surfparadies Taghazout & rosa Felsen von Tafraoute', 'Surfparadijs Taghazout & roze rotsen van Tafraoute'),
      ],
    },
    tips: [
      t('Achète ton huile d’argan directement dans une coopérative féminine : vérifie qu’elle existe en version culinaire (grillée, goût noisette) et cosmétique (non grillée).', 'Buy argan oil at a women’s cooperative — culinary oil is roasted (nutty), cosmetic oil is unroasted.', 'Compra el argán en cooperativas: el culinario es tostado y el cosmético sin tostar.', 'Distinguilo bene: l’argan alimentare è tostato, quello cosmetico no.', 'Kulinarisches Arganöl ist geröstet (nussig), kosmetisches ungeröstet.', 'Culinair arganolie is geroosterd (nootachtig), cosmetische olie niet.'),
      t('Goûte absolument l’Amlou trempé avec du pain chaud tafarnout le matin !', 'Don’t miss dipping warm tafarnout bread into Amlou for breakfast!', '¡No te pierdas el Amlou con pan caliente por la mañana!', 'Non perdere l’Amlou con pane caldo a colazione!', 'Probier unbedingt Amlou mit warmem Brot zum Frühstück!', 'Proef zeker Amlou met warm brood bij het ontbijt!'),
    ],
  },
  {
    id: 'draa_tafilalet',
    name: t('Drâa · Tafilalet · Oasis', 'Draa · Tafilalet · Oases', 'Drâa · Tafilalet · Oasis', 'Drâa · Tafilalet · Oasi', 'Drâa · Tafilalet · Oasen', 'Drâa · Tafilalet · Oases'),
    cities: ['Ouarzazate', 'Errachidia', 'Merzouga', 'Zagora'],
    tagline: t(
      'Kasbahs en terre ocre, dunes d’or de Merzouga, vallée des roses, dattes Majhoul et nuits étoilées',
      'Earthen kasbahs, golden dunes of Merzouga, Valley of Roses, Majhoul dates and star-filled skies',
      'Kasbahs de adobe, dunas doradas de Merzouga, Valle de las Rosas y dátiles Majhoul',
      'Kasbah in terra ocra, dune dorate di Merzouga, Valle delle Rose e datteri Majhoul',
      'Lehm-Kasbahs, goldene Dünen von Merzouga, Rosental, Majhoul-Datteln und Sternenhimmel',
      'Leem-kasbahs, gouden duinen van Merzouga, Rozenvallei, Majhoul-dadels en sterrenhemels'
    ),
    color: '#B96B20',
    hoverColor: '#965416',
    softBg: '#FDF3E6',
    svgPath: 'M 306 144 L 328 134 L 350 122 L 366 152 L 344 188 L 302 226 L 262 240 L 254 212 L 258 186 L 292 168 Z',
    labelPoint: { x: 309, y: 185 },
    cityDots: [
      { name: 'Ouarzazate', x: 274, y: 193, labelDx: -12, labelDy: 15 },
      { name: 'Merzouga', x: 336, y: 186, labelDx: 6, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'Le chèche bleu ou blanc (tagelmust / rezza) protège du soleil et du vent du désert ; les femmes portent des voiles noirs ou indigo finement brodés de motifs géométriques colorés (ta7rouyt) et des colliers d’ambre et d’argent.',
        'Blue or white desert turbans (cheche / rezza) shield against sun and sand; women wear black or indigo wraps embroidered with bright geometric motifs (tahrouyt) plus amber and silver necklaces.',
        'Turbante cheche azul o blanco contra el sol, velos bordados de colores geométricos y collares de ámbar y plata.',
        'Turbante cheche blu o bianco, veli ricamati con motivi geometrici colorati e collane d’ambra e argento.',
        'Blauer oder weißer Cheche-Turban gegen Sonne und Sand, bunt bestickte Tücher sowie Bernstein- und Silberschmuck.',
        'Blauwe of witte cheche-tulband tegen de zon, kleurrijk geborduurde omslagdoeken en barnsteen- en zilversieraden.'
      ),
      highlights: [
        t('Chèche (turban fluide bleu indigo ou blanc) indispensable dans les dunes', 'Indigo or white desert turban (cheche)', 'Turbante cheche azul índigo o blanco', 'Turbante cheche blu indaco o bianco', 'Indigoblauer oder weißer Cheche-Turban', 'Indigoblauwe of witte cheche-tulband'),
        t('Ta7rouyt brodée de fils colorés & colliers d’ambre (loubane) du Dadès et du Tafilalet', 'Color-embroidered tahrouyt & amber necklaces', 'Ta7rouyt bordada y collares de ámbar', 'Ta7rouyt ricamata e collane d’ambra', 'Bestickte Ta7rouyt & Bernsteinketten', 'Geborduurde ta7rouyt & barnsteenkettingen'),
      ],
    },
    speech: {
      summary: t(
        'Terre bilingue où la darija oasienne (très posée, pleine de formules de bénédiction) vit côte à côte avec le tamazight du Sud-Est. Les gens parlent calmement, au rythme du désert et du thé partagé.',
        'A bilingual land where serene oasis Darija (rich in warm blessings) lives side by side with Southeastern Tamazight. People speak calmly, matching the unhurried rhythm of the desert.',
        'Tierra bilingüe donde conviven una dariya serena llena de bendiciones y el tamazight del sureste.',
        'Terra bilingue in cui un darija calmo e ricco di benedizioni convive con il tamazight del sud-est.',
        'Zweisprachige Oasenregion, in der ruhiges, herzliches Darija neben Südost-Tamazight lebt.',
        'Tweetalig oasegebied waar kalm, warm Darija naast Zuidoost-Tamazight wordt gesproken.'
      ),
      expressions: [
        {
          id: 'draa_1',
          darijaLatin: 'Mer7ba bik f s-sa7ra, chreb m3ana atay!',
          darijaArabic: 'مرحبا بيك فالصحرا، شرب معانا أتاي!',
          meaning: t('Bienvenue dans le désert, bois le thé avec nous !', 'Welcome to the desert, drink tea with us!', '¡Bienvenido al desierto, toma té con nosotros!', 'Benvenuto nel deserto, bevi il tè con noi!', 'Willkommen in der Wüste, trink Tee mit uns!', 'Welkom in de woestijn, drink thee met ons!'),
          note: t('Dans les oasis, refuser un premier verre de thé est presque impossible tant l’accueil est sincère.', 'In the oases, hospitality always begins with freshly poured tea.', 'En los oasis, la bienvenida siempre empieza con un té.', 'Nelle oasi l’accoglienza inizia sempre con un tè.', 'In den Oasen beginnt jede Begegnung mit frischem Tee.', 'In de oases begint elk welkom met verse thee.'),
        },
        {
          id: 'draa_2',
          darijaLatin: 'L-lil f Merzouga 3amer b n-njoum!',
          darijaArabic: 'الليل فمرزوكة عامر بالنجوم!',
          meaning: t('La nuit à Merzouga est remplie d’étoiles !', 'Night in Merzouga is packed with stars!', '¡La noche en Merzouga está llena de estrellas!', 'La notte a Merzouga è piena di stelle!', 'Die Nacht in Merzouga ist voller Sterne!', 'De nacht in Merzouga zit vol sterren!'),
          note: t('« N-njoum » = les étoiles. Le ciel du désert marocain est l’un des plus purs au monde.', '"N-njoum" = stars — Morocco’s desert sky is among the clearest on Earth.', '«N-njoum» = estrellas.', '«N-njoum» = stelle.', '„N-njoum“ = Sterne.', '"N-njoum" = sterren.'),
        },
      ],
    },
    food: {
      summary: t(
        'Le royaume de la Medfouna (surnommée « pizza berbère »), des célèbres dattes Majhoul du Tafilalet, de l’eau de rose de Kelaat M’Gouna et du safran de Taliouine.',
        'Kingdom of Medfouna (stuffed oasis flatbread), prized Majhoul dates of Tafilalet, Kelaat M’Gouna rosewater, and saffron.',
        'Reino de la Medfouna, los dátiles Majhoul del Tafilalet y el agua de rosas de Kelaat M’Gouna.',
        'Regno della Medfouna, dei datteri Majhoul del Tafilalet e dell’acqua di rose di Kelaat M’Gouna.',
        'Heimat der gefüllten Medfouna, berühmter Majhoul-Datteln und Rosenwasser aus Kelaat M’Gouna.',
        'Koninkrijk van Medfouna, beroemde Majhoul-dadels en rozenwater uit Kelaat M’Gouna.'
      ),
      dishes: [
        t('Medfouna du Tafilalet (pain rond farci à la viande épicée, amandes, œufs et herbes, cuit au feu de bois)', 'Tafilalet Medfouna (wood-fired flatbread stuffed with spiced meat, almonds & herbs)', 'Medfouna del Tafilalet horneada a la leña', 'Medfouna del Tafilalet cotta a legna', 'Tafilalet-Medfouna aus dem Holzofen', 'Tafilalet-Medfouna uit de houtoven'),
        t('Dattes Majhoul (les « reines des dattes » récoltées dans les palmeraies d’Erfoud et Zagora)', 'Majhoul dates (the "queen of dates" from Erfoud & Zagora)', 'Dátiles Majhoul de Erfoud y Zagora', 'Datteri Majhoul di Erfoud e Zagora', 'Majhoul-Datteln aus Erfoud & Zagora', 'Majhoul-dadels uit Erfoud & Zagora'),
        t('Thé parfumé aux pétales de rose de la vallée du Dadès', 'Mint tea infused with Dadès Valley rose petals', 'Té con pétalos de rosa del valle del Dadès', 'Tè ai petali di rosa della valle del Dadès', 'Tee mit Rosenblüten aus dem Dadès-Tal', 'Thee met rozenblaadjes uit de Dadès-vallei'),
      ],
    },
    music: {
      summary: t(
        'Percussions de Khamlia (Gnaoua du désert), Ahwach de Ouarzazate, chants de caravanes autour du feu et l’art poétique du Malhoun du Tafilalet.',
        'Desert Gnaoua drums of Khamlia, Ouarzazate Ahwach, campfire desert rhythms, and Tafilalet Malhoun poetry.',
        'Gnaoua del desierto en Khamlia, Ahwach de Ouarzazate y cantos junto al fuego.',
        'Gnaoua del deserto di Khamlia, Ahwach di Ouarzazate e canti attorno al fuoco.',
        'Wüsten-Gnaoua in Khamlia, Ahwach aus Ouarzazate und Lieder am Lagerfeuer.',
        'Woestijn-Gnaoua uit Khamlia, Ahwach uit Ouarzazate en zang rond het kampvuur.'
      ),
      styles: [
        t('Gnaoua de Khamlia (village musical au pied des dunes de l’Erg Chebbi)', 'Khamlia desert Gnaoua by Erg Chebbi dunes', 'Gnaoua de Khamlia junto a Erg Chebbi', 'Gnaoua di Khamlia vicino a Erg Chebbi', 'Wüsten-Gnaoua aus Khamlia', 'Woestijn-Gnaoua uit Khamlia'),
        t('Ahwach de Ouarzazate & Skoura (chants et danses synchronisées)', 'Ouarzazate & Skoura Ahwach', 'Ahwach de Ouarzazate y Skoura', 'Ahwach di Ouarzazate e Skoura', 'Ahwach aus Ouarzazate', 'Ahwach uit Ouarzazate'),
      ],
    },
    signature: {
      summary: t(
        'Route des mille kasbahs (Aït Benhaddou, patrimoine UNESCO), studios de cinéma de Ouarzazate, palmeraies luxuriantes du Drâa et dunes géantes d’Erg Chebbi et Erg Chigaga.',
        'Road of a Thousand Kasbahs (UNESCO Aït Benhaddou), Ouarzazate film studios, lush Draa palm groves, and towering Erg Chebbi & Erg Chigaga dunes.',
        'Ruta de las mil kasbahs (Aït Benhaddou), cine en Ouarzazate y grandes dunas de Erg Chebbi.',
        'Via delle mille kasbah (Aït Benhaddou), cinema a Ouarzazate e dune di Erg Chebbi.',
        'Straße der tausend Kasbahs (Aït Benhaddou), Filmstudios in Ouarzazate und Dünen von Erg Chebbi.',
        'Route van de duizend kasbahs (Aït Benhaddou), filmstudio’s van Ouarzazate en de duinen van Erg Chebbi.'
      ),
      traits: [
        t('Ksar d’Aït Benhaddou et architecture en pisé (terre crue qui garde la fraîcheur)', 'Aït Benhaddou earthen ksar architecture', 'Arquitectura de adobe de Aït Benhaddou', 'Architettura in terra cruda di Aït Benhaddou', 'Lehmarchitektur von Aït Benhaddou', 'Leemarchitectuur van Aït Benhaddou'),
        t('Fête des Roses en mai à Kelaat M’Gouna & Festival des Dattes à Erfoud', 'May Rose Festival in Kelaat M’Gouna & Erfoud Date Festival', 'Festival de las Rosas y de los Dátiles', 'Festa delle Rose e dei Datteri', 'Rosenfest in Kelaat M’Gouna & Dattelfest in Erfoud', 'Rozenfestival & Dadelfestival'),
      ],
    },
    tips: [
      t('Dans le désert, les nuits peuvent être très fraîches même après une journée chaude : prévois un pull !', 'Desert nights get surprisingly chilly even after hot days — bring a sweater!', 'En el desierto las noches refrescan mucho: lleva algo de abrigo.', 'Nel deserto le notti sono fresche anche dopo giorni caldi: porta una felpa!', 'Wüstennächte werden überraschend kalt — unbedingt einen Pullover einpacken!', 'Woestijnnachten koelen sterk af — neem zeker een trui mee!'),
      t('Demande à un habitant de t’apprendre à nouer le chèche : c’est un vrai rituel d’amitié.', 'Ask a local to show you how to wrap a cheche — it’s a cherished gesture of friendship.', 'Pide que te enseñen a ponerte el cheche: es un bonito gesto de amistad.', 'Fatti insegnare a legare il cheche: è un gesto d’amicizia.', 'Lass dir zeigen, wie man den Cheche bindet — ein schönes Zeichen der Freundschaft.', 'Vraag een local om je de cheche om te binden — een mooi vriendschapsgebaar.'),
    ],
  },
  {
    id: 'sahara',
    name: t('Sahara Marocain (Sud)', 'Moroccan Sahara (South)', 'Sáhara Marroquí (Sur)', 'Sahara Marocchino (Sud)', 'Marokkanische Sahara (Süden)', 'Marokkaanse Sahara (Zuiden)'),
    cities: ['Guelmim', 'Laâyoune', 'Boujdour', 'Dakhla'],
    tagline: t(
      'Culture hassanie noble, Daraa fluide et Melhfa colorée, cérémonie des 3 thés et lagune turquoise de Dakhla',
      'Noble Hassani heritage, flowing Daraa & colorful Melhfa, three-cup tea ritual and Dakhla’s turquoise lagoon',
      'Cultura hassani noble, Daraa y Melhfa colorida, ritual de los 3 tés y laguna turquesa de Dajla',
      'Nobile cultura hassani, Daraa e Melhfa colorata, rituale dei 3 tè e laguna turchese di Dakhla',
      'Edle Hassani-Kultur, weite Daraa & farbenfrohe Melhfa, Drei-Tee-Ritual und türkise Lagune von Dakhla',
      'Nobele Hassani-cultuur, zwierige Daraa & kleurrijke Melhfa, 3-theeënritueel en de turquoise lagune van Dakhla'
    ),
    color: '#C9822B',
    hoverColor: '#A6671D',
    softBg: '#FDF3E6',
    svgPath: 'M 200 244 L 228 252 L 262 240 L 234 260 L 234 294 L 218 316 L 194 354 L 162 392 L 148 435 L 118 480 L 94 530 L 44 530 L 68 434 L 101 353 L 128 318 L 137 294 L 176 278 L 194 258 Z',
    labelPoint: { x: 138, y: 386 },
    cityDots: [
      { name: 'Guelmim', x: 201, y: 258, labelDx: 6, labelDy: 4 },
      { name: 'Laâyoune', x: 131, y: 318, labelDx: 8, labelDy: 4 },
      { name: 'Dakhla', x: 71, y: 434, labelDx: 8, labelDy: 4 },
    ],
    clothing: {
      summary: t(
        'L’élégance sahraouie est unique : les hommes portent la Daraa (longue tunique ample bleu ciel ou blanche, brodée sur la poitrine, avec le litham) et les femmes portent la Melhfa, un long voile léger aux couleurs éclatantes et motifs floraux ou teints à l’indigo.',
        'Sahrawi elegance is unmistakable: men wear the airy sky-blue or white embroidered Daraa tunic with a litham turban, and women drape the vibrant, flowing Melhfa in luminous colors.',
        'Elegancia saharaui inconfundible: los hombres visten la Daraa azul cielo o blanca bordada, y las mujeres la colorida Melhfa.',
        'Eleganza sahrawi unica: gli uomini indossano la Daraa azzurra o bianca ricamata e le donne la luminosa Melhfa.',
        'Unverwechselbare Sahara-Eleganz: Männer tragen die weite himmelblaue oder weiße Daraa, Frauen die farbenfrohe Melhfa.',
        'Onmiskenbare Sahara-elegantie: mannen dragen de zwierige hemelsblauwe of witte Daraa en vrouwen de kleurrijke Melhfa.'
      ),
      highlights: [
        t('Daraa masculine (ample, ventilée, brodée d’or ou de fil blanc, parfaite pour la chaleur)', 'Breezy embroidered Daraa tunic for men', 'Túnica Daraa amplia y bordada', 'Tunica Daraa ampia e ricamata', 'Luftige bestickte Daraa-Tunika', 'Luchtige geborduurde Daraa-tuniek'),
        t('Melhfa féminine (tissu fluide de 4 mètres aux motifs lumineux)', 'Vibrant 4-meter flowing Melhfa for women', 'Melhfa femenina de colores luminosos', 'Melhfa femminile dai colori vivaci', 'Farbenfrohe fließende Melhfa', 'Kleurrijke vloeiende Melhfa'),
      ],
    },
    speech: {
      summary: t(
        'Le Sahara marocain est la terre du Hassaniya (variété arabe poétique et cristalline, très proche de l’arabe classique mais chantante et rythmée), ainsi que de la darija marocaine. La poésie orale et l’éloquence y sont très respectées !',
        'The Moroccan Sahara is home to Hassaniya (a poetic, rhythmic Arabic dialect prized for oral eloquence) alongside Moroccan Darija. Spoken poetry and warm greetings hold a sacred place!',
        'Es tierra del Hassaniya, un árabe poético y elegante que convive con la dariya. La poesía oral es muy admirada.',
        'Terra dell’Hassaniya, un arabo poetico e ritmato che convive con il darija. La poesia orale è veneratissima.',
        'Heimat des poetischen Hassaniya-Dialekts neben marokkanischem Darija — mündliche Dichtung genießt höchstes Ansehen.',
        'Thuis van het poëtische Hassaniya naast Marokkaans Darija — mondelinge poëzie staat hoog in aanzien.'
      ),
      expressions: [
        {
          id: 'sahara_1',
          darijaLatin: 'Mar7ba w sahla, yak labas?',
          darijaArabic: 'مرحبا وسهلا، ياك لاباس؟',
          meaning: t('Sois le grand bienvenu, tout va bien ?', 'A warm welcome to you, is all well?', '¡Muy bienvenido, todo bien?', 'Benvenutissimo, tutto bene?', 'Herzlich willkommen, alles wohlauf?', 'Van harte welkom, gaat alles goed?'),
          note: t('Salutation chaleureuse typique du Sud saharien et de Guelmim à Dakhla.', 'Warm southern greeting heard from Guelmim to Dakhla.', 'Saludo cálido de Guelmim a Dajla.', 'Caloroso saluto da Guelmim a Dakhla.', 'Herzliche Begrüßung von Guelmim bis Dakhla.', 'Warme begroeting van Guelmim tot Dakhla.'),
        },
        {
          id: 'sahara_2',
          darijaLatin: 'Atay s-sa7rawi b r-rezza!',
          darijaArabic: 'أتاي الصحراوي بالرزة!',
          meaning: t('Le thé sahraoui avec sa belle mousse (couronne) !', 'Sahrawi tea with its signature frothy crown!', '¡Té saharaui con su espuma característica!', 'Tè sahrawi con la sua schiuma dorata!', 'Sahrawi-Tee mit seiner typischen Schaumkrone!', 'Sahrawi-thee met zijn kenmerkende schuimkraag!'),
          note: t('La mousse (« r-rezza ») prouve que le thé a été versé avec maîtrise !', 'The rich foam ("r-rezza") proves master tea-pouring skill!', 'La espuma («r-rezza») demuestra la maestría al servirlo.', 'La schiuma («r-rezza») mostra la maestria nel versarlo.', 'Die Schaumkrone („r-rezza“) zeigt wahre Teekunst!', 'Het schuim ("r-rezza") toont echt vakmanschap!'),
        },
      ],
    },
    food: {
      summary: t(
        'Le cérémonial sacré des 3 verres de thé sahraoui (amer comme la vie, doux comme l’amour, suave comme la brise), le Maro w l-l7em (riz épicé à la viande de dromadaire), et les huîtres et poissons frais de la baie de Dakhla.',
        'The famous three-glass Sahrawi tea ritual, Maro w l-lhem (spiced camel & rice), and Dakhla’s world-famous lagoon oysters and fresh Atlantic catch.',
        'Ritual de los 3 vasos de té saharaui, arroz especiado Maro y las famosas ostras y pescados de Dajla.',
        'Rituale dei 3 bicchieri di tè sahrawi, riso speziato Maro e ostriche e pesce freschissimo di Dakhla.',
        'Das Drei-Gläser-Teeritual, gewürztes Maro-Reisgericht sowie frische Austern und Fisch aus der Bucht von Dakhla.',
        'Het beroemde 3-glazen-theeritueel, gekruide Maro-rijst en verse oesters en vis uit de baai van Dakhla.'
      ),
      dishes: [
        t('Les 3 verres d’Atay sahraoui (préparés sur braise avec une épaisse mousse « rezza »)', 'Three-glass Sahrawi tea ritual brewed over glowing coals', 'Ritual de los 3 vasos de té saharaui sobre brasas', 'Rituale dei 3 bicchieri di tè sahrawi sulle braci', 'Sahrawi-Teeritual über glühender Kohle', 'Sahrawi-theeritueel boven gloeiende kooltjes'),
        t('Huîtres de la lagune de Dakhla & poissons frais grillés face à l’océan', 'Dakhla lagoon oysters & oceanfront grilled fish', 'Ostras de la laguna de Dajla y pescado fresco', 'Ostriche della laguna di Dakhla e pesce fresco', 'Austern aus der Lagune von Dakhla & frischer Fisch', 'Oesters uit de lagune van Dakhla & verse vis'),
        t('Maro w l-l7em (riz parfumé à la viande tendre) & Zrig (boisson lactée fraîche)', 'Spiced Maro rice with tender meat & cool Zrig milk drink', 'Arroz Maro con carne y bebida fresca Zrig', 'Riso Maro con carne e bevanda Zrig', 'Würziger Maro-Reis & erfrischender Zrig', 'Gekruide Maro-rijst & frisse Zrig'),
      ],
    },
    music: {
      summary: t(
        'La musique hassanie (Al-Hawl) au son du tidinit (luth traditionnel) et du tbal (tambour), ainsi que la danse envoûtante de la Guedra originaire de Guelmim.',
        'Hassani Al-Hawl music played on the tidinit lute and tbal drum, plus the mesmerizing Guedra dance rooted in Guelmim.',
        'Música hassani (Al-Hawl) con laúd tidinit y tambor tbal, y la hipnótica danza Guedra de Guelmim.',
        'Musica hassani (Al-Hawl) con liuto tidinit e tamburo tbal, più la danza Guedra di Guelmim.',
        'Hassani-Musik (Al-Hawl) mit Tidinit-Laute und Tbal-Trommel sowie der Guedra-Tanz aus Guelmim.',
        'Hassani-muziek (Al-Hawl) met tidinit-luit en tbal-trommel, plus de Guedra-dans uit Guelmim.'
      ),
      styles: [
        t('Musique Hassanie (Tidinit, Ardin, Tbal et poésie chantée)', 'Hassani music (Tidinit lute, Ardin harp & sung poetry)', 'Música Hassani (Tidinit, Ardin y poesía)', 'Musica Hassani (Tidinit, Ardin e poesia)', 'Hassani-Musik (Tidinit, Ardin & Poesie)', 'Hassani-muziek (Tidinit, Ardin & poëzie)'),
        t('La Guedra de Guelmim (danse expressive des mains et des doigts autour du tambour)', 'Guelmim Guedra expressive hand dance', 'Danza Guedra de Guelmim', 'Danza Guedra di Guelmim', 'Guedra-Tanz aus Guelmim', 'Guedra-dans uit Guelmim'),
      ],
    },
    signature: {
      summary: t(
        'Rencontre spectaculaire entre les dunes dorées du Sahara et l’océan Atlantique : Dakhla est l’une des capitales mondiales du kitesurf, et la tente nomade (Khaïma) incarne un sens sacré de l’honneur et de l’accueil.',
        'Spectacular meeting of golden Saharan dunes and the Atlantic Ocean: Dakhla is a world capital of kitesurfing, and the nomad tent (Khaima) embodies sacred hospitality.',
        'Encuentro mágico entre dunas doradas y el Atlántico: Dajla es capital mundial del kitesurf y la jaima simboliza la hospitalidad.',
        'Incontro spettacolare tra dune dorate e Atlantico: Dakhla è capitale del kitesurf e la tenda Khaima incarna l’ospitalità.',
        'Spektakuläres Treffen von goldenen Dünen und Atlantik: Dakhla ist Kitesurf-Welthauptstadt, und das Khaima-Zelt steht für Gastfreundschaft.',
        'Spectaculaire ontmoeting van gouden duinen en de Atlantische Oceaan: Dakhla is kitesurf-hoofdstad en de Khaima-tent staat voor gastvrijheid.'
      ),
      traits: [
        t('La Dune Blanche et la lagune turquoise de Dakhla (paradis mondial du kitesurf)', 'Dakhla’s White Dune & turquoise kitesurf lagoon', 'La Duna Blanca y laguna turquesa de Dajla', 'La Duna Bianca e la laguna di Dakhla', 'Weiße Düne & türkise Lagune von Dakhla', 'Witte Duin & turquoise lagune van Dakhla'),
        t('L’hospitalité sous la Khaïma (tente traditionnelle) et le calme infini du Grand Sud', 'Hospitality under the traditional Khaima tent', 'Hospitalidad bajo la jaima tradicional', 'Ospitalità sotto la tenda Khaima', 'Gastfreundschaft im traditionellen Khaima-Zelt', 'Gastvrijheid in de traditionele Khaima-tent'),
      ],
    },
    tips: [
      t('Prends le temps pour les 3 verres de thé sahraoui : partir après le premier verre serait rater le plus beau moment d’échange !', 'Stay for all three glasses of Sahrawi tea — leaving after the first misses the heart of the conversation!', 'Quédate a los 3 vasos de té saharaui: ¡es el corazón de la conversación!', 'Resta per tutti e 3 i bicchieri di tè sahrawi: è il cuore dell’incontro!', 'Bleib für alle drei Gläser Sahrawi-Tee — darin liegt das Herz des Gesprächs!', 'Blijf voor alle drie de glazen Sahrawi-thee — dat is het hart van het samenzijn!'),
      t('À Dakhla, le vent est idéal toute l’année pour le kitesurf et les températures restent douces même en hiver.', 'In Dakhla, steady wind and mild winter sunshine make it a year-round paradise.', 'En Dajla el clima es suave todo el año y perfecto para kitesurf.', 'A Dakhla il clima è mite tutto l’anno e perfetto per il kitesurf.', 'In Dakhla herrscht das ganze Jahr mildes Klima und idealer Kitesurf-Wind.', 'In Dakhla is het klimaat het hele jaar mild en ideaal om te kitesurfen.'),
    ],
  },
];
