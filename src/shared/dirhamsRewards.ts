import type { SpokenLanguage } from './learningPath.ts';

export type RewardArtId =
  | 'dirham_coin'
  | 'mint_tea_break'
  | 'golden_hazelnut_bar'
  | 'tea_biscuit_classic'
  | 'crispy_wafer_pack'
  | 'honey_msemen'
  | 'citrus_cafe_soda'
  | 'royal_tajine'
  | 'gazelle_horns'
  | 'medina_lantern'
  | 'atlas_crown';

export interface MoroccanReward {
  id: string;
  artId: RewardArtId;
  requiredStages: number;
  accent: 'emerald' | 'saffron' | 'terracotta' | 'majorelle';
  title: Record<SpokenLanguage, string>;
  subtitle: Record<SpokenLanguage, string>;
  funNote: Record<SpokenLanguage, string>;
}

export interface DirhamRank {
  id: string;
  minDirhams: number;
  label: Record<SpokenLanguage, string>;
}

export const DIRHAM_GAUGE_MILESTONES = [0, 50, 150, 350, 700, 1200, 2000, 3500, 5000, 10000] as const;

export const DIRHAM_RANKS: DirhamRank[] = [
  {
    id: 'starter',
    minDirhams: 0,
    label: {
      fr: 'Premiers pas au souk',
      en: 'First Steps in the Souk',
      es: 'Primeros pasos en el zoco',
      it: 'Primi passi nel souk',
      de: 'Erste Schritte im Souk',
      nl: 'Eerste stappen op de soek',
    },
  },
  {
    id: 'cafe_regular',
    minDirhams: 100,
    label: {
      fr: 'Habitué du café',
      en: 'Café Regular',
      es: 'Habitual del café',
      it: 'Abituale del caffè',
      de: 'Stammgast im Café',
      nl: 'Vaste gast in het café',
    },
  },
  {
    id: 'medina_friend',
    minDirhams: 300,
    label: {
      fr: 'Ami de la Médina',
      en: 'Friend of the Medina',
      es: 'Amigo de la Medina',
      it: 'Amico della Medina',
      de: 'Freund der Medina',
      nl: 'Vriend van de Medina',
    },
  },
  {
    id: 'souk_negotiator',
    minDirhams: 700,
    label: {
      fr: 'Fin négociateur',
      en: 'Savvy Negotiator',
      es: 'Buen negociador',
      it: 'Abile negoziatore',
      de: 'Cleverer Verhandler',
      nl: 'Slimme onderhandelaar',
    },
  },
  {
    id: 'marrakech_storyteller',
    minDirhams: 1500,
    label: {
      fr: 'Conteur de Marrakech',
      en: 'Marrakech Storyteller',
      es: 'Narrador de Marrakech',
      it: 'Narratore di Marrakech',
      de: 'Erzähler aus Marrakesch',
      nl: 'Verteller van Marrakech',
    },
  },
  {
    id: 'atlas_ambassador',
    minDirhams: 3500,
    label: {
      fr: 'Ambassadeur de l’Atlas',
      en: 'Atlas Ambassador',
      es: 'Embajador del Atlas',
      it: 'Ambasciatore dell’Atlante',
      de: 'Atlas-Botschafter',
      nl: 'Atlas-ambassadeur',
    },
  },
  {
    id: 'darija_master',
    minDirhams: 7000,
    label: {
      fr: 'Maître de la Darija',
      en: 'Darija Master',
      es: 'Maestro de la Dariya',
      it: 'Maestro della Darija',
      de: 'Meister der Darija',
      nl: 'Meester van het Darija',
    },
  },
];

/**
 * Récompenses culturelles et gourmandes marocaines débloquées par nombre de stages (leçons) terminés.
 * Design nostalgique inspiré du quotidien marocain, sans aucune citation de marque.
 */
