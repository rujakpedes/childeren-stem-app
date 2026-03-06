"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getGameState } from "@/lib/store";
import { GameProgress } from "@/lib/types";
import { getTopicsForAge, topics as allTopics } from "@/data/curriculum";
import ProgressBar from "@/components/ProgressBar";

export default function ParentDashboard() {
  const router = useRouter();
  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [age, setAge] = useState(7);
  const [name, setName] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState("1234");

  useEffect(() => {
    const state = getGameState();
    if (!state.profile) {
      router.push("/");
      return;
    }
    setProgress(state.progress);
    setAge(state.profile.age);
    setName(state.profile.name);
    setPin(state.settings.parentPin);
  }, [router]);

  const handlePinSubmit = () => {
    if (pinInput === pin) {
      setAuthenticated(true);
    }
  };

  if (!progress) return null;

  if (!authenticated) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-xl text-center"
        >
          <div className="text-5xl mb-4">👨‍👩‍👧</div>
          <h2 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-2">
            Parent Area
          </h2>
          <p className="text-text-light text-sm mb-6">
            Enter your PIN to access the parent dashboard with lecture guides
            and progress reports.
          </p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter PIN (default: 1234)"
            maxLength={6}
            className="w-full text-center text-2xl tracking-widest font-bold py-3 px-4 border-2 border-gray-200 rounded-xl outline-none focus:border-primary mb-4"
            onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
          />
          <button
            onClick={handlePinSubmit}
            className="w-full py-3 bg-primary text-white rounded-xl font-bold mb-3"
          >
            Enter
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-text-light text-sm"
          >
            ← Back to Game
          </button>
        </motion.div>
      </div>
    );
  }

  const availableTopics = getTopicsForAge(age);
  const accuracy =
    progress.totalQuestionsAnswered > 0
      ? Math.round(
          (progress.correctAnswers / progress.totalQuestionsAnswered) * 100
        )
      : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 pb-8 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center text-lg"
            >
              ←
            </button>
            <div>
              <h1 className="text-xl font-bold text-text-dark font-[var(--font-heading)]">
                Parent Dashboard
              </h1>
              <p className="text-sm text-text-light">
                {name}&apos;s learning progress
              </p>
            </div>
          </div>
          <span className="text-sm text-text-light bg-gray-200 px-3 py-1 rounded-full">
            Age: {age}
          </span>
        </div>

        {/* Progress Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="font-bold text-text-dark mb-4 text-lg">
            📊 Learning Overview
          </h2>
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {progress.level}
              </div>
              <div className="text-xs text-text-light">Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-orange">
                {progress.xp}
              </div>
              <div className="text-xs text-text-light">XP</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">
                {accuracy}%
              </div>
              <div className="text-xs text-text-light">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-pink">
                {progress.streak}
              </div>
              <div className="text-xs text-text-light">Streak</div>
            </div>
          </div>

          <div className="text-sm text-text-light">
            <p>
              Total questions answered:{" "}
              <strong>{progress.totalQuestionsAnswered}</strong>
            </p>
            <p>
              Correct answers: <strong>{progress.correctAnswers}</strong>
            </p>
            <p>
              Badges earned: <strong>{progress.badges.length}</strong>
            </p>
            <p>
              Longest streak: <strong>{progress.longestStreak} days</strong>
            </p>
          </div>
        </div>

        {/* STEM Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="font-bold text-text-dark mb-4 text-lg">
            🔬 STEM Breakdown
          </h2>
          {(
            [
              { key: "science" as const, icon: "🔬", label: "Science", color: "bg-purple-500" },
              { key: "technology" as const, icon: "💻", label: "Technology", color: "bg-teal-500" },
              { key: "engineering" as const, icon: "🏗️", label: "Engineering", color: "bg-yellow-500" },
              { key: "math" as const, icon: "🧮", label: "Math", color: "bg-red-500" },
            ]
          ).map((cat) => {
            const cp = progress.categoryProgress[cat.key];
            const catAccuracy =
              cp.questionsAnswered > 0
                ? Math.round((cp.correctAnswers / cp.questionsAnswered) * 100)
                : 0;
            return (
              <div key={cat.key} className="mb-4 last:mb-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>{cat.icon}</span>
                    <span className="font-semibold text-text-dark text-sm">
                      {cat.label}
                    </span>
                  </div>
                  <div className="text-xs text-text-light">
                    {cp.questionsAnswered} answered • {catAccuracy}% accuracy
                  </div>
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
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6">
          <h2 className="font-bold text-blue-800 mb-3 text-lg">
            💡 Recommendations
          </h2>
          <ul className="space-y-2 text-sm text-blue-700">
            {progress.streak < 3 && (
              <li>
                🎯 Encourage {name} to play daily to build a learning habit. Consistency is key!
              </li>
            )}
            {accuracy < 60 && progress.totalQuestionsAnswered > 5 && (
              <li>
                📖 {name}&apos;s accuracy is below 60%. Consider reviewing the topics together using the lecture guides below.
              </li>
            )}
            {progress.categoryProgress.science.questionsAnswered === 0 && (
              <li>
                🔬 {name} hasn&apos;t tried any Science questions yet. Encourage exploration!
              </li>
            )}
            {progress.categoryProgress.technology.questionsAnswered === 0 && (
              <li>
                💻 {name} hasn&apos;t explored Technology topics. Try them together!
              </li>
            )}
            {progress.categoryProgress.engineering.questionsAnswered === 0 && (
              <li>
                🏗️ Engineering topics are waiting! Hands-on building activities can help.
              </li>
            )}
            {progress.categoryProgress.math.questionsAnswered === 0 && (
              <li>
                🧮 Math practice helps with all STEM subjects. Give it a try!
              </li>
            )}
            {progress.streak >= 7 && (
              <li>
                🌟 Amazing! {name} has a {progress.streak}-day streak. Keep the momentum going!
              </li>
            )}
            {accuracy >= 80 && progress.totalQuestionsAnswered >= 10 && (
              <li>
                🏆 {name} is doing great with {accuracy}% accuracy! Consider challenging with harder topics.
              </li>
            )}
          </ul>
        </div>

        {/* Lecture Guides */}
        <div className="mb-6">
          <h2 className="font-bold text-text-dark text-lg mb-4">
            📚 Lecture Guides for Parents
          </h2>
          <p className="text-sm text-text-light mb-4">
            Not familiar with a topic? These guides help you explain STEM
            concepts to your child at their level. Each guide includes key concepts,
            activities, and talking points.
          </p>
          <div className="space-y-3">
            {availableTopics.map((topic, idx) => (
              <motion.button
                key={topic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => router.push(`/parent/guide?topic=${topic.id}`)}
                className="w-full bg-white rounded-xl p-4 shadow-sm text-left hover:shadow-md transition-shadow flex items-center gap-3"
              >
                <span className="text-3xl">{topic.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-text-dark text-sm">
                      {topic.name}
                    </h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        topic.category === "science"
                          ? "bg-purple-100 text-purple-700"
                          : topic.category === "technology"
                          ? "bg-teal-100 text-teal-700"
                          : topic.category === "engineering"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {topic.category}
                    </span>
                  </div>
                  <p className="text-xs text-text-light mt-0.5">
                    {topic.description}
                  </p>
                  <p className="text-xs text-text-light">
                    Ages {topic.ageMin}-{topic.ageMax}
                  </p>
                </div>
                <span className="text-gray-400">→</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* All Topic Guides (for parents who want to explore beyond age) */}
        <div className="bg-gray-100 rounded-2xl p-6">
          <h3 className="font-bold text-text-dark mb-3">
            📖 All Available Topic Guides
          </h3>
          <p className="text-xs text-text-light mb-4">
            Browse all topics including those for other age groups to plan ahead.
          </p>
          <div className="space-y-2">
            {allTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => router.push(`/parent/guide?topic=${topic.id}`)}
                className="w-full bg-white rounded-lg p-3 text-left text-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <span>{topic.icon}</span>
                <span className="font-semibold text-text-dark flex-1">
                  {topic.name}
                </span>
                <span className="text-xs text-text-light">
                  Ages {topic.ageMin}-{topic.ageMax}
                </span>
                <span className="text-gray-400 text-xs">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
