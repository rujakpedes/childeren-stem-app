import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Lock, BookOpen, BarChart3, Trophy, Flame,
  Target, TrendingUp, Clock, Atom, Brain, Wrench, Calculator,
  Settings, RotateCcw, Shield
} from 'lucide-react';
import ProgressRing from '../components/common/ProgressRing';
import { getAgeGroup } from '../data/questions';

const PIN_STORAGE = 'stemquest_parent_pin';

const subjects = [
  { key: 'science', name: 'Science', icon: Atom, emoji: '🔬', color: 'text-green-600', bg: 'bg-green-50', gradient: 'from-green-400 to-emerald-600' },
  { key: 'technology', name: 'Technology', icon: Brain, emoji: '💻', color: 'text-blue-600', bg: 'bg-blue-50', gradient: 'from-blue-400 to-blue-600' },
  { key: 'engineering', name: 'Engineering', icon: Wrench, emoji: '🔧', color: 'text-orange-600', bg: 'bg-orange-50', gradient: 'from-orange-400 to-orange-600' },
  { key: 'mathematics', name: 'Mathematics', icon: Calculator, emoji: '🔢', color: 'text-purple-600', bg: 'bg-purple-50', gradient: 'from-purple-400 to-purple-600' },
];

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { state, dispatch } = useGame();
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showSetPin, setShowSetPin] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const storedPin = state.parentPin || localStorage.getItem(PIN_STORAGE);

  const handlePinSubmit = () => {
    if (!storedPin) {
      setIsAuthenticated(true);
      return;
    }
    if (pinInput === storedPin) {
      setIsAuthenticated(true);
      setPinInput('');
    } else {
      setPinInput('');
    }
  };

  const handleSetPin = () => {
    if (newPin.length === 4) {
      dispatch({ type: 'SET_PARENT_PIN', payload: newPin });
      localStorage.setItem(PIN_STORAGE, newPin);
      setShowSetPin(false);
      setNewPin('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-black text-gray-800">Parent Dashboard</h1>
        </div>

        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-gray-400" />
          </div>

          {storedPin ? (
            <>
              <h2 className="text-lg font-bold text-gray-800 mb-1">Enter Parent PIN</h2>
              <p className="text-sm text-gray-500 mb-4">This section is for parents and guardians.</p>
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                placeholder="4-digit PIN"
                className="w-32 mx-auto px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 bg-white"
                onKeyDown={(e) => e.key === 'Enter' && handlePinSubmit()}
                autoFocus
              />
              <button
                onClick={handlePinSubmit}
                disabled={pinInput.length < 4}
                className="block mx-auto mt-4 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold shadow-lg disabled:opacity-40 transition-all"
              >
                Unlock
              </button>
            </>
          ) : (
            <>
              <h2 className="text-lg font-bold text-gray-800 mb-1">Parent Section</h2>
              <p className="text-sm text-gray-500 mb-4">
                View your child's progress and access teaching guides.
                <br />You can set a PIN later to protect this section.
              </p>
              <button
                onClick={() => setIsAuthenticated(true)}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold shadow-lg"
              >
                Enter Parent Dashboard
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  const { profile, totalCorrect, totalAttempted, streak, longestStreak, xp, level, subjectStats, badges, sessionHistory } = state;
  const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const ageGroup = getAgeGroup(profile.age);

  const weakestSubject = Object.entries(subjectStats).reduce((worst, [key, val]) => {
    if (val.attempted === 0) return worst;
    const acc = val.correct / val.attempted;
    if (!worst || acc < worst.acc) return { key, acc };
    return worst;
  }, null);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-800">Parent Dashboard</h1>
            <p className="text-xs text-gray-500">{profile.name}, Age {profile.age} ({ageGroup})</p>
          </div>
        </div>
        <button
          onClick={() => setShowSetPin(true)}
          className="p-2 rounded-xl hover:bg-gray-100 touch-target"
        >
          <Settings className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {/* PIN Setup Modal */}
      {showSetPin && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowSetPin(false)}>
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              {storedPin ? 'Change PIN' : 'Set Parent PIN'}
            </h3>
            <p className="text-sm text-gray-500 mb-4">Set a 4-digit PIN to protect the parent section.</p>
            <input
              type="password"
              maxLength={4}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
              placeholder="4-digit PIN"
              className="w-full px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none mb-3"
              autoFocus
            />
            <div className="flex gap-2">
              <button onClick={() => setShowSetPin(false)} className="flex-1 py-2 bg-gray-100 rounded-xl font-bold text-gray-600 text-sm">Cancel</button>
              <button onClick={handleSetPin} disabled={newPin.length < 4} className="flex-1 py-2 bg-blue-500 text-white rounded-xl font-bold text-sm disabled:opacity-40">Save PIN</button>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        {[
          { key: 'overview', label: 'Overview', icon: BarChart3 },
          { key: 'lectures', label: 'Lectures', icon: BookOpen },
          { key: 'settings', label: 'Settings', icon: Settings },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === tab.key ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-xs font-semibold text-gray-500">Total Correct</span>
              </div>
              <p className="text-2xl font-black text-gray-800">{totalCorrect}</p>
              <p className="text-xs text-gray-400">of {totalAttempted} attempted</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-semibold text-gray-500">Accuracy</span>
              </div>
              <p className="text-2xl font-black text-gray-800">{overallAccuracy}%</p>
              <p className="text-xs text-gray-400">overall performance</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-semibold text-gray-500">Current Streak</span>
              </div>
              <p className="text-2xl font-black text-gray-800">{streak} day{streak !== 1 ? 's' : ''}</p>
              <p className="text-xs text-gray-400">best: {longestStreak}</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-semibold text-gray-500">Level</span>
              </div>
              <p className="text-2xl font-black text-gray-800">{level}</p>
              <p className="text-xs text-gray-400">{xp} XP total</p>
            </div>
          </div>

          {/* Subject Breakdown */}
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Subject Performance</h3>
            <div className="space-y-3">
              {subjects.map(s => {
                const stats = subjectStats[s.key];
                const acc = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;
                return (
                  <div key={s.key} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center text-sm`}>
                      {s.emoji}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-gray-700">{s.name}</span>
                        <span className="text-xs text-gray-500">{stats.correct}/{stats.attempted} ({acc}%)</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${s.gradient}`}
                          style={{ width: `${acc}%`, transition: 'width 0.5s' }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <h3 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Recommendations
            </h3>
            <ul className="space-y-2">
              {totalAttempted === 0 && (
                <li className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Your child hasn't started yet. Encourage them to try the Daily Challenge!</span>
                </li>
              )}
              {weakestSubject && weakestSubject.acc < 0.6 && (
                <li className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>
                    {subjects.find(s => s.key === weakestSubject.key)?.name} needs more practice
                    ({Math.round(weakestSubject.acc * 100)}% accuracy). Check the lecture guides for teaching tips.
                  </span>
                </li>
              )}
              {streak === 0 && totalAttempted > 0 && (
                <li className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>The streak has been broken! Encourage daily practice to build consistency.</span>
                </li>
              )}
              {streak >= 7 && (
                <li className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Amazing {streak}-day streak! Your child is building great study habits!</span>
                </li>
              )}
              {overallAccuracy >= 80 && totalAttempted >= 20 && (
                <li className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Excellent {overallAccuracy}% accuracy! Consider trying AI mode for more challenging questions.</span>
                </li>
              )}
              <li className="text-sm text-blue-700 flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>Daily goal: Complete 5 questions per subject (20 total) for a well-rounded education.</span>
              </li>
            </ul>
          </div>

          {/* Session History */}
          {sessionHistory.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Recent Activity
              </h3>
              <div className="space-y-2">
                {sessionHistory.slice(-7).reverse().map((session, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-1 border-b border-gray-50 last:border-0">
                    <span className="text-gray-600">{new Date(session.date).toLocaleDateString()}</span>
                    <div className="flex gap-3 text-xs">
                      {subjects.map(s => (
                        <span key={s.key} className={`${s.color} font-semibold`}>
                          {s.emoji} {session.dailyProgress[s.key]}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Lectures Tab */}
      {activeTab === 'lectures' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="bg-amber-50 rounded-xl p-3 border border-amber-200">
            <p className="text-sm text-amber-700">
              <strong>For Parents:</strong> These lecture guides help you explain STEM concepts to your child, even if you're not familiar with the material. Each guide includes key points, activities, and common misconceptions.
            </p>
          </div>

          {subjects.map((s, i) => (
            <motion.button
              key={s.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(`/parent/lecture/${s.key}`)}
              className="w-full bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-left flex items-center gap-3 hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{s.name} Lectures</h3>
                <p className="text-xs text-gray-500">Teaching guides for age {profile.age} ({ageGroup})</p>
              </div>
              <BookOpen className="w-5 h-5 text-gray-400" />
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-gray-700">Account</h3>
            <div className="flex items-center justify-between py-2 border-b border-gray-50">
              <span className="text-sm text-gray-600">Child's Name</span>
              <span className="text-sm font-bold text-gray-800">{profile.name}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-50">
              <span className="text-sm text-gray-600">Age</span>
              <span className="text-sm font-bold text-gray-800">{profile.age} years old</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-50">
              <span className="text-sm text-gray-600">Avatar</span>
              <span className="text-xl">{profile.avatar}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">PIN Protection</span>
              <button onClick={() => setShowSetPin(true)} className="text-sm font-bold text-blue-600">
                {storedPin ? 'Change PIN' : 'Set PIN'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-gray-700">Data Management</h3>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                  dispatch({ type: 'RESET_GAME' });
                  navigate('/');
                }
              }}
              className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset All Progress
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
