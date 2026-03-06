import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getDailyChallenge, getAllLessonsForAge, getDailyLesson, subjectInfo } from '../data/stemDatabase';
import { ProgressRing } from '../components/MascotSVG';

export default function DailyPage() {
  const { state } = useGame();
  const navigate = useNavigate();
  const dailyChallenge = getDailyChallenge(state.childAge);
  const dailyProgress = Math.min(100, (state.todayCompleted / state.dailyGoal) * 100);

  const today = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const weekProgress = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - d.getDay() + i);
    const dateStr = d.toDateString();
    return {
      day: dayNames[i].slice(0, 3),
      isToday: d.toDateString() === today.toDateString(),
      completed: state.lastPlayDate === dateStr || (state.streak > 0 && d <= today && d >= new Date(today.getTime() - state.streak * 86400000)),
    };
  });

  const suggestedLessons = getAllLessonsForAge(state.childAge)
    .filter(l => !state.completedToday.includes(l.id))
    .slice(0, 3);

  return (
    <div className="min-h-dvh bg-gradient-to-br from-yellow-50 via-white to-purple-50 pb-24 pt-16">
      <div className="max-w-lg mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <h1 className="text-2xl font-bold text-gray-800">⭐ Daily Challenge</h1>
          <p className="text-sm text-gray-400 mt-1">{dayNames[today.getDay()]}, {monthNames[today.getMonth()]} {today.getDate()}</p>
        </motion.div>

        {/* Streak & Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 bg-gradient-to-r from-primary to-purple-500 rounded-3xl p-5 text-white shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">
                {state.streak > 0 ? `🔥 ${state.streak}-Day Streak!` : '🚀 Start Your Streak!'}
              </h3>
              <p className="text-sm text-white/80 mt-1">
                {state.todayCompleted >= state.dailyGoal
                  ? '✅ Daily goal complete!'
                  : `Complete ${state.dailyGoal - state.todayCompleted} more lesson${state.dailyGoal - state.todayCompleted > 1 ? 's' : ''} today`}
              </p>
            </div>
            <ProgressRing progress={dailyProgress} size={70} strokeWidth={6} color="#FBBF24">
              <span className="text-lg font-bold">{state.todayCompleted}/{state.dailyGoal}</span>
            </ProgressRing>
          </div>

          {/* Week Progress */}
          <div className="mt-4 flex justify-between">
            {weekProgress.map((day, i) => (
              <div key={i} className="text-center">
                <span className={`text-[10px] ${day.isToday ? 'font-bold' : 'opacity-60'}`}>{day.day}</span>
                <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  day.completed
                    ? 'bg-yellow-400 text-white'
                    : day.isToday
                    ? 'bg-white/20 border-2 border-white'
                    : 'bg-white/10'
                }`}>
                  {day.completed ? '✓' : day.isToday ? '◯' : '·'}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Today's Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4"
        >
          <h3 className="font-bold text-gray-800 mb-3">Today's Challenge</h3>
          <motion.button
            onClick={() => navigate('/quiz', { state: { lesson: dailyChallenge, isDaily: true } })}
            className="w-full bg-white rounded-2xl p-5 shadow-sm border border-purple-50 text-left card-hover"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <motion.span
                className="text-5xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {dailyChallenge.icon}
              </motion.span>
              <div className="flex-1">
                <span className="text-xs font-semibold text-secondary">⭐ Daily Challenge — Bonus XP!</span>
                <h3 className="font-bold text-gray-800 mt-1">{dailyChallenge.title}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{subjectInfo[dailyChallenge.subject]?.name} • {dailyChallenge.questions.length} questions</p>
              </div>
              <span className="text-2xl">→</span>
            </div>
          </motion.button>
        </motion.div>

        {/* Suggested Lessons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <h3 className="font-bold text-gray-800 mb-3">Keep Learning</h3>
          <div className="space-y-2">
            {suggestedLessons.map((lesson, i) => (
              <motion.button
                key={lesson.id}
                onClick={() => navigate('/quiz', { state: { lesson } })}
                className="w-full bg-white rounded-2xl p-4 shadow-sm border border-purple-50 flex items-center gap-3 text-left card-hover"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
              >
                <span className="text-3xl">{lesson.icon}</span>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-sm">{lesson.title}</h4>
                  <p className="text-xs text-gray-400">{subjectInfo[lesson.subject]?.name} • +{lesson.questions.length * 10} XP</p>
                </div>
                <span className="text-gray-300">→</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Motivation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-4 border border-green-100 mb-4"
        >
          <p className="text-sm text-gray-700 text-center">
            {state.streak >= 7 ? '🏆 Amazing streak! You\'re a true STEM champion!' :
             state.streak >= 3 ? '🔥 Great consistency! Keep the streak alive!' :
             state.streak >= 1 ? '💪 Streak started! Come back tomorrow to keep it going!' :
             '🌟 Complete a lesson to start your streak!'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
