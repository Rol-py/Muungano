# Testing (Preparation)

No test runner is installed yet — this folder exists so test files have a
clear, conventional home from day one, and so adding real tests later is a
drop-in exercise rather than a restructuring project.

## Folder structure

```
tests/
├─ unit/          # Pure functions: knowledgeEngine.js, achievements.js
│                 # condition predicates, storage.js, utils/scrollTo.js, etc.
├─ component/      # Individual component rendering/interaction tests
│                 # (Button, AccordionItem, QuizProgressBar, ChoiceQuestion...)
└─ integration/    # Multi-component flows: completing a quiz end-to-end,
                  # bookmarking an item and seeing it on /alama, toggling
                  # dark mode and checking persistence, etc.
```

## Recommended setup (when you're ready to add tests)

This project is built with Vite, so [Vitest](https://vitest.dev) is the
natural test runner (same config format, near-instant startup, no
separate transform config needed):

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Add to `vite.config.js`:

```js
export default defineConfig({
  // ...existing config
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.js',
  },
});
```

Add a `tests/setup.js`:

```js
import '@testing-library/jest-dom/vitest';
```

Add to `package.json` scripts:

```json
"test": "vitest run",
"test:watch": "vitest"
```

## What's worth testing first

Given this codebase, the highest-value first tests are the pure logic
modules — they have no rendering to mock and catch real regressions:

1. `src/components/chatbot/knowledgeEngine.js` — `answerQuery()` returns
   sensible matches for known keywords and a graceful fallback for
   nonsense input.
2. `src/data/achievements.js` — each achievement's `condition()` correctly
   flips from `false` to `true` at its threshold.
3. `src/services/storage.js` — read/write/remove round-trip correctly and
   fail soft when `localStorage` throws.
4. `QuizPlay.jsx`'s scoring logic (`isCorrect()`) for each question type.
