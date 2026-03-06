import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy, Star, Zap, RotateCcw, Home } from 'lucide-react';
import { getQuestionsForSubject } from '../data/questions';
import Celebration from '../components/animations/Celebration';

const subjectConfig = {
  science: { name: 'Science', emoji: '🔬', gradient: 'from-green-400 to-emerald-600', bg: 'bg-green-50', optionBorder: 'border-green-200 hover:border-green-400', selectedCorrect: 'bg-green-100 border-green-500', selectedWrong: 'bg-red-100 border-red-400' },
  technology: { name: 'Technology', emoji: '💻', gradient: 'from-blue-400 to-blue-600', bg: 'bg-blue-50', optionBorder: 'border-blue-200 hover:border-blue-400', selectedCorrect: 'bg-blue-100 border-blue-500', selectedWrong: 'bg-red-100 border-red-400' },
  engineering: { name: 'Engineering', emoji: '🔧', gradient: 'from-orange-400 to-orange-600', bg: 'bg-orange-50', optionBorder: 'border-orange-200 hover:border-orange-400', selectedCorrect: 'bg-orange-100 border-orange-500', selectedWrong: 'bg-red-100 border-red-400' },
  mathematics: { name: 'Mathematics', emoji: '🔢', gradient: 'from-purple-400 to-purple-600', bg: 'bg-purple-50', optionBorder: 'border-purple-200 hover:border-purple-400', selectedCorrect: 'bg-purple-100 border-purple-500', selectedWrong: 'bg-red-100 border-red-400' },
};

