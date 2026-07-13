import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import {
  NotificationProvider,
  useNotifications,
} from './contexts/NotificationContext.jsx';
import { ProgressProvider } from './contexts/ProgressContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import SplashScreen from './components/common/SplashScreen.jsx';

const SPLASH_DURATION_MS = 900;

/**
 * ProgressWithNotifications — a small bridge so ProgressContext can fire
 * toast notifications on achievement unlock without importing
 * NotificationContext directly (keeping the two contexts decoupled).
 */
function ProgressWithNotifications({ children }) {
  const { notify } = useNotifications();

  return (
    <ProgressProvider
      onAchievementUnlocked={(achievement) =>
        notify({
          title: 'Mafanikio Yamefunguliwa!',
          body: `${achievement.title} (+${achievement.xpReward} XP)`,
          tone: 'achievement',
        })
      }
    >
      {children}
    </ProgressProvider>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), SPLASH_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <NotificationProvider>
          <ProgressWithNotifications>
            <AnimatePresence>
              {showSplash && <SplashScreen key="splash" />}
            </AnimatePresence>
            <AppRoutes />
          </ProgressWithNotifications>
        </NotificationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
