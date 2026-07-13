import {
  FiBookOpen,
  FiClock,
  FiAward,
  FiCheckCircle,
  FiFlag,
  FiStar,
} from 'react-icons/fi';

/**
 * Achievement definitions. `condition(progress)` is a pure function that
 * returns true once the achievement should be unlocked — it's re-checked
 * by ProgressContext after every state change, so it must be safe to call
 * repeatedly with no side effects.
 */
export const achievements = [
  {
    id: 'ach-first-lesson',
    title: 'Somo la Kwanza',
    titleEn: 'First Lesson',
    description: 'Kamilisha somo lako la kwanza.',
    icon: FiBookOpen,
    xpReward: 20,
    condition: (p) => p.lessonsCompleted.length >= 1,
  },
  {
    id: 'ach-timeline-explorer',
    title: 'Mgunduzi wa Ratiba',
    titleEn: 'Timeline Explorer',
    description: 'Chunguza matukio 4 kwenye Ratiba ya Wakati.',
    icon: FiClock,
    xpReward: 30,
    condition: (p) => p.timelineExplored.length >= 4,
  },
  {
    id: 'ach-history-expert',
    title: 'Mtaalamu wa Historia',
    titleEn: 'History Expert',
    description: 'Kamilisha masomo 4 na chunguza ratiba kamili.',
    icon: FiStar,
    xpReward: 50,
    condition: (p) => p.lessonsCompleted.length >= 4 && p.timelineExplored.length >= 7,
  },
  {
    id: 'ach-quiz-master',
    title: 'Bingwa wa Maswali',
    titleEn: 'Quiz Master',
    description: 'Pita jaribio moja kwa alama zaidi ya 80%.',
    icon: FiCheckCircle,
    xpReward: 40,
    condition: (p) => p.quizResults.some((r) => r.percentage >= 80),
  },
  {
    id: 'ach-union-ambassador',
    title: 'Balozi wa Muungano',
    titleEn: 'Union Ambassador',
    description: 'Weka alama (bookmark) vitu 5 tofauti.',
    icon: FiFlag,
    xpReward: 25,
    condition: (p) => p.bookmarks.length >= 5,
  },
  {
    id: 'ach-knowledge-champion',
    title: 'Bingwa wa Maarifa',
    titleEn: 'Knowledge Champion',
    description: 'Fikia jumla ya alama (XP) 200 na upitishe majaribio 3.',
    icon: FiAward,
    xpReward: 60,
    condition: (p) => p.xp >= 200 && p.quizResults.filter((r) => r.passed).length >= 3,
  },
];

/** XP required to reach each level; level = index + 1. */
export const LEVEL_THRESHOLDS = [0, 50, 120, 220, 350, 500, 700, 950, 1250];

export function getLevelInfo(xp) {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i += 1) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  const currentFloor = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextCeiling = LEVEL_THRESHOLDS[level] ?? currentFloor + 300;
  const progressInLevel = xp - currentFloor;
  const levelSpan = nextCeiling - currentFloor;
  return {
    level,
    currentFloor,
    nextCeiling,
    progressPercent: Math.min(100, Math.round((progressInLevel / levelSpan) * 100)),
  };
}
