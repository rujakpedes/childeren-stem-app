import { createContext, useContext, useReducer, useEffect } from 'react';

const GameContext = createContext();

const STORAGE_KEY = 'stemquest_game_state';

const initialState = {
  profile: null,
  xp: 0,
  level: 1,
  streak: 0,
  longestStreak: 0,
  lastPlayedDate: null,
  badges: [],
  completedQuestions: [],
  dailyProgress: { science: 0, technology: 0, engineering: 0, mathematics: 0 },
  totalCorrect: 0,
  totalAttempted: 0,
  subjectStats: {
    science: { correct: 0, attempted: 0 },
    technology: { correct: 0, attempted: 0 },
    engineering: { correct: 0, attempted: 0 },
    mathematics: { correct: 0, attempted: 0 },
  },
  parentPin: null,
  sessionHistory: [],
  dailyChallengeCompleted: false,
  currentDailyDate: null,
};

function getLevel(xp) {
  if (xp < 100) return 1;
  if (xp < 300) return 2;
  if (xp < 600) return 3;
  if (xp < 1000) return 4;
  if (xp < 1500) return 5;
  if (xp < 2200) return 6;
  if (xp < 3000) return 7;
  if (xp < 4000) return 8;
  if (xp < 5500) return 9;
  return 10;
}

function getLevelTitle(level) {
  const titles = [
    '', 'STEM Sprout', 'STEM Explorer', 'STEM Adventurer', 'STEM Thinker',
    'STEM Inventor', 'STEM Scientist', 'STEM Engineer', 'STEM Wizard',
    'STEM Champion', 'STEM Master'
  ];
  return titles[level] || 'STEM Master';
}

function getXpForLevel(level) {
  const thresholds = [0, 0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500];
  return thresholds[level] || 5500;
}

function getNextLevelXp(level) {
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500, 999999];
  return thresholds[level] || 999999;
}

function getStreakMultiplier(streak) {
  if (streak >= 30) return 5;
  if (streak >= 14) return 4;
  if (streak >= 7) return 3;
  if (streak >= 3) return 2;
  return 1;
}

function checkNewBadges(state) {
  const newBadges = [];
  const { totalCorrect, streak, xp, subjectStats, badges } = state;
  const has = (id) => badges.includes(id);

  if (totalCorrect >= 1 && !has('first_correct')) newBadges.push('first_correct');
  if (totalCorrect >= 10 && !has('ten_correct')) newBadges.push('ten_correct');
  if (totalCorrect >= 50 && !has('fifty_correct')) newBadges.push('fifty_correct');
  if (totalCorrect >= 100 && !has('hundred_correct')) newBadges.push('hundred_correct');
  if (totalCorrect >= 500 && !has('five_hundred_correct')) newBadges.push('five_hundred_correct');

  if (streak >= 3 && !has('streak_3')) newBadges.push('streak_3');
  if (streak >= 7 && !has('streak_7')) newBadges.push('streak_7');
  if (streak >= 14 && !has('streak_14')) newBadges.push('streak_14');
  if (streak >= 30 && !has('streak_30')) newBadges.push('streak_30');

  if (xp >= 1000 && !has('xp_1000')) newBadges.push('xp_1000');
  if (xp >= 5000 && !has('xp_5000')) newBadges.push('xp_5000');

  const subjects = ['science', 'technology', 'engineering', 'mathematics'];
  subjects.forEach(s => {
    if (subjectStats[s].correct >= 10 && !has(`${s}_10`)) newBadges.push(`${s}_10`);
    if (subjectStats[s].correct >= 50 && !has(`${s}_50`)) newBadges.push(`${s}_50`);
  });

  const allSubjectsPlayed = subjects.every(s => subjectStats[s].attempted > 0);
  if (allSubjectsPlayed && !has('all_subjects')) newBadges.push('all_subjects');

  if (state.level >= 5 && !has('level_5')) newBadges.push('level_5');
  if (state.level >= 10 && !has('level_10')) newBadges.push('level_10');

  return newBadges;
}

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_PROFILE': {
      return { ...state, profile: action.payload };
    }

    case 'ANSWER_QUESTION': {
      const { subject, correct, questionId, xpEarned } = action.payload;
      const today = getTodayDate();
      const multiplier = getStreakMultiplier(state.streak);
      const finalXp = correct ? (xpEarned || 10) * multiplier : 0;
      const newXp = state.xp + finalXp;
      const newLevel = getLevel(newXp);

      const newSubjectStats = {
        ...state.subjectStats,
        [subject]: {
          correct: state.subjectStats[subject].correct + (correct ? 1 : 0),
          attempted: state.subjectStats[subject].attempted + 1,
        }
      };

      const newDailyProgress = {
        ...state.dailyProgress,
        [subject]: state.dailyProgress[subject] + (correct ? 1 : 0),
      };

      const newState = {
        ...state,
        xp: newXp,
        level: newLevel,
        totalCorrect: state.totalCorrect + (correct ? 1 : 0),
        totalAttempted: state.totalAttempted + 1,
        subjectStats: newSubjectStats,
        dailyProgress: newDailyProgress,
        completedQuestions: questionId
          ? [...new Set([...state.completedQuestions, questionId])]
          : state.completedQuestions,
        lastPlayedDate: today,
      };

      const newBadges = checkNewBadges(newState);
      newState.badges = [...state.badges, ...newBadges];

      return newState;
    }

    case 'COMPLETE_DAILY': {
      const today = getTodayDate();
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const isConsecutive = state.lastPlayedDate === yesterday || state.lastPlayedDate === today;
      const newStreak = isConsecutive ? state.streak + 1 : 1;

      const newState = {
        ...state,
        streak: newStreak,
        longestStreak: Math.max(newStreak, state.longestStreak),
        dailyChallengeCompleted: true,
        currentDailyDate: today,
        lastPlayedDate: today,
        sessionHistory: [
          ...state.sessionHistory,
          { date: today, dailyProgress: { ...state.dailyProgress } }
        ],
      };

      const newBadges = checkNewBadges(newState);
      newState.badges = [...new Set([...state.badges, ...newBadges])];
      return newState;
    }

    case 'RESET_DAILY': {
      return {
        ...state,
        dailyProgress: { science: 0, technology: 0, engineering: 0, mathematics: 0 },
        dailyChallengeCompleted: false,
        currentDailyDate: getTodayDate(),
      };
    }

    case 'SET_PARENT_PIN': {
      return { ...state, parentPin: action.payload };
    }

    case 'LOAD_STATE': {
      return { ...action.payload };
    }

    case 'RESET_GAME': {
      return { ...initialState };
    }

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const today = getTodayDate();
        if (parsed.currentDailyDate !== today) {
          parsed.dailyProgress = { science: 0, technology: 0, engineering: 0, mathematics: 0 };
          parsed.dailyChallengeCompleted = false;
          parsed.currentDailyDate = today;
        }
        return { ...initialState, ...parsed };
      }
    } catch {}
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = {
    state,
    dispatch,
    getLevel,
    getLevelTitle,
    getXpForLevel,
    getNextLevelXp,
    getStreakMultiplier,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
}
