'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  shape: 'circle' | 'star' | 'triangle' | 'square';
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 6 + Math.random() * 18,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    duration: 10 + Math.random() * 20,
    delay: Math.random() * 5,
    shape: (['circle', 'star', 'triangle', 'square'] as const)[Math.floor(Math.random() * 4)],
  }));
}

function ShapeRenderer({ shape, color, size }: { shape: string; color: string; size: number }) {
  if (shape === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    );
  }
  if (shape === 'triangle') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2L2 22h20L12 2z" />
      </svg>
    );
  }
  if (shape === 'square') {
    return <div style={{ width: size * 0.7, height: size * 0.7, background: color, borderRadius: 3, transform: 'rotate(45deg)' }} />;
  }
  return <div style={{ width: size, height: size, background: color, borderRadius: '50%' }} />;
}

export default function FloatingParticles({ count = 15 }: { count?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(generateParticles(count));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 0.15 }}
          animate={{
            y: [0, -40, 0, 40, 0],
            x: [0, 20, -20, 10, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 0.8, 1.1, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ShapeRenderer shape={p.shape} color={p.color} size={p.size} />
        </motion.div>
      ))}
    </div>
  );
}
