import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { badges } from '../data/stemDatabase';
import { ProgressRing } from '../components/MascotSVG';

export default function BadgesPage() {
  const { state, calculateLevel, xpToNextLevel } = useGame();
  const level = calculateLevel(state.totalXP);
  const xpNeeded = 50;
  const xpInLevel = state.totalXP - ((level - 1) * 50);
  const levelProgress = (xpInLevel / xpNeeded) * 100;

  const levelTitles = ['Beginner', 'Curious', 'Explorer', 'Learner', 'Scholar', 'Scientist', 'Expert', 'Master', 'Genius', 'Legend'];
  const levelTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

  return (
    <div className="min-h-dvh bg-gradient-to-br from-yellow-50 via-white to-purple-50 pb-24 pt-16">
      <div className="max-w-lg mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <h1 className="text-2xl font-bold text-gray-800">🏆 Achievements</h1>
          <p className="text-sm text-gray-400 mt-1">Your collection of earned badges!</p>
        </motion.div>

        {/* Level Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 bg-gradient-to-r from-primary to-accent-blue rounded-3xl p-6 text-white text-center shadow-lg"
        >
          <ProgressRing progress={levelProgress} size={100} strokeWidth={8} color="#FBBF24">
            <div className="text-center">
              <span className="text-3xl font-bold">{level}</span>
            </div>
          </ProgressRing>
          <h2 className="font-bold text-xl mt-3">{levelTitle}</h2>
          <p className="text-sm text-white/80 mt-1">{state.totalXP} XP Total • {xpToNextLevel(state.totalXP)} XP to next level</p>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-xl p-2">
              <p className="font-bold text-lg">{state.totalCompleted}</p>
              <p className="text-[10px] text-white/70">Lessons</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2">
              <p className="font-bold text-lg">{state.perfectQuizzes}</p>
              <p className="text-[10px] text-white/70">Perfect</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2">
              <p className="font-bold text-lg">{state.streak}</p>
              <p className="text-[10px] text-white/70">Streak</p>
            </div>
          </div>
        </motion.div>

        {/* Badge Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <h3 className="font-bold text-gray-800 mb-3">
            Badges ({state.earnedBadges.length}/{badges.length})
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((badge, i) => {
              const earned = state.earnedBadges.includes(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25 + i * 0.04 }}
                  className={`rounded-2xl p-3 text-center ${
                    earned
                      ? 'bg-white shadow-md border border-yellow-200'
                      : 'bg-gray-50 border border-gray-100 opacity-50'
                  }`}
                >
                  <motion.span
                    className="text-3xl inline-block"
                    animate={earned ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {earned ? badge.icon : '🔒'}
                  </motion.span>
                  <p className="text-xs font-bold text-gray-800 mt-1">{badge.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{badge.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Subject Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 mb-4"
        >
          <h3 className="font-bold text-gray-800 mb-3">Subject Progress</h3>
          <div className="space-y-3">
            {[
              { key: 'science', name: 'Science', icon: '🔬', color: '#10B981' },
              { key: 'technology', name: 'Technology', icon: '💻', color: '#3B82F6' },
              { key: 'engineering', name: 'Engineering', icon: '⚙️', color: '#F97316' },
              { key: 'math', name: 'Mathematics', icon: '🔢', color: '#EC4899' },
            ].map((subject) => {
              const count = state.bySubject[subject.key] || 0;
              const maxForBadge = 5;
              const pct = Math.min(100, (count / maxForBadge) * 100);
              return (
                <div key={subject.key} className="bg-white rounded-xl p-3 shadow-sm border border-purple-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{subject.icon}</span>
                      <span className="font-semibold text-sm text-gray-800">{subject.name}</span>
                    </div>
                    <span className="text-xs font-bold text-gray-500">{count} completed</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: subject.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
