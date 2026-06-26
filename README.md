<div align="center">
  <img src="/assets/banner.png" alt="Moodist Logo Banner" />
  <h2>Moodist 🌲</h2>
  <p>Ambient sounds for focus and calm.</p>
  <a href="https://moodist.mvze.net">Visit <strong>Moodist</strong></a> | <a href="https://buymeacoffee.com/remvze">Buy Me a Coffee</a>
  <br/><br/>
  <div>
    <a href="https://gitviews.com/">
      <img src="https://gitviews.com/repo/remvze/moodist.svg" alt="Repo Views" />
    </a>
  </div>
</div>

---

## Features

- 84 curated ambient sounds you can layer into custom soundscapes.
- Smooth fade transitions on play/stop and sleep timer shutdown.
- Shareable mixes via URL with one-click import.
- Presets to save, rename, delete, and instantly reapply mixes.
- Built-in binaural beat and isochronic tone generators.
- Built-in breathing exercise, Pomodoro, countdown, todo, and notepad tools.
- Installable PWA with offline caching.
- Open-source and self-hostable with Docker.
- And much more!

## Local Development

This folder is currently used as the single working copy for the first product
polish pass. Do not create a second Shiguang product version until this page
feels complete.

```bash
pnpm install
pnpm dev --host 127.0.0.1 --port 4321
pnpm check
pnpm build
```

The `prepare` script installs Husky only when this folder is an independent Git
worktree. When `moodist-main` sits inside a larger workspace, install will skip
Husky and continue normally.

## Current Polish Notes

- The page defaults to Chinese and includes a lightweight Chinese / English
  toggle.
- The current pass makes the page scene-first: users enter through curated
  scenes, then continue adjusting the mix below.
- Curated scene definitions live in `src/data/scenes.ts`. Scene images live in
  `public/scenes/`.
- Scene data is static for now, but its shape mirrors a future backend payload:
  stable `id`, localized copy, `backgroundImage`, tags, and sound-volume map.
- Personal presets remain local user presets and are intentionally separate
  from curated scenes.
- The first pass keeps the immersive dark Moodist layout, sound cards, and
  floating controls.
- Donation and source-code promotion are no longer part of the main interaction
  flow.
- Todo, notepad, and lofi features are still present but are not treated as the
  first-pass core experience.

## Known Follow-Up Risks

- Howler may warn that the HTML5 audio pool is exhausted after interacting with
  sounds. The first pass records this risk but does not rewrite audio playback.
- The PWA build currently precaches roughly 120 MB of sound assets. Before a
  production release, change this to a lighter caching strategy.
- Third-party sound files must be reviewed individually before public release.

## Self-Hosting

### 1. Run with Docker

```bash
docker run -d \
  --name moodist \
  -p 8080:8080 \
  ghcr.io/remvze/moodist:latest
```

The open:

```
http://localhost:8080
```

### 2. Run with Docker Compose

A `docker-compose.yml` is included at the project root.

Run:

```bash
docker compose up -d
```

Then open:

```
http://localhost:8080
```

## Contributing

Please check [CONTRIBUTING.md](CONTRIBUTING.md) file.

## Support Moodist

Please give a star if you liked this project.

You can also [Buy Me a Coffee](https://buymeacoffee.com/remvze) to help me maintain Moodist.

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### Third-Party Assets

Some sounds used in this project are sourced from third-party providers and **are subject to different licenses**:

- Sounds licensed under the **Pixabay Content License**: [Pixabay Content License](https://pixabay.com/service/license-summary/)
- Sounds licensed under **CC0**: [Creative Commons Zero License](https://creativecommons.org/publicdomain/zero/1.0/)
