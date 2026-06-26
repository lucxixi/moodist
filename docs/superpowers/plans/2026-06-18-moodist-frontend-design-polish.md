# Moodist Frontend Design Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a distinctive sound-layer visual system and refine the scene-first page without changing core behavior.

**Architecture:** Reuse `ScenePreset.sounds` as the source of truth for a new `SceneLayers` component. Resolve sound labels from the existing sound catalog and translation helper, then render the layers in the Hero and current-scene mixer bar.

**Tech Stack:** Astro, React, TypeScript, CSS Modules, Zustand, existing Moodist data and i18n.

---

## Tasks

- [x] Create a reusable scene-layer derivation helper.
- [x] Create a `SceneLayers` component.
- [x] Add the layer panel to the Hero.
- [x] Add compact layer hints to the current mixer bar.
- [x] Refine CSS around Hero, layer panel, and source section.
- [x] Run `pnpm check` and `pnpm build`.
- [x] Verify desktop and mobile in browser.
