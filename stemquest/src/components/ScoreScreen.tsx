"use client";

import { motion } from "framer-motion";
import Confetti from "./Confetti";

interface ScoreScreenProps {
  score: number;
  total: number;
  xpEarned: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
  title?: string;
}

export default function ScoreScreen({
  score,
  total,
  xpEarned,
  onPlayAgain,
  onGoHome,
  title = "Quiz Complete!",
}: ScoreScreenProps) {
  const percent = Math.round((score / total) * 100);
  const isPerfect = score === total;
  const isGreat = percent >= 80;
  const isGood = percent >= 60;

  const emoji = isPerfect ? "🏆" : isGreat ? "🌟" : isGood ? "👍" : "💪";
  const message = isPerfect
    ? "PERFECT SCORE!"
    : isGreat
    ? "Amazing job!"
    : isGood
    ? "Well done!"
    : "Keep practicing!";

  const stars = isPerfect ? 3 : isGreat ? 3 : isGood ? 2 : 1;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Confetti active={isPerfect || isGreat} duration={4000} />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-7xl mb-4"
        >
          {emoji}
        </motion.div>

        <h2 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-2">
          {title}
        </h2>
        <p className="text-lg font-semibold text-primary mb-4">{message}</p>

        <div className="flex justify-center gap-2 mb-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
              className={`text-4xl ${i < stars ? "" : "opacity-20"}`}
            >
              ⭐
            </motion.span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 rounded-2xl p-4">
            <div className="text-3xl font-bold text-green-600">
              {score}/{total}
            </div>
            <div className="text-xs text-green-600 font-semibold">Correct</div>
          </div>
          <div className="bg-purple-50 rounded-2xl p-4">
            <div className="text-3xl font-bold text-primary">+{xpEarned}</div>
            <div className="text-xs text-primary font-semibold">XP Earned</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <div className="text-sm text-text-light mb-2">Accuracy</div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                isPerfect
                  ? "bg-green-500"
                  : isGreat
                  ? "bg-blue-500"
                  : isGood
                  ? "bg-yellow-500"
                  : "bg-orange-500"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            />
          </div>
          <div className="text-lg font-bold text-text-dark mt-1">{percent}%</div>
        </div>

        <div className="space-y-3">
          <motion.button
            onClick={onPlayAgain}
            className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Play Again! 🎮
          </motion.button>
          <motion.button
            onClick={onGoHome}
            className="w-full py-3 bg-gray-100 text-text-dark rounded-2xl font-semibold"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Back to Home 🏠
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
