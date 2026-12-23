# Source Ethereal Website

A simple, zero-build static website for the **Source Ethereal** retro sci-fi space exploration and combat game.

## Files

- `index.html` — Single-page site with hero viewscreen, features, architecture overview (all-IRC backend, OAuth login, Python Arcade & Terminal MUD client), branching campaigns, interactive IRC comms preview, solar system star chart, quick start instructions, disclaimers, and attributions.
- `styles.css` — Retro Starfleet console & pulp sci-fi theme, fully responsive.
- `script.js` — Starfield background, viewscreen channel switcher, IRC comms demo, interactive star chart (using coordinates from `world/planets.yaml`), and launch command tabs.
- `assets/` — Web-optimized retro mosaic artwork and portraits from the game.

## Preview Locally

Open `index.html` directly in a browser, or run a simple local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

Push this repository to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
