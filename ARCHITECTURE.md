# Architecture

This document explains the *why* behind MuunganoAI's structure — the
state model, data flow, and a few decisions (like the dark-mode
mechanism) that aren't obvious just from reading file names.

## Guiding principle

**Content and configuration are data; components are presentation.**
Almost nothing in `src/components/` or `src/pages/` hardcodes real
content — timeline events, quiz questions, FAQ entries, chatbot answers,
gallery captions, resource metadata, navigation labels, and even route
path strings all live in `src/data/` or `src/constants/`. This means most
customization requests ("add a quiz question", "add a timeline event",
"change a nav label") are pure data edits, not component surgery.

## State management

There is no Redux/Zustand/etc. — three React Contexts cover everything:

### 1. `ThemeContext` (`src/contexts/ThemeContext.jsx`)
Holds `theme: 'light' | 'dark'`. On mount, reads a saved preference from
`localStorage` (via `src/services/storage.js`), falling back to the
OS-level `prefers-color-scheme`. Toggling adds/removes a `dark` class on
`<html>`. That's the *entire* implementation — see "Dark mode mechanism"
below for how that one class ends up re-theming the whole app.

### 2. `ProgressContext` (`src/contexts/ProgressContext.jsx`)
The app's central "database" — everything about what a visitor has done:

```js
{
  xp: number,
  lessonsCompleted: string[],        // lesson ids
  quizResults: [{ quizId, score, total, percentage, passed, date }],
  videosWatched: string[],
  timelineExplored: string[],        // timeline event ids
  galleryExplored: string[],         // gallery image ids
  resourcesRead: string[],
  bookmarks: [{ id, type, title, path, addedAt }],
  recentlyViewed: [{ path, title, viewedAt }],   // capped at 8
  achievementsUnlocked: string[],     // achievement ids
  profile: { name, institution, avatarColor },
  dailyGoal: { date, lessonsTarget, lessonsDone },
}
```

It's persisted to `localStorage` on every change (a `useEffect` watching
the whole state object), and re-derives `achievementsUnlocked` after
every change by running each achievement's `condition(progress)`
predicate (see `src/data/achievements.js`). When a new achievement
unlocks, its XP is added atomically and an `onAchievementUnlocked`
callback fires — this is how achievement unlocks turn into toast
notifications without `ProgressContext` needing to import
`NotificationContext` directly (see the bridge component in `App.jsx`).

Any component can call `useProgress()` to read `progress` or call one of
the mutation functions (`completeLesson`, `recordQuizResult`,
`toggleBookmark`, `markTimelineViewed`, etc.) — there's no prop-drilling
anywhere in the app for this state.

### 3. `NotificationContext` (`src/contexts/NotificationContext.jsx`)
A simple toast queue: `notify({ title, body, tone, duration })` pushes a
toast, auto-dismissed after `duration`ms (default ~4.2s). Rendered once by
`NotificationStack.jsx` inside `MainLayout`.

### The provider bridge in `App.jsx`
`ProgressContext` needs to trigger notifications, but the two contexts
are intentionally decoupled (neither imports the other). `App.jsx`
defines a small `ProgressWithNotifications` wrapper that calls
`useNotifications()` and passes a closure into `<ProgressProvider
onAchievementUnlocked={...}>` — this is the *only* place the two systems
know about each other.

## Routing

`src/constants/routes.js` exports a `ROUTES` object — the single source
of truth for every path string used by `AppRoutes.jsx` and
`constants/navigation.js`. `AppRoutes.jsx` lazy-loads every page except
`Home` via `React.lazy()`, wrapped in one `<Suspense>` showing
`PageSkeleton` while a chunk downloads. This keeps the initial JS bundle
to roughly a third of what an eagerly-imported version would ship.

Individual `<Link to="/jaribio/...">` calls scattered through page
*content* (e.g. "recommended next lesson" links) still use literal path
strings for readability — `ROUTES` centralizes the routing/navigation
*definition* layer, not every incidental link in prose-like UI copy.

## Dark mode mechanism

This is the one piece of "clever" architecture in the codebase, so it's
worth explaining in full.

**The problem**: toggling dark mode should re-theme the entire app —
every `bg-ivory`, `text-ink`, `bg-surface` usage across ~60 files —
without editing all 60 files.

