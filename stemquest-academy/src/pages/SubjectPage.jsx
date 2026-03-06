import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Star, Trophy, BookOpen } from 'lucide-react';
import { getQuestionsForSubject, getQuestionsByTopic } from '../data/questions';

const subjectConfig = {
  science: { name: 'Science', emoji: '🔬', gradient: 'from-green-400 to-emerald-600', bg: 'bg-green-50', ring: 'ring-green-200' },
  technology: { name: 'Technology', emoji: '💻', gradient: 'from-blue-400 to-blue-600', bg: 'bg-blue-50', ring: 'ring-blue-200' },
  engineering: { name: 'Engineering', emoji: '🔧', gradient: 'from-orange-400 to-orange-600', bg: 'bg-orange-50', ring: 'ring-orange-200' },
  mathematics: { name: 'Mathematics', emoji: '🔢', gradient: 'from-purple-400 to-purple-600', bg: 'bg-purple-50', ring: 'ring-purple-200' },
};

export default function SubjectPage() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const { state } = useGame();
  const config = subjectConfig[subject];
  const age = state.profile?.age || 7;

  if (!config) {
    navigate('/');
    return null;
  }

  const questions = getQuestionsForSubject(subject, age);
  const topics = getQuestionsByTopic(subject, age);
  const stats = state.subjectStats[subject];
  const accuracy = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/')} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-2xl">{config.emoji}</div>
        <div>
          <h1 className="text-xl font-black text-gray-800">{config.name}</h1>
          <p className="text-xs text-gray-500">Age {age} • {questions.length} questions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className={`${config.bg} rounded-xl p-3 text-center`}>
          <Star className="w-5 h-5 text-yellow-500 mx-auto mb-1 fill-yellow-500" />
          <p className="text-lg font-black text-gray-800">{stats.correct}</p>
          <p className="text-[10px] text-gray-500">Correct</p>
        </div>
        <div className={`${config.bg} rounded-xl p-3 text-center`}>
          <Trophy className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-lg font-black text-gray-800">{stats.attempted}</p>
          <p className="text-[10px] text-gray-500">Attempted</p>
        </div>
        <div className={`${config.bg} rounded-xl p-3 text-center`}>
          <BookOpen className="w-5 h-5 text-blue-500 mx-auto mb-1" />
          <p className="text-lg font-black text-gray-800">{accuracy}%</p>
          <p className="text-[10px] text-gray-500">Accuracy</p>
        </div>
      </div>

      {/* Play Buttons */}
      <div className="space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(`/play/${subject}/normal`)}
          className={`w-full bg-gradient-to-r ${config.gradient} rounded-2xl p-4 text-white shadow-lg flex items-center gap-3`}
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Play className="w-6 h-6 fill-white" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold text-lg">Normal Mode</h3>
            <p className="text-xs text-white/80">Practice with our question database</p>
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(`/play/${subject}/ai`)}
          className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl p-4 text-white shadow-lg shadow-purple-200 flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold text-lg">AI Mode</h3>
            <p className="text-xs text-white/80">AI-generated questions adapted to you</p>
          </div>
        </motion.button>
      </div>

      {/* Topics */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Topics</h3>
        <div className="space-y-2">
          {Object.entries(topics).map(([topicName, topicQuestions], i) => {
            const completed = topicQuestions.filter(q => state.completedQuestions.includes(q.id)).length;
            const total = topicQuestions.length;
            const percent = Math.round((completed / total) * 100);

            return (
              <motion.div
                key={topicName}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl p-3 border border-gray-100 flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center text-lg`}>
                  {config.emoji}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800">{topicName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${config.gradient}`}
                        style={{ width: `${percent}%`, transition: 'width 0.5s' }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-500 font-medium">{completed}/{total}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
