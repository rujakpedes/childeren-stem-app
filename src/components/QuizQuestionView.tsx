'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Question, SessionState } from '@/lib/types';
import CelebrationEffect from './animations/CelebrationEffect';

const OPTION_COLORS = [
  'from-red-400 to-rose-500',
  'from-blue-400 to-indigo-500',
  'from-green-400 to-emerald-500',
  'from-amber-400 to-orange-500',
];

const OPTION_BG = [
  'bg-red-50 border-red-200 hover:bg-red-100',
  'bg-blue-50 border-blue-200 hover:bg-blue-100',
  'bg-green-50 border-green-200 hover:bg-green-100',
  'bg-amber-50 border-amber-200 hover:bg-amber-100',
];

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

interface Props {
  question: Question;
  session: SessionState;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dispatch: React.Dispatch<any>;
}

export default function QuizQuestionView({ question, session, dispatch }: Props) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const answeredRef = useRef(false);

  const currentIndex = session.currentIndex;
  const totalQuestions = session.questions.length;
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;

  const doAnswer = useCallback((index: number) => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    const answerIdx = index === -1 ? -1 : index;
    setSelectedAnswer(answerIdx);
    dispatch({ type: 'ANSWER_QUESTION', answerIndex: answerIdx });

    if (answerIdx === question.correctAnswer) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }

    setTimeout(() => setShowExplanation(true), 500);
  }, [question, dispatch]);

  useEffect(() => {
    if (answeredRef.current) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          doAnswer(-1);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [doAnswer]);

  function handleNext() {
    dispatch({ type: 'NEXT_QUESTION' });
  }

  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const timerColor = timeLeft > 15 ? 'text-green-500' : timeLeft > 5 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 relative">
      <CelebrationEffect show={showCelebration} type="stars" />

      <div className="relative z-10 max-w-md mx-auto px-4 py-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'dashboard' })}
            className="text-gray-400 hover:text-gray-600 text-sm font-medium"
          >
            ✕ Quit
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-600">
              {currentIndex + 1}/{totalQuestions}
            </span>
            <div className={`font-bold text-lg ${timerColor}`}>
              ⏱ {timeLeft}s
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="text-sm font-bold text-gray-600">{session.score * 2}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Question Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-xl p-6 mb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full font-bold">
              {question.topic}
            </span>
            {session.mode === 'ai' && (
              <span className="bg-pink-100 text-pink-700 text-xs px-2 py-0.5 rounded-full font-bold">
                ✨ AI
              </span>
            )}
          </div>
          <h2 className="text-xl font-extrabold text-gray-800 leading-relaxed">
            {question.question}
          </h2>
        </motion.div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            let optionStyle = OPTION_BG[index] + ' border-2';
            if (isAnswered) {
              if (index === question.correctAnswer) {
                optionStyle = 'bg-green-100 border-2 border-green-500 ring-2 ring-green-300';
              } else if (index === selectedAnswer && !isCorrect) {
                optionStyle = 'bg-red-100 border-2 border-red-500 ring-2 ring-red-300';
              } else {
                optionStyle = 'bg-gray-50 border-2 border-gray-200 opacity-50';
              }
            }

            return (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!isAnswered ? { scale: 1.02 } : {}}
                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                onClick={() => doAnswer(index)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl text-left flex items-center gap-3 transition-all ${optionStyle}`}
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${OPTION_COLORS[index]} text-white flex items-center justify-center font-bold text-sm shrink-0`}>
                  {OPTION_LABELS[index]}
                </div>
                <span className="font-semibold text-gray-700 flex-1">{option}</span>
                {isAnswered && index === question.correctAnswer && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xl">
                    ✅
                  </motion.span>
                )}
                {isAnswered && index === selectedAnswer && !isCorrect && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xl">
                    ❌
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-6"
            >
              <div className={`rounded-2xl p-5 ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-orange-50 border-2 border-orange-200'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{isCorrect ? '🎉' : '💡'}</span>
                  <span className={`font-extrabold ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                    {isCorrect ? 'Awesome! Correct!' : 'Not quite, but great try!'}
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{question.explanation}</p>
                <div className="mt-3 p-3 bg-white/60 rounded-xl">
                  <p className="text-xs font-bold text-purple-600 mb-1">🌟 Fun Fact</p>
                  <p className="text-xs text-gray-600">{question.funFact}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-purple-300"
              >
                {currentIndex + 1 < totalQuestions ? 'Next Question →' : '🏆 See Results!'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
