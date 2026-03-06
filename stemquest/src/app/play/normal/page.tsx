"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getGameState } from "@/lib/store";
import { STEMCategory, Question } from "@/lib/types";
import { getRandomQuestions, getTopicsForAge, topics } from "@/data/curriculum";
import QuizEngine from "@/components/QuizEngine";
import ScoreScreen from "@/components/ScoreScreen";
import FloatingElements from "@/components/FloatingElements";

type Screen = "select" | "playing" | "results";

function NormalModeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [screen, setScreen] = useState<Screen>("select");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<STEMCategory | null>(
    null
  );
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [age, setAge] = useState(7);

  useEffect(() => {
    const state = getGameState();
    if (!state.profile) {
      router.push("/");
      return;
    }
    setAge(state.profile.age);

    const categoryParam = searchParams.get("category") as STEMCategory | null;
    if (
      categoryParam &&
      ["science", "technology", "engineering", "math"].includes(categoryParam)
    ) {
      startQuiz(categoryParam, state.profile.age);
    }
  }, [router, searchParams]);

  const startQuiz = useCallback(
    (category: STEMCategory, playerAge?: number) => {
      const a = playerAge || age;
      const q = getRandomQuestions(a, 5, category);
      if (q.length === 0) {
        const fallback = getRandomQuestions(a, 5);
        setQuestions(fallback);
      } else {
        setQuestions(q);
      }
      setSelectedCategory(category);
      setScreen("playing");
    },
    [age]
  );

  const handleQuizComplete = useCallback((s: number, t: number) => {
    setScore(s);
    setTotal(t);
    setScreen("results");
  }, []);

  const playAgain = useCallback(() => {
    if (selectedCategory) {
      startQuiz(selectedCategory);
    }
  }, [selectedCategory, startQuiz]);

  const availableTopics = getTopicsForAge(age);

  const categoryData: {
    category: STEMCategory;
    icon: string;
    label: string;
    gradient: string;
    topics: typeof topics;
  }[] = [
    {
      category: "science",
      icon: "🔬",
      label: "Science",
      gradient: "from-purple-500 to-indigo-500",
      topics: availableTopics.filter((t) => t.category === "science"),
    },
    {
      category: "technology",
      icon: "💻",
      label: "Technology",
      gradient: "from-teal-400 to-cyan-500",
      topics: availableTopics.filter((t) => t.category === "technology"),
    },
    {
      category: "engineering",
      icon: "🏗️",
      label: "Engineering",
      gradient: "from-yellow-400 to-orange-400",
      topics: availableTopics.filter((t) => t.category === "engineering"),
    },
    {
      category: "math",
      icon: "🧮",
      label: "Math",
      gradient: "from-red-400 to-pink-500",
      topics: availableTopics.filter((t) => t.category === "math"),
    },
  ];

  return (
    <div className="min-h-screen gradient-bg relative">
      <FloatingElements count={8} />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {screen === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-lg mx-auto px-4 pb-8 pt-6"
            >
              {/* Header */}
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
                    📚 Normal Mode
                  </h1>
                  <p className="text-white/70 text-sm">
                    Choose a STEM topic to explore!
                  </p>
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-4">
                {categoryData.map((cat, idx) => (
                  <motion.div
                    key={cat.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div
                      className={`bg-gradient-to-r ${cat.gradient} rounded-2xl p-5 shadow-lg`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{cat.icon}</span>
                        <h2 className="text-xl font-bold text-white font-[var(--font-heading)]">
                          {cat.label}
                        </h2>
                      </div>
                      <div className="space-y-2">
                        {cat.topics.map((topic) => (
                          <motion.button
                            key={topic.id}
                            onClick={() => startQuiz(cat.category)}
                            className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl p-3 text-left flex items-center gap-3 transition-colors"
                            whileHover={{ x: 5 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="text-2xl">{topic.icon}</span>
                            <div className="flex-1">
                              <h3 className="text-white font-semibold text-sm">
                                {topic.name}
                              </h3>
                              <p className="text-white/70 text-xs">
                                {topic.description}
                              </p>
                            </div>
                            <span className="text-white/50">→</span>
                          </motion.button>
                        ))}
                        {cat.topics.length === 0 && (
                          <p className="text-white/50 text-sm text-center py-2">
                            No topics available for your age yet
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {screen === "playing" && questions.length > 0 && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-6 pb-8"
            >
              {/* Back button */}
              <div className="max-w-lg mx-auto px-4 mb-4">
                <motion.button
                  onClick={() => setScreen("select")}
                  className="flex items-center gap-2 text-white/70 text-sm"
                  whileHover={{ x: -3 }}
                >
                  ← Back to topics
                </motion.button>
              </div>

              <QuizEngine
                questions={questions}
                onComplete={handleQuizComplete}
                category={selectedCategory || undefined}
              />
            </motion.div>
          )}

          {screen === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ScoreScreen
                score={score}
                total={total}
                xpEarned={score * 10 + 20}
                onPlayAgain={playAgain}
                onGoHome={() => router.push("/dashboard")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function NormalModePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen gradient-bg flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      }
    >
      <NormalModeContent />
    </Suspense>
  );
}