**The solution**: the four *neutral* Tailwind color tokens (`ink`,
`ink.soft`, `muted`, `ivory`, `surface`) are defined in
`tailwind.config.js` as functions that read a CSS variable at paint time,
rather than as fixed hex strings:

```js
function withOpacity(variableName) {
  return ({ opacityValue }) =>
    opacityValue !== undefined
      ? `rgb(var(${variableName}) / ${opacityValue})`
      : `rgb(var(${variableName}))`;
}
// ...
ink: { DEFAULT: withOpacity('--color-ink-rgb'), soft: withOpacity('--color-ink-soft-rgb') },
```

`src/index.css` defines those variables twice — once under `:root`
(light values) and once under `.dark` (dark values, applied when
`ThemeContext` adds the `dark` class to `<html>`):

```css
:root { --color-ink-rgb: 20 32 43; --color-ivory-rgb: 250 247 240; /* ... */ }
.dark { --color-ink-rgb: 244 241 234; --color-ivory-rgb: 14 27 41; /* ... */ }
```

Because every component just writes `bg-ivory` or `text-ink/70` (a normal
Tailwind class), **no component file needs a `dark:` variant** for the
vast majority of the UI — the color itself already knows how to flip.

**The one thing this doesn't cover**: brand accent colors (`union`,
`zanzibar`, `kilimanjaro`) are intentionally *fixed* hex values in both
themes, because gold/teal/navy read fine on both a light and a dark
neutral background. This creates exactly one failure mode to watch for:
**never pair the flipping `text-ink` with a fixed-color background**
like `bg-kilimanjaro` — in dark mode `ink` becomes near-white, which is
illegible on gold. Anywhere this pattern is needed (buttons, badges), the
codebase uses `text-union` instead (a fixed dark navy that reads well on
gold regardless of theme). The three landing/dashboard sections that use
`bg-kilimanjaro-50` as a full section background (a fixed light tint)
also carry an explicit `dark:bg-union-800` override, since a translucent
utility can't rescue a solid, non-flipping background the way the
CSS-variable trick rescues the neutral tokens.

The `.on-dark` utility class (used on Hero, Footer, and other
permanently-dark bands) overrides `--color-ink-rgb`/`--color-muted-rgb`
locally on that subtree, regardless of the light/dark toggle — CSS custom
properties cascade normally, so a more deeply nested declaration wins.
This is why the Hero section always looks dark-themed even when the rest
of the site is in light mode.

## Code splitting & performance

- Every route except Home is `React.lazy`-loaded (see Routing above).
- `MediaPlaceholder` lazy-loads real `<img>`/`<video>` (`loading="lazy"`)
  and shows a `Skeleton` shimmer until `onLoad`/`onLoadedData` fires, so
  real media never pops in abruptly.
- Expensive computations that scale with lists (search/filter results in
  Gallery, Videos, Resources, FAQ, Timeline, QuizList) are wrapped in
  `useMemo`, keyed off the debounced query + active filter.
- Framer Motion's `whileInView`/`viewport={{ once: true }}` pattern
  (via `RevealOnScroll`) means off-screen content doesn't animate or
  re-render until it's actually scrolled into view.

## Error handling

`App.jsx` wraps the entire tree in `ErrorBoundary` (a class component —
required, since error boundaries can't be hooks). A render crash anywhere
below it shows `ErrorFallback` instead of a blank white screen, with a
retry button that resets the boundary's state. `pages/ServerError.jsx`
reuses the same `ErrorFallback` component as a routed page (`/kosa`), so
the same visual language is available for a "something's wrong" state
reachable by URL, not just a caught crash.

## The AI Assistant's swap-ready design

See the README's "AI Assistant Architecture" section for the full
explanation — architecturally, the key point is that
`src/components/chatbot/knowledgeEngine.js` exports one function,
`answerQuery(text)`, with a fixed return shape
(`{ answer, matchedEntry, suggestions }`). `ChatWidget.jsx` never imports
`knowledge.json` directly and never assumes the answer is computed
synchronously (it's already called inside a `setTimeout`, simulating
network latency) — so replacing the offline keyword-matching
implementation with a real API call is a change to *one file's function
body*, not a UI rewrite.
