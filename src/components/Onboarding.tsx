'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { Age, ChildProfile } from '@/lib/types';
import MascotCharacter from './animations/MascotCharacter';
import FloatingParticles from './animations/FloatingParticles';

const AVATARS = ['🦁', '🦊', '🐼', '🦋', '🐬', '🦄', '🐢', '🐙', '🦜', '🐨', '🐸', '🦉'];
const AGES: Age[] = [5, 6, 7, 8, 9, 10];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? 300 : -300, opacity: 0 }),
};

export default function Onboarding() {
  const { dispatch } = useGame();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState<Age>(7);
  const [avatar, setAvatar] = useState('🦁');
  const [pin, setPin] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [error, setError] = useState('');

  function next() {
    if (step === 0 && name.trim().length < 1) {
      setError('Please enter your name!');
      return;
    }
    if (step === 3) {
      if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        setError('PIN must be 4 digits');
        return;
      }
      if (pin !== pinConfirm) {
        setError('PINs do not match');
        return;
      }
      const profile: ChildProfile = {
        name: name.trim(),
        age,
        avatar,
        parentPin: pin,
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'SET_PROFILE', profile });
      return;
    }
    setError('');
    setDirection(1);
    setStep((s) => s + 1);
  }

  function back() {
    setError('');
    setDirection(-1);
    setStep((s) => s - 1);
  }

  const mascotMessages = [
    `Hi there! What's your name?`,
    `Nice to meet you, ${name}! How old are you?`,
    `Cool! Now pick your explorer avatar!`,
    `Almost done! Your parent needs to set a PIN.`,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-yellow-300 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingParticles count={20} />

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="text-center mb-6">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🚀 STEM Quest
          </motion.h1>
          <p className="text-white/80 text-lg mt-1">Your Science Adventure Begins!</p>
        </div>

        <MascotCharacter
          mood={step === 3 ? 'thinking' : 'happy'}
          message={mascotMessages[step]}
          size="md"
        />

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 mt-4">
          <div className="flex justify-center gap-2 mb-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i <= step ? 'bg-purple-500 w-8' : 'bg-gray-200 w-4'
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div className="space-y-4">
                  <label className="block text-lg font-bold text-gray-700">
                    What&apos;s your name, explorer?
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Type your name..."
                    className="w-full text-xl p-4 rounded-2xl border-3 border-purple-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 outline-none transition-all text-center font-bold text-gray-700"
                    maxLength={20}
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && next()}
                  />
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <label className="block text-lg font-bold text-gray-700 text-center">
                    How old are you?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {AGES.map((a) => (
                      <motion.button
                        key={a}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setAge(a)}
                        className={`text-2xl font-extrabold py-4 rounded-2xl transition-all ${
                          age === a
                            ? 'bg-purple-500 text-white shadow-lg shadow-purple-300 ring-4 ring-purple-300'
                            : 'bg-purple-50 text-purple-600 hover:bg-purple-100'
                        }`}
                      >
                        {a}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <label className="block text-lg font-bold text-gray-700 text-center">
                    Choose your avatar!
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {AVATARS.map((av) => (
                      <motion.button
                        key={av}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setAvatar(av)}
                        className={`text-3xl p-3 rounded-2xl transition-all ${
                          avatar === av
                            ? 'bg-yellow-300 shadow-lg ring-4 ring-yellow-400 scale-110'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        {av}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="block text-lg font-bold text-gray-700 text-center">
                    🔒 Parent PIN Setup
                  </label>
                  <p className="text-sm text-gray-500 text-center">
                    Set a 4-digit PIN to access the parent section
                  </p>
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="Enter 4-digit PIN"
                    className="w-full text-xl p-4 rounded-2xl border-3 border-purple-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 outline-none transition-all text-center tracking-[0.5em] font-bold text-gray-700"
                    maxLength={4}
                    inputMode="numeric"
                  />
                  <input
                    type="password"
                    value={pinConfirm}
                    onChange={(e) => setPinConfirm(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="Confirm PIN"
                    className="w-full text-xl p-4 rounded-2xl border-3 border-purple-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 outline-none transition-all text-center tracking-[0.5em] font-bold text-gray-700"
                    maxLength={4}
                    inputMode="numeric"
                    onKeyDown={(e) => e.key === 'Enter' && next()}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-center text-sm mt-3 font-medium"
            >
              {error}
            </motion.p>
          )}

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={back}
                className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-600 font-bold text-lg hover:bg-gray-200 transition-all"
              >
                ← Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={next}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-purple-300 hover:shadow-xl transition-all"
            >
              {step === 3 ? '🚀 Start Learning!' : 'Next →'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
