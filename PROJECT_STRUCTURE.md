# Project Structure

A complete, annotated map of every source folder in MuunganoAI. For a
narrative explanation of *why* it's organized this way, see
[`ARCHITECTURE.md`](./ARCHITECTURE.md). For guidance on using specific
components, see [`COMPONENT_GUIDE.md`](./COMPONENT_GUIDE.md).

```
MuunganoAI/
│
├─ public/                          # Served as-is, unprocessed
│  ├─ images/
│  │  ├─ historical/                # Hero backgrounds, historical photos
│  │  ├─ heroes/                    # Portraits (key personalities, team)
│  │  ├─ timeline/                  # Per-timeline-event images
│  │  ├─ gallery/                   # Gallery page photos
│  │  ├─ institutions/              # Institution card images
│  │  ├─ icons/                     # Misc icon assets
│  │  └─ logos/                     # Favicon, OG image, PWA icons, partner logos
│  ├─ videos/
│  │  ├─ documentaries/
│  │  ├─ interviews/
│  │  └─ archive/
│  ├─ downloads/                    # PDFs etc. for the Resources page
│  ├─ audio/
│  ├─ manifest.webmanifest          # PWA manifest
│  └─ sw.js                         # Service worker placeholder (not registered)
│
├─ src/
│  ├─ animations/
│  │  └─ variants.js                # Shared Framer Motion variants (fadeUp, zoomIn, ...)
│  │
│  ├─ components/
│  │  ├─ buttons/        Button.jsx
│  │  ├─ cards/           FeatureCard.jsx, IconCard.jsx, StatCard.jsx
│  │  ├─ certificate/     CertificateCard.jsx
│  │  ├─ chatbot/         ChatWidget.jsx, ChatMessage.jsx, TypingIndicator.jsx,
│  │  │                   knowledgeEngine.js
│  │  ├─ common/          Container, GlassCard, SectionTitle, UnionSeam, SearchBar,
│  │  │                   FilterChips, AccordionItem, Lightbox, MediaPlaceholder,
│  │  │                   RevealOnScroll, ScrollProgressBar, ScrollIndicator,
│  │  │                   BackToTop, BookmarkButton, EmptyState, ErrorBoundary,
│  │  │                   ErrorFallback, Skeleton, PageSkeleton, SplashScreen,
│  │  │                   PageWrapper
│  │  ├─ dashboard/       ProgressRing, AchievementBadge, BookmarksList,
│  │  │                   RecentActivityList, AnimatedCounter
│  │  ├─ footer/          Footer.jsx
│  │  ├─ gallery/         GalleryCard.jsx
│  │  ├─ hero/            Hero.jsx
│  │  ├─ institutions/    InstitutionCard.jsx
│  │  ├─ layout/          (reserved for future structural layout pieces)
│  │  ├─ map/             StylizedMap.jsx, MapLocationPanel.jsx
│  │  ├─ navigation/      Navbar.jsx
│  │  ├─ notifications/   NotificationStack.jsx
│  │  ├─ quiz/            ChoiceQuestion, TrueFalseQuestion, MatchQuestion,
│  │  │                   QuizProgressBar, QuizResultSummary, Confetti
│  │  ├─ resources/       ResourceCard.jsx
│  │  ├─ sections/        AboutMuungano, WhyPlatform, PlatformFeatures, Statistics,
│  │  │                   TimelinePreview, InnovationVision, CallToAction,
│  │  │                   PartnersPlaceholder  (landing-page sections)
│  │  ├─ timeline/        TimelineEntry.jsx
│  │  ├─ typography/      Heading.jsx, Text.jsx
│  │  └─ video/           VideoCard.jsx, VideoPlayer.jsx
│  │
│  ├─ config/
│  │  ├─ site.config.js             # Fixed branding/copy (name, tagline, contact)
│  │  ├─ app.config.js              # Environment-derived config, feature flags
│  │  └─ theme.config.js            # JS-side mirror of design tokens
│  │
│  ├─ constants/
│  │  ├─ routes.js                  # ROUTES — single source of truth for path strings
│  │  └─ navigation.js              # NAV_LINKS / EXPLORE_LINKS / ACCOUNT_LINKS / etc.
│  │
│  ├─ contexts/
│  │  ├─ ThemeContext.jsx           # light/dark, persisted
│  │  ├─ ProgressContext.jsx        # XP, achievements, bookmarks, quiz results, profile
│  │  └─ NotificationContext.jsx    # toast queue
│  │
│  ├─ data/                         # All editable content — see MEDIA_GUIDE.md too
│  │  ├─ achievements.js            # Achievement definitions + level thresholds
│  │  ├─ faq.js
│  │  ├─ features.js                # Landing page "Platform Features" section
│  │  ├─ galleryImages.js
│  │  ├─ institutions.js
│  │  ├─ knowledge.json             # AI Assistant's entire knowledge base
│  │  ├─ learnContent.js            # Learn page objectives/facts/events/benefits
│  │  ├─ learningPaths.js
│  │  ├─ mapLocations.js
│  │  ├─ quizQuestions.js
│  │  ├─ resources.js
│  │  ├─ statistics.js              # Landing page animated statistics
│  │  ├─ timeline.json              # Timeline page — plain JSON array
│  │  ├─ timelineData.js            # Landing page's 4-event timeline *preview*
│  │  └─ videos.js
│  │
│  ├─ hooks/
│  │  ├─ useDebounce.js
│  │  ├─ useLocalStorage.js
│  │  ├─ usePageViewTracking.js
│  │  └─ useScrollPosition.js
│  │
│  ├─ layouts/
│  │  └─ MainLayout.jsx             # Navbar + Outlet + Footer + BackToTop + ChatWidget
│  │                                 # + NotificationStack + page-view tracking
│  │
│  ├─ pages/                        # One file per route (see routes/AppRoutes.jsx)
│  │  ├─ Home.jsx, Learn.jsx, Timeline.jsx, Gallery.jsx, Videos.jsx,
│  │  ├─ InteractiveMap.jsx, Institutions.jsx, Resources.jsx, FAQ.jsx,
│  │  ├─ QuizList.jsx, QuizPlay.jsx, LearningPaths.jsx,
│  │  ├─ Dashboard.jsx, Profile.jsx, Bookmarks.jsx, Certificates.jsx,
│  │  ├─ About.jsx, Contact.jsx, ServerError.jsx, NotFound.jsx
│  │
│  ├─ routes/
│  │  └─ AppRoutes.jsx              # All <Route> definitions; lazy-loaded per page
│  │
│  ├─ services/
│  │  └─ storage.js                 # The one localStorage wrapper everything persists through
│  │
│  ├─ utils/
│  │  └─ scrollTo.js
│  │
│  ├─ App.jsx                       # Providers, splash screen, error boundary
│  ├─ main.jsx                      # React root
│  └─ index.css                     # Design tokens (CSS vars), dark mode, print styles
│
├─ tests/
│  ├─ unit/, component/, integration/   # Empty, ready for a test runner — see tests/README.md
│  └─ README.md
│
├─ .env.example                     # Environment variable template
├─ .eslintrc.cjs / .eslintignore
├─ .prettierrc
├─ index.html                       # SEO meta tags, manifest link, font loading
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js                # Design system tokens
└─ vite.config.js
```

## Naming conventions

- **Components**: PascalCase file names matching the exported component
  (`GalleryCard.jsx` exports `GalleryCard`).
- **Hooks**: camelCase, always prefixed `use` (`useDebounce.js`).
- **Data files**: camelCase for `.js` (arrays/objects with helper
  constants), but `timeline.json` and `knowledge.json` are plain JSON per
  the original project spec (easy to hand-edit or regenerate without any
  JS syntax to worry about).
- **Pages vs. components**: anything mounted directly on a `<Route>` in
  `AppRoutes.jsx` lives in `src/pages/`; everything it's built from lives
  in `src/components/<domain>/`.
