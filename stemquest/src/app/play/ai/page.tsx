"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getGameState, recordAnswer, addXP, checkAndAwardBadges } from "@/lib/store";
import { STEMCategory } from "@/lib/types";
import FloatingElements from "@/components/FloatingElements";
import Confetti from "@/components/Confetti";
import ScoreScreen from "@/components/ScoreScreen";

interface AIQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  funFact: string;
}

type Screen = "setup" | "loading" | "playing" | "results";

export default function AIModePage() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>("setup");
  const [category, setCategory] = useState<STEMCategory>("science");
  const [topic, setTopic] = useState("");
  const [age, setAge] = useState(7);
  const [questions, setQuestions] = useState<AIQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [error, setError] = useState("");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const state = getGameState();
    if (!state.profile) {
      router.push("/");
      return;
    }
    setAge(state.profile.age);
    const stored = localStorage.getItem("stemquest_openai_key");
    if (stored) setHasApiKey(true);
  }, [router]);

  const saveApiKey = () => {
    if (apiKeyInput.trim()) {
      localStorage.setItem("stemquest_openai_key", apiKeyInput.trim());
      setHasApiKey(true);
    }
  };

  const generateQuestions = useCallback(async () => {
    setScreen("loading");
    setError("");

    const apiKey = localStorage.getItem("stemquest_openai_key");

    if (!apiKey) {
      setError("Please set your OpenAI API key first.");
      setScreen("setup");
      return;
    }

    const topicText = topic || category;

    const prompt = `Generate 5 educational STEM quiz questions for a ${age}-year-old child about ${topicText} (category: ${category}).

Each question should be:
- Age-appropriate and engaging
- Based on real science facts
- Include a fun fact

Return ONLY valid JSON array with this exact structure:
[{
  "question": "question text",
  "options": ["option1", "option2", "option3", "option4"],
  "correctAnswer": "the correct option exactly as written",
  "explanation": "child-friendly explanation",
  "funFact": "an amazing related fact"
}]`;

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content:
                "You are a friendly children's STEM education expert. Generate engaging, age-appropriate quiz questions. Return ONLY valid JSON.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.8,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          errData.error?.message || `API error: ${response.status}`
        );
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (!jsonMatch) throw new Error("Could not parse AI response");

      const parsed: AIQuestion[] = JSON.parse(jsonMatch[0]);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("Invalid response format");
      }

      setQuestions(parsed);
      setCurrentIndex(0);
      setScore(0);
      setScreen("playing");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to generate questions";
      setError(message);
      setScreen("setup");
    }
  }, [age, category, topic]);

  const handleAnswer = useCallback(
    (answer: string) => {
      if (selectedAnswer !== null) return;
      setSelectedAnswer(answer);

      const currentQ = questions[currentIndex];
      const correct = answer === currentQ.correctAnswer;
      setIsCorrect(correct);
      setShowExplanation(true);

      if (correct) {
        setScore((s) => s + 1);
        addXP(15);
        recordAnswer(true, category);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        recordAnswer(false, category);
      }

      checkAndAwardBadges();
    },
    [selectedAnswer, questions, currentIndex, category]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowExplanation(false);
    } else {
      setScreen("results");
    }
  }, [currentIndex, questions.length]);

  const currentQ = questions[currentIndex];

  const topicSuggestions: Record<STEMCategory, string[]> = {
    science: ["Dinosaurs", "Space", "Ocean Life", "Weather", "Human Body", "Volcanoes"],
    technology: ["Robots", "Internet", "Video Games", "Coding", "Phones", "AI"],
    engineering: ["Bridges", "Rockets", "Cars", "Skyscrapers", "Dams", "Robots"],
    math: ["Fractions", "Geometry", "Patterns", "Money", "Time", "Puzzles"],
  };

  return (
    <div className="min-h-screen gradient-bg relative">
      <FloatingElements count={8} />
      <Confetti active={showConfetti} />

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-8 pt-6">
        <AnimatePresence mode="wait">
          {/* SETUP SCREEN */}
          {screen === "setup" && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.button
                  onClick={() => router.push("/dashboard")}
                  className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white text-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ←
                </motion.button>
                <div>
                  <h1 className="text-2xl font-bold text-white font-[var(--font-heading)]">
                    🤖 AI Mode
                  </h1>
                  <p className="text-white/70 text-sm">
                    AI generates custom questions just for you!
                  </p>
                </div>
              </div>

              {!hasApiKey && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl p-5 mb-4 shadow-lg"
                >
                  <h3 className="font-bold text-text-dark mb-2 flex items-center gap-2">
                    🔑 API Key Required
                  </h3>
                  <p className="text-sm text-text-light mb-3">
                    AI Mode uses OpenAI to generate custom questions. Ask a parent to enter the API key.
                  </p>
                  <input
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="sk-..."
                    className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm mb-3 outline-none focus:border-primary"
                  />
                  <button
                    onClick={saveApiKey}
                    className="w-full py-3 bg-primary text-white rounded-xl font-bold"
                  >
                    Save Key
                  </button>
                </motion.div>
              )}

              {error && (
                <div className="bg-red-100 border border-red-300 text-red-700 rounded-xl p-3 mb-4 text-sm">
                  {error}
                </div>
              )}

              <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
                <h3 className="font-bold text-text-dark mb-3">Choose Category</h3>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {(
                    [
                      { key: "science", icon: "🔬", label: "Science" },
                      { key: "technology", icon: "💻", label: "Technology" },
                      { key: "engineering", icon: "🏗️", label: "Engineering" },
                      { key: "math", icon: "🧮", label: "Math" },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.key}
                      onClick={() => setCategory(c.key)}
                      className={`p-3 rounded-xl text-center transition-all ${
                        category === c.key
                          ? "bg-primary text-white shadow-md"
                          : "bg-gray-100 text-text-dark hover:bg-gray-200"
                      }`}
                    >
                      <span className="text-2xl">{c.icon}</span>
                      <div className="text-xs font-semibold mt-1">{c.label}</div>
                    </button>
                  ))}
                </div>

                <h3 className="font-bold text-text-dark mb-2">
                  Pick a topic (or type your own!)
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {topicSuggestions[category].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTopic(t)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        topic === t
                          ? "bg-primary text-white"
                          : "bg-gray-100 text-text-dark hover:bg-gray-200"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Or type any topic..."
                  className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-primary"
                />
              </div>

              <motion.button
                onClick={generateQuestions}
                disabled={!hasApiKey}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg disabled:opacity-50"
                whileHover={hasApiKey ? { scale: 1.03 } : undefined}
                whileTap={hasApiKey ? { scale: 0.97 } : undefined}
              >
                Generate Questions 🤖
              </motion.button>
            </motion.div>
          )}

          {/* LOADING SCREEN */}
          {screen === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-[80vh] flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="text-6xl mb-4 inline-block"
                >
                  🤖
                </motion.div>
                <h2 className="text-2xl font-bold text-white font-[var(--font-heading)] mb-2">
                  AI is thinking...
                </h2>
                <p className="text-white/70">
                  Creating amazing questions just for you!
                </p>
                <div className="flex justify-center gap-1 mt-4">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-3 bg-white rounded-full"
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* PLAYING SCREEN */}
          {screen === "playing" && currentQ && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.button
                  onClick={() => setScreen("setup")}
                  className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white text-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ←
                </motion.button>
                <div className="flex-1">
                  <div className="flex justify-between text-white text-sm">
                    <span>
                      Question {currentIndex + 1}/{questions.length}
                    </span>
                    <span>Score: {score}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2 mt-1">
                    <motion.div
                      className="bg-white h-2 rounded-full"
                      animate={{
                        width: `${
                          ((currentIndex + 1) / questions.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                >
                  <div className="bg-white rounded-3xl shadow-xl p-6 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">🤖</span>
                      <span className="text-xs font-semibold uppercase text-primary tracking-wide">
                        AI Generated • {category}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-text-dark font-[var(--font-heading)] mb-5">
                      {currentQ.question}
                    </h2>

                    <div className="space-y-3">
                      {currentQ.options.map((option, idx) => {
                        const isSelected = selectedAnswer === option;
                        const isCorrectOption = option === currentQ.correctAnswer;

                        let bgColor =
                          "bg-gray-50 hover:bg-gray-100 border-gray-200";
                        if (selectedAnswer !== null) {
                          if (isCorrectOption)
                            bgColor = "bg-green-100 border-green-400";
                          else if (isSelected)
                            bgColor = "bg-red-100 border-red-400";
                          else bgColor = "bg-gray-50 border-gray-200 opacity-50";
                        }

                        return (
                          <motion.button
                            key={idx}
                            onClick={() => handleAnswer(option)}
                            disabled={selectedAnswer !== null}
                            className={`w-full text-left p-4 rounded-xl border-2 ${bgColor} font-semibold text-text-dark`}
                            whileHover={
                              selectedAnswer === null
                                ? { scale: 1.02 }
                                : undefined
                            }
                            whileTap={
                              selectedAnswer === null
                                ? { scale: 0.98 }
                                : undefined
                            }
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
                  </div>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <div
                      className={`rounded-2xl p-5 mb-4 ${
                        isCorrect
                          ? "bg-green-50 border-2 border-green-200"
                          : "bg-red-50 border-2 border-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">
                          {isCorrect ? "🎉" : "💡"}
                        </span>
                        <span
                          className={`font-bold text-lg ${
                            isCorrect ? "text-green-700" : "text-red-700"
                          }`}
                        >
                          {isCorrect ? "Awesome!" : "Not quite!"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">
                        {currentQ.explanation}
                      </p>
                      {currentQ.funFact && (
                        <div className="bg-white/60 rounded-lg p-3">
                          <span className="text-xs font-bold text-primary">
                            🌟 Fun Fact:{" "}
                          </span>
                          <span className="text-xs text-gray-600">
                            {currentQ.funFact}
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
            </motion.div>
          )}

          {/* RESULTS SCREEN */}
          {screen === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ScoreScreen
                score={score}
                total={questions.length}
                xpEarned={score * 15 + 30}
                onPlayAgain={() => {
                  setScreen("setup");
                  setQuestions([]);
                  setCurrentIndex(0);
                  setScore(0);
                  setSelectedAnswer(null);
                  setIsCorrect(null);
                  setShowExplanation(false);
                }}
                onGoHome={() => router.push("/dashboard")}
                title="AI Quiz Complete!"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
