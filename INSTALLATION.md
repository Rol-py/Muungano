# Installation Guide

A step-by-step setup walkthrough. For a quick summary, see the README's
[Installation](./README.md#installation) section.

## 1. Prerequisites

| Requirement | Version | Check with |
|---|---|---|
| Node.js | 18.18 or newer (20 LTS recommended) | `node -v` |
| npm | 9+ (ships with Node) | `npm -v` |
| Git | any recent version | `git --version` |

If you don't have Node.js installed, get it from
[nodejs.org](https://nodejs.org) or via a version manager like `nvm`:

```bash
nvm install 20
nvm use 20
```

## 2. Get the code

```bash
git clone <your-repo-url> muunganoai
cd muunganoai
```

(If you received this project as a zip file instead of a Git repository,
just unzip it and `cd` into the resulting folder.)

## 3. Install dependencies

```bash
npm install
```

This installs everything listed in `package.json` — React, Vite,
Tailwind CSS, Framer Motion, React Router, React Icons, and the
dev-time tooling (ESLint, Prettier, PostCSS/Autoprefixer). Nothing here
requires network access beyond the npm registry itself — no API keys are
needed for `npm install` or `npm run dev` to work.

## 4. (Optional) Environment variables

Copy the template if you plan to wire up any future integrations (a real
AI provider, analytics, a backend):

```bash
cp .env.example .env.local
```

`.env.local` is gitignored. The app runs identically with or without
it — every variable has a safe fallback (see
`src/config/app.config.js`).

## 5. Start the dev server

```bash
npm run dev
```

Vite will print a local URL, typically:

```
  ➜  Local:   http://localhost:5173/
```

Open it in a browser. Changes to any file under `src/` hot-reload
automatically.

To expose the dev server to other devices on your local network (e.g. to
test on your phone):

```bash
npm run dev -- --host
```

## 6. Verify everything works

A quick smoke-test checklist after first install:

- [ ] Home page loads with the animated hero
- [ ] Navbar's "Chunguza" and "Akaunti" dropdowns open
- [ ] Dark mode toggle (moon/sun icon) switches themes and persists on refresh
- [ ] `/jaribio` → pick a quiz → it plays through to a result screen
- [ ] The gold chat button (bottom-left) opens the AI Assistant and
      answers a question like "Muungano ulianzishwa lini?"
- [ ] `/dashibodi` shows your XP/level (starts at 0/Level 1 on a fresh
      browser — that's expected, see below)

## 7. Build for production

```bash
npm run build
```

Outputs a static site to `dist/`. Preview it locally exactly as a static
host would serve it:

```bash
npm run preview
```

See the README's [Production Build & Deployment](./README.md#production-build--deployment)
section for Vercel/Netlify/GitHub Pages instructions.

## 8. Code quality checks

```bash
npm run lint          # must report 0 warnings/errors
npm run format:check  # Prettier formatting check
```

Both are safe to run in CI; `npm run lint` is configured with
`--max-warnings 0`, so any new lint warning will fail it intentionally.

---

## Troubleshooting

### `npm install` fails with a peer dependency or engine error
Confirm your Node version: `node -v` must be 18.18+. If you're on an
older Node, install a newer one (see Prerequisites) rather than forcing
the install — this project targets modern Node/Vite features.

### Port 5173 is already in use
Vite will automatically try the next available port and print it — check
the terminal output, or stop whatever else is using that port.

### Styles look unstyled / Tailwind classes aren't applying
Make sure you're running `npm run dev` (not opening `index.html`
directly as a file) — Tailwind's classes are generated at build/dev time
by PostCSS, which requires Vite's dev server or a production build.

### Google Fonts don't load (text falls back to a generic serif/sans)
This requires internet access on first load (fonts are fetched from
`fonts.googleapis.com`). Everything else in the app works fully offline
once loaded — see the README's Known Limitations.

### My progress/dashboard/theme reset after a browser restart
This shouldn't happen under normal use — `localStorage` persists across
restarts. It *will* reset if you're in a private/incognito window (which
typically clears storage on close), or if you've configured your browser
to clear site data automatically.

### `npm run build` succeeds but the page is blank when deployed
Check your host's routing configuration — this is a single-page app
using client-side routing, so the host must serve `index.html` for
*every* path, not just `/`. See the Netlify/GitHub Pages notes in the
README's deployment section.

### I get ESLint errors after adding a new file
Run `npm run lint:fix` first to auto-fix formatting-level issues, then
address anything remaining manually. Common first-time issues: missing
`aria-label` on an icon-only button, or an unused import.

If none of the above resolves your issue, check the browser console for
the actual error message — most runtime issues in a Vite + React app
surface there directly.
