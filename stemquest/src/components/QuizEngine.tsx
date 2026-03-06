"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Question, STEMCategory } from "@/lib/types";
import { recordAnswer, addXP, checkAndAwardBadges, updateStreak } from "@/lib/store";
import Confetti from "./Confetti";
import ProgressBar from "./ProgressBar";

interface QuizEngineProps {
  questions: Question[];
  onComplete: (score: number, total: number) => void;
  category?: STEMCategory;
  showProgress?: boolean;
}

export default function QuizEngine({
  questions,
  onComplete,
  category,
  showProgress = true,
}: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bonusMessage, setBonusMessage] = useState("");

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    updateStreak();
  }, []);

  const handleAnswer = useCallback(
    (answer: string) => {
      if (selectedAnswer !== null) return;

      setSelectedAnswer(answer);
      const correct =
        Array.isArray(currentQuestion.correctAnswer)
          ? currentQuestion.correctAnswer.includes(answer)
          : answer === currentQuestion.correctAnswer;

      setIsCorrect(correct);
      setShowExplanation(true);

      const cat = category || currentQuestion.category;

      if (correct) {
        setScore((s) => s + 1);
        setStreak((s) => s + 1);
        const newStreak = streak + 1;

        let bonus = 10;
        if (newStreak >= 5) {
          bonus = 25;
          setBonusMessage("🔥 5 in a row! +25 XP!");
        } else if (newStreak >= 3) {
          bonus = 15;
          setBonusMessage("⚡ 3 in a row! +15 XP!");
        } else {
          setBonusMessage("+10 XP");
        }

        addXP(bonus);
        recordAnswer(true, cat);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        setStreak(0);
        setBonusMessage("");
        recordAnswer(false, cat);
      }

      checkAndAwardBadges();
    },
    [selectedAnswer, currentQuestion, category, streak]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowExplanation(false);
      setBonusMessage("");
    } else {
      onComplete(score + (isCorrect ? 0 : 0), questions.length);
    }
  }, [currentIndex, questions.length, onComplete, score, isCorrect]);

  if (!currentQuestion) return null;

  const options = currentQuestion.options || ["True", "False"];

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      <Confetti active={showConfetti} />

      {showProgress && (
        <div className="mb-6">
          <ProgressBar
            value={currentIndex + 1}
            max={questions.length}
            color="bg-primary"
            label={`Question ${currentIndex + 1} of ${questions.length}`}
          />
        </div>
      )}

      {streak >= 3 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center mb-3"
        >
          <span className="bg-accent-orange/20 text-accent-orange px-3 py-1 rounded-full text-sm font-bold">
            🔥 {streak} Streak!
          </span>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl shadow-xl p-6 mb-4"
        >
          <div className="flex items-start gap-3 mb-6">
            <span className="text-3xl">
              {currentQuestion.category === "science"
                ? "🔬"
                : currentQuestion.category === "technology"
                ? "💻"
                : currentQuestion.category === "engineering"
                ? "🏗️"
                : "🧮"}
            </span>
            <div>
              <span className="text-xs font-semibold uppercase text-primary tracking-wide">
                {currentQuestion.category} • {currentQuestion.topic.replace(/_/g, " ")}
              </span>
              <h2 className="text-lg font-bold text-text-dark mt-1 font-[var(--font-heading)]">
                {currentQuestion.question}
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            {options.map((option, idx) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption =
                Array.isArray(currentQuestion.correctAnswer)
                  ? currentQuestion.correctAnswer.includes(option)
                  : option === currentQuestion.correctAnswer;

              let bgColor = "bg-gray-50 hover:bg-gray-100 border-gray-200";
              if (selectedAnswer !== null) {
                if (isCorrectOption) {
                  bgColor = "bg-green-100 border-green-400";
                } else if (isSelected && !isCorrectOption) {
                  bgColor = "bg-red-100 border-red-400";
                } else {
                  bgColor = "bg-gray-50 border-gray-200 opacity-50";
                }
              }

              return (
                <motion.button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${bgColor} font-semibold text-text-dark`}
                  whileHover={selectedAnswer === null ? { scale: 1.02 } : undefined}
                  whileTap={selectedAnswer === null ? { scale: 0.98 } : undefined}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm">{option}</span>
                    {selectedAnswer !== null && isCorrectOption && (
                      <span className="ml-auto text-green-500">✓</span>
                    )}
                    {isSelected && !isCorrectOption && (
                      <span className="ml-auto text-red-500">✗</span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={`rounded-2xl p-5 mb-4 ${
                isCorrect
                  ? "bg-green-50 border-2 border-green-200"
                  : "bg-red-50 border-2 border-red-200"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{isCorrect ? "🎉" : "💡"}</span>
                <span
                  className={`font-bold text-lg ${
                    isCorrect ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {isCorrect ? "Awesome!" : "Not quite!"}
                </span>
                {bonusMessage && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto text-sm font-bold text-accent-orange"
                  >
                    {bonusMessage}
                  </motion.span>
                )}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              {currentQuestion.funFact && (
                <div className="mt-3 bg-white/60 rounded-lg p-3">
                  <span className="text-xs font-bold text-primary">
                    🌟 Fun Fact:{" "}
                  </span>
                  <span className="text-xs text-gray-600">
                    {currentQuestion.funFact}
                  </span>
                </div>
              )}
            </div>

            <motion.button
              onClick={nextQuestion}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {currentIndex < questions.length - 1
                ? "Next Question →"
                : "See Results! 🏆"}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
