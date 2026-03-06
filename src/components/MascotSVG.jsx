import { motion } from 'framer-motion';

export function RocketMascot({ size = 120, mood = 'happy', className = '' }) {
  const eyeShape = mood === 'happy' ? 'M0,-3 A3,3 0 1,1 0,3 A3,3 0 1,1 0,-3' : 'M-3,0 Q0,-4 3,0';
  const mouthPath = mood === 'happy' ? 'M-6,2 Q0,10 6,2' : mood === 'sad' ? 'M-6,6 Q0,0 6,6' : 'M-4,4 Q0,8 4,4';

  return (
    <motion.svg
      viewBox="0 0 100 140"
      width={size}
      height={size * 1.4}
      className={className}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Flame */}
      <motion.g
        animate={{ scaleY: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 0.3, repeat: Infinity }}
      >
        <ellipse cx="50" cy="130" rx="12" ry="10" fill="#F97316" />
        <ellipse cx="50" cy="128" rx="8" ry="8" fill="#FBBF24" />
        <ellipse cx="50" cy="126" rx="4" ry="5" fill="#FEF3C7" />
      </motion.g>

      {/* Body */}
      <path d="M30,110 L30,50 Q30,15 50,10 Q70,15 70,50 L70,110 Z" fill="url(#rocketGrad)" stroke="#5B21B6" strokeWidth="2" />

      {/* Window */}
      <circle cx="50" cy="55" r="18" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="50" cy="55" r="14" fill="#EFF6FF" />

      {/* Face */}
      <g transform="translate(50,55)">
        {/* Eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
        >
          <circle cx="-5" cy="-2" r="3" fill="#1E293B" />
          <circle cx="5" cy="-2" r="3" fill="#1E293B" />
          <circle cx="-4" cy="-3" r="1" fill="white" />
          <circle cx="6" cy="-3" r="1" fill="white" />
        </motion.g>
        {/* Mouth */}
        <path d={mouthPath} fill="none" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Fins */}
      <path d="M30,90 L15,115 L30,110 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="1" />
      <path d="M70,90 L85,115 L70,110 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="1" />

      {/* Top */}
      <circle cx="50" cy="12" r="4" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1" />

      {/* Stripes */}
      <rect x="30" y="85" width="40" height="4" rx="2" fill="#EC4899" opacity="0.8" />
      <rect x="30" y="93" width="40" height="4" rx="2" fill="#FBBF24" opacity="0.8" />

      <defs>
        <linearGradient id="rocketGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6C3FC5" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

export function StarBurst({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 60 60" className={`w-8 h-8 ${className}`}
      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
      transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }}
    >
      <polygon points="30,2 36,22 56,22 40,34 46,54 30,42 14,54 20,34 4,22 24,22" fill="#FBBF24" />
      <polygon points="30,10 34,24 48,24 37,32 41,46 30,38 19,46 23,32 12,24 26,24" fill="#FEF3C7" />
    </motion.svg>
  );
}

export function SubjectIcon({ subject, size = 60 }) {
  const configs = {
    science: { bg: '#ECFDF5', border: '#10B981', icon: '🔬' },
    technology: { bg: '#EFF6FF', border: '#3B82F6', icon: '💻' },
    engineering: { bg: '#FFF7ED', border: '#F97316', icon: '⚙️' },
    math: { bg: '#FDF2F8', border: '#EC4899', icon: '🔢' },
  };
  const cfg = configs[subject] || configs.science;

  return (
    <motion.div
      className="rounded-2xl flex items-center justify-center"
      style={{ width: size, height: size, backgroundColor: cfg.bg, border: `3px solid ${cfg.border}` }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
    >
      <span style={{ fontSize: size * 0.5 }}>{cfg.icon}</span>
    </motion.div>
  );
}

export function FloatingParticles() {
  const particles = ['⭐', '✨', '💫', '🌟', '⚡', '🔬', '🧬', '⚙️', '🔢', '🚀'];
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute text-lg opacity-20"
          style={{ left: `${(i * 10) + 2}%`, top: `${(i * 7) + 5}%` }}
          animate={{ y: [0, -30, 0], x: [0, 10, 0], rotate: [0, 360] }}
          transition={{ duration: 5 + i * 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        >
          {p}
        </motion.span>
      ))}
    </div>
  );
}

export function Confetti() {
  const colors = ['#6C3FC5', '#F59E0B', '#10B981', '#EC4899', '#3B82F6', '#F97316', '#EF4444'];
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            width: 8 + Math.random() * 8,
            height: 8 + Math.random() * 8,
            backgroundColor: colors[i % colors.length],
          }}
          initial={{ top: '-10%', rotate: 0, opacity: 1 }}
          animate={{ top: '110%', rotate: 720 * (Math.random() > 0.5 ? 1 : -1), opacity: 0 }}
          transition={{ duration: 2 + Math.random() * 2, delay: Math.random() * 0.5, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export function ProgressRing({ progress, size = 80, strokeWidth = 8, color = '#6C3FC5', children }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round" strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
