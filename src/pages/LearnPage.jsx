import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getAllLessonsForAge, getLessonsBySubject, subjectInfo } from '../data/stemDatabase';

export default function LearnPage() {
  const { state } = useGame();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedSubject, setSelectedSubject] = useState(location.state?.subject || null);
  const [viewingLesson, setViewingLesson] = useState(null);

  const lessons = selectedSubject
    ? getLessonsBySubject(state.childAge, selectedSubject)
    : getAllLessonsForAge(state.childAge);

  return (
    <div className="min-h-dvh bg-gradient-to-br from-purple-50 via-white to-blue-50 pb-24 pt-16">
      <div className="max-w-lg mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-gray-800 mt-4">📚 Learning Hub</h1>
          <p className="text-sm text-gray-400 mt-1">Choose a topic and start learning!</p>
        </motion.div>

        {/* Subject Filter */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
          <motion.button
            onClick={() => setSelectedSubject(null)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              !selectedSubject ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'
            }`}
            whileTap={{ scale: 0.95 }}
          >
            All
          </motion.button>
          {Object.entries(subjectInfo).map(([key, info]) => (
            <motion.button
              key={key}
              onClick={() => setSelectedSubject(key === selectedSubject ? null : key)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                selectedSubject === key ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {info.icon} {info.name}
            </motion.button>
          ))}
        </div>

        {/* Lesson Cards */}
        <div className="mt-4 space-y-3">
          {lessons.map((lesson, i) => {
            const info = subjectInfo[lesson.subject];
            const isCompleted = state.completedLessons.includes(lesson.id);

            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-purple-50 card-hover"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-${info.bgColor}`}>
                    {lesson.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-800 text-sm">{lesson.title}</h3>
                      {isCompleted && <span className="text-xs">✅</span>}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{info.icon} {info.name} • {lesson.questions.length} questions</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{lesson.lesson.slice(0, 80)}...</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-3">
                  <motion.button
                    onClick={() => setViewingLesson(lesson)}
                    className="flex-1 py-2.5 bg-gray-50 rounded-xl text-xs font-semibold text-gray-600"
                    whileTap={{ scale: 0.97 }}
                  >
                    📖 Read Lesson
                  </motion.button>
                  <motion.button
                    onClick={() => navigate('/quiz', { state: { lesson } })}
                    className="flex-1 py-2.5 bg-primary text-white rounded-xl text-xs font-semibold"
                    whileTap={{ scale: 0.97 }}
                  >
                    🎯 Take Quiz
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {lessons.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <span className="text-4xl">🔍</span>
            <p className="mt-2 font-semibold">No lessons found</p>
            <p className="text-sm">Try a different subject!</p>
          </div>
        )}
      </div>

      {/* Lesson Modal */}
      <AnimatePresence>
        {viewingLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center"
            onClick={() => setViewingLesson(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[85vh] overflow-y-auto p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{viewingLesson.icon}</span>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{viewingLesson.title}</h2>
                    <p className="text-xs text-gray-400">{subjectInfo[viewingLesson.subject]?.name}</p>
                  </div>
                </div>
                <button onClick={() => setViewingLesson(null)} className="text-2xl text-gray-300 hover:text-gray-600">✕</button>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 mb-4">
                <h3 className="font-bold text-gray-800 mb-2">📖 Lesson</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{viewingLesson.lesson}</p>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-4 mb-4">
                <h3 className="font-bold text-gray-800 mb-2">🌟 Fun Fact</h3>
                <p className="text-sm text-gray-700">{viewingLesson.funFact}</p>
              </div>

              <motion.button
                onClick={() => {
                  setViewingLesson(null);
                  navigate('/quiz', { state: { lesson: viewingLesson } });
                }}
                className="w-full py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg"
                whileTap={{ scale: 0.97 }}
              >
                🎯 Take the Quiz!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
