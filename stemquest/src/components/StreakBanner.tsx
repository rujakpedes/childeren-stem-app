"use client";

import { motion } from "framer-motion";

export default function StreakBanner({
  streak,
  name,
}: {
  streak: number;
  name: string;
}) {
  if (streak < 2) return null;

  const messages = [
    { min: 2, emoji: "🔥", text: "days in a row!" },
    { min: 5, emoji: "⚡", text: "day streak! Amazing!" },
    { min: 7, emoji: "🌟", text: "day streak! You're a star!" },
    { min: 14, emoji: "💎", text: "day streak! Incredible!" },
    { min: 30, emoji: "👑", text: "day streak! LEGENDARY!" },
  ];

  const msg = [...messages].reverse().find((m) => streak >= m.min)!;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-2xl p-4 mb-4 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <motion.span
          className="text-3xl"
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
        >
          {msg.emoji}
        </motion.span>
        <div>
          <p className="text-sm font-semibold opacity-90">
            Way to go, {name}!
          </p>
          <p className="font-bold text-lg">
            {streak} {msg.text}
          </p>
        </div>
        <motion.span
          className="text-3xl ml-auto"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {msg.emoji}
        </motion.span>
      </div>
    </motion.div>
  );
}
