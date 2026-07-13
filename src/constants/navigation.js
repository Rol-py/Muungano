import { ROUTES } from './routes.js';

// Primary links shown directly in the navbar.
export const NAV_LINKS = [
  { label: 'Nyumbani', labelEn: 'Home', path: ROUTES.home },
  { label: 'Jifunze', labelEn: 'Learn', path: ROUTES.learn },
  { label: 'Ratiba ya Wakati', labelEn: 'Timeline', path: ROUTES.timeline },
  { label: 'Picha', labelEn: 'Gallery', path: ROUTES.gallery },
  { label: 'Video', labelEn: 'Videos', path: ROUTES.videos },
];

// Secondary links, grouped under the navbar's "Chunguza / Explore" dropdown
// so the primary nav doesn't get crowded as the site grows.
export const EXPLORE_LINKS = [
  { label: 'Ramani Shirikishi', labelEn: 'Interactive Map', path: ROUTES.map },
  {
    label: 'Taasisi za Muungano',
    labelEn: 'Union Institutions',
    path: ROUTES.institutions,
  },
  { label: 'Rasilimali', labelEn: 'Resources', path: ROUTES.resources },
  { label: 'Majaribio', labelEn: 'Quizzes', path: ROUTES.quizList },
  { label: 'Njia za Kujifunza', labelEn: 'Learning Paths', path: ROUTES.learningPaths },
  { label: 'Maswali', labelEn: 'FAQ', path: ROUTES.faq },
];

// Account-related links, grouped under the navbar's "Akaunti / Account"
// dropdown — dashboard, profile, bookmarks, and certificates all read
// from ProgressContext rather than being standalone content pages.
export const ACCOUNT_LINKS = [
  { label: 'Dashibodi', labelEn: 'Dashboard', path: ROUTES.dashboard },
  { label: 'Wasifu', labelEn: 'Profile', path: ROUTES.profile },
  { label: 'Alama Zangu', labelEn: 'Bookmarks', path: ROUTES.bookmarks },
  { label: 'Vyeti', labelEn: 'Certificates', path: ROUTES.certificates },
];

export const UTILITY_LINKS = [
  { label: 'Kuhusu', labelEn: 'About', path: ROUTES.about },
  { label: 'Wasiliana', labelEn: 'Contact', path: ROUTES.contact },
];

// Combined list — used by the Footer's "Quick Links" column and anywhere
// that wants the complete site map rather than the trimmed navbar view.
export const ALL_LINKS = [
  ...NAV_LINKS,
  ...EXPLORE_LINKS,
  ...ACCOUNT_LINKS,
  ...UTILITY_LINKS,
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Sera ya Faragha', path: '/faragha' },
  { label: 'Vigezo na Masharti', path: '/masharti' },
  { label: 'Ufikivu', path: '/ufikivu' },
];
