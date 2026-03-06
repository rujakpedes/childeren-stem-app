'use client';

import { motion } from 'framer-motion';

type Mood = 'happy' | 'thinking' | 'excited' | 'sad' | 'celebrating';

const moodEmoji: Record<Mood, string> = {
  happy: '😊',
  thinking: '🤔',
  excited: '🤩',
  sad: '😢',
  celebrating: '🥳',
};

export default function MascotCharacter({
  mood = 'happy',
  message,
  size = 'md',
}: {
  mood?: Mood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeMap = { sm: 'text-4xl', md: 'text-6xl', lg: 'text-8xl' };
  const bubbleSizeMap = { sm: 'text-xs max-w-[150px]', md: 'text-sm max-w-[200px]', lg: 'text-base max-w-[280px]' };

  return (
    <div className="flex flex-col items-center gap-2">
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className={`bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg border-2 border-purple-200 ${bubbleSizeMap[size]} text-center`}
        >
          <p className="text-gray-700 font-medium">{message}</p>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-purple-200 rotate-45" />
        </motion.div>
      )}
      <motion.div
        className={sizeMap[size]}
        animate={
          mood === 'celebrating'
            ? { rotate: [0, -10, 10, -10, 10, 0], y: [0, -15, 0, -10, 0] }
            : mood === 'thinking'
              ? { rotate: [0, 5, -5, 0] }
              : mood === 'excited'
                ? { scale: [1, 1.2, 1, 1.1, 1], y: [0, -10, 0, -5, 0] }
                : { y: [0, -5, 0] }
        }
        transition={{
          duration: mood === 'celebrating' ? 0.8 : 2,
          repeat: mood === 'celebrating' ? 3 : Infinity,
          ease: 'easeInOut',
        }}
      >
        {moodEmoji[mood]}
      </motion.div>
    </div>
  );
}
