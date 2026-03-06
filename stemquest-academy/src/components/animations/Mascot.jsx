import { motion } from 'framer-motion';

export default function Mascot({ size = 'medium', mood = 'happy' }) {
  const sizeMap = {
    small: 'w-20 h-20',
    medium: 'w-28 h-28',
    large: 'w-36 h-36',
  };

  const eyeVariant = mood === 'happy' ? {} : mood === 'excited' ? { scale: 1.2 } : {};

  return (
    <motion.div
      className={`${sizeMap[size]} mx-auto relative`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-lg">
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <linearGradient id="cheekGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>

        {/* Body */}
        <ellipse cx="60" cy="68" rx="38" ry="40" fill="url(#bodyGrad)" />

        {/* Belly */}
        <ellipse cx="60" cy="78" rx="24" ry="22" fill="#e0e7ff" opacity="0.6" />

        {/* Left ear */}
        <ellipse cx="32" cy="32" rx="12" ry="16" fill="url(#bodyGrad)" transform="rotate(-15 32 32)" />
        <ellipse cx="32" cy="32" rx="7" ry="10" fill="#c4b5fd" transform="rotate(-15 32 32)" />

        {/* Right ear */}
        <ellipse cx="88" cy="32" rx="12" ry="16" fill="url(#bodyGrad)" transform="rotate(15 88 32)" />
        <ellipse cx="88" cy="32" rx="7" ry="10" fill="#c4b5fd" transform="rotate(15 88 32)" />

        {/* Eyes */}
        <motion.g {...eyeVariant}>
          <circle cx="45" cy="58" r="8" fill="white" />
          <circle cx="75" cy="58" r="8" fill="white" />
          <circle cx="47" cy="57" r="5" fill="#1e293b" />
          <circle cx="77" cy="57" r="5" fill="#1e293b" />
          <circle cx="49" cy="55" r="2" fill="white" />
          <circle cx="79" cy="55" r="2" fill="white" />
        </motion.g>

        {/* Nose */}
        <ellipse cx="60" cy="66" rx="4" ry="3" fill="#f472b6" />

        {/* Mouth */}
        {mood === 'happy' ? (
          <path d="M 50 74 Q 60 82 70 74" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        ) : mood === 'excited' ? (
          <ellipse cx="60" cy="76" rx="6" ry="5" fill="#1e293b" />
        ) : (
          <path d="M 52 76 Q 60 72 68 76" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
        )}

        {/* Blush */}
        <circle cx="36" cy="72" r="6" fill="#fca5a5" opacity="0.5" />
        <circle cx="84" cy="72" r="6" fill="#fca5a5" opacity="0.5" />

        {/* Star accessory */}
        <motion.g
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <polygon
            points="60,6 63,16 73,16 65,22 68,32 60,26 52,32 55,22 47,16 57,16"
            fill="#fbbf24"
            stroke="#f59e0b"
            strokeWidth="1"
          />
        </motion.g>

        {/* Feet */}
        <ellipse cx="45" cy="106" rx="10" ry="5" fill="url(#bodyGrad)" />
        <ellipse cx="75" cy="106" rx="10" ry="5" fill="url(#bodyGrad)" />
      </svg>

      {/* Sparkle particles */}
      {['top-0 right-0', 'top-2 left-1', 'bottom-4 right-2'].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos}`}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 180] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5 }}
        >
          <span className="text-yellow-400 text-xs">✦</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