export default function GamePage() {
  const { subject, mode } = useParams();
  const navigate = useNavigate();
  const { state, dispatch, getStreakMultiplier } = useGame();
  const config = subjectConfig[subject];
  const age = state.profile?.age || 7;

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationType, setCelebrationType] = useState('correct');
  const [isFinished, setIsFinished] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  useEffect(() => {
    if (!config) { navigate('/'); return; }
    const allQ = getQuestionsForSubject(subject, age);
    const shuffled = [...allQ].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10));
  }, [subject, age, config, navigate]);

  const currentQ = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex) / questions.length) * 100 : 0;
  const multiplier = getStreakMultiplier(state.streak);

  const handleSelect = useCallback((optionIndex) => {
    if (showResult) return;
    setSelected(optionIndex);
    setShowResult(true);

    const isCorrect = optionIndex === currentQ.correct;
    const baseXp = isCorrect ? (currentQ.difficulty === 3 ? 15 : currentQ.difficulty === 2 ? 12 : 10) : 0;
    const earnedXp = baseXp * multiplier;

    setSessionTotal(prev => prev + 1);
    if (isCorrect) {
      setSessionCorrect(prev => prev + 1);
      setXpEarned(prev => prev + earnedXp);
      setCelebrationType('correct');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 100);
    }

    dispatch({
      type: 'ANSWER_QUESTION',
      payload: {
        subject,
        correct: isCorrect,
        questionId: currentQ.id,
        xpEarned: baseXp,
      }
    });
  }, [showResult, currentQ, multiplier, dispatch, subject]);

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
      setCelebrationType('complete');
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 100);

      const dailyDone = Object.values(state.dailyProgress).every(v => v >= 5);
      if (dailyDone && !state.dailyChallengeCompleted) {
        dispatch({ type: 'COMPLETE_DAILY' });
      }
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  if (!config || questions.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-4xl mb-4 animate-float">🔄</div>
        <p className="text-gray-500">Loading questions...</p>
      </div>
    );
  }

  if (isFinished) {
    const accuracy = Math.round((sessionCorrect / sessionTotal) * 100);
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : accuracy >= 50 ? 1 : 0;

    return (
      <div className="space-y-5">
        <Celebration show={showCelebration} type="complete" />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">
            {accuracy >= 90 ? '🎉' : accuracy >= 70 ? '👏' : accuracy >= 50 ? '👍' : '💪'}
          </div>

          <h2 className="text-2xl font-black text-gray-800 mb-1">
            {accuracy >= 90 ? 'Amazing!' : accuracy >= 70 ? 'Great Job!' : accuracy >= 50 ? 'Good Try!' : 'Keep Practicing!'}
          </h2>
          <p className="text-gray-500 mb-6">You completed the {config.name} quiz!</p>

          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map(i => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 200 }}
              >
                <Star
                  className={`w-12 h-12 ${i <= stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`}
                />
              </motion.div>
            ))}
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Score</span>
              <span className="font-bold text-gray-800">{sessionCorrect}/{sessionTotal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy</span>
              <span className="font-bold text-gray-800">{accuracy}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">XP Earned</span>
              <span className="font-bold text-purple-600 flex items-center gap-1">
                <Zap className="w-4 h-4" />+{xpEarned}
              </span>
            </div>
            {multiplier > 1 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Streak Bonus</span>
                <span className="font-bold text-orange-600">{multiplier}x multiplier</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" /> Home
            </button>
            <button
              onClick={() => {
                setCurrentIndex(0);
                setSelected(null);
                setShowResult(false);
                setSessionCorrect(0);
                setSessionTotal(0);
                setXpEarned(0);
                setIsFinished(false);
                const allQ = getQuestionsForSubject(subject, age);
                setQuestions([...allQ].sort(() => Math.random() - 0.5).slice(0, 10));
              }}
              className={`flex-1 py-3 px-4 bg-gradient-to-r ${config.gradient} text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg`}
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Celebration show={showCelebration} type={celebrationType} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-center">
          <span className="text-sm font-bold text-gray-800">{config.emoji} {config.name}</span>
          <p className="text-[11px] text-gray-500">{currentIndex + 1} of {questions.length}</p>
        </div>
        <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
          <span className="text-xs font-bold text-green-700">{sessionCorrect}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className={`h-full rounded-full bg-gradient-to-r ${config.gradient}`}
        />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="space-y-4"
        >
          <div className={`${config.bg} rounded-2xl p-5 border border-gray-100`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-gray-500 bg-white/80 px-2 py-0.5 rounded-full">
                {currentQ.topic}
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: currentQ.difficulty }, (_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <h2 className="text-lg font-bold text-gray-800 leading-relaxed">
              {currentQ.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((option, i) => {
              const isCorrect = i === currentQ.correct;
              const isSelected = i === selected;
              let optionStyle = `bg-white border-2 ${config.optionBorder}`;

              if (showResult) {
                if (isCorrect) optionStyle = `${config.selectedCorrect} border-2`;
                else if (isSelected && !isCorrect) optionStyle = `${config.selectedWrong} border-2`;
                else optionStyle = 'bg-gray-50 border-2 border-gray-100 opacity-60';
              }

              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileTap={!showResult ? { scale: 0.98 } : {}}
                  onClick={() => handleSelect(i)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-xl text-left font-semibold text-gray-800 transition-all flex items-center gap-3 touch-target ${optionStyle}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    showResult && isCorrect ? 'bg-green-500 text-white' :
                    showResult && isSelected && !isCorrect ? 'bg-red-400 text-white' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {showResult && isCorrect ? <CheckCircle2 className="w-5 h-5" /> :
                     showResult && isSelected && !isCorrect ? <XCircle className="w-5 h-5" /> :
                     String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-sm">{option}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className={`rounded-xl p-4 ${
                  selected === currentQ.correct
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-amber-50 border border-amber-200'
                }`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">
                      {selected === currentQ.correct ? '🎉' : '💡'}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-gray-800 mb-1">
                        {selected === currentQ.correct ? 'Correct!' : 'Not quite!'}
                        {selected === currentQ.correct && multiplier > 1 && (
                          <span className="text-purple-600 ml-2">+{(currentQ.difficulty >= 2 ? 12 : 10) * multiplier} XP</span>
                        )}
                        {selected === currentQ.correct && multiplier <= 1 && (
                          <span className="text-purple-600 ml-2">+{currentQ.difficulty >= 2 ? 12 : 10} XP</span>
                        )}
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {currentQ.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className={`w-full mt-3 py-3.5 bg-gradient-to-r ${config.gradient} text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg touch-target`}
                >
                  {currentIndex + 1 >= questions.length ? (
                    <><Trophy className="w-5 h-5" /> See Results</>
                  ) : (
                    <><span>Next Question</span> <ChevronRight className="w-5 h-5" /></>
                  )}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
