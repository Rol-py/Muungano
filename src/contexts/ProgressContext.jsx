import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { readStorage, writeStorage, STORAGE_KEYS } from '../services/storage.js';
import { achievements as achievementDefs, getLevelInfo } from '../data/achievements.js';

const ProgressContext = createContext(undefined);

const DEFAULT_PROGRESS = {
  xp: 0,
  lessonsCompleted: [],
  quizResults: [], // { quizId, score, total, percentage, passed, date }
  videosWatched: [],
  timelineExplored: [],
  galleryExplored: [],
  resourcesRead: [],
  bookmarks: [], // { id, type, title, path, addedAt }
  recentlyViewed: [], // { path, title, viewedAt }
  achievementsUnlocked: [],
  profile: { name: '', institution: '', avatarColor: 'union' },
  dailyGoal: { date: null, lessonsTarget: 1, lessonsDone: 0 },
};

const RECENT_LIMIT = 8;

function mergeDefaults(saved) {
  return {
    ...DEFAULT_PROGRESS,
    ...saved,
    profile: { ...DEFAULT_PROGRESS.profile, ...saved?.profile },
  };
}

export function ProgressProvider({ children, onAchievementUnlocked }) {
  const [progress, setProgress] = useState(() =>
    mergeDefaults(readStorage(STORAGE_KEYS.progress, DEFAULT_PROGRESS))
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.progress, progress);
  }, [progress]);

  // Re-check achievements any time progress changes.
  useEffect(() => {
    const newlyUnlocked = achievementDefs.filter(
      (a) => !progress.achievementsUnlocked.includes(a.id) && a.condition(progress)
    );
    if (newlyUnlocked.length === 0) return;

    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + newlyUnlocked.reduce((sum, a) => sum + a.xpReward, 0),
      achievementsUnlocked: [
        ...prev.achievementsUnlocked,
        ...newlyUnlocked.map((a) => a.id),
      ],
    }));

    newlyUnlocked.forEach((a) => onAchievementUnlocked?.(a));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    progress.lessonsCompleted.length,
    progress.timelineExplored.length,
    progress.quizResults.length,
    progress.bookmarks.length,
    progress.xp,
  ]);

  const addXp = useCallback((amount) => {
    setProgress((prev) => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const completeLesson = useCallback((lessonId) => {
    setProgress((prev) => {
      if (prev.lessonsCompleted.includes(lessonId)) return prev;
      const today = new Date().toISOString().slice(0, 10);
      const sameDay = prev.dailyGoal.date === today;
      return {
        ...prev,
        xp: prev.xp + 15,
        lessonsCompleted: [...prev.lessonsCompleted, lessonId],
        dailyGoal: {
          date: today,
          lessonsTarget: prev.dailyGoal.lessonsTarget || 1,
          lessonsDone: (sameDay ? prev.dailyGoal.lessonsDone : 0) + 1,
        },
      };
    });
  }, []);

  const recordQuizResult = useCallback((result) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + (result.passed ? 25 : 8),
      quizResults: [...prev.quizResults, result],
    }));
  }, []);

  const markTimelineViewed = useCallback((eventId) => {
    setProgress((prev) =>
      prev.timelineExplored.includes(eventId)
        ? prev
        : {
            ...prev,
            xp: prev.xp + 3,
            timelineExplored: [...prev.timelineExplored, eventId],
          }
    );
  }, []);

  const markGalleryViewed = useCallback((imageId) => {
    setProgress((prev) =>
      prev.galleryExplored.includes(imageId)
        ? prev
        : {
            ...prev,
            xp: prev.xp + 2,
            galleryExplored: [...prev.galleryExplored, imageId],
          }
    );
  }, []);

  const markVideoWatched = useCallback((videoId) => {
    setProgress((prev) =>
      prev.videosWatched.includes(videoId)
        ? prev
        : { ...prev, xp: prev.xp + 5, videosWatched: [...prev.videosWatched, videoId] }
    );
  }, []);

  const markResourceRead = useCallback((resourceId) => {
    setProgress((prev) =>
      prev.resourcesRead.includes(resourceId)
        ? prev
        : { ...prev, xp: prev.xp + 3, resourcesRead: [...prev.resourcesRead, resourceId] }
    );
  }, []);

  const toggleBookmark = useCallback((item) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== item.id)
          : [...prev.bookmarks, { ...item, addedAt: new Date().toISOString() }],
      };
    });
  }, []);

  const trackPageView = useCallback((view) => {
    setProgress((prev) => {
      const withoutDup = prev.recentlyViewed.filter((v) => v.path !== view.path);
      return {
        ...prev,
        recentlyViewed: [
          { ...view, viewedAt: new Date().toISOString() },
          ...withoutDup,
        ].slice(0, RECENT_LIMIT),
      };
    });
  }, []);

  const updateProfile = useCallback((patch) => {
    setProgress((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const levelInfo = useMemo(() => getLevelInfo(progress.xp), [progress.xp]);

  const isBookmarked = useCallback(
    (id) => progress.bookmarks.some((b) => b.id === id),
    [progress.bookmarks]
  );

  const value = useMemo(
    () => ({
      progress,
      levelInfo,
      addXp,
      completeLesson,
      recordQuizResult,
      markTimelineViewed,
      markGalleryViewed,
      markVideoWatched,
      markResourceRead,
      toggleBookmark,
      isBookmarked,
      trackPageView,
      updateProfile,
      resetProgress,
    }),
    [
      progress,
      levelInfo,
      addXp,
      completeLesson,
      recordQuizResult,
      markTimelineViewed,
      markGalleryViewed,
      markVideoWatched,
      markResourceRead,
      toggleBookmark,
      isBookmarked,
      trackPageView,
      updateProfile,
      resetProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