export const MOROCCAN_REWARDS: MoroccanReward[] = [
  {
    id: 'first_coin',
    artId: 'dirham_coin',
    requiredStages: 1,
    accent: 'saffron',
    title: {
      fr: 'Pièce Porte-Bonheur (10 DH)',
      en: 'Lucky 10 DH Coin',
      es: 'Moneda de la Suerte (10 DH)',
      it: 'Moneta Portafortuna (10 DH)',
      de: 'Glücksmünze (10 DH)',
      nl: 'Geluksmunt (10 DH)',
    },
    subtitle: {
      fr: 'Ton tout premier stage réussi',
      en: 'Your very first completed stage',
      es: 'Tu primera etapa completada',
      it: 'La tua prima tappa completata',
      de: 'Deine erste bestandene Etappe',
      nl: 'Je allereerste voltooide fase',
    },
    funNote: {
      fr: 'Bsmillah ! Ta bourse en dirhams commence à tinter — garde le rythme !',
      en: 'Bsmillah! Your Dirhams pouch starts to jingle — keep up the rhythm!',
      es: '¡Bsmillah! Tu bolsa de dírhams empieza a sonar — ¡sigue así!',
      it: 'Bsmillah! Il tuo borsellino di dirham inizia a tintinnare — continua così!',
      de: 'Bsmillah! Dein Dirham-Beutel füllt sich — bleib dran!',
      nl: 'Bsmillah! Je dirham-beurs begint te rinkelen — ga zo door!',
    },
  },
  {
    id: 'mint_tea_break',
    artId: 'mint_tea_break',
    requiredStages: 3,
    accent: 'emerald',
    title: {
      fr: 'Pause Thé à la Menthe',
      en: 'Mint Tea Break',
      es: 'Pausa de Té con Menta',
      it: 'Pausa Tè alla Menta',
      de: 'Minztee-Pause',
      nl: 'Munttheepauze',
    },
    subtitle: {
      fr: 'Berrad fumant & verre beldi bien sucré',
      en: 'Steaming teapot & sweet beldi glass',
      es: 'Tetera humeante y vaso beldi dulce',
      it: 'Teiera fumante e bicchiere beldi dolce',
      de: 'Dampfende Teekanne & süßes Beldi-Glas',
      nl: 'Dampende theepot & zoet beldi-glas',
    },
    funNote: {
      fr: 'Après 3 stages, on sert le thé bien haut pour la mousse — Bssa7a !',
      en: 'After 3 stages, pour the tea high for the foam — Bssa7a!',
      es: 'Tras 3 etapas, sirve el té bien alto para la espuma — ¡Bssa7a!',
      it: 'Dopo 3 tappe, versa il tè dall’alto per la schiuma — Bssa7a!',
      de: 'Nach 3 Etappen wird der Tee hoch eingegossen für den Schaum — Bssa7a!',
      nl: 'Na 3 fases schenk je de thee hoog in voor het schuim — Bssa7a!',
    },
  },
  {
    id: 'golden_hazelnut_bar',
    artId: 'golden_hazelnut_bar',
    requiredStages: 5,
    accent: 'saffron',
    title: {
      fr: 'Tablette Dorée aux Noisettes',
      en: 'Golden Hazelnut Chocolate Bar',
      es: 'Tableta Dorada con Avellanas',
      it: 'Tavoletta Dorata alle Nocciole',
      de: 'Goldene Haselnuss-Schokolade',
      nl: 'Gouden Hazelnootreep',
    },
    subtitle: {
      fr: 'L’incontournable carré cacao-noisettes jaune du goûter',
      en: 'The iconic yellow-wrapped nutty chocolate treat',
      es: 'El clásico chocolate amarillo con avellanas de la merienda',
      it: 'Il classico cioccolato giallo alle nocciole della merenda',
      de: 'Die kultige gelbe Nuss-Schokolade für die Pause',
      nl: 'De iconische gele chocoladereep met hazelnoten',
    },
    funNote: {
      fr: 'Le petit plaisir de l’épicerie du coin qui fait sourire toute la famille !',
      en: 'The corner-shop treat that brings an instant smile to every Moroccan home!',
      es: '¡El capricho de la tienda del barrio que saca una sonrisa a todos!',
      it: 'La golosità del negozietto sotto casa che fa sorridere tutta la famiglia!',
      de: 'Der süße Klassiker aus dem Eckladen, den alle kennen und lieben!',
      nl: 'De lekkernij van de buurtwinkel die iedereen meteen blij maakt!',
    },
  },
  {
    id: 'tea_biscuit_classic',
    artId: 'tea_biscuit_classic',
    requiredStages: 8,
    accent: 'terracotta',
    title: {
      fr: 'Biscuit Sablé du Goûter',
      en: 'Classic Crisp Tea Biscuit',
      es: 'Galleta Clásica de Merienda',
      it: 'Biscotto Frollino della Merenda',
      de: 'Klassischer Butterkeks',
      nl: 'Klassieke Theebiscuit',
    },
    subtitle: {
      fr: 'Le paquet rouge doré à tremper dans le thé chaud',
      en: 'The iconic red-and-gold crisp biscuit to dip in tea',
      es: 'El paquete rojo y dorado perfecto para mojar en el té',
      it: 'Il pacchetto rosso e oro perfetto da inzuppare nel tè',
      de: 'Die rot-goldene Kult-Packung zum Eintunken in den Tee',
      nl: 'Het rood-gouden pakje om in warme thee te dopen',
    },
    funNote: {
      fr: 'Attention à ne pas le laisser trop longtemps dans le verre d’atay !',
      en: 'Careful not to dip it too long in your hot glass of mint tea!',
      es: '¡Cuidado con no dejarla demasiado tiempo en el té caliente!',
      it: 'Attenzione a non inzupparlo troppo a lungo nel tè caldo!',
      de: 'Pass auf, dass er nicht zu lange im heißen Minztee bleibt!',
      nl: 'Pas op dat je hem niet te lang in de hete thee doopt!',
    },
  },
  {
    id: 'crispy_wafer_pack',
    artId: 'crispy_wafer_pack',
    requiredStages: 12,
    accent: 'majorelle',
    title: {
      fr: 'Gaufrette Croustillante Cacao',
      en: 'Crispy Cocoa Wafer',
      es: 'Barquillo Crujiente de Cacao',
      it: 'Wafer Croccante al Cacao',
      de: 'Knusprige Kakao-Waffel',
      nl: 'Krokante Cacaowafel',
    },
    subtitle: {
      fr: 'Double couche fondante de la pause récré',
      en: 'Layered chocolate-cream crunch from school-break memories',
      es: 'Capas crujientes de crema de cacao de la merienda',
      it: 'Strati croccanti alla crema di cacao della merenda',
      de: 'Knusprige Kakaocreme-Schichten für echte Genießer',
      nl: 'Krokante laagjes met cacaocrème voor de pauze',
    },
    funNote: {
      fr: '12 stages déjà ! Tu mérites une vraie pause croustillante chez Moul Lhanout.',
      en: '12 stages done! You earned a proper crunchy treat from the neighborhood shop.',
      es: '¡12 etapas ya! Te mereces una pausa crujiente de la tienda del barrio.',
      it: 'Già 12 tappe! Ti meriti una vera pausa croccante.',
      de: 'Schon 12 Etappen! Zeit für eine knusprige Belohnung.',
      nl: 'Al 12 fases! Je hebt een krokante pauze verdiend.',
    },
  },
  {
    id: 'honey_msemen',
    artId: 'honey_msemen',
    requiredStages: 16,
    accent: 'saffron',
    title: {
      fr: 'Msemen Chaud au Miel',
      en: 'Warm Honey Msemen',
      es: 'Msemen Caliente con Miel',
      it: 'Msemen Caldo al Miele',
      de: 'Warmes Honig-Msemen',
      nl: 'Warme Msemen met Honing',
    },
    subtitle: {
      fr: 'Feuilleté doré à la poêle avec filet de miel pur',
      en: 'Golden flaky flatbread drizzled with warm honey',
      es: 'Pan hojaldrado dorado con miel tibia',
      it: 'Sfoglia dorata calda con filo di miele',
      de: 'Goldbraunes Blätterteig-Fladenbrot mit Honig',
      nl: 'Goudbruine pannenkoek met warme honing',
    },
    funNote: {
      fr: 'Msemen bl3sel ! Rien de tel qu’un petit-déjeuner marocain pour célébrer.',
      en: 'Msemen bl3sel! Nothing beats a Moroccan morning treat to celebrate.',
      es: '¡Msemen bl3sel! Nada mejor que un desayuno marroquí para celebrar.',
      it: 'Msemen bl3sel! Niente batte una colazione marocchina per festeggiare.',
      de: 'Msemen bl3sel! Nichts geht über ein marokkanisches Frühstück zum Feiern.',
      nl: 'Msemen bl3sel! Niets overtreft een Marokkaans ontbijt om te vieren.',
    },
  },
  {
    id: 'citrus_cafe_soda',
    artId: 'citrus_cafe_soda',
    requiredStages: 22,
    accent: 'terracotta',
    title: {
      fr: 'Limonade Agrumes de Terrasse',
      en: 'Chilled Citrus Terrace Soda',
      es: 'Refresco Cítrico de Terraza',
      it: 'Bibita agli Agrumi da Terrazza',
      de: 'Gekühlte Zitrus-Limonade',
      nl: 'Koele Citruslimonade op het Terras',
    },
    subtitle: {
      fr: 'Bouteille en verre bien fraîche sous le soleil',
      en: 'Ice-cold curved glass bottle under the Moroccan sun',
      es: 'Botella de cristal bien fría bajo el sol',
      it: 'Bottiglia di vetro freschissima sotto il sole',
      de: 'Eiskalte Glasflasche unter der marokkanischen Sonne',
      nl: 'IJskoud glazen flesje onder de Marokkaanse zon',
    },
    funNote: {
      fr: 'Un grand classique des terrasses d’été entre amis après une belle discussion en darija.',
      en: 'A beloved summer terrace classic after a lively chat in Darija.',
      es: 'Un clásico de terraza de verano tras una buena charla en dariya.',
      it: 'Un grande classico delle terrazze estive dopo una bella chiacchierata.',
      de: 'Ein echter Sommerklassiker auf der Terrasse nach einem guten Gespräch.',
      nl: 'Een echte zomerklassieker op het terras na een fijn gesprek in het Darija.',
    },
  },
  {
    id: 'royal_tajine',
    artId: 'royal_tajine',
    requiredStages: 30,
    accent: 'terracotta',
    title: {
      fr: 'Grand Tajine du Dimanche',
      en: 'Sunday Family Tajine',
      es: 'Gran Tajín Familiar',
      it: 'Grande Tajine della Domenica',
      de: 'Sonntags-Tajine der Familie',
      nl: 'Zondagse Familietajine',
    },
    subtitle: {
      fr: 'Terre cuite fumante, olives & citron confit',
      en: 'Steaming clay pot with olives & preserved lemon',
      es: 'Barro humeante con aceitunas y limón confitado',
      it: 'Terracotta fumante con olive e limone confit',
      de: 'Dampfender Tontopf mit Oliven & Salzzitrone',
      nl: 'Dampende aardewerken pot met olijven & ingemaakte citroen',
    },
    funNote: {
      fr: '30 stages réussis ! Toute la table t’applaudit — Tbarkellah 3lik !',
      en: '30 stages completed! The whole family table applauds — Tbarkellah 3lik!',
      es: '¡30 etapas completadas! Toda la mesa te aplaude — ¡Tbarkellah 3lik!',
      it: '30 tappe completate! Tutta la tavola ti applaude — Tbarkellah 3lik!',
      de: '30 Etappen geschafft! Die ganze Tafel applaudiert — Tbarkellah 3lik!',
      nl: '30 fases gehaald! De hele familie applaudisseert — Tbarkellah 3lik!',
    },
  },
  {
    id: 'gazelle_horns',
    artId: 'gazelle_horns',
    requiredStages: 45,
    accent: 'saffron',
    title: {
      fr: 'Plateau de Cornes de Gazelle',
      en: 'Tray of Gazelle Horns',
      es: 'Bandeja de Cuernos de Gacela',
      it: 'Vassoio di Corna di Gazzella',
      de: 'Tablett mit Gazellenhörnchen',
      nl: 'Schaal met Gazellehoorntjes',
    },
    subtitle: {
      fr: 'Pâtisseries fines aux amandes & fleur d’oranger',
      en: 'Delicate almond & orange-blossom festive pastries',
      es: 'Dulces finos de almendra y azahar',
      it: 'Dolcetti fini alle mandorle e fiori d’arancio',
      de: 'Feines Mandel- und Orangenblüten-Gebäck',
      nl: 'Fijn amandel- en oranjebloesemgebak',
    },
    funNote: {
      fr: 'À mi-parcours ! On sort le grand plateau des grandes occasions.',
      en: 'Halfway to mastery! Time to bring out the festive brass tray.',
      es: '¡A mitad de camino! Sacamos la bandeja de las grandes ocasiones.',
      it: 'A metà percorso! Si porta in tavola il vassoio delle grandi feste.',
      de: 'Auf halbem Weg zur Meisterschaft! Zeit für das festliche Tablett.',
      nl: 'Halverwege het hele pad! Tijd voor het feestelijke dienblad.',
    },
  },
  {
    id: 'medina_lantern',
    artId: 'medina_lantern',
    requiredStages: 65,
    accent: 'majorelle',
    title: {
      fr: 'Lanterne d’Or de la Médina',
      en: 'Golden Medina Lantern',
      es: 'Farol Dorado de la Medina',
      it: 'Lanterna d’Oro della Medina',
      de: 'Goldene Medina-Laterne',
      nl: 'Gouden Medina-Lantaarn',
    },
    subtitle: {
      fr: 'Laiton ciselé & lumière chaude de Fès',
      en: 'Hand-carved brass & warm glow of Fez',
      es: 'Latón cincelado y luz cálida de Fez',
      it: 'Ottone cesellato e luce calda di Fès',
      de: 'Ziseliertes Messing & warmes Licht aus Fès',
      nl: 'Handbewerkt messing & warm licht van Fez',
    },
    funNote: {
      fr: 'Ton darija brille dans chaque conversation — chapeau bas !',
      en: 'Your Darija shines in every conversation — hats off!',
      es: '¡Tu dariya brilla en cada conversación — enhorabuena!',
      it: 'La tua darija brilla in ogni conversazione — complimenti!',
      de: 'Dein Darija strahlt in jedem Gespräch — Hut ab!',
      nl: 'Jouw Darija straalt in elk gesprek — petje af!',
    },
  },
  {
    id: 'atlas_crown',
    artId: 'atlas_crown',
    requiredStages: 90,
    accent: 'emerald',
    title: {
      fr: 'Couronne du Lion de l’Atlas',
      en: 'Crown of the Atlas Lion',
      es: 'Corona del León del Atlas',
      it: 'Corona del Leone dell’Atlante',
      de: 'Krone des Atlaslöwen',
      nl: 'Kroon van de Atlasleeuw',
    },
    subtitle: {
      fr: 'Tous les 90 stages du parcours 1 → 500 maîtrisés',
      en: 'All 90 stages of the 1 → 500 mastery path completed',
      es: 'Las 90 etapas del camino 1 → 500 completadas',
      it: 'Tutte le 90 tappe del percorso 1 → 500 completate',
      de: 'Alle 90 Etappen des 1 → 500 Meisterpfads geschafft',
      nl: 'Alle 90 fases van het 1 → 500 pad voltooid',
    },
    funNote: {
      fr: 'Légende absolue ! Tu parles darija avec cœur, humour et naturel.',
      en: 'Absolute legend! You speak Darija with heart, humor, and ease.',
      es: '¡Leyenda absoluta! Hablas dariya con corazón y naturalidad.',
      it: 'Leggenda assoluta! Parli darija con cuore e naturalezza.',
      de: 'Absolute Legende! Du sprichst Darija mit Herz und Leichtigkeit.',
      nl: 'Absolute legende! Je spreekt Darija vol gevoel en gemak.',
    },
  },
];

