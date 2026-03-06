"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { topics } from "@/data/curriculum";
import { Topic } from "@/lib/types";

function GuideContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [topic, setTopic] = useState<Topic | null>(null);

  useEffect(() => {
    const topicId = searchParams.get("topic");
    if (topicId) {
      const found = topics.find((t) => t.id === topicId);
      if (found) setTopic(found);
    }
  }, [searchParams]);

  if (!topic) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-light mb-4">Topic not found.</p>
          <button
            onClick={() => router.push("/parent")}
            className="text-primary font-bold"
          >
            ← Back to Parent Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { parentGuide } = topic;
  const catColors: Record<string, { bg: string; text: string; border: string }> = {
    science: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
    technology: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" },
    engineering: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
    math: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  };
  const colors = catColors[topic.category];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 pb-12 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.push("/parent")}
            className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
          >
            ←
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-3xl">{topic.icon}</span>
              <h1 className="text-xl font-bold text-text-dark font-[var(--font-heading)]">
                {topic.name}
              </h1>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-semibold ${colors.bg} ${colors.text}`}
              >
                {topic.category}
              </span>
            </div>
            <p className="text-sm text-text-light mt-1">
              Ages {topic.ageMin}-{topic.ageMax} • Parent Lecture Guide
            </p>
          </div>
        </div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${colors.bg} border ${colors.border} rounded-2xl p-6 mb-6`}
        >
          <h2 className={`font-bold ${colors.text} mb-2 text-lg`}>
            📋 Overview
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">
            {parentGuide.overview}
          </p>
        </motion.div>

        {/* Key Concepts */}
        <Section title="🧠 Key Concepts to Explain" delay={0.1}>
          <ul className="space-y-2">
            {parentGuide.keyConceptsToExplain.map((concept, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                <span>{concept}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Real World Examples */}
        <Section title="🌍 Real-World Examples" delay={0.15}>
          <ul className="space-y-2">
            {parentGuide.realWorldExamples.map((example, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-accent-green mt-0.5 flex-shrink-0">✓</span>
                <span>{example}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Activities at Home */}
        <Section title="🏠 Activities to Try at Home" delay={0.2}>
          <div className="space-y-3">
            {parentGuide.activitiesAtHome.map((activity, i) => (
              <div
                key={i}
                className="bg-green-50 border border-green-200 rounded-xl p-3"
              >
                <div className="flex items-start gap-2">
                  <span className="text-green-600 font-bold text-sm">
                    {i + 1}.
                  </span>
                  <span className="text-sm text-gray-700">{activity}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Talking Points */}
        <Section title="💬 Talking Points" delay={0.25}>
          <p className="text-xs text-text-light mb-3">
            Great conversation starters to explore this topic with your child:
          </p>
          <div className="space-y-2">
            {parentGuide.talkingPoints.map((point, i) => (
              <div
                key={i}
                className="bg-blue-50 border border-blue-200 rounded-xl p-3"
              >
                <p className="text-sm text-blue-800 italic">
                  &ldquo;{point}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Common Misconceptions */}
        <Section title="⚠️ Common Misconceptions" delay={0.3}>
          <p className="text-xs text-text-light mb-3">
            Be aware of these common misunderstandings:
          </p>
          <ul className="space-y-2">
            {parentGuide.commonMisconceptions.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-gray-700 bg-orange-50 border border-orange-200 rounded-xl p-3"
              >
                <span className="text-orange-500 flex-shrink-0">⚠️</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Further Resources */}
        <Section title="📚 Further Resources" delay={0.35}>
          <ul className="space-y-2">
            {parentGuide.furtherResources.map((resource, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-primary font-semibold"
              >
                <span>📎</span>
                <span>{resource}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Questions in this topic */}
        <Section title="❓ Sample Questions in This Topic" delay={0.4}>
          <div className="space-y-3">
            {topic.questions.slice(0, 5).map((q, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-text-dark mb-1">
                  {q.question}
                </p>
                <p className="text-xs text-green-600 font-semibold">
                  Answer:{" "}
                  {Array.isArray(q.correctAnswer)
                    ? q.correctAnswer.join(", ")
                    : q.correctAnswer}
                </p>
                <p className="text-xs text-text-light mt-1">
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  delay = 0,
  children,
}: {
  title: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-2xl p-6 shadow-sm mb-4"
    >
      <h2 className="font-bold text-text-dark mb-3 text-lg">{title}</h2>
      {children}
    </motion.div>
  );
}

export default function ParentGuidePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <p className="text-text-light">Loading guide...</p>
        </div>
      }
    >
      <GuideContent />
    </Suspense>
  );
}
