import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Star, Brain, Atom, Wrench, Calculator, ChevronRight, Sparkles } from 'lucide-react';
import Mascot from '../components/animations/Mascot';

const ages = [5, 6, 7, 8, 9, 10];

const avatars = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🦄', '🐙', '🦋', '🐬', '🦖', '🐨'];

export default function WelcomePage() {
  const { dispatch } = useGame();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState(null);
  const [avatar, setAvatar] = useState(null);

  const handleStart = () => {
    if (name && age && avatar) {
      dispatch({
        type: 'SET_PROFILE',
        payload: { name, age, avatar, createdAt: new Date().toISOString() }
      });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-yellow-50 via-blue-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center max-w-md w-full"
          >
            <div className="mb-6">
              <Mascot size="large" />
            </div>

            <h1 className="text-4xl sm:text-5xl font-black mb-2">
              <span className="bg-gradient-to-r from-green-500 via-blue-500 via-orange-500 to-purple-500 bg-clip-text text-transparent">
                STEMQuest
              </span>
            </h1>
            <h2 className="text-xl font-bold text-gray-700 mb-2">Academy</h2>
            <p className="text-gray-500 mb-8 text-lg">Learn Science, Technology, Engineering & Math through fun!</p>

            <div className="grid grid-cols-4 gap-3 mb-8">
              {[
                { icon: Atom, color: 'bg-green-100 text-green-600', label: 'Science' },
                { icon: Brain, color: 'bg-blue-100 text-blue-600', label: 'Tech' },
                { icon: Wrench, color: 'bg-orange-100 text-orange-600', label: 'Engineer' },
                { icon: Calculator, color: 'bg-purple-100 text-purple-600', label: 'Math' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
                  className={`flex flex-col items-center gap-1 p-3 rounded-2xl ${item.color}`}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="text-[10px] font-bold">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep(1)}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              Start Your Adventure!
            </motion.button>

            <div className="mt-4 flex items-center justify-center gap-1 text-gray-400">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs">For children ages 5-10</span>
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="name"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="text-center max-w-md w-full"
          >
            <Mascot size="small" />
            <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">What's your name?</h2>
            <p className="text-gray-500 mb-6">Tell us who's going on this STEM adventure!</p>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Type your name..."
              maxLength={20}
              className="w-full px-6 py-4 text-xl text-center font-bold border-2 border-blue-200 rounded-2xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 bg-white mb-6"
              autoFocus
            />

            <button
              onClick={() => name.trim() && setStep(2)}
              disabled={!name.trim()}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-lg disabled:opacity-40 disabled:shadow-none flex items-center justify-center gap-2 transition-all"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="age"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="text-center max-w-md w-full"
          >
            <Mascot size="small" />
            <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">
              How old are you, {name}?
            </h2>
            <p className="text-gray-500 mb-6">We'll pick the perfect lessons for your age!</p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {ages.map((a) => (
                <motion.button
                  key={a}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAge(a)}
                  className={`py-5 rounded-2xl text-2xl font-black transition-all ${
                    age === a
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-200 scale-105'
                      : 'bg-white text-gray-700 border-2 border-gray-100 hover:border-blue-300'
                  }`}
                >
                  {a}
                </motion.button>
              ))}
            </div>

            <button
              onClick={() => age && setStep(3)}
              disabled={!age}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-lg disabled:opacity-40 disabled:shadow-none flex items-center justify-center gap-2 transition-all"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="avatar"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="text-center max-w-md w-full"
          >
            <Mascot size="small" />
            <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">Pick your buddy!</h2>
            <p className="text-gray-500 mb-6">Choose an animal friend for your journey</p>

            <div className="grid grid-cols-4 gap-3 mb-6">
              {avatars.map((a) => (
                <motion.button
                  key={a}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setAvatar(a)}
                  className={`py-4 rounded-2xl text-3xl transition-all ${
                    avatar === a
                      ? 'bg-gradient-to-br from-yellow-200 to-orange-200 shadow-lg scale-110 ring-2 ring-orange-400'
                      : 'bg-white border-2 border-gray-100 hover:border-yellow-300'
                  }`}
                >
                  {a}
                </motion.button>
              ))}
            </div>

            <button
              onClick={handleStart}
              disabled={!avatar}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-green-200 disabled:opacity-40 disabled:shadow-none flex items-center justify-center gap-2 transition-all"
            >
              <Sparkles className="w-5 h-5" />
              Let's Go, {name}!
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
