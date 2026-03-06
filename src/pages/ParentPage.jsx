import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { getAllLessonsForAge, subjectInfo, badges } from '../data/stemDatabase';

export default function ParentPage() {
  const { state, dispatch } = useGame();
  const [isUnlocked, setIsUnlocked] = useState(!state.parentPin);
  const [pinInput, setPinInput] = useState('');
  const [activeTab, setActiveTab] = useState('guide');
  const [showSetPin, setShowSetPin] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [aiKeyInput, setAiKeyInput] = useState(state.aiApiKey || '');
  const [dailyGoalInput, setDailyGoalInput] = useState(state.dailyGoal);

  const lessons = getAllLessonsForAge(state.childAge);

  const handleUnlock = () => {
    if (pinInput === state.parentPin) {
      setIsUnlocked(true);
      setPinInput('');
    }
  };

  const handleSetPin = () => {
    if (newPin.length >= 4) {
      dispatch({ type: 'SET_PARENT_PIN', pin: newPin });
      setNewPin('');
      setShowSetPin(false);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-sm w-full">
          <span className="text-6xl">🔒</span>
          <h2 className="text-xl font-bold text-gray-800 mt-4">Parent Section</h2>
          <p className="text-sm text-gray-400 mt-1">Enter your PIN to access</p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter PIN"
            maxLength={6}
            className="mt-6 w-full px-6 py-4 text-center text-2xl font-bold rounded-2xl border-2 border-purple-200 focus:border-primary focus:outline-none tracking-[0.5em]"
            onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
          />
          <motion.button
            onClick={handleUnlock}
            className="mt-4 w-full py-3 bg-primary text-white rounded-2xl font-bold"
            whileTap={{ scale: 0.95 }}
          >
            Unlock
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const recentQuizzes = [...state.quizHistory].reverse().slice(0, 10);
  const avgScore = state.quizHistory.length > 0
    ? Math.round(state.quizHistory.reduce((sum, q) => sum + (q.score / q.totalQuestions) * 100, 0) / state.quizHistory.length)
    : 0;

  const tabs = [
    { id: 'guide', label: '📖 Lecture Guide', icon: '📖' },
    { id: 'progress', label: '📊 Progress', icon: '📊' },
    { id: 'settings', label: '⚙️ Settings', icon: '⚙️' },
  ];

  return (
    <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 pb-24 pt-16">
      <div className="max-w-lg mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <h1 className="text-2xl font-bold text-gray-800">👨‍👩‍👧 Parent Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">Guides, progress tracking, and settings</p>
        </motion.div>

        {/* Tabs */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.id ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* LECTURE GUIDE TAB */}
          {activeTab === 'guide' && (
            <motion.div
              key="guide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4"
            >
              <div className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
                <h3 className="font-bold text-gray-800 text-sm">💡 How to Use This Section</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Each lesson includes a parent guide with tips on how to explain the topic to your child,
                  hands-on activities to try at home, and discussion points. Even if you're not familiar
                  with the material, these guides will help you teach effectively!
                </p>
              </div>

              <div className="space-y-3">
                {Object.entries(subjectInfo).map(([key, info]) => (
                  <div key={key}>
                    <h3 className="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2">
                      {info.icon} {info.name}
                    </h3>
                    {lessons.filter(l => l.subject === key).map((lesson) => (
                      <motion.div
                        key={lesson.id}
                        className="bg-white rounded-2xl mb-2 shadow-sm border border-purple-50 overflow-hidden"
                      >
                        <button
                          onClick={() => setExpandedLesson(expandedLesson === lesson.id ? null : lesson.id)}
                          className="w-full p-4 flex items-center gap-3 text-left"
                        >
                          <span className="text-2xl">{lesson.icon}</span>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800 text-sm">{lesson.title}</h4>
                            <p className="text-xs text-gray-400">Tap to see parent guide</p>
                          </div>
                          <span className={`text-gray-400 transition-transform ${expandedLesson === lesson.id ? 'rotate-180' : ''}`}>▼</span>
                        </button>

                        <AnimatePresence>
                          {expandedLesson === lesson.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 pb-4 space-y-3">
                                <div className="bg-green-50 rounded-xl p-3">
                                  <h5 className="font-bold text-gray-800 text-xs">📖 What Your Child Will Learn</h5>
                                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{lesson.lesson}</p>
                                </div>
                                <div className="bg-purple-50 rounded-xl p-3">
                                  <h5 className="font-bold text-gray-800 text-xs">👨‍🏫 How to Teach This</h5>
                                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{lesson.parentGuide}</p>
                                </div>
                                <div className="bg-yellow-50 rounded-xl p-3">
                                  <h5 className="font-bold text-gray-800 text-xs">🌟 Fun Fact to Share</h5>
                                  <p className="text-xs text-gray-600 mt-1">{lesson.funFact}</p>
                                </div>
                                <div className="bg-orange-50 rounded-xl p-3">
                                  <h5 className="font-bold text-gray-800 text-xs">❓ Quiz Questions Preview</h5>
                                  <ul className="mt-1 space-y-1">
                                    {lesson.questions.map((q, qi) => (
                                      <li key={qi} className="text-xs text-gray-600">
                                        {qi + 1}. {q.q} → <span className="font-semibold text-green-600">{q.options[q.answer]}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PROGRESS TAB */}
          {activeTab === 'progress' && (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 space-y-4"
            >
              {/* Overview */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-3">📊 Overview for {state.childName || 'Your Child'}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-purple-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-primary">{state.totalCompleted}</p>
                    <p className="text-xs text-gray-500">Total Lessons</p>
                  </div>
                  <div className="bg-yellow-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-secondary">{state.totalXP}</p>
                    <p className="text-xs text-gray-500">Total XP</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-accent-green">{avgScore}%</p>
                    <p className="text-xs text-gray-500">Avg Score</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-accent-orange">{state.streak}</p>
                    <p className="text-xs text-gray-500">Day Streak</p>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-3">🏆 Earned Badges ({state.earnedBadges.length}/{badges.length})</h3>
                {state.earnedBadges.length > 0 ? (
                  <div className="flex gap-2 flex-wrap">
                    {state.earnedBadges.map((id) => {
                      const badge = badges.find(b => b.id === id);
                      return badge ? (
                        <span key={id} className="bg-yellow-50 px-2 py-1 rounded-lg text-sm" title={badge.name}>
                          {badge.icon} {badge.name}
                        </span>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">No badges earned yet. Keep learning!</p>
                )}
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-3">📝 Recent Quizzes</h3>
                {recentQuizzes.length > 0 ? (
                  <div className="space-y-2">
                    {recentQuizzes.map((quiz, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">{quiz.lessonId}</p>
                          <p className="text-xs text-gray-400">{quiz.date} • {subjectInfo[quiz.subject]?.name}</p>
                        </div>
                        <span className={`text-sm font-bold ${quiz.score === quiz.totalQuestions ? 'text-accent-green' : 'text-primary'}`}>
                          {quiz.score}/{quiz.totalQuestions}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">No quizzes completed yet.</p>
                )}
              </div>

              {/* Strengths & Weaknesses */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-3">💪 Subject Strengths</h3>
                {Object.entries(subjectInfo).map(([key, info]) => {
                  const subjectQuizzes = state.quizHistory.filter(q => q.subject === key);
                  const subjectAvg = subjectQuizzes.length > 0
                    ? Math.round(subjectQuizzes.reduce((s, q) => s + (q.score / q.totalQuestions) * 100, 0) / subjectQuizzes.length)
                    : 0;
                  return (
                    <div key={key} className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{info.icon}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-semibold text-gray-700">{info.name}</span>
                          <span className="text-gray-400">{subjectQuizzes.length} quizzes • {subjectAvg}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${subjectAvg}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 space-y-4"
            >
              {/* Daily Goal */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-2">🎯 Daily Goal</h3>
                <p className="text-xs text-gray-400 mb-3">How many lessons per day?</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 5, 7].map((goal) => (
                    <button
                      key={goal}
                      onClick={() => {
                        setDailyGoalInput(goal);
                        dispatch({ type: 'SET_DAILY_GOAL', goal });
                      }}
                      className={`flex-1 py-2 rounded-xl text-sm font-bold ${
                        dailyGoalInput === goal ? 'bg-primary text-white' : 'bg-gray-50 text-gray-600'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Mode Settings */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-2">🤖 AI Mode Configuration</h3>
                <p className="text-xs text-gray-400 mb-3">Connect an AI API for dynamic content generation</p>
                <input
                  type="password"
                  value={aiKeyInput}
                  onChange={(e) => setAiKeyInput(e.target.value)}
                  placeholder="Enter API key (e.g., OpenAI, Anthropic)"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm"
                />
                <button
                  onClick={() => dispatch({ type: 'SET_AI_KEY', key: aiKeyInput })}
                  className="mt-2 w-full py-2 bg-accent-blue text-white rounded-xl text-sm font-semibold"
                >
                  Save API Key
                </button>
              </div>

              {/* Parent PIN */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-50">
                <h3 className="font-bold text-gray-800 mb-2">🔒 Parent PIN</h3>
                <p className="text-xs text-gray-400 mb-3">{state.parentPin ? 'PIN is set. Change it below.' : 'Set a PIN to protect this section.'}</p>
                {showSetPin ? (
                  <div>
                    <input
                      type="password"
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      placeholder="Enter 4-6 digit PIN"
                      maxLength={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm text-center tracking-[0.5em]"
                    />
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => setShowSetPin(false)} className="flex-1 py-2 bg-gray-100 rounded-xl text-sm font-semibold text-gray-600">Cancel</button>
                      <button onClick={handleSetPin} className="flex-1 py-2 bg-primary text-white rounded-xl text-sm font-semibold">Save</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setShowSetPin(true)} className="w-full py-2 bg-gray-50 rounded-xl text-sm font-semibold text-gray-600">
                    {state.parentPin ? 'Change PIN' : 'Set PIN'}
                  </button>
                )}
              </div>

              {/* Reset Progress */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-red-50">
                <h3 className="font-bold text-red-600 mb-2">⚠️ Reset Progress</h3>
                <p className="text-xs text-gray-400 mb-3">This will reset all learning progress. This cannot be undone.</p>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                      dispatch({ type: 'RESET_PROGRESS' });
                    }
                  }}
                  className="w-full py-2 bg-red-50 text-red-600 rounded-xl text-sm font-semibold border border-red-200"
                >
                  Reset All Progress
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
