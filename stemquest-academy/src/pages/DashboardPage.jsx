import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';
import {
  Atom, Brain, Wrench, Calculator, Flame, Trophy, Star,
  Sparkles, ChevronRight, Target, Zap, BookOpen
} from 'lucide-react';
import Mascot from '../components/animations/Mascot';
import ProgressRing from '../components/common/ProgressRing';

const subjects = [
  { key: 'science', name: 'Science', icon: Atom, color: 'from-green-400 to-emerald-600', bg: 'bg-green-50', text: 'text-green-700', emoji: '🔬' },
  { key: 'technology', name: 'Technology', icon: Brain, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50', text: 'text-blue-700', emoji: '💻' },
  { key: 'engineering', name: 'Engineering', icon: Wrench, color: 'from-orange-400 to-orange-600', bg: 'bg-orange-50', text: 'text-orange-700', emoji: '🔧' },
  { key: 'mathematics', name: 'Mathematics', icon: Calculator, color: 'from-purple-400 to-purple-600', bg: 'bg-purple-50', text: 'text-purple-700', emoji: '🔢' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { state, getLevelTitle, getNextLevelXp, getXpForLevel, getStreakMultiplier } = useGame();
  const { profile, xp, level, streak, dailyProgress, dailyChallengeCompleted, badges } = state;

  const currentLevelXp = getXpForLevel(level);
  const nextLevelXp = getNextLevelXp(level);
  const levelProgress = ((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;
  const multiplier = getStreakMultiplier(streak);

  const totalDailyDone = Object.values(dailyProgress).reduce((a, b) => a + b, 0);
  const dailyGoal = 20;
  const dailyPercent = Math.min((totalDailyDone / dailyGoal) * 100, 100);

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="text-3xl">{profile.avatar}</div>
        <div className="flex-1">
          <h1 className="text-xl font-black text-gray-800">
            Hi, {profile.name}! <span className="animate-wiggle inline-block">👋</span>
          </h1>
          <p className="text-sm text-gray-500">Ready to learn something amazing today?</p>
        </div>
        <Mascot size="small" mood={streak > 0 ? 'excited' : 'happy'} />
      </motion.div>

      {/* Level & XP */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-white font-black text-sm">{level}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">{getLevelTitle(level)}</p>
              <p className="text-[11px] text-gray-500">{xp} / {nextLevelXp} XP</p>
            </div>
          </div>
          {multiplier > 1 && (
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-bold text-amber-700">{multiplier}x XP</span>
            </div>
          )}
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(levelProgress, 100)}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500"
          />
        </div>
      </motion.div>

      {/* Daily Challenge Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className={`rounded-2xl p-4 shadow-sm border ${
          dailyChallengeCompleted
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'
            : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target className={`w-5 h-5 ${dailyChallengeCompleted ? 'text-green-600' : 'text-blue-600'}`} />
            <h3 className="font-bold text-gray-800">Daily Challenge</h3>
          </div>
          <div className="flex items-center gap-2">
            {streak > 0 && (
              <div className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-bold text-orange-600">{streak} day{streak !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ProgressRing percentage={dailyPercent} size={56} strokeWidth={5} />
          <div className="flex-1">
            <div className="grid grid-cols-4 gap-2">
              {subjects.map(s => (
                <div key={s.key} className="text-center">
                  <div className={`text-lg mb-0.5`}>{s.emoji}</div>
                  <div className="text-xs font-bold text-gray-700">{dailyProgress[s.key]}/5</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {dailyChallengeCompleted ? (
          <div className="mt-3 flex items-center gap-2 text-green-700 bg-green-100 rounded-xl p-2.5">
            <Trophy className="w-5 h-5" />
            <span className="text-sm font-bold">Daily challenge completed! Great job! 🎉</span>
          </div>
        ) : (
          <p className="mt-2 text-xs text-gray-500">
            Complete 5 questions in each subject to finish today's challenge!
          </p>
        )}
      </motion.div>

      {/* Subject Cards */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Choose a Subject</h3>
        <div className="grid grid-cols-2 gap-3">
          {subjects.map((subject, i) => (
            <motion.button
              key={subject.key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/subject/${subject.key}`)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center mb-3 shadow-sm`}>
                <subject.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-gray-800 text-sm">{subject.name}</h4>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span className="text-[11px] text-gray-500">
                  {state.subjectStats[subject.key].correct} correct
                </span>
              </div>
              <div className="flex items-center gap-1 mt-2 text-blue-600">
                <span className="text-xs font-semibold">Play</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* AI Mode Card */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/ai-mode')}
        className="w-full bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl p-4 shadow-lg shadow-purple-200 text-left text-white"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold">AI Learning Mode</h4>
              <p className="text-xs text-white/80">Powered by AI for personalized questions</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/80" />
        </div>
      </motion.button>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-3 gap-3"
      >
        <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
          <Trophy className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
          <p className="text-lg font-black text-gray-800">{state.totalCorrect}</p>
          <p className="text-[10px] text-gray-500">Correct</p>
        </div>
        <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100">
          <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-lg font-black text-gray-800">{state.longestStreak}</p>
          <p className="text-[10px] text-gray-500">Best Streak</p>
        </div>
        <button
          onClick={() => navigate('/badges')}
          className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <Star className="w-5 h-5 text-purple-500 mx-auto mb-1" />
          <p className="text-lg font-black text-gray-800">{badges.length}</p>
          <p className="text-[10px] text-gray-500">Badges</p>
        </button>
      </motion.div>

      {/* Parent Section Link */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        onClick={() => navigate('/parent')}
        className="w-full bg-gray-50 hover:bg-gray-100 rounded-2xl p-3 flex items-center gap-3 transition-colors border border-gray-100"
      >
        <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-gray-600" />
        </div>
        <div className="text-left flex-1">
          <p className="text-sm font-bold text-gray-700">Parent Dashboard</p>
          <p className="text-[11px] text-gray-500">Lecture guides & progress</p>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </motion.button>
    </div>
  );
}
