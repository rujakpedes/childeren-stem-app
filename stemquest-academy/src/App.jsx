import { Routes, Route, Navigate } from 'react-router-dom';
import { useGame } from './context/GameContext';
import Layout from './components/layout/Layout';
import WelcomePage from './pages/WelcomePage';
import DashboardPage from './pages/DashboardPage';
import SubjectPage from './pages/SubjectPage';
import GamePage from './pages/GamePage';
import AIModePage from './pages/AIModePage';
import BadgesPage from './pages/BadgesPage';
import ParentDashboard from './pages/ParentDashboard';
import LecturePage from './pages/LecturePage';

function App() {
  const { state } = useGame();

  if (!state.profile) {
    return <WelcomePage />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/subject/:subject" element={<SubjectPage />} />
        <Route path="/play/:subject/:mode" element={<GamePage />} />
        <Route path="/ai-mode" element={<AIModePage />} />
        <Route path="/badges" element={<BadgesPage />} />
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/parent/lecture/:subject" element={<LecturePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
