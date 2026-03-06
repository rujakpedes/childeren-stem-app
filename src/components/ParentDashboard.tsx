'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/lib/gameContext';
import { STEMCategory } from '@/lib/types';
import { getCategoryInfo, getTopicsForAge, parentLectureMaterials } from '@/lib/stemDatabase';

type TabType = 'overview' | 'progress' | 'lectures' | 'settings';
const categories: STEMCategory[] = ['science', 'technology', 'engineering', 'mathematics'];

function ProgressTab() {
  const { state } = useGame();
  const { progress, profile } = state;
  if (!profile) return null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4 text-lg">Overall Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-extrabold text-blue-600">{progress.level}</div>
            <div className="text-xs text-blue-600/70">Current Level</div>
          </div>
          <div className="bg-yellow-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-extrabold text-yellow-600">{progress.totalStars}</div>
            <div className="text-xs text-yellow-600/70">Total Stars</div>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-extrabold text-green-600">{progress.longestStreak}</div>
            <div className="text-xs text-green-600/70">Best Streak</div>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-extrabold text-purple-600">{progress.completedQuestions.length}</div>
            <div className="text-xs text-purple-600/70">Questions Done</div>
          </div>
        </div>
      </div>

      {categories.map((cat) => {
        const info = getCategoryInfo(cat);
        const catProgress = progress.categoryProgress[cat];
        const accuracy = catProgress.questionsAnswered > 0
          ? Math.round((catProgress.correctAnswers / catProgress.questionsAnswered) * 100)
          : 0;

        return (
          <div key={cat} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{info.icon}</span>
              <h3 className="font-bold text-gray-800">{info.name}</h3>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              <div>
                <div className="font-bold text-gray-700">{catProgress.questionsAnswered}</div>
                <div className="text-xs text-gray-400">Attempted</div>
              </div>
              <div>
                <div className="font-bold text-green-600">{catProgress.correctAnswers}</div>
                <div className="text-xs text-gray-400">Correct</div>
              </div>
              <div>
                <div className="font-bold text-blue-600">{accuracy}%</div>
                <div className="text-xs text-gray-400">Accuracy</div>
              </div>
            </div>
            <div className="mt-3">
              <div className="text-xs text-gray-500 mb-1">Topics explored:</div>
              <div className="flex flex-wrap gap-1">
                {catProgress.topicsExplored.length > 0 ? (
                  catProgress.topicsExplored.map((t) => (
                    <span key={t} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-300">No topics yet</span>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Recent Activity */}
      {progress.dailyHistory.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-3">Recent Activity</h3>
          <div className="space-y-2">
            {progress.dailyHistory.slice(-10).reverse().map((entry, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <div className="text-sm font-medium text-gray-700">
                    {getCategoryInfo(entry.category).icon} {getCategoryInfo(entry.category).name}
                  </div>
                  <div className="text-xs text-gray-400">{entry.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-gray-700">{entry.score}/{entry.totalQuestions}</div>
                  <div className="text-xs text-gray-400">
                    {Math.round((entry.score / entry.totalQuestions) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LecturesTab() {
  const { state } = useGame();
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  if (!state.profile) return null;

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
        <h3 className="font-bold text-blue-800 flex items-center gap-2">
          📖 Parent Teaching Guide
        </h3>
        <p className="text-sm text-blue-700 mt-1">
          These materials help you explain STEM concepts to your child at an age-appropriate level.
          Each topic includes key points, hands-on activities, and recommended resources.
        </p>
      </div>

      {categories.map((cat) => {
        const info = getCategoryInfo(cat);
        const topics = getTopicsForAge(state.profile!.age, cat);

        return (
          <div key={cat} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <span className="text-xl">{info.icon}</span> {info.name}
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {topics.map((topic) => {
                const lecture = parentLectureMaterials[topic];
                const isExpanded = expandedTopic === topic;

                return (
                  <div key={topic}>
                    <button
                      onClick={() => setExpandedTopic(isExpanded ? null : topic)}
                      className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-700">{topic}</span>
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className="text-gray-400"
                      >
                        ▼
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {isExpanded && lecture && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-3">
                            <div className="bg-indigo-50 rounded-xl p-3">
                              <h4 className="font-bold text-indigo-800 text-sm mb-1">Overview</h4>
                              <p className="text-xs text-indigo-700">{lecture.overview}</p>
                            </div>

                            <div>
                              <h4 className="font-bold text-gray-700 text-sm mb-2">Key Points to Teach</h4>
                              <ul className="space-y-1">
                                {lecture.keyPoints.map((point, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-bold text-gray-700 text-sm mb-2">🧪 Activities to Try</h4>
                              <ul className="space-y-1">
                                {lecture.activities.map((act, i) => (
                                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                                    <span className="text-blue-500 shrink-0">{i + 1}.</span>
                                    {act}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-bold text-gray-700 text-sm mb-2">📚 Recommended Resources</h4>
                              <ul className="space-y-1">
                                {lecture.resources.map((res, i) => (
                                  <li key={i} className="text-xs text-blue-600">• {res}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {isExpanded && !lecture && (
                      <div className="px-4 pb-4">
                        <p className="text-xs text-gray-400 italic">
                          Detailed lecture materials for this topic are being prepared. In the meantime,
                          review the question explanations after your child completes challenges on this topic.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SettingsTab() {
  const { state, dispatch } = useGame();

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4">Child Profile</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="font-medium text-gray-800">{state.profile?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Age</span>
            <span className="font-medium text-gray-800">{state.profile?.age} years old</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Avatar</span>
            <span className="text-2xl">{state.profile?.avatar}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Member since</span>
            <span className="font-medium text-gray-800">
              {state.profile?.createdAt ? new Date(state.profile.createdAt).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-3">AI Mode Settings</h3>
        <p className="text-sm text-gray-500 mb-3">
          Configure the AI-powered question generation for unlimited practice.
        </p>
        <button
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'ai-settings' })}
          className="w-full py-2 bg-purple-100 text-purple-700 rounded-xl font-medium hover:bg-purple-200 transition-colors"
        >
          Configure AI Settings →
        </button>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-red-600 mb-3">Danger Zone</h3>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
              dispatch({ type: 'RESET_PROGRESS' });
            }
          }}
          className="w-full py-2 bg-red-100 text-red-600 rounded-xl font-medium hover:bg-red-200 transition-colors"
        >
          Reset All Progress
        </button>
      </div>
    </div>
  );
}

export default function ParentDashboard() {
  const { state, dispatch } = useGame();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'progress', label: 'Progress', icon: '📈' },
    { id: 'lectures', label: 'Lectures', icon: '📖' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <div className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800">Parent Dashboard</h1>
            <p className="text-sm text-gray-500">Monitoring {state.profile?.name}&apos;s learning</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch({ type: 'EXIT_PARENT_MODE' })}
            className="bg-white px-4 py-2 rounded-xl text-sm font-medium text-gray-600 shadow-sm hover:shadow-md transition-all"
          >
            Back to Game
          </motion.button>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-white rounded-2xl p-1 shadow-sm mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="block text-base">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{state.profile?.avatar}</span>
                    <div>
                      <h2 className="font-extrabold text-xl">{state.profile?.name}</h2>
                      <p className="text-white/70">Age {state.profile?.age} • Level {state.progress.level}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white/20 rounded-xl p-2 text-center">
                      <div className="font-extrabold text-xl">{state.progress.currentStreak}</div>
                      <div className="text-xs text-white/70">Day Streak</div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-2 text-center">
                      <div className="font-extrabold text-xl">{state.progress.totalStars}</div>
                      <div className="text-xs text-white/70">Stars</div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-2 text-center">
                      <div className="font-extrabold text-xl">{state.progress.achievements.length}</div>
                      <div className="text-xs text-white/70">Badges</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-3">Daily Learning Tips</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 shrink-0">💡</span>
                      <p>Encourage your child to complete at least one challenge per day to build consistency.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 shrink-0">💡</span>
                      <p>Discuss the fun facts and explanations together after each quiz to reinforce learning.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-purple-500 shrink-0">💡</span>
                      <p>Try all four STEM categories to develop well-rounded knowledge.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-orange-500 shrink-0">💡</span>
                      <p>Check the Lectures tab for hands-on activities you can do together at home.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'progress' && <ProgressTab />}
            {activeTab === 'lectures' && <LecturesTab />}
            {activeTab === 'settings' && <SettingsTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
