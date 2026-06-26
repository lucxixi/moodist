# Moodist Visual Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish the scene-first Moodist page so it feels calmer, lighter, and more coherent as a product section.

**Architecture:** Keep the existing static scene data and audio store. Lift selected-scene state into `App` so the scene Hero and mixer intro share the same current scene, then simplify scene cards and rewrite the supporting copy around scene-first usage.

**Tech Stack:** Astro, React, TypeScript, Zustand, CSS Modules, existing i18n helper.

---

## Tasks

- [ ] Lift selected scene state from `Scenes` into `App`, preserving `useSoundStore.override()` and `play()`.
- [ ] Add dynamic mixer copy: `基于「场景名」继续调整`.
- [ ] Add a compact current-scene strip above the mixer.
- [ ] Make scene cards lighter by removing descriptions from cards and showing title, two tags, and selected state only.
- [ ] Refine Hero and scene card CSS for a quieter, more product-like first screen.
- [ ] Rewrite `About`, `Source`, and `Footer` copy to match the scene-first product direction.
- [ ] Run `pnpm check` and `pnpm build`.
- [ ] Verify desktop and mobile behavior in the in-app browser.

## Files

- Modify `src/components/app/app.tsx`
- Modify `src/components/scenes/scenes.tsx`
- Modify `src/components/scenes/scene-list.tsx`
- Modify `src/components/scenes/scenes.module.css`
- Modify `src/components/about.astro`
- Modify `src/components/source.astro`
- Modify `src/components/footer.astro`
- Modify `src/lib/i18n.ts`

