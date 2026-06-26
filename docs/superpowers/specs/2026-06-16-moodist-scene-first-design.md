# Moodist Scene-First Product Section Design

Date: 2026-06-16
Project path: `/Users/lucxixi/Documents/破限/moodist-main`

## Summary

Moodist will become a scene-first ambient sound section. The first screen should help users enter a prepared life situation, then let them adjust the mix if they want. This is no longer only a sound picker. It is a product surface for choosing a state through a recognizable scene.

This design keeps the work inside the original `moodist-main` folder. It does not add a team submission workflow, admin backend, or integration with the larger product yet. The frontend will use static scene data now, shaped so it can later be replaced by backend data from the larger product.

## Goals

- Make the page feel intentionally designed, calm, and product-grade.
- Use scenes as the primary entry point.
- Preserve Moodist's simple immersive visual language.
- Keep the existing mixer, sound cards, favorites, sharing, timer, and personal presets.
- Add a scene preset architecture that can later connect to a backend.
- Support Chinese and English scene text.
- Use scene-specific background images that clearly match each scene.

## Non-Goals

- No team member submission workflow in this phase.
- No admin UI in this phase.
- No backend or API integration in this phase.
- No large rewrite of the audio playback architecture.
- No removal of core Moodist tools unless a later design pass decides they are no longer needed.

## Product Direction

The page should prioritize life-context scenes. Scene names describe a situation, while tags describe the functional purpose.

Examples:

- `雨天窗边`: `放松`, `阅读`, `安静`
- `深夜写作`: `专注`, `创作`, `夜晚`
- `午后咖啡馆`: `工作`, `轻社交`, `背景感`

This makes the product feel atmospheric without losing clarity. Users should not need to understand audio mixing before they get value.

## Page Structure

The page will have three main sections.

### 1. Current Scene Hero

The first screen presents one selected scene.

Content:

- Background image
- Scene title
- Scene tags
- One-sentence description
- Sound count or short mix summary
- `试听`
- `使用并调整`

Behavior:

- `试听` loads the scene sound mix and starts playback.
- `使用并调整` loads the scene sound mix, starts playback, and scrolls to the mixer section.
- The Hero updates when the user selects another scene card.

Design constraints:

- Keep one clear focal scene.
- Use a dark overlay for text readability.
- Keep enough negative space for the title and controls.
- Avoid dense marketing copy.
- Avoid visual noise and decorative effects.

### 2. Featured Scene List

The second section displays a compact set of curated scenes.

First version:

- `雨天窗边`
- `深夜写作`
- `午后咖啡馆`
- `清晨森林`
- `图书馆自习`
- `睡前房间`

Each scene card should show:

- Scene image
- Scene title
- Tags
- Short description or use case

Interaction:

- Clicking a scene card changes the current Hero scene.
- The card should have a clear selected state.
- The card itself should stay simple. Primary playback actions remain in the Hero, so the card grid does not become noisy.

### 3. Free Mixer Section

The existing sound categories and sound cards remain the adjustment layer.

Changes:

- Introduce the mixer as a continuation of the selected scene, not as the first thing users must understand.
- Keep category icons and sound cards.
- Keep individual volume sliders.
- Keep favorites.
- Preserve mobile safety spacing for bottom controls.

Concept:

Scenes are the entry point. The mixer is where users personalize the state.

## Data Architecture

Add a static scene data module:

```ts
// src/data/scenes.ts
export const scenes = [
  {
    id: 'rainy-window',
    title: {
      zh: '雨天窗边',
      en: 'Rain by the Window',
    },
    description: {
      zh: '让雨声贴近窗边，留一点柔软的空白给阅读和发呆。',
      en: 'A quiet rainy window mix for reading, pausing, and soft focus.',
    },
    tags: {
      zh: ['放松', '阅读', '安静'],
      en: ['Relax', 'Reading', 'Quiet'],
    },
    backgroundImage: '/scenes/rainy-window.png',
    sounds: {
      'rain-on-window': 0.65,
      'light-rain': 0.45,
      thunder: 0.18,
      'pink-noise': 0.2,
    },
  },
];
```

The `sounds` object maps existing sound IDs to volume values. This fits the existing `useSoundStore.override()` API.

