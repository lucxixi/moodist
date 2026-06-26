# Moodist Scene-First Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a scene-first Moodist homepage with curated scene backgrounds, bilingual scene copy, one-click playback, and a preserved free mixer.

**Architecture:** Add static scene data that mirrors a future backend payload, render a new scene experience above the existing category mixer, and reuse the current `useSoundStore.override()` and `play()` APIs to apply curated mixes. Keep personal presets separate from curated scenes.

**Tech Stack:** Astro, React, TypeScript, Zustand, CSS Modules, existing Moodist sound catalog and i18n helpers.

---

## File Structure

- Create `public/scenes/*.png`: stable project copies of the six generated scene backgrounds.
- Create `src/data/scenes.ts`: static curated scene definitions with localized title, description, tags, image path, and sound volume map.
- Create `src/components/scenes/scenes.tsx`: orchestrates selected scene state, Hero, scene cards, and mixer anchor behavior.
- Create `src/components/scenes/scene-hero.tsx`: renders selected scene background, copy, and actions.
- Create `src/components/scenes/scene-list.tsx`: renders compact selectable scene cards.
- Create `src/components/scenes/scenes.module.css`: isolated responsive styling for the scene-first surface.
- Create `src/components/scenes/index.ts`: barrel export.
- Modify `src/components/app/app.tsx`: insert scene section above the existing mixer and add a stable mixer anchor.
- Modify `src/lib/i18n.ts`: add UI copy for scene actions and section labels.
- Modify `src/components/modals/presets/presets.tsx`, `src/components/modals/presets/list/list.tsx`, and `src/components/modals/presets/new/new.tsx`: rename visible preset copy to `我的预设` / `Your Presets` where needed.
- Modify `README.md`: record scene-first architecture and generated image location.

## Task 1: Copy Scene Images Into The Project

**Files:**
- Create: `public/scenes/rainy-window.png`
- Create: `public/scenes/late-night-writing.png`
- Create: `public/scenes/afternoon-cafe.png`
- Create: `public/scenes/morning-forest.png`
- Create: `public/scenes/library-study.png`
- Create: `public/scenes/bedtime-room.png`

- [ ] **Step 1: Create destination directory**

Run:

```bash
mkdir -p public/scenes
```

- [ ] **Step 2: Copy generated images using stable names**

Run:

```bash
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315d88ed788198aa6f372eb1ee8709.png public/scenes/rainy-window.png
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315db1ae3c8198be7e84f4e0c63b3e.png public/scenes/late-night-writing.png
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315dd288f481989b030e1154668230.png public/scenes/afternoon-cafe.png
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315df630548198a9284684c8e12f82.png public/scenes/morning-forest.png
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315e29e698819885744cfcd662ef68.png public/scenes/library-study.png
cp /Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315e58a53081988c56a09bdca836bf.png public/scenes/bedtime-room.png
```

- [ ] **Step 3: Verify the files exist**

Run:

```bash
ls -lh public/scenes
```

Expected: six PNG files with stable scene names.

## Task 2: Add Curated Scene Data

**Files:**
- Create: `src/data/scenes.ts`

- [ ] **Step 1: Add localized scene data**

Create `src/data/scenes.ts` with:

```ts
import type { Language } from '@/lib/i18n';

type LocalizedText = Record<Language, string>;
type LocalizedList = Record<Language, Array<string>>;

export interface ScenePreset {
  backgroundImage: string;
  description: LocalizedText;
  id: string;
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
    sounds: {
      'brown-noise': 0.24,
      keyboard: 0.42,
      'night-village': 0.32,
      'wind': 0.24,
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
    sounds: {
      'brown-noise': 0.44,
      'ceiling-fan': 0.38,
      'light-rain': 0.28,
      'wind': 0.18,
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
```

- [ ] **Step 2: Run type check**

Run:

```bash
pnpm check
```

Expected: no Biome warnings.

## Task 3: Add Scene UI Components

**Files:**
- Create: `src/components/scenes/index.ts`
- Create: `src/components/scenes/scenes.tsx`
- Create: `src/components/scenes/scene-hero.tsx`
- Create: `src/components/scenes/scene-list.tsx`
- Create: `src/components/scenes/scenes.module.css`

- [ ] **Step 1: Create component barrel**

Create `src/components/scenes/index.ts`:

```ts
export { Scenes } from './scenes';
```

- [ ] **Step 2: Create the scene Hero**

Create `src/components/scenes/scene-hero.tsx`:

