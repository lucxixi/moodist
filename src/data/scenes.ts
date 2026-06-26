import type { Language } from '@/lib/i18n';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, Array<string>>;

export type ScenePurpose = 'focus' | 'nature' | 'rest' | 'sleep' | 'work';

export interface ScenePreset {
  backgroundImage: string;
  description: LocalizedText;
  id: string;
  purposes: Array<ScenePurpose>;
  sounds: Record<string, number>;
  tags: LocalizedList;
  title: LocalizedText;
}

export const scenes: Array<ScenePreset> = [
  {
    backgroundImage: '/scenes/rainy-window.png',
    description: {
      en: 'A quiet rainy window mix for reading, pausing, and soft focus.',
      zh: '让雨声贴近窗边，留一点柔软的空白给阅读和发呆。',
    },
    id: 'rainy-window',
    purposes: ['rest', 'focus'],
    sounds: {
      'light-rain': 0.42,
      'pink-noise': 0.2,
      'rain-on-window': 0.68,
      thunder: 0.16,
    },
    tags: {
      en: ['Relax', 'Reading', 'Quiet'],
      zh: ['放松', '阅读', '安静'],
    },
    title: {
      en: 'Rain by the Window',
      zh: '雨天窗边',
    },
  },
  {
    backgroundImage: '/scenes/late-night-writing.png',
    description: {
      en: 'A low-lit mix for writing late, staying present, and keeping the room still.',
      zh: '把夜色、键盘和一点低噪叠起来，适合写作和整理想法。',
    },
    id: 'late-night-writing',
    purposes: ['focus'],
    sounds: {
      'brown-noise': 0.24,
      keyboard: 0.42,
      'night-village': 0.32,
      wind: 0.24,
    },
    tags: {
      en: ['Focus', 'Writing', 'Night'],
      zh: ['专注', '创作', '夜晚'],
    },
    title: {
      en: 'Late Night Writing',
      zh: '深夜写作',
    },
  },
  {
    backgroundImage: '/scenes/afternoon-cafe.png',
    description: {
      en: 'A soft cafe layer for work that needs a little life around it.',
      zh: '留一点咖啡馆的真实感，让工作不那么干，也不太吵。',
    },
    id: 'afternoon-cafe',
    purposes: ['work', 'focus'],
    sounds: {
      'busy-street': 0.18,
      cafe: 0.62,
      paper: 0.28,
      'rain-on-window': 0.18,
    },
    tags: {
      en: ['Work', 'Ambient', 'Light Social'],
      zh: ['工作', '背景感', '轻社交'],
    },
    title: {
      en: 'Afternoon Cafe',
      zh: '午后咖啡馆',
    },
  },
  {
    backgroundImage: '/scenes/morning-forest.png',
    description: {
      en: 'A fresh morning forest mix for breathing, waking up, and returning slowly.',
      zh: '清晨的鸟鸣、林间风和溪流，适合慢慢醒来。',
    },
    id: 'morning-forest',
    purposes: ['nature', 'rest'],
    sounds: {
      birds: 0.42,
      river: 0.48,
      'walk-on-leaves': 0.16,
      'wind-in-trees': 0.42,
    },
    tags: {
      en: ['Wake', 'Breath', 'Nature'],
      zh: ['唤醒', '呼吸', '自然'],
    },
    title: {
      en: 'Morning Forest',
      zh: '清晨森林',
    },
  },
  {
    backgroundImage: '/scenes/library-study.png',
    description: {
      en: 'A restrained study mix for long reading sessions and quiet discipline.',
      zh: '图书馆、纸张和轻键盘声，把注意力收回桌面。',
    },
    id: 'library-study',
    purposes: ['focus', 'work'],
    sounds: {
      'brown-noise': 0.18,
      keyboard: 0.22,
      library: 0.64,
      paper: 0.28,
    },
    tags: {
      en: ['Study', 'Focus', 'Restrained'],
      zh: ['学习', '专注', '克制'],
    },
    title: {
      en: 'Library Study',
      zh: '图书馆自习',
    },
  },
  {
    backgroundImage: '/scenes/bedtime-room.png',
    description: {
      en: 'A low, steady mix for closing the day and letting the room soften.',
      zh: '把风扇、轻雨和棕噪放低，给睡前留一层安稳。',
    },
    id: 'bedtime-room',
    purposes: ['sleep', 'rest'],
    sounds: {
      'brown-noise': 0.44,
      'ceiling-fan': 0.38,
      'light-rain': 0.28,
      wind: 0.18,
    },
    tags: {
      en: ['Sleep', 'Rest', 'Soft'],
      zh: ['睡眠', '安稳', '降噪'],
    },
    title: {
      en: 'Bedtime Room',
      zh: '睡前房间',
    },
  },
];

export function getSceneText<T extends LocalizedText | LocalizedList>(
  value: T,
  language: Language,
) {
  return value[language] ?? value.zh;
}
