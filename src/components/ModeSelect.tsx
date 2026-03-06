'use client';

import { motion } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { GameMode } from '@/lib/types';
import { getDailyQuestions, getCategoryInfo } from '@/lib/stemDatabase';
import { generateAIQuestion, hasApiKey } from '@/lib/aiService';
import { useState } from 'react';
import MascotCharacter from './animations/MascotCharacter';
import FloatingParticles from './animations/FloatingParticles';

export default function ModeSelect() {
  const { state, dispatch } = useGame();
  const { selectedCategory } = useGame();
  const [loading, setLoading] = useState(false);
  const catInfo = getCategoryInfo(selectedCategory);

  async function startGame(mode: GameMode) {
    if (!state.profile) return;

    if (mode === 'normal') {
      const questions = getDailyQuestions(state.profile.age, selectedCategory, 5);
      if (questions.length === 0) {
        alert('No questions available for this category and age group yet!');
        return;
      }
      dispatch({ type: 'START_SESSION', questions, category: selectedCategory, mode: 'normal' });
    } else {
      setLoading(true);
      try {
        const questions = [];
        for (let i = 0; i < 5; i++) {
          const q = await generateAIQuestion({
            category: selectedCategory,
            age: state.profile.age,
          });
          if (q) questions.push(q);
        }
        if (questions.length === 0) {
          alert('Could not generate questions. Please check your AI settings or try Normal mode.');
          setLoading(false);
          return;
        }
        dispatch({ type: 'START_SESSION', questions, category: selectedCategory, mode: 'ai' });
      } catch {
        alert('Error generating AI questions. Try Normal mode.');
      }
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingParticles count={10} />

      <div className="relative z-10 w-full max-w-md">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'dashboard' })}
          className="mb-4 text-gray-500 hover:text-gray-700 font-medium flex items-center gap-1"
        >
          ← Back
        </motion.button>

        <div className="text-center mb-6">
          <span className="text-5xl">{catInfo.icon}</span>
          <h2 className="text-2xl font-extrabold text-gray-800 mt-2">{catInfo.name}</h2>
          <p className="text-gray-500 text-sm">{catInfo.description}</p>
        </div>

        <MascotCharacter mood="excited" message="Pick your adventure mode!" size="sm" />

        <div className="space-y-4 mt-6">
          {/* Normal Mode */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => startGame('normal')}
            disabled={loading}
            className="w-full bg-white rounded-2xl p-6 shadow-lg text-left border-2 border-transparent hover:border-green-400 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl bg-green-100 p-3 rounded-2xl group-hover:bg-green-200 transition-colors">
                📚
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-lg text-gray-800">Normal Mode</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Curated questions from our expert database. Perfect for daily practice!
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold">5 Questions</span>
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">Age {state.profile?.age}</span>
                </div>
              </div>
              <div className="text-2xl text-green-500 self-center">→</div>
            </div>
          </motion.button>

          {/* AI Mode */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (!hasApiKey()) {
                dispatch({ type: 'SET_SCREEN', screen: 'ai-settings' });
              } else {
                startGame('ai');
              }
            }}
            disabled={loading}
            className="w-full bg-white rounded-2xl p-6 shadow-lg text-left border-2 border-transparent hover:border-purple-400 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-transparent text-white text-xs px-3 py-1 rounded-bl-xl font-bold">
              ✨ AI Powered
            </div>
            <div className="flex items-start gap-4">
              <div className="text-4xl bg-purple-100 p-3 rounded-2xl group-hover:bg-purple-200 transition-colors">
                🤖
              </div>
              <div className="flex-1">
                <h3 className="font-extrabold text-lg text-gray-800">AI Mode</h3>
                <p className="text-sm text-gray-500 mt-1">
                  AI generates unique questions tailored to your level. Infinite variety!
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full font-bold">Dynamic</span>
                  <span className="bg-pink-100 text-pink-700 text-xs px-2 py-0.5 rounded-full font-bold">Personalized</span>
                </div>
              </div>
              <div className="text-2xl text-purple-500 self-center">→</div>
            </div>
          </motion.button>
        </div>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <div className="bg-white rounded-3xl p-8 text-center shadow-2xl">
              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                ⚙️
              </motion.div>
              <p className="font-bold text-gray-800 text-lg">Generating Questions...</p>
              <p className="text-gray-500 text-sm mt-1">AI is creating your challenge!</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