```tsx
import { BsPlayFill } from 'react-icons/bs/index';
import { LuSlidersHorizontal } from 'react-icons/lu/index';

import type { ScenePreset } from '@/data/scenes';
import type { Language } from '@/lib/i18n';

import styles from './scenes.module.css';

interface SceneHeroProps {
  language: Language;
  onAdjust: () => void;
  onPreview: () => void;
  scene: ScenePreset;
  t: (key: string, fallback?: string) => string;
}

export function SceneHero({
  language,
  onAdjust,
  onPreview,
  scene,
  t,
}: SceneHeroProps) {
  const title = scene.title[language] ?? scene.title.zh;
  const description = scene.description[language] ?? scene.description.zh;
  const tags = scene.tags[language] ?? scene.tags.zh;
  const soundCount = Object.keys(scene.sounds).length;

  return (
    <section className={styles.hero} aria-labelledby="scene-title">
      <img
        alt=""
        aria-hidden="true"
        className={styles.heroImage}
        src={scene.backgroundImage}
      />
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>{t('scene.eyebrow')}</p>
        <h1 className={styles.heroTitle} id="scene-title">
          {title}
        </h1>
        <p className={styles.heroDescription}>{description}</p>
        <div className={styles.tags} aria-label={t('scene.tagsLabel')}>
          {tags.map(tag => (
            <span className={styles.tag} key={tag}>
              {tag}
            </span>
          ))}
          <span className={styles.tag}>
            {t('scene.soundCount', `${soundCount} sounds`).replace(
              '{count}',
              String(soundCount),
            )}
          </span>
        </div>
        <div className={styles.heroActions}>
          <button className={styles.primaryAction} onClick={onPreview}>
            <BsPlayFill aria-hidden="true" />
            {t('scene.preview')}
          </button>
          <button className={styles.secondaryAction} onClick={onAdjust}>
            <LuSlidersHorizontal aria-hidden="true" />
            {t('scene.useAndAdjust')}
          </button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create the scene list**

Create `src/components/scenes/scene-list.tsx`:

```tsx
import type { ScenePreset } from '@/data/scenes';
import type { Language } from '@/lib/i18n';

import styles from './scenes.module.css';

interface SceneListProps {
  language: Language;
  onSelect: (sceneId: string) => void;
  scenes: Array<ScenePreset>;
  selectedSceneId: string;
  t: (key: string, fallback?: string) => string;
}

