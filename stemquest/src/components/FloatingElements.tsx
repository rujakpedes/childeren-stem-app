"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingItem {
  id: number;
  emoji: string;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const stemEmojis = [
  "🔬", "🧪", "🔭", "🧬", "💻", "🤖", "🚀", "⚡",
  "🧮", "📐", "🌍", "⚗️", "🔢", "🏗️", "🌟", "💡",
  "🧲", "🌈", "🔩", "⚙️", "🎯", "🧠", "📊", "🌱",
];

export default function FloatingElements({ count = 15 }: { count?: number }) {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generated: FloatingItem[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: stemEmojis[Math.floor(Math.random() * stemEmojis.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 24,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 10,
    }));
    setItems(generated);
  }, [count]);

  if (items.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute opacity-20"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
          }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 15, -15, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
