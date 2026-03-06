import { createContext, useContext, useReducer, useEffect } from 'react';
import { badges } from '../data/stemDatabase';

const GameContext = createContext(null);

const STORAGE_KEY = 'stemquest-game-state';

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const today = new Date().toDateString();
      if (parsed.lastPlayDate && parsed.lastPlayDate !== today) {
        const lastDate = new Date(parsed.lastPlayDate);
        const todayDate = new Date(today);
        const diffDays = Math.round((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
          parsed.streak = 0;
        }
      }
      return parsed;
    }
  } catch {}
  return {
    childName: '',
    childAge: null,
    avatar: '🚀',
    totalXP: 0,
    level: 1,
    streak: 0,
    lastPlayDate: null,
    todayCompleted: 0,
    dailyGoal: 3,
    completedLessons: [],
    completedToday: [],
    quizHistory: [],
    perfectQuizzes: 0,
    totalCompleted: 0,
    bySubject: {},
    earnedBadges: [],
    parentPin: null,
    gameMode: 'normal',
    aiApiKey: '',
    soundEnabled: true,
  };
}

function calculateLevel(xp) {
  return Math.floor(xp / 50) + 1;
}

function xpForLevel(level) {
  return (level - 1) * 50;
}

function xpToNextLevel(xp) {
  const currentLevel = calculateLevel(xp);
  const nextLevelXP = currentLevel * 50;
  return nextLevelXP - xp;
}

function checkNewBadges(state) {
  const stats = {
    totalCompleted: state.totalCompleted,
    streak: state.streak,
    perfectQuizzes: state.perfectQuizzes,
    bySubject: state.bySubject,
    totalXP: state.totalXP,
  };
  const newBadges = [];
  for (const badge of badges) {
    if (!state.earnedBadges.includes(badge.id) && badge.requirement(stats)) {
      newBadges.push(badge.id);
    }
  }
  return newBadges;
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_PROFILE': {
      return { ...state, childName: action.name, childAge: action.age, avatar: action.avatar || state.avatar };
    }
    case 'COMPLETE_LESSON': {
      const { lessonId, subject, score, totalQuestions } = action;
      const isPerfect = score === totalQuestions;
      const xpEarned = score * 10 + (isPerfect ? 20 : 0);
      const today = new Date().toDateString();
      const isNewDay = state.lastPlayDate !== today;

      const newState = {
        ...state,
        totalXP: state.totalXP + xpEarned,
        level: calculateLevel(state.totalXP + xpEarned),
        streak: isNewDay ? state.streak + 1 : state.streak,
        lastPlayDate: today,
        todayCompleted: isNewDay ? 1 : state.todayCompleted + 1,
        completedToday: isNewDay ? [lessonId] : [...state.completedToday, lessonId],
        completedLessons: [...new Set([...state.completedLessons, lessonId])],
        perfectQuizzes: isPerfect ? state.perfectQuizzes + 1 : state.perfectQuizzes,
        totalCompleted: state.totalCompleted + 1,
        bySubject: {
          ...state.bySubject,
          [subject]: (state.bySubject[subject] || 0) + 1,
        },
        quizHistory: [...state.quizHistory, { lessonId, score, totalQuestions, date: today, subject }],
      };

      const newBadges = checkNewBadges(newState);
      newState.earnedBadges = [...state.earnedBadges, ...newBadges];
      newState._newBadges = newBadges;
      newState._xpEarned = xpEarned;
      newState._isPerfect = isPerfect;

      return newState;
    }
    case 'SET_GAME_MODE': {
      return { ...state, gameMode: action.mode };
    }
    case 'SET_AI_KEY': {
      return { ...state, aiApiKey: action.key };
    }
    case 'SET_PARENT_PIN': {
      return { ...state, parentPin: action.pin };
    }
    case 'SET_DAILY_GOAL': {
      return { ...state, dailyGoal: action.goal };
    }
    case 'SET_AVATAR': {
      return { ...state, avatar: action.avatar };
    }
    case 'TOGGLE_SOUND': {
      return { ...state, soundEnabled: !state.soundEnabled };
    }
    case 'RESET_PROGRESS': {
      return { ...getInitialState(), childName: state.childName, childAge: state.childAge, parentPin: state.parentPin, avatar: state.avatar };
    }
    case 'CLEAR_NOTIFICATIONS': {
      return { ...state, _newBadges: [], _xpEarned: 0, _isPerfect: false };
    }
    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, null, getInitialState);

  useEffect(() => {
    const { _newBadges, _xpEarned, _isPerfect, ...saveable } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveable));
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch, calculateLevel, xpForLevel, xpToNextLevel }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
