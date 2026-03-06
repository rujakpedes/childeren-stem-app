import { Routes, Route, Navigate } from 'react-router-dom';
import { useGame } from './context/GameContext';
import Navigation from './components/Navigation';
import TopBar from './components/TopBar';
import WelcomePage from './pages/WelcomePage';
import HomePage from './pages/HomePage';
import LearnPage from './pages/LearnPage';
import QuizPage from './pages/QuizPage';
import DailyPage from './pages/DailyPage';
import BadgesPage from './pages/BadgesPage';
import ParentPage from './pages/ParentPage';
import AIModePage from './pages/AIModePage';

function ProtectedRoute({ children }) {
  const { state } = useGame();
  if (!state.childAge) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-dvh bg-gray-50">
      <TopBar />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/learn" element={<ProtectedRoute><LearnPage /></ProtectedRoute>} />
        <Route path="/quiz" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
        <Route path="/daily" element={<ProtectedRoute><DailyPage /></ProtectedRoute>} />
        <Route path="/badges" element={<ProtectedRoute><BadgesPage /></ProtectedRoute>} />
        <Route path="/parent" element={<ProtectedRoute><ParentPage /></ProtectedRoute>} />
        <Route path="/ai-mode" element={<ProtectedRoute><AIModePage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Navigation />
    </div>
  );
}
