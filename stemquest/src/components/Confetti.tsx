"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = [
  "#6C5CE7", "#00CEC9", "#FDCB6E", "#FD79A8", "#00B894",
  "#FF6B6B", "#74B9FF", "#A29BFE", "#55EFC4", "#FFEAA7",
];

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  rotation: number;
  shape: "circle" | "square" | "star";
}

export default function Confetti({
  active,
  duration = 3000,
}: {
  active: boolean;
  duration?: number;
}) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 10,
        rotation: Math.random() * 360,
        shape: (["circle", "square", "star"] as const)[
          Math.floor(Math.random() * 3)
        ],
      }));
      setPieces(newPieces);

      const timer = setTimeout(() => setPieces([]), duration);
      return () => clearTimeout(timer);
    }
    setPieces([]);
  }, [active, duration]);

  return (
    <AnimatePresence>
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="fixed z-50 pointer-events-none"
          style={{
            left: `${piece.x}%`,
            top: -20,
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: piece.shape === "circle" ? "50%" : piece.shape === "star" ? "2px" : "2px",
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 50 : 900,
            opacity: [1, 1, 0],
            rotate: piece.rotation + 720,
            x: [0, (Math.random() - 0.5) * 200],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 + Math.random() * 2, ease: "easeOut" }}
        />
      ))}
    </AnimatePresence>
  );
}
