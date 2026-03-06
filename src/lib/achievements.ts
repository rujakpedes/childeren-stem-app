import { Achievement, GameProgress } from './types';

export const achievementDefinitions: Achievement[] = [
  {
    id: 'first_quest',
    name: 'First Quest!',
    description: 'Complete your first STEM challenge',
    icon: '🌟',
    requirement: 'completedSessions',
    threshold: 1,
  },
  {
    id: 'streak_3',
    name: 'On Fire!',
    description: 'Play 3 days in a row',
    icon: '🔥',
    requirement: 'currentStreak',
    threshold: 3,
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    description: 'Play 7 days in a row',
    icon: '⚡',
    requirement: 'currentStreak',
    threshold: 7,
  },
  {
    id: 'streak_30',
    name: 'Monthly Master',
    description: 'Play 30 days in a row',
    icon: '👑',
    requirement: 'currentStreak',
    threshold: 30,
  },
  {
    id: 'perfect_score',
    name: 'Perfect!',
    description: 'Get all questions right in one session',
    icon: '💎',
    requirement: 'perfectSessions',
    threshold: 1,
  },
  {
    id: 'science_explorer',
    name: 'Science Explorer',
    description: 'Answer 20 science questions',
    icon: '🔬',
    requirement: 'scienceQuestions',
    threshold: 20,
  },
  {
    id: 'tech_whiz',
    name: 'Tech Whiz',
    description: 'Answer 20 technology questions',
    icon: '💻',
    requirement: 'technologyQuestions',
    threshold: 20,
  },
  {
    id: 'engineer_builder',
    name: 'Engineer Builder',
    description: 'Answer 20 engineering questions',
    icon: '⚙️',
    requirement: 'engineeringQuestions',
    threshold: 20,
  },
  {
    id: 'math_genius',
    name: 'Math Genius',
    description: 'Answer 20 math questions',
    icon: '🔢',
    requirement: 'mathematicsQuestions',
    threshold: 20,
  },
  {
    id: 'star_collector_50',
    name: 'Star Collector',
    description: 'Collect 50 stars',
    icon: '⭐',
    requirement: 'totalStars',
    threshold: 50,
  },
  {
    id: 'star_collector_200',
    name: 'Superstar',
    description: 'Collect 200 stars',
    icon: '🌠',
    requirement: 'totalStars',
    threshold: 200,
  },
  {
    id: 'level_5',
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: '🚀',
    requirement: 'level',
    threshold: 5,
  },
  {
    id: 'level_10',
    name: 'STEM Champion',
    description: 'Reach level 10',
    icon: '🏆',
    requirement: 'level',
    threshold: 10,
  },
  {
    id: 'all_categories',
    name: 'Well Rounded',
    description: 'Play all 4 STEM categories',
    icon: '🎯',
    requirement: 'categoriesPlayed',
    threshold: 4,
  },
];

export function checkAchievements(
  progress: GameProgress,
  sessionScore?: number,
  sessionTotal?: number
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const existingIds = new Set(progress.achievements.map((a) => a.id));

  for (const def of achievementDefinitions) {
    if (existingIds.has(def.id)) continue;

    let value = 0;
    switch (def.requirement) {
      case 'completedSessions':
        value = progress.dailyHistory.length;
        break;
      case 'currentStreak':
        value = progress.currentStreak;
        break;
      case 'perfectSessions':
        value = sessionScore === sessionTotal && sessionTotal && sessionTotal > 0 ? 1 : 0;
        break;
      case 'scienceQuestions':
        value = progress.categoryProgress.science.questionsAnswered;
        break;
      case 'technologyQuestions':
        value = progress.categoryProgress.technology.questionsAnswered;
        break;
      case 'engineeringQuestions':
        value = progress.categoryProgress.engineering.questionsAnswered;
        break;
      case 'mathematicsQuestions':
        value = progress.categoryProgress.mathematics.questionsAnswered;
        break;
      case 'totalStars':
        value = progress.totalStars;
        break;
      case 'level':
        value = progress.level;
        break;
      case 'categoriesPlayed': {
        const cats = progress.categoryProgress;
        value = Object.values(cats).filter((c) => c.questionsAnswered > 0).length;
        break;
      }
    }

    if (value >= def.threshold) {
      newAchievements.push({
        ...def,
        unlockedAt: new Date().toISOString(),
      });
    }
  }

  return newAchievements;
}