export interface DirhamGaugeStatus {
  dirhams: number;
  currentRank: DirhamRank;
  nextRank: DirhamRank | null;
  rankProgressPct: number;
  dirhamsToNextRank: number;
  nextMilestone: number | null;
  prevMilestone: number;
  milestoneProgressPct: number;
  overallGaugePct: number;
  /** Décomposition ludique en billets & pièces marocains (200, 100, 50, 20, 10, 5, 1 DH) */
  walletBreakdown: Array<{ denomination: number; kind: 'bill' | 'coin'; count: number }>;
}

const DENOMINATIONS: Array<{ value: number; kind: 'bill' | 'coin' }> = [
  { value: 200, kind: 'bill' },
  { value: 100, kind: 'bill' },
  { value: 50, kind: 'bill' },
  { value: 20, kind: 'bill' },
  { value: 10, kind: 'coin' },
  { value: 5, kind: 'coin' },
  { value: 1, kind: 'coin' },
];

export function computeDirhamWalletBreakdown(
  totalDirhams: number
): Array<{ denomination: number; kind: 'bill' | 'coin'; count: number }> {
  let remaining = Math.max(0, Math.floor(totalDirhams));
  const out: Array<{ denomination: number; kind: 'bill' | 'coin'; count: number }> = [];
  for (const d of DENOMINATIONS) {
    if (remaining >= d.value) {
      const count = Math.floor(remaining / d.value);
      out.push({ denomination: d.value, kind: d.kind, count });
      remaining -= count * d.value;
    }
  }
  return out;
}

