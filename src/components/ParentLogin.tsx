'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';

export default function ParentLogin() {
  const { state, dispatch } = useGame();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  function handleLogin() {
    if (pin === state.profile?.parentPin) {
      dispatch({ type: 'ENTER_PARENT_MODE', pin });
    } else {
      setError('Incorrect PIN. Please try again.');
      setPin('');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'dashboard' })}
          className="mb-6 text-gray-500 hover:text-gray-700 font-medium flex items-center gap-1"
        >
          ← Back to Game
        </motion.button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 text-center"
        >
          <div className="text-5xl mb-4">👨‍👩‍👧</div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Parent Section</h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter your 4-digit PIN to access progress reports and teaching materials.
          </p>

          <div className="flex justify-center gap-3 mb-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-xl font-bold transition-all ${
                  pin.length > i
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                {pin.length > i ? '●' : ''}
              </div>
            ))}
          </div>

          <input
            type="password"
            value={pin}
            onChange={(e) => {
              setError('');
              setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
            }}
            className="sr-only"
            autoFocus
            inputMode="numeric"
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />

          {/* Number Pad */}
          <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, 'del'].map((num, i) => (
              <motion.button
                key={i}
                whileHover={num !== null ? { scale: 1.05 } : {}}
                whileTap={num !== null ? { scale: 0.95 } : {}}
                onClick={() => {
                  if (num === null) return;
                  if (num === 'del') {
                    setPin((p) => p.slice(0, -1));
                  } else {
                    setPin((p) => (p.length < 4 ? p + num : p));
                  }
                  setError('');
                }}
                className={`py-3 rounded-xl font-bold text-lg transition-all ${
                  num === null
                    ? 'invisible'
                    : num === 'del'
                      ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {num === 'del' ? '⌫' : num}
              </motion.button>
            ))}
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm font-medium mb-4"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={pin.length !== 4}
            className={`w-full py-3 rounded-2xl font-bold text-lg transition-all ${
              pin.length === 4
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Unlock
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