Future backend compatibility:

- Keep scene IDs stable.
- Keep display text structured by locale.
- Keep image references as strings.
- Keep sound mix as `Record<string, number>`.
- Avoid coupling scenes to React components.

## State And Data Flow

Scene selection can stay as local component state in the first version.

Flow:

1. User selects a scene card.
2. App sets `selectedSceneId`.
3. Hero renders the selected scene.
4. User clicks `试听` or `使用并调整`.
5. App calls `useSoundStore.override(scene.sounds)`.
6. App calls `useSoundStore.play()`.
7. If the action is `使用并调整`, App scrolls to the mixer section.

The selected scene does not need to be persisted in the first version. Persisting the scene can be added later if it improves return visits.

## Personal Presets

The current preset modal remains user-owned local storage. It should be presented as `我的预设`, not as the same thing as curated scenes.

Distinction:

- `精选场景`: product-provided scene mixes.
- `我的预设`: user-saved custom mixes.

This avoids confusing future backend-provided scenes with private local user presets.

## Generated Scene Images

Six scene-specific images have been generated as candidate assets. They should be copied into `public/scenes/` during implementation and renamed to stable filenames.

Candidate mapping:

- `rainy-window.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315d88ed788198aa6f372eb1ee8709.png`
- `late-night-writing.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315db1ae3c8198be7e84f4e0c63b3e.png`
- `afternoon-cafe.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315dd288f481989b030e1154668230.png`
- `morning-forest.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315df630548198a9284684c8e12f82.png`
- `library-study.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315e29e698819885744cfcd662ef68.png`
- `bedtime-room.png`: `/Users/lucxixi/.codex/generated_images/019ece3b-72f2-78b2-a385-5021e757f213/ig_0ac874da903f97b1016a315e58a53081988c56a09bdca836bf.png`

Image quality rule:

Each background must visibly match its scene. It is not enough for it to be dark or atmospheric. The image must contain a clear scene anchor such as a rainy window, desk, cafe table, forest, library, or bedroom.

## Internationalization

Scene text should support Chinese and English from the start.

Preferred structure:

- Store scene titles, descriptions, and tags as localized values in `src/data/scenes.ts`.
- Use the existing language hook to select the current locale.
- Keep fallback behavior simple: if English is missing, fall back to Chinese or a neutral default.

Existing UI i18n should also be extended for:

- `试听`
- `使用并调整`
- `精选场景`
- `自由混音`
- `我的预设`

## Accessibility

- Scene cards must be keyboard focusable.
- Selected scene state must not rely on color alone.
- Hero action buttons need clear accessible names.
- Background images are decorative unless they communicate unique content. Scene names and descriptions provide the accessible meaning.
- Text contrast must remain readable over all background images.

## Responsive Behavior

Desktop:

- Hero uses a wide cinematic layout.
- Scene cards can use a compact grid or horizontal row.
- Mixer remains below the scene section.

Mobile:

- Hero height should be immersive but not consume the entire scroll.
- Scene cards can scroll horizontally or stack in a compact grid.
- Bottom toolbar must not cover final mixer content.
- No horizontal page overflow.

## Testing And Verification

Commands:

- `pnpm check`
- `pnpm build`
- `pnpm dev --host 127.0.0.1 --port 4321`

Browser checks:

- Page opens in Chinese by default.
- Language switch updates scene text.
- Hero displays the selected scene and readable controls.
- Each scene card can update the Hero.
- `试听` loads the scene and starts playback.
- `使用并调整` loads the scene, starts playback, and scrolls to the mixer.
- Existing sound cards still toggle, highlight, and expose volume sliders.
- Mobile width around 390px has no horizontal scroll.
- Bottom controls do not cover important content.

## Later Integration With The Larger Product

When this section is moved into the larger product, the static scene data can become API data.

Likely future backend fields:

- `id`
- `title`
- `description`
- `tags`
- `backgroundImage`
- `sounds`
- `creatorId`
- `creatorName`
- `status`
- `sortOrder`
- `createdAt`
- `updatedAt`

Those fields are intentionally not required in this first version. The current goal is to shape the frontend and interaction model so the later backend can plug in without changing the user-facing concept.

