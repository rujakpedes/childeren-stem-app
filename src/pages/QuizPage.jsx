import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Confetti, ProgressRing } from '../components/MascotSVG';
import { badges } from '../data/stemDatabase';

export default function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state: gameState, dispatch } = useGame();
  const lesson = location.state?.lesson;
  const isDaily = location.state?.isDaily;

  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [isComplete, setIsComplete] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showConfetti, setShowConfetti] = useState(false);
  const answeredRef = useRef(false);

  useEffect(() => {
    if (!lesson) navigate('/learn');
  }, [lesson, navigate]);

  useEffect(() => {
    answeredRef.current = selectedAnswer !== null;
  }, [selectedAnswer]);

  useEffect(() => {
    if (showExplanation || isComplete) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (!answeredRef.current) handleAnswer(-1);
          return 30;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQ, showExplanation, isComplete]);

  const handleAnswer = useCallback((idx) => {
    if (answeredRef.current) return;
    const question = lesson.questions[currentQ];
    const isCorrect = idx === question.answer;

    setSelectedAnswer(idx);
    setShowExplanation(true);
    if (isCorrect) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }
    setAnswers((a) => [...a, { questionIndex: currentQ, selected: idx, correct: question.answer, isCorrect }]);
  }, [currentQ, lesson]);

  const nextQuestion = () => {
    if (currentQ + 1 >= lesson.questions.length) {
      const finalScore = scoreRef.current;
      dispatch({
        type: 'COMPLETE_LESSON',
        lessonId: lesson.id,
        subject: lesson.subject,
        score: finalScore,
        totalQuestions: lesson.questions.length,
      });
      setIsComplete(true);
      if (finalScore === lesson.questions.length) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    } else {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
    }
  };

  if (!lesson) return null;

  if (isComplete) {
    const percentage = Math.round((score / lesson.questions.length) * 100);
    const isPerfect = score === lesson.questions.length;
    const mood = percentage >= 80 ? 'amazing' : percentage >= 60 ? 'good' : 'tryAgain';
    const messages = {
      amazing: ['🌟 Outstanding!', 'You\'re a STEM superstar!'],
      good: ['👏 Great job!', 'Keep up the good work!'],
      tryAgain: ['💪 Nice try!', 'Practice makes perfect!'],
    };

    return (
      <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col items-center justify-center px-4">
        {showConfetti && <Confetti />}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm w-full"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 0.6 }}
          >
            <ProgressRing progress={percentage} size={140} strokeWidth={10} color={isPerfect ? '#10B981' : percentage >= 60 ? '#6C3FC5' : '#F97316'}>
              <span className="text-3xl font-bold text-gray-800">{percentage}%</span>
            </ProgressRing>
          </motion.div>

          <h1 className="text-2xl font-bold text-gray-800 mt-4">{messages[mood][0]}</h1>
          <p className="text-gray-500 mt-1">{messages[mood][1]}</p>

          <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm border border-purple-50">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{score}/{lesson.questions.length}</p>
                <p className="text-xs text-gray-400">Correct</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">{gameState._xpEarned || score * 10}</p>
                <p className="text-xs text-gray-400">XP Earned</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-green">🔥 {gameState.streak}</p>
                <p className="text-xs text-gray-400">Streak</p>
              </div>
            </div>
          </div>

          {/* New Badges */}
          {gameState._newBadges?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 bg-yellow-50 rounded-2xl p-4 border border-yellow-200"
            >
              <h3 className="font-bold text-gray-800 mb-2">🏆 New Badge{gameState._newBadges.length > 1 ? 's' : ''}!</h3>
              <div className="flex gap-2 justify-center flex-wrap">
                {gameState._newBadges.map((badgeId) => {
                  const badge = badges.find(b => b.id === badgeId);
                  return badge ? (
                    <motion.div
                      key={badgeId}
                      className="bg-white px-3 py-2 rounded-xl text-sm"
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ type: 'spring' }}
                    >
                      <span className="text-xl">{badge.icon}</span>
                      <p className="text-xs font-semibold text-gray-700 mt-1">{badge.name}</p>
                    </motion.div>
                  ) : null;
                })}
              </div>
            </motion.div>
          )}

          {/* Answer Review */}
          <div className="mt-4 space-y-2">
            {answers.map((a, i) => (
              <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs ${a.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                <span>{a.isCorrect ? '✅' : '❌'}</span>
                <span className="text-gray-700">Q{i + 1}: {lesson.questions[i].q}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <motion.button
              onClick={() => navigate('/learn')}
              className="flex-1 py-3 bg-gray-100 rounded-2xl font-semibold text-gray-700 text-sm"
              whileTap={{ scale: 0.95 }}
            >
              📚 More Lessons
            </motion.button>
            <motion.button
              onClick={() => navigate('/home')}
              className="flex-1 py-3 bg-primary text-white rounded-2xl font-semibold text-sm"
              whileTap={{ scale: 0.95 }}
            >
              🏠 Home
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = lesson.questions[currentQ];
  const progress = ((currentQ + 1) / lesson.questions.length) * 100;

  return (
    <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 flex flex-col px-4 pt-4">
      {/* Header */}
      <div className="max-w-lg mx-auto w-full">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate(-1)} className="text-gray-400 text-sm font-semibold">← Back</button>
          <span className="text-xs font-semibold text-gray-500">
            {isDaily && '⭐ Daily Challenge • '}
            {currentQ + 1}/{lesson.questions.length}
          </span>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${timeLeft <= 10 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
            ⏱️ {timeLeft}s
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-6">
          <motion.div
            className="h-full bg-primary rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Topic */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">{lesson.icon}</span>
          <span className="text-xs font-semibold text-gray-500">{lesson.title}</span>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h2 className="text-xl font-bold text-gray-800 leading-snug">{question.q}</h2>

            <div className="mt-6 space-y-3">
              {question.options.map((option, i) => {
                let btnClass = 'bg-white border-2 border-gray-100 text-gray-700';
                if (selectedAnswer !== null) {
                  if (i === question.answer) btnClass = 'bg-green-50 border-2 border-green-400 text-green-700';
                  else if (i === selectedAnswer && i !== question.answer) btnClass = 'bg-red-50 border-2 border-red-400 text-red-700';
                }

                return (
                  <motion.button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={selectedAnswer !== null}
                    className={`w-full py-4 px-5 rounded-2xl text-left font-semibold text-sm flex items-center gap-3 transition-all ${btnClass}`}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      selectedAnswer !== null && i === question.answer
                        ? 'bg-green-400 text-white'
                        : selectedAnswer === i && i !== question.answer
                        ? 'bg-red-400 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {selectedAnswer !== null && i === question.answer ? '✓' :
                       selectedAnswer === i && i !== question.answer ? '✗' :
                       String.fromCharCode(65 + i)}
                    </span>
                    {option}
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
                  exit={{ opacity: 0 }}
                  className="mt-4"
                >
                  <div className={`p-4 rounded-2xl ${selectedAnswer === question.answer ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedAnswer === question.answer ? '🎉 Correct!' : '💡 Not quite!'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{question.explanation}</p>
                  </div>

                  <motion.button
                    onClick={nextQuestion}
                    className="w-full mt-4 py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg"
                    whileTap={{ scale: 0.97 }}
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {currentQ + 1 >= lesson.questions.length ? '🏁 See Results' : 'Next Question →'}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
