"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  getGameState,
  getLevelProgress,
  updateStreak,
  isDailyChallengeAvailable,
} from "@/lib/store";
import { GameState, STEMCategory } from "@/lib/types";
import FloatingElements from "@/components/FloatingElements";
import CategoryCard from "@/components/CategoryCard";
import StreakBanner from "@/components/StreakBanner";
import ProgressBar from "@/components/ProgressBar";

export default function DashboardPage() {
  const router = useRouter();
  const [state, setState] = useState<GameState | null>(null);
  const [dailyAvailable, setDailyAvailable] = useState(false);

  useEffect(() => {
    const gameState = getGameState();
    if (!gameState.profile) {
      router.push("/");
      return;
    }
    updateStreak();
    setState(getGameState());
    setDailyAvailable(isDailyChallengeAvailable());
  }, [router]);

  const handleCategoryPlay = useCallback(
    (category: STEMCategory) => {
      router.push(`/play/normal?category=${category}`);
    },
    [router]
  );

  if (!state?.profile) return null;

  const { profile, progress } = state;
  const levelProgress = getLevelProgress();

  return (
    <div className="min-h-screen gradient-bg relative">
      <FloatingElements count={10} />

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-24 pt-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-3xl">
              {profile.avatar}
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-[var(--font-heading)]">
                Hi, {profile.name}!
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-white/70 text-sm font-semibold">
                  Level {progress.level}
                </span>
                <span className="text-accent-orange text-sm">
                  ⭐ {progress.xp} XP
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button
              onClick={() => router.push("/rewards")}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              🏆
            </motion.button>
            <motion.button
              onClick={() => router.push("/parent")}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              👨‍👩‍👧
            </motion.button>
          </div>
        </motion.div>

        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 mb-4"
        >
          <ProgressBar
            value={levelProgress.current}
            max={levelProgress.max}
            color="bg-accent-orange"
            label={`Level ${progress.level} → Level ${progress.level + 1}`}
          />
        </motion.div>

        {/* Streak Banner */}
        <StreakBanner streak={progress.streak} name={profile.name} />

        {/* Daily Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <motion.button
            onClick={() => router.push("/daily")}
            className={`w-full rounded-2xl p-5 text-left shadow-lg overflow-hidden relative ${
              dailyAvailable
                ? "gradient-daily"
                : "bg-gray-400"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!dailyAvailable}
          >
            <div className="absolute top-2 right-2 opacity-20 text-7xl">
              📅
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">
                  {dailyAvailable ? "🎯" : "✅"}
                </span>
                <span className="text-white font-bold text-lg">
                  Daily Challenge
                </span>
                {dailyAvailable && (
                  <motion.span
                    className="bg-white/30 text-white text-xs px-2 py-0.5 rounded-full font-bold ml-auto"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    NEW!
                  </motion.span>
                )}
              </div>
              <p className="text-white/80 text-sm">
                {dailyAvailable
                  ? "5 questions across all STEM topics. Earn bonus 50 XP! 🌟"
                  : "Great job! Come back tomorrow for a new challenge."}
              </p>
            </div>
          </motion.button>
        </motion.div>

        {/* Game Mode Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-white font-bold text-lg font-[var(--font-heading)] mb-3 px-1">
            🎮 Choose Your Mode
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={() => router.push("/play/normal")}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-center shadow-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-3xl mb-2">📚</div>
              <h3 className="font-bold text-text-dark text-sm">Normal Mode</h3>
              <p className="text-xs text-text-light mt-1">
                Curated STEM questions
              </p>
            </motion.button>
            <motion.button
              onClick={() => router.push("/play/ai")}
              className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-4 text-center shadow-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="font-bold text-white text-sm">AI Mode</h3>
              <p className="text-xs text-white/70 mt-1">
                AI-powered learning
              </p>
            </motion.button>
          </div>
        </motion.div>

        {/* STEM Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-white font-bold text-lg font-[var(--font-heading)] mb-3 px-1">
            🔬 Explore STEM Topics
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {(
              ["science", "technology", "engineering", "math"] as STEMCategory[]
            ).map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <CategoryCard
                  category={cat}
                  onClick={() => handleCategoryPlay(cat)}
                  progress={
                    progress.categoryProgress[cat].questionsAnswered > 0
                      ? Math.round(
                          (progress.categoryProgress[cat].correctAnswers /
                            progress.categoryProgress[cat].questionsAnswered) *
                            100
                        )
                      : 0
                  }
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-white/10 backdrop-blur-sm rounded-2xl p-5"
        >
          <h3 className="text-white font-bold mb-3 font-[var(--font-heading)]">
            📊 Your Stats
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-orange">
                {progress.totalQuestionsAnswered}
              </div>
              <div className="text-xs text-white/60">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-green">
                {progress.totalQuestionsAnswered > 0
                  ? Math.round(
                      (progress.correctAnswers /
                        progress.totalQuestionsAnswered) *
                        100
                    )
                  : 0}
                %
              </div>
              <div className="text-xs text-white/60">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-pink">
                {progress.badges.length}
              </div>
              <div className="text-xs text-white/60">Badges</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-20">
        <div className="max-w-lg mx-auto">
          <div className="bg-white/95 backdrop-blur-md shadow-2xl rounded-t-3xl px-6 py-3 flex justify-around items-center">
            <NavButton
              icon="🏠"
              label="Home"
              active
              onClick={() => {}}
            />
            <NavButton
              icon="📚"
              label="Learn"
              onClick={() => router.push("/play/normal")}
            />
            <NavButton
              icon="🎯"
              label="Daily"
              onClick={() => router.push("/daily")}
              badge={dailyAvailable}
            />
            <NavButton
              icon="🏆"
              label="Rewards"
              onClick={() => router.push("/rewards")}
            />
            <NavButton
              icon="👨‍👩‍👧"
              label="Parents"
              onClick={() => router.push("/parent")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function NavButton({
  icon,
  label,
  active = false,
  badge = false,
  onClick,
}: {
  icon: string;
  label: string;
  active?: boolean;
  badge?: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-0.5 relative">
      <span className={`text-xl ${active ? "" : "opacity-60"}`}>{icon}</span>
      <span
        className={`text-[10px] font-semibold ${
          active ? "text-primary" : "text-gray-400"
        }`}
      >
        {label}
      </span>
      {badge && (
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
      )}
    </button>
  );
}
