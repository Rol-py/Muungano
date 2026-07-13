# MuunganoAI

**An intelligent digital learning platform for the history of the Union (Muungano) of Tanganyika and Zanzibar.**

Built for the **Elimu ya Muungano Ubunifu Challenge** (TAHLISO — Jumuiya ya Wanafunzi Taasisi za Elimu ya Juu Tanzania).

> 📌 Additional documentation: [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) · [`ARCHITECTURE.md`](./ARCHITECTURE.md) · [`COMPONENT_GUIDE.md`](./COMPONENT_GUIDE.md) · [`MEDIA_GUIDE.md`](./MEDIA_GUIDE.md) · [`INSTALLATION.md`](./INSTALLATION.md)

---

## Table of Contents

- [Overview](#overview)
- [The Challenge](#the-challenge)
- [Objectives](#objectives)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [Folder Structure](#folder-structure)
- [Design System](#design-system)
- [Installation](#installation)
- [Production Build & Deployment](#production-build--deployment)
- [Customization Guide](#customization-guide)
- [AI Assistant Architecture & Future AI Integration](#ai-assistant-architecture--future-ai-integration)
- [Accessibility](#accessibility)
- [SEO & PWA](#seo--pwa)
- [Known Limitations](#known-limitations)
- [Future Roadmap](#future-roadmap)
- [Troubleshooting](#troubleshooting)
- [Frequently Asked Questions](#frequently-asked-questions)
- [License, Author & Acknowledgements](#license-author--acknowledgements)

---

## Overview

MuunganoAI is a premium, single-page educational web application that
teaches the history, structure, and significance of the 1964 Union
between Tanganyika and Zanzibar — combining rigorous historical content
with a modern, interactive, "digital museum meets learning platform"
experience (think Google Arts & Culture crossed with Duolingo).

It was designed and built to feel like a finished, professional product:
one that a government official, a university professor, a software
engineer, or a competition judge could open and immediately understand,
trust, and enjoy using.

## The Challenge

This project was built for the **Elimu ya Muungano Ubunifu Challenge**, a
national innovation competition inviting students to design a system that
helps deliver public education about the Muungano — especially to young
people — using creativity and technology. Submissions are judged on
innovation, educational value, and technical execution.

## Objectives

1. Make the history of the Union accessible, memorable, and visually
   engaging for students and the general public.
2. Demonstrate that educational technology can be both rigorous and
   genuinely enjoyable to use.
3. Build with production-grade software engineering practices —
   accessible, responsive, performant, and maintainable — not just a
   prototype.
4. Design an architecture that can keep growing (more lessons, more
   media, a real AI backend, more languages) without being rebuilt.

## Features

| Area | What's included |
|---|---|
| **Landing Experience** | Full animated hero, statistics, features, timeline preview, innovation vision, CTA |
| **Learn** | Objectives, interactive lesson cards with completion tracking, quick facts, featured events, benefits, key personalities |
| **Timeline** | JSON-driven, alternating animated layout, search, expandable details, scroll progress, bookmarking |
| **Gallery** | Masonry grid, category filter, search, keyboard-navigable lightbox, bookmarking |
| **Video Library** | Featured player, categorized list, transcript placeholder, bookmarking |
| **Interactive Map** | Custom stylized SVG map with clickable historical locations |
| **Union Institutions** | Expandable cards explaining each institution's role |
| **Resource Library** | Documents/books/articles with search, filter, download & bookmark placeholders |
| **FAQ** | Animated accordion, search, category filter |
| **AI Assistant** | Offline knowledge-base chatbot (no external API), categories, quick replies, recent questions |
| **Quiz System** | 5 question types, timer, hints, review, retry, confetti on pass |
| **Gamification** | XP, levels, 6 achievements, toast notifications |
| **Dashboard** | Progress rings, recent activity, quiz results, achievements, bookmarks preview, certificate status |
| **Profile** | Editable name/institution, stats, badges, theme preference |
| **Bookmarks** | Cross-content bookmarking (lessons, timeline, gallery, video, resources) |
| **Certificates** | Unlockable, printable digital certificate |
| **Learning Paths** | Suggested step-by-step content sequences |
| **Dark Mode** | Full light/dark theming, persisted, animated toggle |
| **About / Contact** | Full about page; validated contact form with success/error states |

## Technology Stack

| Layer | Choice |
|---|---|
| Framework | React 19 (functional components + Hooks only) |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 3 (custom design-system tokens, CSS-variable-backed dark mode) |
| Routing | React Router DOM 6 (lazy-loaded, code-split routes) |
| Motion | Framer Motion 11 |
| Icons | React Icons (Feather set) |
| Persistence | Browser `localStorage`, via a single wrapper service |
| Linting/formatting | ESLint + Prettier |

No backend, database, or paid API is required to run this project —
everything (including the AI Assistant) works entirely client-side.

## Architecture Overview

See **[`ARCHITECTURE.md`](./ARCHITECTURE.md)** for the full deep-dive.
In brief:

- **State**: Three React Contexts — `ThemeContext` (light/dark),
  `ProgressContext` (XP, achievements, bookmarks, quiz results, profile —
  the app's central "database"), and `NotificationContext` (toast queue).
  All persisted state flows through one `src/services/storage.js`
  wrapper around `localStorage`.
- **Routing**: Centralized in `src/constants/routes.js` (`ROUTES`), read
  by both `src/routes/AppRoutes.jsx` and `src/constants/navigation.js`.
  Every route except Home is `React.lazy`-loaded.
- **Content**: All editable content (timeline events, quiz questions,
  gallery/video/resource metadata, FAQ, chatbot knowledge) lives in
  `src/data/*` as plain JS/JSON — no content is hardcoded inside
  components.
- **Design system**: Tailwind tokens in `tailwind.config.js` mirrored by
  CSS variables in `src/index.css`; dark mode works by redefining those
  variables under a `.dark` class, so almost no component needed to
  change to support theming.

## Folder Structure

See **[`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md)** for the complete
annotated tree. Top level:

```
MuunganoAI/
├─ public/            # static assets — images, videos, manifest, sw.js placeholder
├─ src/
│  ├─ components/      # organized by domain (chatbot/, quiz/, dashboard/, etc.)
│  ├─ config/          # site.config.js, app.config.js, theme.config.js
│  ├─ constants/       # routes.js, navigation.js
│  ├─ contexts/        # ThemeContext, ProgressContext, NotificationContext
│  ├─ data/            # all editable content (JSON + JS)
│  ├─ hooks/           # useDebounce, useLocalStorage, usePageViewTracking, ...
│  ├─ layouts/         # MainLayout
│  ├─ pages/           # one file per route
│  ├─ routes/          # AppRoutes.jsx
│  ├─ services/        # storage.js
│  └─ App.jsx
├─ tests/              # unit/, component/, integration/ (see tests/README.md)
├─ .env.example
├─ tailwind.config.js
└─ vite.config.js
```

## Design System

- **Palette**: Union Navy (primary), Zanzibar Teal (secondary),
  Kilimanjaro Gold (accent) — chosen to evoke trust, heritage, and
  technology. Brand accents stay fixed between light/dark mode; neutral
  tokens (`ink`, `muted`, `ivory`, `surface`) flip automatically.
- **Typography**: Fraunces (display/headings), Manrope (body), IBM Plex
  Mono (data/labels/timestamps).
- **Signature motif**: `UnionSeam` — an animated stitched line (navy →
  teal, gold cross-stitches) representing the 1964 joining of two
  nations. Used as a section divider and the Timeline's spine.
- **Motion**: A shared variants library (`src/animations/variants.js`) —
  fade-up/left/right, zoom, scale, blur-reveal — plus a `RevealOnScroll`
  wrapper so every page uses the same animation vocabulary.

## Installation

**Requirements**: Node.js **18.18+** (Node 20 LTS recommended) and npm.

```bash
git clone <your-repo-url> muunganoai
cd muunganoai
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build         # production build to dist/
npm run preview       # preview the production build locally
npm run lint          # ESLint (0 warnings enforced)
npm run lint:fix      # ESLint with autofix
npm run format        # Prettier, writes in place
npm run format:check  # Prettier, check only (CI-friendly)
```

See **[`INSTALLATION.md`](./INSTALLATION.md)** for a more detailed
walkthrough and troubleshooting.

## Production Build & Deployment

```bash
npm run build
```

This outputs a fully static site to `dist/` — no server-side rendering,
no backend required. Any static host works.

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`.
3. Deploy — no environment variables are required for the app to run
   (see `.env.example` for optional future integrations).

### Netlify

1. New site from Git at [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build`. Publish directory: `dist`.
3. Because this is a client-side-routed SPA, add a redirect so deep
   links work: create `public/_redirects` with:
   ```
   /*  /index.html  200
   ```

### GitHub Pages

1. Set `base: '/<your-repo-name>/'` in `vite.config.js` (GitHub Pages
   serves from a subpath unless using a custom domain/user site).
2. Build: `npm run build`.
3. Deploy the `dist/` folder to the `gh-pages` branch (e.g. via the
   `gh-pages` npm package, or a GitHub Actions workflow).
4. For SPA routing to survive a hard refresh on GitHub Pages, add a
   `404.html` that's a copy of `index.html` (a common GitHub Pages SPA
   workaround).

### Local Development / Local Network Preview

```bash
npm run dev -- --host   # exposes the dev server on your local network
```

## Customization Guide

### How to Change Colors

Edit the palette in `tailwind.config.js` (`colors.union`, `.zanzibar`,
`.kilimanjaro`, etc.) — brand accents are plain hex scales. To change the
**neutral** tokens that flip between light/dark mode, edit the RGB
triplets in `src/index.css`'s `:root` and `.dark` blocks instead (see
comments there). Changing these two files re-themes the entire app.

### How to Add Historical Images / Videos / Timeline Images / Gallery Images / Institution Logos / Icons / Background Images / Document Files

See **[`MEDIA_GUIDE.md`](./MEDIA_GUIDE.md)** for the exact folder for
every media type and the matching data file to update.

### How to Add Timeline Events

Edit `src/data/timeline.json` (a plain array — copy an existing entry,
give it a unique `id`, fill in `date`/`title`/`subtitle`/`description`,
leave `image`/`video`/`externalRef` as `null` until real media exists).

### How to Update knowledge.json

Edit `src/data/knowledge.json` — add `{ id, category, question, keywords,
answer }` objects. No code changes needed; the chatbot re-reads this file
directly. See [AI Assistant Architecture](#ai-assistant-architecture--future-ai-integration) below.

### How to Add Quiz Questions

Edit `src/data/quizQuestions.js`. Add a question object to an existing
quiz's `questions` array, or a whole new quiz object to the `quizzes`
array. Supported `type` values: `multiple-choice`, `true-false`, `image`,
`timeline`, `match` — see the file's inline comments and
`COMPONENT_GUIDE.md` for the exact shape each type expects.

### How to Add Resources

Edit `src/data/resources.js` — add an object with `title`, `category`
(must match one in `RESOURCE_CATEGORIES`), `type`, `description`, and
`file` (a path under `public/downloads/`, or `null` until the file
exists).

### How to Customize the Dashboard

`src/pages/Dashboard.jsx` reads directly from `ProgressContext` — to add
a new stat card or section, pull the relevant field from `progress` (see
`ProgressContext.jsx` for the full shape) and render it alongside the
existing sections. The `TOTAL_LESSONS` constant at the top of the file
controls the lessons-completed progress ring's denominator — update it if
you add/remove Learn page lesson cards.

## AI Assistant Architecture & Future AI Integration

The AI Assistant is a fully **offline, client-side** chatbot — no
OpenAI/Gemini/external API calls. It works in two layers:

1. **`src/data/knowledge.json`** — the entire knowledge base, as a flat
   array of Q&A entries with keywords.
2. **`src/components/chatbot/knowledgeEngine.js`** — exports
   `answerQuery(text)`, which scores the input against every entry by
   keyword overlap and returns the best match.

To integrate a real AI provider later:

1. Keep `knowledge.json` as an offline fallback / grounding source.
2. Replace the body of `answerQuery()` with a real API call, keeping the
   same `{ answer, matchedEntry, suggestions }` return shape.
3. `ChatWidget.jsx` already treats the call as happening inside a delayed
   callback — swap that `setTimeout` for a real `async`/`await` call with
   no other UI changes needed.
4. Add your API key to `.env.local` as `VITE_AI_API_KEY` /
   `VITE_AI_API_BASE_URL` (see `.env.example` and
   `src/config/app.config.js`, which already reads these).

## Accessibility

- Semantic landmarks, one `h1` per page, logical heading hierarchy.
- Skip-to-content link; visible focus rings everywhere via
  `:focus-visible`.
- All icon-only controls have `aria-label`s (menu toggle, theme toggle,
  bookmark buttons, chat widget, lightbox navigation).
- Keyboard support: full site navigation, quiz answering, lightbox
  (Esc/←/→), accordions, dropdowns (Esc to close, click-outside to close).
- `prefers-reduced-motion` is respected globally.
- Toast notifications use `role="status"` + `aria-live="polite"`.
- Color contrast checked for both light and dark themes, including the
  fixed-brand-color buttons (gold/navy combinations use a stable text
  color that doesn't flip with the theme, to avoid contrast regressions).

## SEO & PWA

- Full meta tags in `index.html`: description, keywords, canonical, Open
  Graph, Twitter Card, and a JSON-LD structured-data block.
- `public/manifest.webmanifest` prepares installability (name, icons,
  theme colors); icon PNGs are placeholders — see `MEDIA_GUIDE.md`.
- `public/sw.js` documents the intended future service-worker structure
  for offline support; it is **not currently registered** (see the file's
  comments for how to activate it later without dev-mode caching
  surprises).

## Known Limitations

- The AI Assistant only knows what's in `knowledge.json` — it does not
  do general-purpose reasoning or search the live web.
- No real backend: the Contact form, resource downloads, and certificate
  PDF export are all client-side simulations/placeholders by design.
- Historical media (photos/videos) are placeholders throughout — see
  `MEDIA_GUIDE.md` to add real files.
- Progress/achievements/bookmarks are stored in the browser's
  `localStorage` only — they are per-device/per-browser and are lost if
  site data is cleared, and don't sync across devices.
- The Interactive Map is a stylized illustration, not a geographically
  precise map.

## Future Roadmap

- Real AI integration behind the existing `knowledgeEngine.js` interface.
- A backend for the Contact form, real resource file hosting, and account
  sync across devices.
- A true global search spanning Lessons + Timeline + Gallery + Videos +
  Resources + FAQ + the chatbot's knowledge base from one search bar.
- Real PDF certificate export and QR-code generation.
- Additional languages (English toggle, since all `labelEn` fields
  already exist throughout the data layer in preparation for this).

## Troubleshooting

**`npm install` fails or hangs** — Confirm Node.js is 18.18+
(`node -v`). Delete `node_modules` and `package-lock.json`, then retry.

**Blank page after `npm run dev`** — Check the browser console. A common
cause is a stale service worker from a previous experiment; unregister
any service workers for `localhost` in your browser's DevTools →
Application tab (this project doesn't register one itself, see
`public/sw.js`).

**Dark mode looks broken on a custom component you added** — Make sure
you used the theme-aware tokens (`bg-ivory`, `bg-surface`, `text-ink`,
`text-muted`) rather than hardcoded hex values, and avoid pairing
`text-ink` with a **fixed** (non-flipping) background like
`bg-kilimanjaro` — use `text-union` there instead (see
`ARCHITECTURE.md`'s dark-mode section for why).

**My progress/achievements disappeared** — They're stored in
`localStorage` under keys prefixed `muunganoai:`. Clearing site data,
using a private/incognito window, or switching browsers will all reset
them — this is expected given the no-backend architecture (see Known
Limitations).

**Build succeeds but a route 404s in production** — Most static hosts
need an SPA redirect rule (see the Netlify/GitHub Pages instructions
above) so deep links resolve to `index.html`.

## Frequently Asked Questions

**Does this need an internet connection to work?**
Only to load Google Fonts on first visit. The AI Assistant, quizzes,
dashboard, and all content work fully offline once the app has loaded.

**Can I use my own AI provider instead of the offline chatbot?**
Yes — see [AI Assistant Architecture & Future AI Integration](#ai-assistant-architecture--future-ai-integration).

**Is my quiz/progress data sent anywhere?**
No. Everything is stored locally in your browser via `localStorage` and
never transmitted anywhere — see `src/services/storage.js`.

**Can I add more languages?**
The data layer already carries an `labelEn`/English variant alongside
Swahili content in most places, in preparation for a language toggle —
this isn't wired into the UI yet (see Future Roadmap).

## License, Author & Acknowledgements

**License**: This project is submitted for the Elimu ya Muungano Ubunifu
Challenge. Add your preferred open-source license (MIT is a common
default for student/competition projects) here once decided.

**Author**: Built by Rolence, a second-year Electrical Engineering
student at the University of Dar es Salaam (UDSM), for the Elimu ya
Muungano Ubunifu Challenge.

**Acknowledgements**:
- TAHLISO (Jumuiya ya Wanafunzi Taasisi za Elimu ya Juu Tanzania) for
  organizing the challenge.
- The University of Dar es Salaam Electrical Engineering Association
  (UDEEA).
- The open-source projects this app is built on: React, Vite, Tailwind
  CSS, Framer Motion, React Router, and React Icons.
