import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { RocketMascot, FloatingParticles } from '../components/MascotSVG';

const avatars = ['🚀', '🦊', '🦁', '🐱', '🐶', '🦄', '🐼', '🦋', '🐬', '🦕', '🤖', '👩‍🚀', '🧑‍🔬', '🧙‍♂️', '🦸‍♀️', '🌟'];

export default function WelcomePage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState(null);
  const [avatar, setAvatar] = useState('🚀');
  const navigate = useNavigate();
  const { dispatch } = useGame();

  const handleStart = () => {
    dispatch({ type: 'SET_PROFILE', name: name || 'Explorer', age, avatar });
    navigate('/home');
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <FloatingParticles />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="splash"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="text-center z-10 flex flex-col items-center"
          >
            <RocketMascot size={140} mood="happy" />
            <motion.h1
              className="text-4xl sm:text-5xl font-bold mt-6 stem-gradient"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              STEMQuest
            </motion.h1>
            <p className="text-gray-500 mt-2 text-lg font-semibold">Learn. Play. Discover!</p>
            <p className="text-gray-400 mt-1 text-sm">Fun STEM education for kids ages 5-10</p>

            <motion.button
              onClick={() => setStep(1)}
              className="mt-8 px-10 py-4 bg-primary text-white rounded-full font-bold text-lg shadow-lg shadow-primary/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 10px 30px rgba(108,63,197,0.3)', '0 10px 40px rgba(108,63,197,0.5)', '0 10px 30px rgba(108,63,197,0.3)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Start Adventure! 🚀
            </motion.button>

            <div className="mt-12 flex gap-6">
              {['🔬 Science', '💻 Tech', '⚙️ Engineering', '🔢 Math'].map((s, i) => (
                <motion.div
                  key={s}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <span className="text-xs text-gray-400 font-medium">{s}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="name"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="text-center z-10 w-full max-w-sm"
          >
            <span className="text-6xl">👋</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-4">What's your name?</h2>
            <p className="text-gray-400 mt-1">Tell us your name, explorer!</p>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name..."
              maxLength={20}
              className="mt-6 w-full px-6 py-4 text-center text-xl font-semibold rounded-2xl border-2 border-purple-200 focus:border-primary focus:outline-none bg-white shadow-sm"
              autoFocus
            />

            <motion.button
              onClick={() => setStep(2)}
              className="mt-6 px-10 py-4 bg-primary text-white rounded-full font-bold text-lg shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next →
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="age"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="text-center z-10 w-full max-w-sm"
          >
            <span className="text-6xl">🎂</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-4">How old are you, {name || 'Explorer'}?</h2>
            <p className="text-gray-400 mt-1">We'll customize lessons just for you!</p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[5, 6, 7, 8, 9, 10].map((a) => (
                <motion.button
                  key={a}
                  onClick={() => setAge(a)}
                  className={`py-5 rounded-2xl font-bold text-2xl transition-all ${
                    age === a
                      ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                      : 'bg-white text-gray-700 border-2 border-purple-100 hover:border-primary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {a}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={() => age && setStep(3)}
              disabled={!age}
              className={`mt-6 px-10 py-4 rounded-full font-bold text-lg shadow-lg transition-all ${
                age ? 'bg-primary text-white' : 'bg-gray-200 text-gray-400'
              }`}
              whileHover={age ? { scale: 1.05 } : {}}
              whileTap={age ? { scale: 0.95 } : {}}
            >
              Next →
            </motion.button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="avatar"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="text-center z-10 w-full max-w-sm"
          >
            <span className="text-6xl">{avatar}</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-4">Pick your avatar!</h2>
            <p className="text-gray-400 mt-1">Choose your learning companion</p>

            <div className="mt-6 grid grid-cols-4 gap-3">
              {avatars.map((a) => (
                <motion.button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`py-3 text-3xl rounded-2xl transition-all ${
                    avatar === a
                      ? 'bg-primary/10 border-2 border-primary scale-110 shadow-lg'
                      : 'bg-white border-2 border-gray-100 hover:border-primary/50'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {a}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={handleStart}
              className="mt-6 px-10 py-4 bg-accent-green text-white rounded-full font-bold text-lg shadow-lg shadow-green-300/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Go! 🎉
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="absolute bottom-4 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step ? 'w-8 bg-primary' : 'w-2 bg-purple-200'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
