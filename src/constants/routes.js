// Centralized route paths. AppRoutes.jsx and constants/navigation.js both
// read from this file, so a path never needs to be typed as a raw string
// in more than one place at the routing/navigation-definition layer.
// (Individual <Link to="..."> calls scattered through page content still
// use literal paths for readability — those are content decisions, not
// routing architecture, so they aren't forced through this file.)
export const ROUTES = {
  home: '/',
  learn: '/jifunze',
  timeline: '/ratiba',
  gallery: '/picha',
  videos: '/video',
  map: '/ramani',
  institutions: '/taasisi',
  resources: '/rasilimali',
  faq: '/maswali',
  quizList: '/jaribio',
  quizPlay: (quizId = ':quizId') => `/jaribio/${quizId}`,
  learningPaths: '/njia',
  dashboard: '/dashibodi',
  profile: '/wasifu',
  bookmarks: '/alama',
  certificates: '/vyeti',
  about: '/kuhusu',
  contact: '/wasiliana',
  serverError: '/kosa',
};
