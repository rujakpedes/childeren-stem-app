'use client';

import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { getCategoryInfo } from '@/lib/stemDatabase';
import { STEMCategory } from '@/lib/types';
import FloatingParticles from './animations/FloatingParticles';
import MascotCharacter from './animations/MascotCharacter';

const categories: STEMCategory[] = ['science', 'technology', 'engineering', 'mathematics'];

function StreakBadge({ streak }: { streak: number }) {
  if (streak === 0) return null;
  return (
    <motion.div
      className="flex items-center gap-1 bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      🔥 {streak} day{streak > 1 ? 's' : ''}
    </motion.div>
  );
}

function LevelBadge({ level, xp, xpNeeded }: { level: number; xp: number; xpNeeded: number }) {
  const percent = Math.round((xp / xpNeeded) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-lg shadow-lg">
        {level}
      </div>
      <div className="flex-1">
        <div className="text-xs text-gray-500 font-medium">Level {level}</div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <div className="text-xs text-gray-400">{xp}/{xpNeeded} XP</div>
      </div>
    </div>
  );
}

function CategoryCard({ category, onClick }: { category: STEMCategory; onClick: () => void }) {
  const info = getCategoryInfo(category);
  const { state } = useGame();
  const progress = state.progress.categoryProgress[category];
  const masteryPercent = progress.mastery || 0;

  const bgGradients: Record<STEMCategory, string> = {
    science: 'from-green-400 to-emerald-500',
    technology: 'from-blue-400 to-cyan-500',
    engineering: 'from-orange-400 to-amber-500',
    mathematics: 'from-purple-400 to-violet-500',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`w-full bg-gradient-to-br ${bgGradients[category]} rounded-2xl p-4 text-white shadow-lg text-left transition-all`}
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl">{info.icon}</span>
        {progress.questionsAnswered > 0 && (
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">
            {masteryPercent}% mastery
          </span>
        )}
      </div>
      <h3 className="font-extrabold text-lg mt-2">{info.name}</h3>
      <p className="text-white/80 text-xs mt-1 line-clamp-2">{info.description}</p>
      <div className="mt-3 bg-white/20 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-full bg-white/60 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(masteryPercent, 100)}%` }}
        />
      </div>
      <div className="text-xs text-white/60 mt-1">
        {progress.questionsAnswered} questions answered
      </div>
    </motion.button>
  );
}

export default function Dashboard() {
  const { state, dispatch } = useGame();
  const { profile, progress } = state;

  const today = new Date().toISOString().split('T')[0];

  if (!profile) return null;

  const todayCompleted = progress.dailyHistory.filter(
    (d) => d.date === today
  ).length;

  function handleCategorySelect(category: STEMCategory) {
    dispatch({ type: 'SELECT_CATEGORY', category });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 relative">
      <FloatingParticles count={12} />

      <div className="relative z-10 max-w-md mx-auto px-4 pb-24 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className="text-4xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {profile.avatar}
            </motion.div>
            <div>
              <h2 className="font-extrabold text-lg text-gray-800">{profile.name}</h2>
              <div className="text-xs text-gray-500">Age {profile.age} Explorer</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StreakBadge streak={progress.currentStreak} />
            <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
              <span className="text-yellow-500">⭐</span>
              <span className="text-sm font-bold text-yellow-700">{progress.totalStars}</span>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-4 shadow-sm">
          <LevelBadge level={progress.level} xp={progress.xp} xpNeeded={progress.xpToNextLevel} />
        </div>

        {/* Daily Status */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-4 shadow-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-800">Today&apos;s Progress</h3>
              <p className="text-sm text-gray-500">
                {todayCompleted === 0
                  ? "Let's start your daily challenge!"
                  : `${todayCompleted} challenge${todayCompleted > 1 ? 's' : ''} completed today!`}
              </p>
            </div>
            <MascotCharacter
              mood={todayCompleted > 0 ? 'excited' : 'happy'}
              size="sm"
            />
          </div>
        </motion.div>

        {/* STEM Categories */}
        <h3 className="font-extrabold text-lg text-gray-800 mb-3 flex items-center gap-2">
          <span className="text-2xl">🎯</span> Choose Your Quest
        </h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <CategoryCard
                category={cat}
                onClick={() => handleCategorySelect(cat)}
              />
            </motion.div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="font-bold text-gray-800 mb-3">📊 Your Stats</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-2xl font-extrabold text-purple-600">{progress.completedQuestions.length}</div>
              <div className="text-xs text-gray-500">Questions</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-orange-500">{progress.longestStreak}</div>
              <div className="text-xs text-gray-500">Best Streak</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-green-500">{progress.achievements.length}</div>
              <div className="text-xs text-gray-500">Badges</div>
            </div>
          </div>
        </div>

        {/* Achievements Preview */}
        {progress.achievements.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'achievements' })}
            className="w-full bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm mb-4 text-left"
          >
            <h3 className="font-bold text-gray-800 mb-2">🏅 Achievements</h3>
            <div className="flex gap-2 flex-wrap">
              {progress.achievements.slice(-6).map((a) => (
                <span key={a.id} className="text-2xl" title={a.name}>
                  {a.icon}
                </span>
              ))}
              {progress.achievements.length > 6 && (
                <span className="text-sm text-gray-400 self-center">
                  +{progress.achievements.length - 6} more
                </span>
              )}
            </div>
          </motion.button>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 px-4 py-3 z-20">
        <div className="max-w-md mx-auto flex justify-around">
          <button className="flex flex-col items-center text-purple-600">
            <span className="text-xl">🏠</span>
            <span className="text-xs font-bold">Home</span>
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'achievements' })}
            className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors"
          >
            <span className="text-xl">🏅</span>
            <span className="text-xs font-medium">Badges</span>
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'parent-login' })}
            className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors"
          >
            <span className="text-xl">👨‍👩‍👧</span>
            <span className="text-xs font-medium">Parents</span>
          </button>
        </div>
      </div>
    </div>
  );
}
