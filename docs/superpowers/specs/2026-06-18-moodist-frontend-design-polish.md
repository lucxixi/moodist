# Moodist Frontend Design Polish Spec

Date: 2026-06-18
Project path: `/Users/lucxixi/Documents/破限/moodist-main`

## Direction

Moodist should feel like a quiet sound room, not a music player or asset library. The user enters through a recognizable life scene, then sees the sound layers that make the scene adjustable.

## Design Thesis

The hero should behave like a doorway into a sound state. The scene image creates place, the title names the state, and a compact sound-layer panel makes the mix feel tangible.

## Visual Tokens

- Ink black: `#08080a`
- Paper white: `#f4f4f5`
- Mist gray: `#a1a1aa`
- Rain blue: `#6f8797`
- Warm lamp: `#d6a86a`
- Moss green: `#71816d`

These colors should stay quiet. Scene images carry the atmosphere; UI elements only give structure.

## Signature Element

Add a compact `声音层` / `Sound layers` panel for the selected scene:

```txt
窗上雨声 68
小雨 42
粉红噪音 20
雷声 16
```

This is the page's memorable product detail. It explains that a scene is a mix, not a static background.

## Scope

- Refine scene Hero layout.
- Add sound-layer panel in the Hero.
- Mirror the same scene-layer idea near the mixer.
- Keep scene cards light.
- Reduce bottom source-section visual weight.
- Preserve existing scene data, audio store, playback behavior, and bilingual behavior.

## Non-Goals

- No new scenes.
- No backend.
- No new audio.
- No major rewrite of sound playback.
- No Figma or Canva export in this pass.

## Verification

- `pnpm check`
- `pnpm build`
- Browser desktop check at `http://127.0.0.1:4321/`
- Browser mobile check at 390px width

