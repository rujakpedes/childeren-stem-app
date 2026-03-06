import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';

const navItems = [
  { path: '/home', label: 'Home', icon: '🏠' },
  { path: '/learn', label: 'Learn', icon: '📚' },
  { path: '/daily', label: 'Daily', icon: '⭐' },
  { path: '/badges', label: 'Badges', icon: '🏆' },
  { path: '/parent', label: 'Parent', icon: '👨‍👩‍👧' },
];

export default function Navigation() {
  const location = useLocation();
  const { state } = useGame();

  if (!state.childAge || location.pathname === '/') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-purple-100 safe-area-bottom">
      <div className="max-w-lg mx-auto flex justify-around items-center py-1 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink key={item.path} to={item.path} className="relative flex flex-col items-center py-1.5 px-3 min-w-0">
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <motion.span
                className="text-xl"
                animate={isActive ? { scale: 1.2, y: -2 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {item.icon}
              </motion.span>
              <span className={`text-[10px] font-semibold mt-0.5 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
                {item.label}
              </span>
              {item.path === '/daily' && state.todayCompleted < state.dailyGoal && (
                <span className="absolute -top-0.5 right-1 w-2 h-2 bg-accent-red rounded-full" />
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