export function getDirhamGaugeStatus(rawDirhams: number): DirhamGaugeStatus {
  const dirhams = Math.max(0, Math.floor(rawDirhams));

  let currentRank = DIRHAM_RANKS[0];
  let nextRank: DirhamRank | null = null;
  for (let i = 0; i < DIRHAM_RANKS.length; i += 1) {
    if (dirhams >= DIRHAM_RANKS[i].minDirhams) {
      currentRank = DIRHAM_RANKS[i];
      nextRank = DIRHAM_RANKS[i + 1] ?? null;
    }
  }

  const rankProgressPct = nextRank
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((dirhams - currentRank.minDirhams) /
              Math.max(1, nextRank.minDirhams - currentRank.minDirhams)) *
              100
          )
        )
      )
    : 100;

  const dirhamsToNextRank = nextRank ? Math.max(0, nextRank.minDirhams - dirhams) : 0;

  let prevMilestone = 0;
  let nextMilestone: number | null = null;
  for (const m of DIRHAM_GAUGE_MILESTONES) {
    if (dirhams >= m) {
      prevMilestone = m;
    } else {
      nextMilestone = m;
      break;
    }
  }

  const milestoneProgressPct =
    nextMilestone !== null
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(((dirhams - prevMilestone) / Math.max(1, nextMilestone - prevMilestone)) * 100)
          )
        )
      : 100;

  const maxGauge = DIRHAM_GAUGE_MILESTONES[DIRHAM_GAUGE_MILESTONES.length - 1];
  const overallGaugePct = Math.min(100, Math.round((dirhams / maxGauge) * 100));

  return {
    dirhams,
    currentRank,
    nextRank,
    rankProgressPct,
    dirhamsToNextRank,
    nextMilestone,
    prevMilestone,
    milestoneProgressPct,
    overallGaugePct,
    walletBreakdown: computeDirhamWalletBreakdown(dirhams),
  };
}

export interface RewardsStatus {
  completedStages: number;
  unlocked: MoroccanReward[];
  locked: MoroccanReward[];
  nextReward: MoroccanReward | null;
}

export function getRewardsStatus(completedStagesCount: number): RewardsStatus {
  const completedStages = Math.max(0, Math.floor(completedStagesCount));
  const unlocked = MOROCCAN_REWARDS.filter((r) => completedStages >= r.requiredStages);
  const locked = MOROCCAN_REWARDS.filter((r) => completedStages < r.requiredStages);
  return {
    completedStages,
    unlocked,
    locked,
    nextReward: locked[0] ?? null,
  };
}

/**
 * Retourne la récompense fraîchement débloquée quand le joueur passe de prevStages à nextStages.
 */
export function getNewlyUnlockedReward(
  prevStages: number,
  nextStages: number
): MoroccanReward | null {
  if (nextStages <= prevStages) return null;
  return (
    MOROCCAN_REWARDS.find(
      (r) => r.requiredStages > prevStages && r.requiredStages <= nextStages
    ) ?? null
  );
}
