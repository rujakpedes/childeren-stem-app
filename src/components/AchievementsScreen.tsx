'use client';

import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { achievementDefinitions } from '@/lib/achievements';
import FloatingParticles from './animations/FloatingParticles';

export default function AchievementsScreen() {
  const { state, dispatch } = useGame();
  const unlockedIds = new Set(state.progress.achievements.map((a) => a.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-pink-100 relative">
      <FloatingParticles count={8} />

      <div className="relative z-10 max-w-md mx-auto px-4 py-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'dashboard' })}
            className="text-gray-500 hover:text-gray-700 font-medium"
          >
            ← Back
          </motion.button>
          <h1 className="text-2xl font-extrabold text-gray-800">🏅 Achievements</h1>
          <div className="text-sm text-gray-500 font-bold">
            {state.progress.achievements.length}/{achievementDefinitions.length}
          </div>
        </div>

        <div className="space-y-3">
          {achievementDefinitions.map((achievement, index) => {
            const isUnlocked = unlockedIds.has(achievement.id);
            const unlockData = state.progress.achievements.find((a) => a.id === achievement.id);

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-2xl p-4 flex items-center gap-4 ${
                  isUnlocked
                    ? 'bg-white shadow-lg border-2 border-yellow-300'
                    : 'bg-white/50 border-2 border-gray-100'
                }`}
              >
                <div className={`text-3xl ${!isUnlocked && 'grayscale opacity-40'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold ${isUnlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                    {achievement.name}
                  </h3>
                  <p className={`text-xs ${isUnlocked ? 'text-gray-500' : 'text-gray-300'}`}>
                    {achievement.description}
                  </p>
                  {isUnlocked && unlockData?.unlockedAt && (
                    <p className="text-xs text-yellow-600 mt-1">
                      🎉 Unlocked {new Date(unlockData.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {isUnlocked ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-yellow-400 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm"
                  >
                    ✓
                  </motion.div>
                ) : (
                  <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center">
                    <span className="text-gray-300 text-sm">🔒</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
