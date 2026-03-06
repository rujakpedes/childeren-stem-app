"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getGameState, getLevelProgress } from "@/lib/store";
import { GameProgress, Badge } from "@/lib/types";
import FloatingElements from "@/components/FloatingElements";
import ProgressBar from "@/components/ProgressBar";

const allBadgeDefs = [
  { id: "first_question", name: "First Step!", icon: "🌟", description: "Answered your first question" },
  { id: "streak_3", name: "On Fire!", icon: "🔥", description: "3-day learning streak" },
  { id: "streak_7", name: "Week Warrior", icon: "⚡", description: "7-day learning streak" },
  { id: "streak_30", name: "Monthly Master", icon: "👑", description: "30-day learning streak" },
  { id: "science_10", name: "Young Scientist", icon: "🔬", description: "Answer 10 science questions" },
  { id: "tech_10", name: "Tech Whiz", icon: "💻", description: "Answer 10 technology questions" },
  { id: "eng_10", name: "Builder Pro", icon: "🏗️", description: "Answer 10 engineering questions" },
  { id: "math_10", name: "Math Magician", icon: "🧮", description: "Answer 10 math questions" },
  { id: "perfect_10", name: "Perfect Score!", icon: "💎", description: "Get 10 answers right" },
  { id: "xp_500", name: "XP Champion", icon: "🏆", description: "Earn 500 XP" },
  { id: "xp_1000", name: "XP Legend", icon: "🌈", description: "Earn 1000 XP" },
  { id: "daily_5", name: "Daily Devotee", icon: "📅", description: "5-day streak with dailies" },
  { id: "level_5", name: "Rising Star", icon: "⭐", description: "Reach Level 5" },
  { id: "level_10", name: "Super Scholar", icon: "🎓", description: "Reach Level 10" },
];

export default function RewardsPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [profileName, setProfileName] = useState("");
  const [profileAvatar, setProfileAvatar] = useState("");

  useEffect(() => {
    const state = getGameState();
    if (!state.profile) {
      router.push("/");
      return;
    }
    setProgress(state.progress);
    setProfileName(state.profile.name);
    setProfileAvatar(state.profile.avatar);
  }, [router]);

  if (!progress) return null;

  const earnedIds = new Set(progress.badges.map((b: Badge) => b.id));
  const levelProgress = getLevelProgress();

  return (
    <div className="min-h-screen gradient-bg relative">
      <FloatingElements count={8} />

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-24 pt-6">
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
          <h1 className="text-2xl font-bold text-white font-[var(--font-heading)]">
            🏆 Rewards & Badges
          </h1>
        </div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-xl mb-6 text-center"
        >
          <div className="text-5xl mb-2">{profileAvatar}</div>
          <h2 className="text-xl font-bold text-text-dark font-[var(--font-heading)]">
            {profileName}
          </h2>
          <div className="flex justify-center gap-6 mt-4 mb-4">
            <div>
              <div className="text-2xl font-bold text-primary">{progress.level}</div>
              <div className="text-xs text-text-light">Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent-orange">{progress.xp}</div>
              <div className="text-xs text-text-light">Total XP</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent-pink">{progress.streak}</div>
              <div className="text-xs text-text-light">Day Streak</div>
            </div>
          </div>
          <ProgressBar
            value={levelProgress.current}
            max={levelProgress.max}
            color="bg-primary"
            label={`Level ${progress.level} → Level ${progress.level + 1}`}
          />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          <div className="bg-white rounded-2xl p-4 shadow-md text-center">
            <div className="text-3xl mb-1">📝</div>
            <div className="text-2xl font-bold text-text-dark">
              {progress.totalQuestionsAnswered}
            </div>
            <div className="text-xs text-text-light">Questions Answered</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-md text-center">
            <div className="text-3xl mb-1">✅</div>
            <div className="text-2xl font-bold text-green-500">
              {progress.totalQuestionsAnswered > 0
                ? Math.round(
                    (progress.correctAnswers / progress.totalQuestionsAnswered) * 100
                  )
                : 0}
              %
            </div>
            <div className="text-xs text-text-light">Accuracy</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-md text-center">
            <div className="text-3xl mb-1">🔥</div>
            <div className="text-2xl font-bold text-accent-orange">
              {progress.longestStreak}
            </div>
            <div className="text-xs text-text-light">Best Streak</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-md text-center">
            <div className="text-3xl mb-1">🏅</div>
            <div className="text-2xl font-bold text-primary">
              {progress.badges.length}
            </div>
            <div className="text-xs text-text-light">Badges Earned</div>
          </div>
        </motion.div>

        {/* STEM Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-md mb-6"
        >
          <h3 className="font-bold text-text-dark mb-4 font-[var(--font-heading)]">
            📊 STEM Progress
          </h3>
          {(
            [
              { key: "science" as const, icon: "🔬", label: "Science", color: "bg-purple-500" },
              { key: "technology" as const, icon: "💻", label: "Technology", color: "bg-teal-500" },
              { key: "engineering" as const, icon: "🏗️", label: "Engineering", color: "bg-yellow-500" },
              { key: "math" as const, icon: "🧮", label: "Math", color: "bg-red-500" },
            ]
          ).map((cat) => {
            const cp = progress.categoryProgress[cat.key];
            return (
              <div key={cat.key} className="mb-3 last:mb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span>{cat.icon}</span>
                  <span className="text-sm font-semibold text-text-dark">
                    {cat.label}
                  </span>
                  <span className="text-xs text-text-light ml-auto">
                    {cp.questionsAnswered} questions
                  </span>
                </div>
                <ProgressBar
                  value={cp.correctAnswers}
                  max={Math.max(cp.questionsAnswered, 1)}
                  color={cat.color}
                  height={8}
                  showLabel={false}
                />
              </div>
            );
          })}
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-white font-bold text-lg font-[var(--font-heading)] mb-3">
            🏅 Badge Collection
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {allBadgeDefs.map((badge, idx) => {
              const earned = earnedIds.has(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className={`rounded-2xl p-4 text-center transition-all ${
                    earned
                      ? "bg-white shadow-lg"
                      : "bg-white/20 backdrop-blur-sm"
                  }`}
                >
                  <motion.span
                    className={`text-3xl inline-block ${
                      earned ? "" : "grayscale opacity-40"
                    }`}
                    animate={earned ? { rotate: [0, 5, -5, 0] } : undefined}
                    transition={
                      earned ? { duration: 2, repeat: Infinity, repeatDelay: 3 } : undefined
                    }
                  >
                    {badge.icon}
                  </motion.span>
                  <h4
                    className={`text-sm font-bold mt-1 ${
                      earned ? "text-text-dark" : "text-white/50"
                    }`}
                  >
                    {badge.name}
                  </h4>
                  <p
                    className={`text-xs mt-0.5 ${
                      earned ? "text-text-light" : "text-white/30"
                    }`}
                  >
                    {badge.description}
                  </p>
                  {earned && (
                    <span className="text-xs text-green-500 font-bold mt-1 inline-block">
                      ✓ Earned
                    </span>
                  )}
                  {!earned && (
                    <span className="text-xs text-white/30 font-bold mt-1 inline-block">
                      🔒 Locked
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
