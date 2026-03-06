import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { ProgressRing } from './MascotSVG';

export default function TopBar() {
  const { state, xpToNextLevel, calculateLevel } = useGame();
  const navigate = useNavigate();

  if (!state.childAge) return null;

  const level = calculateLevel(state.totalXP);
  const xpNeeded = 50;
  const xpInLevel = state.totalXP - ((level - 1) * 50);
  const progress = (xpInLevel / xpNeeded) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-b border-purple-100">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-2">
        <motion.button
          onClick={() => navigate('/home')}
          className="flex items-center gap-2"
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-2xl">{state.avatar}</span>
          <div className="text-left">
            <p className="text-xs font-bold text-primary leading-tight">{state.childName || 'Explorer'}</p>
            <p className="text-[10px] text-gray-400">Age {state.childAge}</p>
          </div>
        </motion.button>

        <div className="flex items-center gap-3">
          {state.streak > 0 && (
            <motion.div
              className="flex items-center gap-1 bg-orange-50 px-2 py-1 rounded-full"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-sm">🔥</span>
              <span className="text-xs font-bold text-orange-600">{state.streak}</span>
            </motion.div>
          )}

          <ProgressRing progress={progress} size={40} strokeWidth={4} color="#6C3FC5">
            <span className="text-xs font-bold text-primary">{level}</span>
          </ProgressRing>

          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
            <span className="text-sm">⭐</span>
            <span className="text-xs font-bold text-yellow-600">{state.totalXP}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
