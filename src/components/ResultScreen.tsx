'use client';

import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import CelebrationEffect from './animations/CelebrationEffect';
import MascotCharacter from './animations/MascotCharacter';
import { useState, useEffect, useRef } from 'react';

export default function ResultScreen() {
  const { state, dispatch } = useGame();
  const [showCelebration, setShowCelebration] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const session = state.currentSession;

  useEffect(() => {
    timerRef.current = setTimeout(() => setShowCelebration(false), 3000);
    return () => clearTimeout(timerRef.current);
  }, []);

  if (!session) return null;

  const score = session.score;
  const total = session.questions.length;
  const percent = Math.round((score / total) * 100);
  const isPerfect = score === total;
  const isGreat = percent >= 80;
  const isGood = percent >= 60;

  const starsEarned = score * 2;
  const xpEarned = score * 15 + (isPerfect ? 25 : 0);

  const message = isPerfect
    ? 'PERFECT SCORE! You are a STEM superstar!'
    : isGreat
      ? 'Amazing work! You really know your stuff!'
      : isGood
        ? 'Good job! Keep practicing and you will master this!'
        : 'Nice try! Every question teaches us something new!';

  const mood = isPerfect ? 'celebrating' : isGreat ? 'excited' : isGood ? 'happy' : 'happy';

  function handleFinish() {
    dispatch({ type: 'FINISH_SESSION' });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <CelebrationEffect show={showCelebration} type={isPerfect ? 'perfect' : 'confetti'} />

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="bg-white rounded-3xl shadow-2xl p-8 text-center"
        >
          <MascotCharacter mood={mood} message={message} size="lg" />

          {/* Score Ring */}
          <div className="relative w-40 h-40 mx-auto my-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={isPerfect ? '#22c55e' : isGreat ? '#3b82f6' : isGood ? '#f59e0b' : '#ef4444'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={314}
                initial={{ strokeDashoffset: 314 }}
                animate={{ strokeDashoffset: 314 - (314 * percent) / 100 }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                className="text-4xl font-extrabold text-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {score}/{total}
              </motion.span>
              <span className="text-sm text-gray-500 font-medium">{percent}%</span>
            </div>
          </div>

          {/* Rewards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-yellow-50 rounded-2xl p-4"
            >
              <div className="text-3xl mb-1">⭐</div>
              <div className="text-2xl font-extrabold text-yellow-600">+{starsEarned}</div>
              <div className="text-xs text-yellow-600/70 font-medium">Stars Earned</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="bg-purple-50 rounded-2xl p-4"
            >
              <div className="text-3xl mb-1">✨</div>
              <div className="text-2xl font-extrabold text-purple-600">+{xpEarned}</div>
              <div className="text-xs text-purple-600/70 font-medium">XP Earned</div>
            </motion.div>
          </div>

          {isPerfect && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl p-3 mb-4"
            >
              <span className="font-extrabold">🏆 PERFECT SCORE BONUS: +25 XP!</span>
            </motion.div>
          )}

          {/* Question Review */}
          <div className="text-left mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Question Review</h3>
            <div className="space-y-2">
              {session.questions.map((q, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 p-2 rounded-xl text-sm ${
                    session.answers[i] === q.correctAnswer
                      ? 'bg-green-50'
                      : 'bg-red-50'
                  }`}
                >
                  <span className="text-lg">
                    {session.answers[i] === q.correctAnswer ? '✅' : '❌'}
                  </span>
                  <span className="text-gray-700 flex-1 truncate">{q.question}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleFinish}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-purple-300"
          >
            🏠 Back to Home
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
