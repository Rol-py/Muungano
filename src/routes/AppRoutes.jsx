import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import PageSkeleton from '../components/common/PageSkeleton.jsx';
import Home from '../pages/Home.jsx';
import { ROUTES } from '../constants/routes.js';

// Route-level code splitting: every page except Home (the first paint)
// loads on demand, keeping the initial bundle small. Suspense's fallback
// is a full-page skeleton (see PageSkeleton.jsx) rather than a blank
// screen or a bare spinner.
const Learn = lazy(() => import('../pages/Learn.jsx'));
const Timeline = lazy(() => import('../pages/Timeline.jsx'));
const Gallery = lazy(() => import('../pages/Gallery.jsx'));
const Videos = lazy(() => import('../pages/Videos.jsx'));
const InteractiveMap = lazy(() => import('../pages/InteractiveMap.jsx'));
const Institutions = lazy(() => import('../pages/Institutions.jsx'));
const Resources = lazy(() => import('../pages/Resources.jsx'));
const FAQ = lazy(() => import('../pages/FAQ.jsx'));
const QuizList = lazy(() => import('../pages/QuizList.jsx'));
const QuizPlay = lazy(() => import('../pages/QuizPlay.jsx'));
const LearningPaths = lazy(() => import('../pages/LearningPaths.jsx'));
const Dashboard = lazy(() => import('../pages/Dashboard.jsx'));
const Profile = lazy(() => import('../pages/Profile.jsx'));
const Bookmarks = lazy(() => import('../pages/Bookmarks.jsx'));
const Certificates = lazy(() => import('../pages/Certificates.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const Contact = lazy(() => import('../pages/Contact.jsx'));
const ServerError = lazy(() => import('../pages/ServerError.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.learn} element={<Learn />} />
          <Route path={ROUTES.timeline} element={<Timeline />} />
          <Route path={ROUTES.gallery} element={<Gallery />} />
          <Route path={ROUTES.videos} element={<Videos />} />
          <Route path={ROUTES.map} element={<InteractiveMap />} />
          <Route path={ROUTES.institutions} element={<Institutions />} />
          <Route path={ROUTES.resources} element={<Resources />} />
          <Route path={ROUTES.faq} element={<FAQ />} />
          <Route path={ROUTES.quizList} element={<QuizList />} />
          <Route path={ROUTES.quizPlay()} element={<QuizPlay />} />
          <Route path={ROUTES.learningPaths} element={<LearningPaths />} />
          <Route path={ROUTES.dashboard} element={<Dashboard />} />
          <Route path={ROUTES.profile} element={<Profile />} />
          <Route path={ROUTES.bookmarks} element={<Bookmarks />} />
          <Route path={ROUTES.certificates} element={<Certificates />} />
          <Route path={ROUTES.about} element={<About />} />
          <Route path={ROUTES.contact} element={<Contact />} />
          <Route path={ROUTES.serverError} element={<ServerError />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
