"use client";

import {
  GameState,
  GameProgress,
  PlayerProfile,
  AgeGroup,
  Badge,
  STEMCategory,
  GameSettings,
} from "./types";

const STORAGE_KEY = "stemquest_state";

const defaultCategoryProgress = () => ({
  questionsAnswered: 0,
  correctAnswers: 0,
  topicsCompleted: [],
});

const defaultProgress: GameProgress = {
  xp: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastPlayedDate: "",
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
  badges: [],
  completedTopics: [],
  dailyChallengeCompleted: false,
  dailyChallengeDate: "",
  categoryProgress: {
    science: defaultCategoryProgress(),
    technology: defaultCategoryProgress(),
    engineering: defaultCategoryProgress(),
    math: defaultCategoryProgress(),
  },
};

const defaultSettings: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  parentPin: "1234",
};

export function getGameState(): GameState {
  if (typeof window === "undefined") {
    return {
      profile: null,
      progress: { ...defaultProgress },
      currentMode: "normal",
      settings: { ...defaultSettings },
    };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Ignore parse errors
  }

  return {
    profile: null,
    progress: { ...defaultProgress },
    currentMode: "normal",
    settings: { ...defaultSettings },
  };
}

export function saveGameState(state: GameState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createProfile(name: string, age: AgeGroup, avatar: string): GameState {
  const state = getGameState();
  state.profile = {
    name,
    age,
    avatar,
    createdAt: new Date().toISOString(),
  };
  state.progress = { ...defaultProgress };
  saveGameState(state);
  return state;
}

export function getProfile(): PlayerProfile | null {
  return getGameState().profile;
}

export function addXP(amount: number): GameState {
  const state = getGameState();
  state.progress.xp += amount;

  const xpPerLevel = 100;
  const newLevel = Math.floor(state.progress.xp / xpPerLevel) + 1;
  if (newLevel > state.progress.level) {
    state.progress.level = newLevel;
  }

  saveGameState(state);
  return state;
}

export function recordAnswer(
  correct: boolean,
  category: STEMCategory,
  topicId?: string
): GameState {
  const state = getGameState();
  state.progress.totalQuestionsAnswered++;
  state.progress.categoryProgress[category].questionsAnswered++;

  if (correct) {
    state.progress.correctAnswers++;
    state.progress.categoryProgress[category].correctAnswers++;
    state.progress.xp += 10;
  }

  if (topicId && !state.progress.completedTopics.includes(topicId)) {
    state.progress.completedTopics.push(topicId);
    state.progress.categoryProgress[category].topicsCompleted.push(topicId);
  }

  const xpPerLevel = 100;
  state.progress.level = Math.floor(state.progress.xp / xpPerLevel) + 1;

  saveGameState(state);
  return state;
}

export function updateStreak(): GameState {
  const state = getGameState();
  const today = new Date().toISOString().split("T")[0];

  if (state.progress.lastPlayedDate === today) {
    saveGameState(state);
    return state;
  }

  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  if (state.progress.lastPlayedDate === yesterday) {
    state.progress.streak++;
  } else {
    state.progress.streak = 1;
  }

  if (state.progress.streak > state.progress.longestStreak) {
    state.progress.longestStreak = state.progress.streak;
  }

  state.progress.lastPlayedDate = today;
  saveGameState(state);
  return state;
}

export function completeDailyChallenge(): GameState {
  const state = getGameState();
  const today = new Date().toISOString().split("T")[0];
  state.progress.dailyChallengeCompleted = true;
  state.progress.dailyChallengeDate = today;
  state.progress.xp += 50;

  const xpPerLevel = 100;
  state.progress.level = Math.floor(state.progress.xp / xpPerLevel) + 1;

  saveGameState(state);
  return state;
}

export function earnBadge(badge: Omit<Badge, "earnedAt">): GameState {
  const state = getGameState();
  if (!state.progress.badges.find((b) => b.id === badge.id)) {
    state.progress.badges.push({
      ...badge,
      earnedAt: new Date().toISOString(),
    });
    state.progress.xp += 25;

    const xpPerLevel = 100;
    state.progress.level = Math.floor(state.progress.xp / xpPerLevel) + 1;
  }
  saveGameState(state);
  return state;
}

export function checkAndAwardBadges(): Badge[] {
  const state = getGameState();
  const newBadges: Badge[] = [];
  const p = state.progress;
  const existingIds = new Set(p.badges.map((b) => b.id));

  const badgeDefs: Omit<Badge, "earnedAt">[] = [
    {
      id: "first_question",
      name: "First Step!",
      description: "Answered your first question",
      icon: "🌟",
      category: "general",
    },
    {
      id: "streak_3",
      name: "On Fire!",
      description: "3-day learning streak",
      icon: "🔥",
      category: "general",
    },
    {
      id: "streak_7",
      name: "Week Warrior",
      description: "7-day learning streak",
      icon: "⚡",
      category: "general",
    },
    {
      id: "streak_30",
      name: "Monthly Master",
      description: "30-day learning streak",
      icon: "👑",
      category: "general",
    },
    {
      id: "science_10",
      name: "Young Scientist",
      description: "Answered 10 science questions",
      icon: "🔬",
      category: "science",
    },
    {
      id: "tech_10",
      name: "Tech Whiz",
      description: "Answered 10 technology questions",
      icon: "💻",
      category: "technology",
    },
    {
      id: "eng_10",
      name: "Builder Pro",
      description: "Answered 10 engineering questions",
      icon: "🏗️",
      category: "engineering",
    },
    {
      id: "math_10",
      name: "Math Magician",
      description: "Answered 10 math questions",
      icon: "🧮",
      category: "math",
    },
    {
      id: "perfect_10",
      name: "Perfect Score!",
      description: "Got 10 answers right in a row",
      icon: "💎",
      category: "general",
    },
    {
      id: "xp_500",
      name: "XP Champion",
      description: "Earned 500 XP",
      icon: "🏆",
      category: "general",
    },
    {
      id: "xp_1000",
      name: "XP Legend",
      description: "Earned 1000 XP",
      icon: "🌈",
      category: "general",
    },
    {
      id: "daily_5",
      name: "Daily Devotee",
      description: "Completed 5 daily challenges",
      icon: "📅",
      category: "general",
    },
    {
      id: "level_5",
      name: "Rising Star",
      description: "Reached Level 5",
      icon: "⭐",
      category: "general",
    },
    {
      id: "level_10",
      name: "Super Scholar",
      description: "Reached Level 10",
      icon: "🎓",
      category: "general",
    },
  ];

  const checks: Record<string, boolean> = {
    first_question: p.totalQuestionsAnswered >= 1,
    streak_3: p.streak >= 3,
    streak_7: p.streak >= 7,
    streak_30: p.streak >= 30,
    science_10: p.categoryProgress.science.questionsAnswered >= 10,
    tech_10: p.categoryProgress.technology.questionsAnswered >= 10,
    eng_10: p.categoryProgress.engineering.questionsAnswered >= 10,
    math_10: p.categoryProgress.math.questionsAnswered >= 10,
    perfect_10: p.correctAnswers >= 10,
    xp_500: p.xp >= 500,
    xp_1000: p.xp >= 1000,
    daily_5: p.streak >= 5,
    level_5: p.level >= 5,
    level_10: p.level >= 10,
  };

  for (const badge of badgeDefs) {
    if (!existingIds.has(badge.id) && checks[badge.id]) {
      earnBadge(badge);
      newBadges.push({ ...badge, earnedAt: new Date().toISOString() });
    }
  }

  return newBadges;
}

export function resetProgress(): void {
  const state = getGameState();
  state.progress = { ...defaultProgress };
  saveGameState(state);
}

export function isDailyChallengeAvailable(): boolean {
  const state = getGameState();
  const today = new Date().toISOString().split("T")[0];
  return state.progress.dailyChallengeDate !== today;
}

export function getLevelProgress(): { current: number; max: number; percent: number } {
  const state = getGameState();
  const xpPerLevel = 100;
  const currentLevelXP = state.progress.xp % xpPerLevel;
  return {
    current: currentLevelXP,
    max: xpPerLevel,
    percent: (currentLevelXP / xpPerLevel) * 100,
  };
}
