import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { ALL_LINKS } from '../constants/navigation.js';

const TITLE_BY_PATH = Object.fromEntries(ALL_LINKS.map((l) => [l.path, l.label]));

export function usePageViewTracking() {
  const location = useLocation();
  const { trackPageView } = useProgress();

  useEffect(() => {
    const title =
      TITLE_BY_PATH[location.pathname] ||
      (location.pathname === '/' ? 'Nyumbani' : 'Ukurasa');
    trackPageView({ path: location.pathname, title });
    // Only re-run when the path actually changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
}
