'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';

interface Confetti {
  id: number;
  x: number;
  color: string;
  size: number;
  rotation: number;
  duration: number;
  sinVal: number;
  cosVal: number;
}

const CONFETTI_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFEAA7', '#DDA0DD', '#FF9FF3', '#54A0FF', '#5F27CD', '#01A3A4', '#F368E0'];

function buildConfetti(count: number): Confetti[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (((i * 7 + 13) * 17) % 100),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: 8 + ((i * 3) % 16),
    rotation: ((i * 37) % 360),
    duration: 2.5 + ((i * 13) % 10) / 10,
    sinVal: Math.sin(i) * 80,
    cosVal: Math.cos(i) * 60,
  }));
}

export default function CelebrationEffect({ show, type = 'confetti' }: { show: boolean; type?: 'confetti' | 'stars' | 'perfect' }) {
  const confetti = useMemo(
    () => buildConfetti(type === 'perfect' ? 60 : 30),
    [type]
  );

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confetti.map((c) => (
            <motion.div
              key={c.id}
              className="absolute"
              style={{ left: `${c.x}%`, top: -20 }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{
                y: 900,
                opacity: [1, 1, 0.8, 0],
                rotate: c.rotation + 720,
                x: [0, c.sinVal, c.cosVal, c.sinVal * 0.5],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: c.duration, ease: 'easeOut' }}
            >
              {type === 'stars' || type === 'perfect' ? (
                <span style={{ fontSize: c.size, filter: 'drop-shadow(0 0 4px gold)' }}>⭐</span>
              ) : (
                <div
                  style={{
                    width: c.size,
                    height: c.size * 0.6,
                    background: c.color,
                    borderRadius: 2,
                  }}
                />
              )}
            </motion.div>
          ))}

          {type === 'perfect' && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2, times: [0, 0.3, 0.7, 1] }}
            >
              <div className="text-8xl">🏆</div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
