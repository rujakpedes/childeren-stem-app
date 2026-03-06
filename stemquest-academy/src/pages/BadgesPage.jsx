import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { BADGES, BADGE_LIST } from '../data/badges';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock } from 'lucide-react';

export default function BadgesPage() {
  const navigate = useNavigate();
  const { state } = useGame();
  const earnedBadges = state.badges;

  const earned = BADGE_LIST.filter(b => earnedBadges.includes(b.id));
  const locked = BADGE_LIST.filter(b => !earnedBadges.includes(b.id));

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-xl font-black text-gray-800">My Badges</h1>
          <p className="text-xs text-gray-500">{earned.length} of {BADGE_LIST.length} earned</p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-gray-700">Collection Progress</span>
          <span className="text-sm font-bold text-purple-600">{Math.round((earned.length / BADGE_LIST.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(earned.length / BADGE_LIST.length) * 100}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600"
          />
        </div>
      </div>

      {/* Earned Badges */}
      {earned.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
            ⭐ Earned ({earned.length})
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {earned.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, type: 'spring' }}
                className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center text-2xl mb-2"
                  style={{ backgroundColor: badge.color + '20' }}
                >
                  {badge.icon}
                </div>
                <p className="text-xs font-bold text-gray-800 leading-tight">{badge.name}</p>
                <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{badge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Locked Badges */}
      {locked.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
            🔒 Locked ({locked.length})
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {locked.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.03 }}
                className="bg-gray-50 rounded-2xl p-3 text-center border border-gray-100"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-gray-100 flex items-center justify-center mb-2">
                  <Lock className="w-5 h-5 text-gray-300" />
                </div>
                <p className="text-xs font-bold text-gray-400 leading-tight">{badge.name}</p>
                <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{badge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {earned.length === 0 && (
        <div className="text-center py-8">
          <div className="text-5xl mb-3 animate-float">🏆</div>
          <h3 className="text-lg font-bold text-gray-700 mb-1">No badges yet!</h3>
          <p className="text-sm text-gray-500">Start answering questions to earn your first badge!</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-sm shadow-lg"
          >
            Start Learning
          </button>
        </div>
      )}
    </div>
  );
}
