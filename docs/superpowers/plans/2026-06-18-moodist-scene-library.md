# Moodist Scene Library Implementation Plan

**Goal:** Turn the scene chooser into a small preset library with purpose filters while keeping the page minimal.

**Architecture:** Extend `ScenePreset` with `purposes`, keep filtering local to `SceneList`, and reuse the existing selected-scene flow so Hero and mixer behavior stay unchanged.

**Tech Stack:** Astro, React, TypeScript, CSS Modules, existing i18n.

---

## Tasks

- [x] Add scene purpose metadata.
- [x] Add localized filter labels and count copy.
- [x] Add local filter state to `SceneList`.
- [x] Render segmented purpose controls.
- [x] Adjust desktop and mobile styles.
- [x] Run `pnpm check` and `pnpm build`.
- [x] Verify desktop and mobile in browser.
