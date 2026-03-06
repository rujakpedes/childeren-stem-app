"use client";

import { motion } from "framer-motion";
import { STEMCategory } from "@/lib/types";

const categoryConfig: Record<
  STEMCategory,
  {
    gradient: string;
    icon: string;
    label: string;
    description: string;
    textColor: string;
  }
> = {
  science: {
    gradient: "gradient-science",
    icon: "🔬",
    label: "Science",
    description: "Explore the natural world!",
    textColor: "text-white",
  },
  technology: {
    gradient: "gradient-tech",
    icon: "💻",
    label: "Technology",
    description: "Discover digital wonders!",
    textColor: "text-gray-800",
  },
  engineering: {
    gradient: "gradient-engineering",
    icon: "🏗️",
    label: "Engineering",
    description: "Build amazing things!",
    textColor: "text-gray-800",
  },
  math: {
    gradient: "gradient-math",
    icon: "🧮",
    label: "Math",
    description: "Solve fun puzzles!",
    textColor: "text-white",
  },
};

interface CategoryCardProps {
  category: STEMCategory;
  onClick: () => void;
  progress?: number;
  disabled?: boolean;
}

export default function CategoryCard({
  category,
  onClick,
  progress = 0,
  disabled = false,
}: CategoryCardProps) {
  const config = categoryConfig[category];

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`relative w-full rounded-2xl p-5 ${config.gradient} ${config.textColor} shadow-lg overflow-hidden`}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 opacity-20">
        <span className="text-6xl">{config.icon}</span>
      </div>

      <div className="relative z-10 text-left">
        <div className="text-3xl mb-2">{config.icon}</div>
        <h3 className="text-lg font-bold font-[var(--font-heading)]">
          {config.label}
        </h3>
        <p className="text-sm opacity-80 mt-1">{config.description}</p>

        {progress > 0 && (
          <div className="mt-3">
            <div className="w-full bg-white/30 rounded-full h-2">
              <motion.div
                className="bg-white/80 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        )}
      </div>

      {disabled && (
        <div className="absolute inset-0 bg-gray-900/30 rounded-2xl flex items-center justify-center">
          <span className="text-white text-lg font-bold">🔒 Coming Soon</span>
        </div>
      )}
    </motion.button>
  );
}
