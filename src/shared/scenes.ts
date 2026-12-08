import type { MoroccanVoiceId, SceneId, UserLevel } from './types.ts';

export const MAX_CONVERSATION_TURNS = 8;
export const MAX_CONVERSATION_SECONDS = 180; // 3 minutes
export const DAILY_CONVERSATIONS_PER_CODE = 3;

export const HDER_MASCOT_URL = '/assets/aistudio/Design_sans_titre__3__c1c7ba24.png';

export interface LevelOption {
  id: UserLevel;
  label: string;
  subtitle: string;
  bars: 1 | 2 | 3;
}

export const LEVEL_OPTIONS: LevelOption[] = [
  {
    id: 'debutant',
    label: 'Je débute',
    subtitle: 'Phrases très courtes, vocabulaire simple et mots français acceptés.',
    bars: 1,
  },
  {
    id: 'comprend_ne_parle_pas',
    label: 'Je comprends mais je ne parle pas',
    subtitle: 'Darija naturelle et bienveillante pour débloquer l’oral sans pression.',
    bars: 2,
  },
  {
    id: 'debrouille',
    label: 'Je me débrouille',
    subtitle: 'Rythme plus fluide et expressions marocaines du quotidien.',
    bars: 3,
  },
];

export type SceneAccent = 'emerald' | 'majorelle' | 'terracotta';

export interface SceneMeta {
  id: SceneId;
  title: string;
  characterName: string;
  characterRole: string;
  personality: string;
  contextHint: string;
  voiceId: MoroccanVoiceId;
  imageUrl: string;
  accent: SceneAccent;
}

export const SCENES: SceneMeta[] = [
  {
    id: 'grand_mere',
    title: 'Appeler sa grand-mère',
    characterName: 'Lalla Fatima',
    characterRole: 'Ta grand-mère',
    personality: 'Tendre et curieuse',
    contextHint: 'Elle te demande des nouvelles de ta semaine, si tu manges bien et quand tu viens au Maroc.',
    voiceId: 'ar-MA-MounaNeural',
    imageUrl: '/src/assets/images/duo_lalla_fatima_1796760550809.jpg',
    accent: 'emerald',
  },
  {
    id: 'souk',
    title: 'Négocier au souk',
    characterName: 'Si Brahim',
    characterRole: 'Commerçant du quartier',
    personality: 'Drôle et dur en affaires',
    contextHint: 'Il vend des oranges de Berkane, des épices et de l’huile d’olive. Négocie avec le sourire.',
    voiceId: 'ar-MA-JamalNeural',
    imageUrl: '/src/assets/images/duo_si_brahim_1796760551766.jpg',
    accent: 'majorelle',
  },
  {
    id: 'belle_mere',
    title: 'Rencontrer sa belle-mère',
    characterName: 'Khadija',
    characterRole: 'Ta belle-mère',
    personality: 'Accueillante, pose beaucoup de questions',
    contextHint: 'Premier repas ensemble à la maison : elle veut faire connaissance et te resservir du tajine.',
    voiceId: 'ar-MA-MounaNeural',
    imageUrl: '/src/assets/images/duo_khadija_1796760551461.jpg',
    accent: 'terracotta',
  },
];

export function getSceneMeta(id: SceneId): SceneMeta {
  return SCENES.find((s) => s.id === id) ?? SCENES[0];
}

export function getLevelLabel(id: UserLevel): string {
  return LEVEL_OPTIONS.find((l) => l.id === id)?.label ?? id;
}
