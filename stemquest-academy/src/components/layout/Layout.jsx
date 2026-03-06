import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import { Home, Award, Users, Sparkles, Menu, X, Flame } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/badges', icon: Award, label: 'Badges' },
  { path: '/ai-mode', icon: Sparkles, label: 'AI Mode' },
  { path: '/parent', icon: Users, label: 'Parents' },
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, getLevelTitle } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-orange-50 via-blue-50 to-purple-50 flex flex-col">
      <header className="sticky top-0 z-50 glass-card border-b border-white/40 px-4 py-2">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg stem-gradient flex items-center justify-center">
              <span className="text-white font-black text-sm">S</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-gray-800 leading-tight">STEMQuest</p>
              <p className="text-[10px] text-gray-500 leading-tight">{getLevelTitle(state.level)}</p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            {state.streak > 0 && (
              <div className="flex items-center gap-1 bg-orange-100 px-2 py-1 rounded-full">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-bold text-orange-700">{state.streak}</span>
              </div>
            )}
            <div className="flex items-center gap-1 bg-purple-100 px-2 py-1 rounded-full">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-xs font-bold text-purple-700">{state.xp} XP</span>
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 touch-target"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-[52px] z-40 bg-black/30" onClick={() => setMenuOpen(false)}>
          <div className="bg-white rounded-b-2xl shadow-xl p-4 mx-4 mt-2 animate-slide-up" onClick={e => e.stopPropagation()}>
            {navItems.map(item => (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setMenuOpen(false); }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl mb-1 transition-colors ${
                  location.pathname === item.path ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-semibold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="flex-1 pb-20 md:pb-6">
        <div className="max-w-lg mx-auto px-4 py-4">
          {children}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/40 md:hidden">
        <div className="max-w-lg mx-auto flex justify-around py-2">
          {navItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all touch-target ${
                  active ? 'text-blue-600 scale-105' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <item.icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-semibold">{item.label}</span>
                {active && <div className="w-1 h-1 rounded-full bg-blue-600 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
