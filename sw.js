// public/sw.js — PLACEHOLDER, not currently registered.
//
// This file exists to establish where a future service worker would
// live. To activate offline support later:
//   1. Implement caching logic here (e.g. via Workbox or a hand-rolled
//      cache-first strategy for the app shell + static assets).
//   2. Register it from src/main.jsx:
//        if ('serviceWorker' in navigator) {
//          window.addEventListener('load', () => {
//            navigator.serviceWorker.register('/sw.js');
//          });
//        }
//   3. Test carefully in production builds only — service workers can
//      make local development confusing by caching stale bundles.
//
// Intentionally left inert for now so `npm run dev` / `npm run build`
// behave predictably with no caching surprises.
