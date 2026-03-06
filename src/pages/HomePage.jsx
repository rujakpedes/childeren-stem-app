import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { RocketMascot, ProgressRing, FloatingParticles } from '../components/MascotSVG';
import { getDailyChallenge, subjectInfo } from '../data/stemDatabase';

export default function HomePage() {
  const { state } = useGame();
  const navigate = useNavigate();
  const dailyLesson = getDailyChallenge(state.childAge);
  const dailyProgress = Math.min(100, (state.todayCompleted / state.dailyGoal) * 100);

  const greetings = ['Great to see you', 'Welcome back', 'Ready to learn', 'Let\'s explore'];
  const greeting = greetings[Math.floor(Date.now() / 86400000) % greetings.length];

  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 pb-24 pt-16">
      <FloatingParticles />
      <div className="max-w-lg mx-auto px-4 relative z-10">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center"
        >
          <RocketMascot size={90} mood="happy" className="mx-auto" />
          <h1 className="text-2xl font-bold text-gray-800 mt-2">
            {timeGreeting}, <span className="text-primary">{state.childName || 'Explorer'}!</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1">{greeting}! 🌟</p>
        </motion.div>

        {/* Daily Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 bg-white rounded-3xl p-5 shadow-sm border border-purple-50"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-800">Daily Goal</h3>
              <p className="text-sm text-gray-400 mt-0.5">
                {state.todayCompleted >= state.dailyGoal
                  ? '🎉 Completed! Amazing job!'
                  : `${state.todayCompleted}/${state.dailyGoal} lessons today`}
              </p>
            </div>
            <ProgressRing progress={dailyProgress} size={64} strokeWidth={6} color={dailyProgress >= 100 ? '#10B981' : '#6C3FC5'}>
              <span className="text-lg">{dailyProgress >= 100 ? '✅' : `${state.todayCompleted}`}</span>
            </ProgressRing>
          </div>

          <div className="mt-3 h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${dailyProgress >= 100 ? 'bg-accent-green' : 'bg-primary'}`}
              initial={{ width: 0 }}
              animate={{ width: `${dailyProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Daily Challenge */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => navigate('/quiz', { state: { lesson: dailyLesson, isDaily: true } })}
          className="mt-4 w-full bg-gradient-to-r from-primary to-accent-blue rounded-3xl p-5 text-left text-white shadow-lg shadow-primary/20 card-hover"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">⭐ Daily Challenge</span>
              <h3 className="font-bold text-lg mt-2">{dailyLesson.title}</h3>
              <p className="text-sm text-white/80 mt-1">Earn bonus XP! • {dailyLesson.questions.length} questions</p>
            </div>
            <span className="text-4xl">{dailyLesson.icon}</span>
          </div>
        </motion.button>

        {/* Game Mode Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-4 bg-white rounded-3xl p-4 shadow-sm border border-purple-50"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 text-sm">Game Mode</h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/learn')}
              className="flex-1 py-3 px-4 rounded-2xl text-center font-semibold text-sm bg-gradient-to-r from-primary/10 to-primary/5 text-primary border-2 border-primary/20"
            >
              📚 Normal Mode
            </button>
            <button
              onClick={() => navigate('/ai-mode')}
              className="flex-1 py-3 px-4 rounded-2xl text-center font-semibold text-sm bg-gradient-to-r from-accent-blue/10 to-accent-teal/5 text-accent-blue border-2 border-accent-blue/20"
            >
              🤖 AI Mode
            </button>
          </div>
        </motion.div>

        {/* STEM Subjects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4"
        >
          <h3 className="font-bold text-gray-800 mb-3">Explore STEM</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(subjectInfo).map(([key, info], i) => (
              <motion.button
                key={key}
                onClick={() => navigate('/learn', { state: { subject: key } })}
                className={`bg-white rounded-2xl p-4 text-left shadow-sm border border-purple-50 card-hover`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + i * 0.08 }}
              >
                <span className="text-3xl">{info.icon}</span>
                <h4 className="font-bold text-gray-800 mt-2 text-sm">{info.name}</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">{info.description}</p>
                <div className="mt-2 text-xs text-primary font-semibold">
                  {state.bySubject[key] || 0} completed
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 grid grid-cols-3 gap-3 mb-4"
        >
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-purple-50">
            <span className="text-2xl">🔥</span>
            <p className="font-bold text-gray-800 mt-1">{state.streak}</p>
            <p className="text-[10px] text-gray-400">Day Streak</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-purple-50">
            <span className="text-2xl">📚</span>
            <p className="font-bold text-gray-800 mt-1">{state.totalCompleted}</p>
            <p className="text-[10px] text-gray-400">Lessons Done</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm border border-purple-50">
            <span className="text-2xl">🏅</span>
            <p className="font-bold text-gray-800 mt-1">{state.earnedBadges.length}</p>
            <p className="text-[10px] text-gray-400">Badges</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
