import { ChildProfile, GameProgress, STEMCategory } from './types';

const PROFILE_KEY = 'stemquest_profile';
const PROGRESS_KEY = 'stemquest_progress';

const defaultCategoryProgress = () => ({
  questionsAnswered: 0,
  correctAnswers: 0,
  topicsExplored: [],
  mastery: 0,
});

export const defaultProgress: GameProgress = {
  totalStars: 0,
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  currentStreak: 0,
  longestStreak: 0,
  lastPlayDate: '',
  categoryProgress: {
    science: defaultCategoryProgress(),
    technology: defaultCategoryProgress(),
    engineering: defaultCategoryProgress(),
    mathematics: defaultCategoryProgress(),
  },
  achievements: [],
  completedQuestions: [],
  dailyHistory: [],
};

export function saveProfile(profile: ChildProfile): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }
}

export function loadProfile(): ChildProfile | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(PROFILE_KEY);
  return data ? JSON.parse(data) : null;
}

export function saveProgress(progress: GameProgress): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }
}

export function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return defaultProgress;
  const data = localStorage.getItem(PROGRESS_KEY);
  return data ? JSON.parse(data) : defaultProgress;
}

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function checkAndUpdateStreak(progress: GameProgress): GameProgress {
  const today = getTodayString();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (progress.lastPlayDate === today) {
    return progress;
  }

  if (progress.lastPlayDate === yesterdayStr) {
    const newStreak = progress.currentStreak + 1;
    return {
      ...progress,
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, progress.longestStreak),
      lastPlayDate: today,
    };
  }

  if (progress.lastPlayDate !== today) {
    return {
      ...progress,
      currentStreak: 1,
      lastPlayDate: today,
    };
  }

  return progress;
}

export function addXP(progress: GameProgress, amount: number): GameProgress {
  let newXP = progress.xp + amount;
  let newLevel = progress.level;
  let xpNeeded = progress.xpToNextLevel;

  while (newXP >= xpNeeded) {
    newXP -= xpNeeded;
    newLevel++;
    xpNeeded = Math.floor(100 * Math.pow(1.3, newLevel - 1));
  }

  return {
    ...progress,
    xp: newXP,
    level: newLevel,
    xpToNextLevel: xpNeeded,
  };
}

export function updateCategoryProgress(
  progress: GameProgress,
  category: STEMCategory,
  correct: boolean,
  topic: string
): GameProgress {
  const cat = progress.categoryProgress[category];
  const newTopics = cat.topicsExplored.includes(topic)
    ? cat.topicsExplored
    : [...cat.topicsExplored, topic];

  const newCorrect = cat.correctAnswers + (correct ? 1 : 0);
  const newTotal = cat.questionsAnswered + 1;

  return {
    ...progress,
    categoryProgress: {
      ...progress.categoryProgress,
      [category]: {
        questionsAnswered: newTotal,
        correctAnswers: newCorrect,
        topicsExplored: newTopics,
        mastery: Math.round((newCorrect / newTotal) * 100),
      },
    },
  };
}

export function clearAllData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PROGRESS_KEY);
  }
}
