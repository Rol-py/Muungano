# Component Guide

A practical usage reference for the components you're most likely to
reach for when extending MuunganoAI. Not exhaustive — see each
component's own file for full prop lists and inline comments.

## Layout primitives

### `Container`
```jsx
<Container className="max-w-2xl text-center">...</Container>
```
Enforces the site's max-width and side gutters. Use it once per
`<section>`, not nested.

### `PageWrapper`
Wraps a page's top-level content in a fade-in transition. Every file in
`src/pages/` should return a single `<PageWrapper>...</PageWrapper>`.

### `SectionTitle`
```jsx
<SectionTitle
  eyebrow="Ratiba ya Wakati"
  title="Njia Iliyotufikisha kwenye Muungano"
  subtitle="Optional supporting sentence."
  align="center"   // or "left" (default)
  tone="dark"      // when placed on a dark/on-dark background
/>
```

## Content & media

### `MediaPlaceholder`
The **only** component that should render an image or video anywhere in
the app.
```jsx
<MediaPlaceholder
  src={item.src}              // real path, or null/undefined
  alt={item.title}
  kind="image"                 // or "video"
  expectedPath="/images/gallery/example.jpg"  // shown only when src is empty
  aspect="aspect-[4/3]"
/>
```
- If `src` is set: renders the real `<img>`/`<video>`, lazy-loaded, with
  a shimmer skeleton until it finishes loading.
- If `src` is empty: renders a labeled placeholder box naming exactly
  where the file should go — the layout never breaks.

### `EmptyState`
The one "no results" pattern used everywhere (Gallery, Videos, Timeline,
Resources, FAQ, Bookmarks, Quiz list, Recent Activity):
```jsx
<EmptyState icon={FiImage} title="Hakuna Picha Iliyopatikana" message="Jaribu ..." />
```

### `GlassCard`
```jsx
<GlassCard tone="dark">...</GlassCard>   // frosted glass over photos/gradients (Hero)
```

### `UnionSeam`
The app's signature stitched-line motif.
```jsx
<UnionSeam />                          // horizontal divider
<UnionSeam orientation="vertical" />   // e.g. Timeline's spine
```

## Interaction

### `Button`
```jsx
<Button to="/jaribio" variant="primary" size="lg">Anza Jaribio</Button>
<Button href="https://example.com" variant="outline">External link</Button>
<Button variant="secondary" onClick={fn} disabled={!ready}>Action</Button>
```
Renders a `<Link>`, `<a>`, or `<button>` depending on which of
`to`/`href`/neither is passed. **Note**: `variant="primary"` uses
`text-union` (a fixed color), not `text-ink` — see `ARCHITECTURE.md`'s
dark-mode section for why that matters if you're styling a new
gold-background element.

### `SearchBar` + `FilterChips`
The standard search + category-filter pairing, used identically across
Gallery/Videos/Resources/FAQ/Timeline/QuizList:
```jsx
const [query, setQuery] = useState('');
const [category, setCategory] = useState('all');
const debounced = useDebounce(query, 200);
// ...
<FilterChips options={CATEGORIES} active={category} onChange={setCategory} />
<SearchBar value={query} onChange={setQuery} placeholder="Tafuta..." />
```

### `AccordionItem`
A single controlled expandable panel (FAQ uses one per question):
```jsx
const [openId, setOpenId] = useState(null);
<AccordionItem
  question={f.question}
  answer={f.answer}
  isOpen={openId === f.id}
  onToggle={() => setOpenId((cur) => (cur === f.id ? null : f.id))}
/>
```

### `BookmarkButton`
Drop into any card to make it bookmarkable — persistence and the
"Union Ambassador" achievement check both happen automatically:
```jsx
<BookmarkButton item={{ id: event.id, type: 'timeline', title: event.title, path: '/ratiba' }} />
```
`type` must be one of `'timeline' | 'gallery' | 'video' | 'resource' |
'lesson'` for the right icon/label to show in `BookmarksList`.

⚠️ **Don't nest a `BookmarkButton` (or any `<button>`) inside another
`<button>`** — several cards (`GalleryCard`, `VideoCard`) were
restructured specifically to keep the bookmark control as a sibling of
the clickable area, not a child of it, since nested interactive elements
are invalid HTML and behave unpredictably.

## Scroll & motion

### `RevealOnScroll`
```jsx
import { fadeLeft } from '../../animations/variants.js';
<RevealOnScroll variants={fadeLeft} delay={0.1}>...</RevealOnScroll>
```
Defaults to `fadeUp` from `src/animations/variants.js` if no `variants`
prop is passed. Use this instead of hand-writing
`initial`/`whileInView`/`viewport` on a `motion.div` every time.

### `ScrollProgressBar`
A fixed top progress bar tied to page scroll (used on the Timeline page).

## Quiz question components

Each question `type` in `src/data/quizQuestions.js` maps to exactly one
component, all driven by `QuizPlay.jsx`:

| `type` | Component | Shape |
|---|---|---|
| `multiple-choice` / `timeline` / `image` | `ChoiceQuestion` | `{ options: string[], correctIndex, imageAlt? }` |
| `true-false` | `TrueFalseQuestion` | `{ correctAnswer: boolean }` |
| `match` | `MatchQuestion` | `{ pairs: [{ left, right }] }` |

All three accept a `revealed` boolean (shows correct/incorrect styling)
and report the user's current answer up via an `onSelect`/`onMatchesChange`
callback — they hold no state of their own beyond `MatchQuestion`'s
transient "currently selected left item" for the click-to-pair flow.

## Dashboard / gamification components

- `ProgressRing` — circular percentage indicator (`<ProgressRing percent={72} label="..." />`).
- `AchievementBadge` — locked/unlocked badge (`<AchievementBadge achievement={a} unlocked={bool} />`).
- `AnimatedCounter` — counts up from 0 on scroll into view (`<AnimatedCounter value={progress.xp} />`).
- `BookmarksList` / `RecentActivityList` — read directly from
  `ProgressContext`-shaped arrays; both render `EmptyState` internally
  when empty.

## Error & loading states

- `ErrorBoundary` — wrap any subtree that might crash (already wraps the
  whole app in `App.jsx`; only needed again if you want a more granular
  fallback somewhere).
- `ErrorFallback` — the visual itself; reusable outside the boundary too
  (see `pages/ServerError.jsx`).
- `Skeleton` / `PageSkeleton` — shimmer placeholders; `PageSkeleton` is
  the `<Suspense>` fallback for lazy-loaded routes.
- `SplashScreen` — full-screen intro shown briefly on first app load
  (`App.jsx` controls the timing, not the component itself).
