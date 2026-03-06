export type STEMCategory = "science" | "technology" | "engineering" | "math";
export type AgeGroup = 5 | 6 | 7 | 8 | 9 | 10;
export type Difficulty = "easy" | "medium" | "hard";
export type GameMode = "normal" | "ai";
export type QuestionType = "multiple_choice" | "true_false" | "ordering" | "matching" | "fill_blank";

export interface PlayerProfile {
  name: string;
  age: AgeGroup;
  avatar: string;
  createdAt: string;
}

export interface GameProgress {
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastPlayedDate: string;
  totalQuestionsAnswered: number;
  correctAnswers: number;
  badges: Badge[];
  completedTopics: string[];
  dailyChallengeCompleted: boolean;
  dailyChallengeDate: string;
  categoryProgress: Record<STEMCategory, CategoryProgress>;
}

export interface CategoryProgress {
  questionsAnswered: number;
  correctAnswers: number;
  topicsCompleted: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  category: STEMCategory | "general";
}

export interface Question {
  id: string;
  type: QuestionType;
  category: STEMCategory;
  topic: string;
  difficulty: Difficulty;
  ageMin: number;
  ageMax: number;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  funFact?: string;
  imageHint?: string;
}

export interface Topic {
  id: string;
  name: string;
  category: STEMCategory;
  ageMin: number;
  ageMax: number;
  description: string;
  icon: string;
  questions: Question[];
  parentGuide: ParentGuide;
}

export interface ParentGuide {
  overview: string;
  keyConceptsToExplain: string[];
  realWorldExamples: string[];
  activitiesAtHome: string[];
  talkingPoints: string[];
  commonMisconceptions: string[];
  furtherResources: string[];
}

export interface DailyChallenge {
  date: string;
  questions: Question[];
  theme: string;
  themeEmoji: string;
  bonusXP: number;
}

export interface GameState {
  profile: PlayerProfile | null;
  progress: GameProgress;
  currentMode: GameMode;
  settings: GameSettings;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  parentPin: string;
}

export interface AIResponse {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  funFact: string;
}
