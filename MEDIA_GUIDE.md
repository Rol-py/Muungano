# Media Guide

Exactly where to put every kind of file, and which data file (if any) to
update afterward so it actually appears in the app. No component in this
project accepts or displays external/internet image URLs — every media
slot renders through `MediaPlaceholder`, which shows a labeled
placeholder until a real local file exists at the expected path.

General rule: **files go under `public/`, referenced from data/components
with an absolute path starting with `/`** (e.g. `/images/gallery/x.jpg`),
never a relative path and never `https://...`.

---

## Historical Images (Hero backgrounds, general historical photos)

**Folder**: `public/images/historical/`

**Where it's used**: `src/components/hero/Hero.jsx` (see the inline
comment above the hero background `<div>` for the exact spot to replace
the gradient with a real photo).

## Historical Videos (documentaries, interviews, archival footage)

**Folders**:
- `public/videos/documentaries/`
- `public/videos/interviews/`
- `public/videos/archive/`

**Format**: local `.mp4` files only — no YouTube embeds or external URLs.

**Data file to update**: `src/data/videos.js` — set `src` on the matching
entry to the file's public path, e.g.
`/videos/documentaries/safari-ya-muungano.mp4`.

## Timeline Images & Videos

**Folders**: `public/images/timeline/` and `public/videos/archive/`

**Data file to update**: `src/data/timeline.json` — set `image` and/or
`video` on the matching event object.

```json
{
  "id": "tl-1964-apr",
  "image": "/images/timeline/tl-1964-apr.jpg",
  "video": "/videos/archive/tl-1964-apr.mp4"
}
```

## Gallery Images

**Folder**: `public/images/gallery/`

**Data file to update**: `src/data/galleryImages.js` — set `src` on the
matching entry. Add a brand-new entry (with a unique `id`) to add a new
photo to the grid entirely.

## Institution Logos / Images

**Folder**: `public/images/institutions/`

**Data file to update**: `src/data/institutions.js` — set `image` on the
matching institution object.

## Icons

**Folder**: `public/images/icons/`

Most icons in the UI come from the `react-icons` package (Feather set,
`react-icons/fi`) and don't need image files at all — only add files here
for a genuinely custom icon/mark that isn't in that set.

## Background Images (non-hero decorative backgrounds)

**Folder**: `public/images/historical/` (or a new subfolder if a section
needs a distinct category — keep the naming pattern
`public/images/<purpose>/`).

Currently most section backgrounds are CSS gradients defined directly in
each section component (see `src/components/sections/*.jsx` and
`Hero.jsx`) rather than photos — replace a gradient `<div>`'s
`className`/`style` with a `background-image` once a real photo is ready,
keeping the same dark overlay technique for text contrast.

## Document Files (Resources page downloads)

**Folder**: `public/downloads/`

**Data file to update**: `src/data/resources.js` — set `file` on the
matching resource to the file's public path (e.g.
`/downloads/katiba-ya-tanzania.pdf`). The "Pakua" (Download) button is
automatically enabled once `file` is non-null.

## Site Icons / Favicon / Social Preview Image / PWA Icons

**Folder**: `public/images/logos/`

| File | Purpose | Referenced from |
|---|---|---|
| `favicon-placeholder.svg` | Browser tab icon | `index.html` `<link rel="icon">` |
| `og-cover.jpg` (1200×630px) | Social share preview (Facebook/WhatsApp/Twitter) | `index.html` OG/Twitter meta tags |
| `icon-192.png`, `icon-512.png` | PWA install icons | `public/manifest.webmanifest` |

Replace the SVG placeholder mark with the official TAHLISO/Muungano
crest, and add the two PNG sizes + the OG cover photo, then everything
referencing them already works — no code changes needed, only the files.

## Key Personalities (Learn page portraits)

**Folder**: `public/images/heroes/`

**Data file to update**: `src/data/learnContent.js` — set `image` on the
matching entry in `keyPersonalities`.

## Quick checklist when adding any new media

1. File goes under the correct `public/` subfolder above.
2. The matching data file gets a real path in place of `null`.
3. Double-check the path starts with `/` and matches the file's actual
   location under `public/` (Vite serves everything in `public/` from
   the site root, so `public/images/x.jpg` → `/images/x.jpg`).
4. No code changes are needed beyond the data file edit —
   `MediaPlaceholder` automatically renders the real file once `src` is set.
