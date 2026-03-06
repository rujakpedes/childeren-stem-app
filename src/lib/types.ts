export type Age = 5 | 6 | 7 | 8 | 9 | 10;

export type STEMCategory = 'science' | 'technology' | 'engineering' | 'mathematics';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameMode = 'normal' | 'ai';

export interface ChildProfile {
  name: string;
  age: Age;
  avatar: string;
  parentPin: string;
  createdAt: string;
}

export interface Question {
  id: string;
  category: STEMCategory;
  ageRange: [number, number];
  difficulty: Difficulty;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  funFact: string;
  parentLecture: string;
}

export interface DailyChallenge {
  date: string;
  questions: Question[];
  completed: boolean;
  score: number;
  totalQuestions: number;
  category: STEMCategory;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
  threshold: number;
  unlockedAt?: string;
}

export interface GameProgress {
  totalStars: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  lastPlayDate: string;
  categoryProgress: Record<STEMCategory, CategoryProgress>;
  achievements: Achievement[];
  completedQuestions: string[];
  dailyHistory: DailyChallenge[];
}

export interface CategoryProgress {
  questionsAnswered: number;
  correctAnswers: number;
  topicsExplored: string[];
  mastery: number;
}

export interface GameState {
  profile: ChildProfile | null;
  progress: GameProgress;
  currentSession: SessionState | null;
  gameMode: GameMode;
  isParentMode: boolean;
}

export interface SessionState {
  questions: Question[];
  currentIndex: number;
  answers: number[];
  score: number;
  category: STEMCategory;
  startTime: string;
  mode: GameMode;
}

export interface AIQuestionRequest {
  category: STEMCategory;
  age: Age;
  topic?: string;
  difficulty?: Difficulty;
}
