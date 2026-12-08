# Muhammad Noman — Personal Portfolio

A modern, fully responsive, single-page portfolio for **Muhammad Noman** — AI Developer, Front-end Developer and Agentic AI Developer based in Karachi, Pakistan.

## Overview

The site is a static, no-build project: plain HTML, CSS and vanilla JavaScript. It opens straight from disk (`file://`) or from any static host such as GitHub Pages. It includes a dark theme by default with a saved light/dark toggle, smooth scrolling, scroll-reveal animations, a typing hero, animated skill bars and a validated contact form.

All content is in `index.html` and can be edited without running a build step.

## Features

- **Hero** — greeting, name, cycling typing animation (`AI Developer`, `Front-end Developer`, `Agentic AI Developer`), circular portrait with a glowing gradient ring, two CTA buttons and social icons.
- **About** — professional introduction, currently studying Agentic AI (Batch #6) with Python, plus highlight cards.
- **Skills** — five progress bars that animate when the section enters view (HTML, CSS, JavaScript, Python, Agentic AI / LLM tool calling).
- **Experience** — vertical timeline for Alpha Education Network (Present) and Beaconhouse (2023–2025), with role bullet points.
- **Projects** — responsive card grid with image, description, tech tags and Live / Code buttons (three editable placeholders).
- **Contact** — validated client-side form, prominent WhatsApp button (`https://wa.me/923112100264`), email and location.
- **Footer** — copyright, quick links, social icons and back-to-top link.
- **Interactions** — sticky navbar with active-link highlighting, mobile hamburger menu, preloader, floating gradient background shapes, hover effects, `localStorage` theme persistence.
- **Accessibility & motion** — semantic landmarks, alt text, ARIA labels, focus-visible styles, skip link, logical CSS properties, and full `prefers-reduced-motion` support.

> **Note:** the contact form validates input in the browser only. It does not send email. Connect it to a service such as Formspree or EmailJS, or to your own backend, to receive messages.

## Tech stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic elements, ARIA) |
| Styling | CSS3 (custom properties, Grid, Flexbox, `backdrop-filter`, media queries) |
| Behaviour | Vanilla JavaScript (classic IIFE, `IntersectionObserver`, `localStorage`) |
| Fonts | Google Fonts — Inter (body), Space Grotesk (headings) |
| Graphics | Inline SVG icons + local SVG assets |
| Tooling | No framework, bundler, package manager or build step |
| Developer tooling | OpenCode + Playwright MCP for browser UI checks (see `opencode.json`) |

## Folder structure

```text
My Portfolio/
├── index.html          # All page content and section markup
├── style.css           # Theme tokens, layout, components, animations, media queries
├── script.js           # Theme, nav, typing, reveal, skill bars, form validation
├── README.md           # This file
├── opencode.json       # Project-local MCP config (Playwright for UI checks)
├── .gitignore          # Ignores local browser-test artifacts
└── assets/
    ├── profile.jpg     # Your portrait — replace with your own photo
    ├── favicon.svg     # Placeholder favicon
    ├── project-1.svg   # Placeholder project image
    ├── project-2.svg   # Placeholder project image
    └── project-3.svg   # Placeholder project image
```

## Setup / run locally

1. Clone or download this folder.
2. Open `index.html` in a browser — double-click it, or drag it into a browser window. It works over `file://` with no server or install step.
3. Optional for live editing: open the folder in VS Code and use **Live Server** (right-click `index.html` → *Open with Live Server*).
4. Google Fonts load from the internet; system font fallbacks are used when offline.

There is no `npm install`, build command or test suite. To check JavaScript syntax after edits, run:

```sh
node --check script.js
```

## Customizing

- **Photo:** overwrite `assets/profile.jpg` with your own portrait (square or near-square works best). The filename is referenced in `index.html`.
- **Projects:** edit each `<article class="project-card">` block in `index.html` — title, description, tech tags, Live/Code links and image `src`/`alt`. Put new images in `assets/`.
- **Links:** replace `your-username` (GitHub/LinkedIn), `hello@example.com` (email), `https://example.com` (Live buttons), and `923112100264` (WhatsApp number) throughout `index.html`.
- **Colours:** theme tokens are at the top of `style.css` in `:root` and `html[data-theme="light"]`.
- **Theme persistence:** the toggle saves the choice in `localStorage` under `mn-theme`.

## Developer tooling (MCP)

`opencode.json` registers a local **Playwright MCP** server for browser UI checks. It runs headless and allows `file://` navigation, which this site needs when opened directly from disk.

From this folder:

```sh
opencode mcp list      # should show: ✓ playwright  connected
```

OpenCode reloads config on save; no restart is required. If the server ever shows as `failed` on first run, wait for `npx` to finish downloading the package and check again.

## Deploy to GitHub Pages

1. **Initialize Git** in this folder (skip if already a repo):

   ```sh
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   ```

2. **Create a repository** on [GitHub](https://github.com/new) (public is fine; leave all "initialize with..." options unchecked). Then connect and push:

   ```sh
   git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```

   Alternatively, with the [GitHub CLI](https://cli.github.com/) installed:

   ```sh
   gh repo create <REPO_NAME> --public --source=. --remote=origin --push
   ```

3. **Enable Pages:** in your repository go to **Settings → Pages**. Under *Build and deployment*, set **Source** to **Deploy from a branch**, choose branch **`main`** and folder **`/ (root)`**, then click **Save**.

4. **Visit your site** after a minute or two at:

   ```text
   https://<YOUR_USERNAME>.github.io/<REPO_NAME>/
   ```

5. **Update later:** edit files, commit and push. GitHub Pages rebuilds and republishes automatically.

All internal links use relative paths (`assets/...`) and hash anchors (`#about`, `#projects`, etc.), so the site works correctly even when served from the `/<repo-name>/` subpath. No GitHub Actions workflow is needed.

**Custom domain (optional):** add a `CNAME` file at the repo root containing your domain, point your DNS at GitHub Pages, and tick *Enforce HTTPS* in Pages settings.

## License

Add a license file if you plan to open-source this repository. All content © Muhammad Noman.
