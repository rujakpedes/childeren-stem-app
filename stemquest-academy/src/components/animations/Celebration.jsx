import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  color: ['#22c55e', '#3b82f6', '#f97316', '#a855f7', '#eab308', '#ec4899', '#ef4444'][Math.floor(Math.random() * 7)],
  size: Math.random() * 8 + 4,
  delay: Math.random() * 0.5,
}));

export default function Celebration({ show, type = 'correct' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {type === 'correct' && particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ y: '100vh', x: `${p.x}vw`, opacity: 1, scale: 1 }}
            animate={{
              y: '-20vh',
              x: `${p.x + (Math.random() - 0.5) * 30}vw`,
              opacity: [1, 1, 0],
              rotate: Math.random() * 720,
            }}
            transition={{ duration: 1.5, delay: p.delay, ease: 'easeOut' }}
            style={{ position: 'absolute', width: p.size, height: p.size, backgroundColor: p.color, borderRadius: '50%' }}
          />
        ))}

        {type === 'streak' && (
          <>
            {particles.map(p => (
              <motion.div
                key={p.id}
                initial={{ top: '50%', left: '50%', opacity: 1, scale: 0 }}
                animate={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: [1, 1, 0],
                  scale: [0, 1.5, 0],
                  rotate: [0, 360],
                }}
                transition={{ duration: 1.5, delay: p.delay }}
                className="absolute"
                style={{ fontSize: p.size * 3 }}
              >
                ⭐
              </motion.div>
            ))}
          </>
        )}

        {type === 'badge' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full w-32 h-32 flex items-center justify-center shadow-2xl">
              <span className="text-5xl">🏆</span>
            </div>
          </motion.div>
        )}

        {type === 'complete' && (
          <>
            {Array.from({ length: 40 }, (_, i) => ({
              id: i,
              x: Math.random() * 100,
              color: ['#22c55e', '#3b82f6', '#f97316', '#a855f7', '#eab308', '#ec4899'][i % 6],
              size: Math.random() * 10 + 4,
              delay: Math.random() * 0.8,
              shape: Math.random() > 0.5 ? 'circle' : 'rect',
            })).map(p => (
              <motion.div
                key={p.id}
                initial={{ top: '-5%', left: `${p.x}%`, opacity: 1 }}
                animate={{
                  top: '110%',
                  left: `${p.x + (Math.random() - 0.5) * 20}%`,
                  opacity: [1, 1, 0.8],
                  rotate: Math.random() * 1080,
                }}
                transition={{ duration: 2 + Math.random(), delay: p.delay, ease: 'easeIn' }}
                style={{
                  position: 'absolute',
                  width: p.size,
                  height: p.size * (p.shape === 'rect' ? 0.6 : 1),
                  backgroundColor: p.color,
                  borderRadius: p.shape === 'circle' ? '50%' : '2px',
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
