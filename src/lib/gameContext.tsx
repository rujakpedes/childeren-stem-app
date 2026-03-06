'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  GameState,
  GameProgress,
  ChildProfile,
  STEMCategory,
  GameMode,
  Question,
} from './types';
import {
  saveProfile,
  loadProfile,
  saveProgress,
  loadProgress,
  defaultProgress,
  checkAndUpdateStreak,
  addXP,
  updateCategoryProgress,
  getTodayString,
} from './storage';
import { checkAchievements } from './achievements';

type Screen =
  | 'loading'
  | 'onboarding'
  | 'dashboard'
  | 'category-select'
  | 'mode-select'
  | 'quiz'
  | 'result'
  | 'parent-login'
  | 'parent-dashboard'
  | 'achievements'
  | 'ai-settings';

type Action =
  | { type: 'INIT'; profile: ChildProfile | null; progress: GameProgress }
  | { type: 'SET_PROFILE'; profile: ChildProfile }
  | { type: 'SET_SCREEN'; screen: Screen }
  | { type: 'SELECT_CATEGORY'; category: STEMCategory }
  | { type: 'START_SESSION'; questions: Question[]; category: STEMCategory; mode: GameMode }
  | { type: 'ANSWER_QUESTION'; answerIndex: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'FINISH_SESSION' }
  | { type: 'SET_GAME_MODE'; mode: GameMode }
  | { type: 'ENTER_PARENT_MODE'; pin: string }
  | { type: 'EXIT_PARENT_MODE' }
  | { type: 'RESET_PROGRESS' };

interface GameContextType {
  state: GameState;
  screen: Screen;
  selectedCategory: STEMCategory;
  dispatch: React.Dispatch<Action>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface ExtendedState extends GameState {
  screen: Screen;
  selectedCategory: STEMCategory;
}

function gameReducer(state: ExtendedState, action: Action): ExtendedState {
  switch (action.type) {
    case 'INIT': {
      const hasProfile = !!action.profile;
      return {
        ...state,
        profile: action.profile,
        progress: action.progress,
        screen: hasProfile ? 'dashboard' : 'onboarding',
      };
    }

    case 'SET_PROFILE': {
      saveProfile(action.profile);
      const updatedProgress = checkAndUpdateStreak(state.progress);
      saveProgress(updatedProgress);
      return {
        ...state,
        profile: action.profile,
        progress: updatedProgress,
        screen: 'dashboard',
      };
    }

    case 'SET_SCREEN':
      return { ...state, screen: action.screen };

    case 'SELECT_CATEGORY':
      return { ...state, selectedCategory: action.category, screen: 'mode-select' };

    case 'START_SESSION':
      return {
        ...state,
        currentSession: {
          questions: action.questions,
          currentIndex: 0,
          answers: [],
          score: 0,
          category: action.category,
          startTime: new Date().toISOString(),
          mode: action.mode,
        },
        gameMode: action.mode,
        screen: 'quiz',
      };

    case 'ANSWER_QUESTION': {
      if (!state.currentSession) return state;
      const q = state.currentSession.questions[state.currentSession.currentIndex];
      const isCorrect = action.answerIndex === q.correctAnswer;
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          answers: [...state.currentSession.answers, action.answerIndex],
          score: state.currentSession.score + (isCorrect ? 1 : 0),
        },
      };
    }

    case 'NEXT_QUESTION': {
      if (!state.currentSession) return state;
      const nextIndex = state.currentSession.currentIndex + 1;
      if (nextIndex >= state.currentSession.questions.length) {
        return { ...state, screen: 'result' };
      }
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          currentIndex: nextIndex,
        },
      };
    }

    case 'FINISH_SESSION': {
      if (!state.currentSession) return state;

      const session = state.currentSession;
      const starsEarned = session.score * 2;
      const xpEarned = session.score * 15 + (session.score === session.questions.length ? 25 : 0);

      let newProgress = { ...state.progress };
      newProgress = checkAndUpdateStreak(newProgress);
      newProgress = addXP(newProgress, xpEarned);
      newProgress.totalStars += starsEarned;

      for (let i = 0; i < session.questions.length; i++) {
        const q = session.questions[i];
        const isCorrect = session.answers[i] === q.correctAnswer;
        newProgress = updateCategoryProgress(newProgress, session.category, isCorrect, q.topic);
        if (isCorrect && !newProgress.completedQuestions.includes(q.id)) {
          newProgress.completedQuestions = [...newProgress.completedQuestions, q.id];
        }
      }

      newProgress.dailyHistory = [
        ...newProgress.dailyHistory,
        {
          date: getTodayString(),
          questions: session.questions,
          completed: true,
          score: session.score,
          totalQuestions: session.questions.length,
          category: session.category,
        },
      ];

      const newAchievements = checkAchievements(
        newProgress,
        session.score,
        session.questions.length
      );
      if (newAchievements.length > 0) {
        newProgress.achievements = [...newProgress.achievements, ...newAchievements];
      }

      saveProgress(newProgress);

      return {
        ...state,
        progress: newProgress,
        currentSession: null,
        screen: 'dashboard',
      };
    }

    case 'SET_GAME_MODE':
      return { ...state, gameMode: action.mode };

    case 'ENTER_PARENT_MODE': {
      if (state.profile && action.pin === state.profile.parentPin) {
        return { ...state, isParentMode: true, screen: 'parent-dashboard' };
      }
      return state;
    }

    case 'EXIT_PARENT_MODE':
      return { ...state, isParentMode: false, screen: 'dashboard' };

    case 'RESET_PROGRESS': {
      const freshProgress = defaultProgress;
      saveProgress(freshProgress);
      return { ...state, progress: freshProgress };
    }

    default:
      return state;
  }
}

const initialState: ExtendedState = {
  profile: null,
  progress: defaultProgress,
  currentSession: null,
  gameMode: 'normal',
  isParentMode: false,
  screen: 'loading',
  selectedCategory: 'science',
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const profile = loadProfile();
    const progress = loadProgress();
    dispatch({ type: 'INIT', profile, progress });
  }, []);

  return (
    <GameContext.Provider value={{ state, screen: state.screen, selectedCategory: state.selectedCategory, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
}
