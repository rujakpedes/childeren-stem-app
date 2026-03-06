"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  getGameState,
  completeDailyChallenge,
  isDailyChallengeAvailable,
} from "@/lib/store";
import { getDailyChallenge } from "@/data/curriculum";
import { DailyChallenge, Question } from "@/lib/types";
import QuizEngine from "@/components/QuizEngine";
import ScoreScreen from "@/components/ScoreScreen";
import FloatingElements from "@/components/FloatingElements";

type Screen = "intro" | "playing" | "results" | "already_done";

export default function DailyChallengePage() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>("intro");
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const state = getGameState();
    if (!state.profile) {
      router.push("/");
      return;
    }

    if (!isDailyChallengeAvailable()) {
      setScreen("already_done");
    }

    const daily = getDailyChallenge(state.profile.age);
    setChallenge(daily);
  }, [router]);

  const handleComplete = useCallback(
    (s: number, t: number) => {
      setScore(s);
      setTotal(t);
      completeDailyChallenge();
      setScreen("results");
    },
    []
  );

  if (!challenge) return null;

  return (
    <div className="min-h-screen gradient-bg relative">
      <FloatingElements count={8} />

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-8 pt-6">
        <AnimatePresence mode="wait">
          {screen === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="min-h-[80vh] flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl mb-6"
                >
                  {challenge.themeEmoji}
                </motion.div>

                <h1 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-2">
                  Daily Challenge!
                </h1>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3 inline-block mb-4">
                  <p className="text-xl font-bold text-white">
                    {challenge.theme}
                  </p>
                </div>
                <p className="text-white/70 mb-2">
                  {challenge.questions.length} questions across all STEM topics
                </p>
                <div className="flex items-center justify-center gap-2 mb-8">
                  <span className="text-accent-orange text-lg">⭐</span>
                  <span className="text-white font-bold text-lg">
                    +{challenge.bonusXP} Bonus XP
                  </span>
                </div>

                <motion.button
                  onClick={() => setScreen("playing")}
                  className="w-full max-w-xs py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl mx-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(255,255,255,0.4)",
                      "0 0 0 15px rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Start Challenge! 🎯
                </motion.button>

                <button
                  onClick={() => router.push("/dashboard")}
                  className="mt-4 text-white/60 text-sm block mx-auto"
                >
                  ← Back to Dashboard
                </button>
              </div>
            </motion.div>
          )}

          {screen === "playing" && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-4"
            >
              <div className="mb-4 flex items-center gap-2 justify-center">
                <span className="text-2xl">{challenge.themeEmoji}</span>
                <span className="text-white font-bold">
                  {challenge.theme}
                </span>
              </div>
              <QuizEngine
                questions={challenge.questions as Question[]}
                onComplete={handleComplete}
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
                xpEarned={score * 10 + challenge.bonusXP}
                onPlayAgain={() => router.push("/play/normal")}
                onGoHome={() => router.push("/dashboard")}
                title="Daily Challenge Complete!"
              />
            </motion.div>
          )}

          {screen === "already_done" && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="min-h-[80vh] flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl mb-6"
                >
                  ✅
                </motion.div>
                <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-2">
                  All Done!
                </h2>
                <p className="text-white/70 mb-8">
                  You&apos;ve completed today&apos;s daily challenge. Come back
                  tomorrow for a new one!
                </p>
                <motion.button
                  onClick={() => router.push("/dashboard")}
                  className="py-4 px-8 bg-white text-primary rounded-2xl font-bold text-lg shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Back to Dashboard 🏠
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