export function SceneList({
  language,
  onSelect,
  scenes,
  selectedSceneId,
  t,
}: SceneListProps) {
  return (
    <section className={styles.listSection} aria-labelledby="featured-scenes">
      <div className={styles.sectionHeader}>
        <p className={styles.eyebrow}>{t('scene.listEyebrow')}</p>
        <h2 className={styles.sectionTitle} id="featured-scenes">
          {t('scene.listTitle')}
        </h2>
      </div>
      <div className={styles.sceneGrid}>
        {scenes.map(scene => {
          const selected = scene.id === selectedSceneId;
          const title = scene.title[language] ?? scene.title.zh;
          const description = scene.description[language] ?? scene.description.zh;
          const tags = scene.tags[language] ?? scene.tags.zh;

          return (
            <button
              aria-pressed={selected}
              className={styles.sceneCard}
              data-selected={selected}
              key={scene.id}
              onClick={() => onSelect(scene.id)}
              type="button"
            >
              <img alt="" className={styles.cardImage} src={scene.backgroundImage} />
              <span className={styles.cardShade} />
              <span className={styles.cardContent}>
                <span className={styles.cardTitle}>{title}</span>
                <span className={styles.cardDescription}>{description}</span>
                <span className={styles.cardTags}>
                  {tags.slice(0, 2).map(tag => (
                    <span className={styles.cardTag} key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create scene orchestrator**

Create `src/components/scenes/scenes.tsx`:

```tsx
import { useMemo, useState } from 'react';

import { scenes } from '@/data/scenes';
import { useLanguage } from '@/hooks/use-language';
import { useSoundStore } from '@/stores/sound';

import { SceneHero } from './scene-hero';
import { SceneList } from './scene-list';

import styles from './scenes.module.css';

interface ScenesProps {
  mixerId: string;
}

export function Scenes({ mixerId }: ScenesProps) {
  const { language, t } = useLanguage();
  const [selectedSceneId, setSelectedSceneId] = useState(scenes[0].id);
  const override = useSoundStore(state => state.override);
  const play = useSoundStore(state => state.play);

  const selectedScene = useMemo(
    () => scenes.find(scene => scene.id === selectedSceneId) ?? scenes[0],
    [selectedSceneId],
  );

  const applyScene = () => {
    override(selectedScene.sounds);
    play();
  };

  const adjustScene = () => {
    applyScene();
    document.getElementById(mixerId)?.scrollIntoView({ block: 'start' });
  };

  return (
    <div className={styles.scenes}>
      <SceneHero
        language={language}
        onAdjust={adjustScene}
        onPreview={applyScene}
        scene={selectedScene}
        t={t}
      />
      <SceneList
        language={language}
        onSelect={setSelectedSceneId}
        scenes={scenes}
        selectedSceneId={selectedSceneId}
        t={t}
      />
    </div>
  );
}
```

- [ ] **Step 5: Add responsive styles**

Create `src/components/scenes/scenes.module.css` with dark, restrained, responsive styles for `.hero`, `.heroImage`, `.heroOverlay`, `.heroContent`, `.heroTitle`, `.heroDescription`, `.tags`, `.tag`, `.heroActions`, `.primaryAction`, `.secondaryAction`, `.listSection`, `.sceneGrid`, `.sceneCard`, `.cardImage`, `.cardShade`, `.cardContent`, `.cardTitle`, `.cardDescription`, `.cardTags`, `.cardTag`.

Key style requirements:

- Hero has `min-height: min(680px, calc(100vh - 40px))`.
- Hero has `border-radius: 0` or a very restrained radius no larger than `8px`.
- Text area max width stays around `560px`.
- Scene cards use `aspect-ratio: 1 / 1.15` on desktop and do not resize on hover.
- Mobile uses a horizontal grid with `grid-auto-flow: column` and safe overflow handling.
- No gradient orbs, bokeh blobs, or decorative SVGs.

## Task 4: Wire Scenes Into The App

**Files:**
- Modify: `src/components/app/app.tsx`
- Modify: `src/lib/i18n.ts`

- [ ] **Step 1: Add scene UI strings**

Add these keys to both `zh` and `en` dictionaries in `src/lib/i18n.ts`:

```ts
'scene.eyebrow': '精选声景',
'scene.listEyebrow': '直接进入',
'scene.listTitle': '选择一个场景',
'scene.preview': '试听',
'scene.soundCount': '{count} 种声音',
'scene.tagsLabel': '场景标签',
'scene.useAndAdjust': '使用并调整',
'scene.mixerEyebrow': '自由混音',
'scene.mixerTitle': '基于当前状态继续调整',
```

English values:

```ts
'scene.eyebrow': 'Featured Soundscape',
'scene.listEyebrow': 'Start Here',
'scene.listTitle': 'Choose a Scene',
'scene.preview': 'Preview',
'scene.soundCount': '{count} sounds',
'scene.tagsLabel': 'Scene tags',
'scene.useAndAdjust': 'Use and Adjust',
'scene.mixerEyebrow': 'Free Mixer',
'scene.mixerTitle': 'Keep tuning from here',
```

- [ ] **Step 2: Render Scenes above the mixer**

In `src/components/app/app.tsx`:

- Import `Scenes`.
- Import `useLanguage`.
- Define `const mixerId = 'moodist-mixer';`.
- Render `<Scenes mixerId={mixerId} />` before the existing buttons/categories.
- Wrap the existing buttons/categories in a `<section id={mixerId}>`.
- Add a simple heading for the mixer using `t('scene.mixerEyebrow')` and `t('scene.mixerTitle')`.

- [ ] **Step 3: Run check**

Run:

```bash
pnpm check
```

Expected: no Biome warnings.

## Task 5: Polish Preset Copy

**Files:**
- Modify: `src/components/modals/presets/presets.tsx`
- Modify: `src/components/modals/presets/list/list.tsx`
- Modify: `src/components/modals/presets/new/new.tsx`

- [ ] **Step 1: Use i18n for preset modal visible text**

Replace visible English-only preset labels with `useLanguage()` translations. Add i18n keys for:

```ts
'preset.title': '我的预设',
'preset.listTitle': '已保存的预设',
'preset.empty': '还没有保存过预设。',
'preset.emptySelection': '先选择一些声音，再保存成预设。',
'preset.newPlaceholder': '给这组声音起个名字',
'preset.save': '保存预设',
'preset.load': '加载预设',
'preset.delete': '删除预设',
```

English:

```ts
'preset.title': 'Your Presets',
'preset.listTitle': 'Saved Presets',
'preset.empty': "You don't have any presets yet.",
'preset.emptySelection': 'Select some sounds first, then save them as a preset.',
'preset.newPlaceholder': 'Name this sound mix',
'preset.save': 'Save Preset',
'preset.load': 'Load Preset',
'preset.delete': 'Delete Preset',
```

- [ ] **Step 2: Run check**

Run:

```bash
pnpm check
```

Expected: no Biome warnings.

## Task 6: Document The Scene Architecture

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add a short scene-first note**

Add a concise section explaining:

- Curated scenes live in `src/data/scenes.ts`.
- Scene images live in `public/scenes/`.
- Personal presets remain local user presets.
- Static scene data is intentionally shaped for later backend replacement.

## Task 7: Verification

**Files:**
- Verify app behavior only.

- [ ] **Step 1: Run Biome**

Run:

```bash
pnpm check
```

Expected: no warnings.

- [ ] **Step 2: Build**

Run:

```bash
pnpm build
```

Expected: static build succeeds. The known PWA audio precache size may still be reported.

- [ ] **Step 3: Start or reuse dev server**

Run:

```bash
pnpm dev --host 127.0.0.1 --port 4321
```

Expected: dev server serves `http://127.0.0.1:4321/`.

- [ ] **Step 4: Browser desktop checks**

Verify:

- Chinese scene-first page opens.
- Hero shows `雨天窗边` by default.
- Scene cards switch the Hero.
- `试听` starts the selected mix.
- `使用并调整` starts the mix and scrolls to the mixer.
- Existing sound cards still select, highlight, and expose volume sliders.

- [ ] **Step 5: Browser mobile checks**

At about 390px width verify:

- No horizontal page overflow.
- Hero text and actions fit.
- Scene cards are usable.
- Bottom toolbar does not cover core content.

