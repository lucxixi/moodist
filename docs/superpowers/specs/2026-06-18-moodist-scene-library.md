# Moodist Scene Library Spec

Date: 2026-06-18
Project path: `/Users/lucxixi/Documents/破限/moodist-main`

## Direction

The next product layer is a scene preset library. Users should enter through prepared states, then tune the mix. The library must stay quiet and simple; it should not feel like a marketplace, feed, or backend submission tool.

## Product Shape

- Static scene data remains the source of truth in this pass.
- Each scene gains a lightweight purpose taxonomy for filtering.
- The scene list becomes a compact library with status filters.
- Selecting a scene still updates the Hero and mixer.
- Team-created scenes are a future data-source concern, not a UI workflow in this pass.

## Design Notes

- Use a restrained segmented control for filters.
- Keep the scene image cards as the main visual asset.
- Avoid explanatory blocks inside the main flow.
- Keep mobile horizontal scene browsing, but make filter chips scroll independently if needed.

## Scope

- Add scene purpose metadata.
- Add localized purpose filter labels.
- Add filter UI to `SceneList`.
- Show a compact visible/total count.
- Preserve existing audio behavior, favorites, presets, and language switching.

## Non-Goals

- No team submission form.
- No backend integration.
- No user-generated public scene publishing.
- No new audio resources.
- No new generated scene images.

## Verification

- `pnpm check`
- `pnpm build`
- Desktop browser check: filters change the visible scene cards without breaking scene selection.
- Mobile 390px check: no page-level horizontal overflow, filters and scene cards remain usable.
