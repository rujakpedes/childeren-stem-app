'use client';

import { GameProvider, useGame } from '@/lib/gameContext';
import Onboarding from '@/components/Onboarding';
import Dashboard from '@/components/Dashboard';
import ModeSelect from '@/components/ModeSelect';
import QuizScreen from '@/components/QuizScreen';
import ResultScreen from '@/components/ResultScreen';
import AchievementsScreen from '@/components/AchievementsScreen';
import ParentLogin from '@/components/ParentLogin';
import ParentDashboard from '@/components/ParentDashboard';
import AISettings from '@/components/AISettings';
import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-400 to-yellow-400 flex flex-col items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="text-7xl mb-6"
      >
        🚀
      </motion.div>
      <motion.h1
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-3xl font-extrabold text-white"
      >
        STEM Quest
      </motion.h1>
      <p className="text-white/70 mt-2">Loading your adventure...</p>
    </div>
  );
}

function AppRouter() {
  const { screen } = useGame();

  switch (screen) {
    case 'loading':
      return <LoadingScreen />;
    case 'onboarding':
      return <Onboarding />;
    case 'dashboard':
      return <Dashboard />;
    case 'mode-select':
      return <ModeSelect />;
    case 'quiz':
      return <QuizScreen />;
    case 'result':
      return <ResultScreen />;
    case 'achievements':
      return <AchievementsScreen />;
    case 'parent-login':
      return <ParentLogin />;
    case 'parent-dashboard':
      return <ParentDashboard />;
    case 'ai-settings':
      return <AISettings />;
    default:
      return <LoadingScreen />;
  }
}

export default function Home() {
  return (
    <GameProvider>
      <AppRouter />
    </GameProvider>
  );
}
