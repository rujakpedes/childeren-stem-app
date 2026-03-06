import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { lectures } from '../data/lectures';
import { getAgeGroup } from '../data/questions';
import { motion } from 'framer-motion';
import {
  ArrowLeft, BookOpen, Lightbulb, Beaker, AlertTriangle, Globe, ChevronDown, ChevronUp
} from 'lucide-react';
import { useState } from 'react';

export default function LecturePage() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const { state } = useGame();
  const age = state.profile?.age || 7;
  const ageGroup = getAgeGroup(age);

  const lectureData = lectures[subject];
  if (!lectureData) {
    navigate('/parent');
    return null;
  }

  const topics = lectureData.topics[ageGroup] || [];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-2xl">{lectureData.icon}</div>
        <div>
          <h1 className="text-xl font-black text-gray-800">{lectureData.name} Lectures</h1>
          <p className="text-xs text-gray-500">Age group: {ageGroup} years</p>
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
        <p className="text-sm text-blue-700">
          <strong>📖 How to use:</strong> Review each topic before or after your child practices. Use the activities to reinforce learning at home!
        </p>
      </div>

      {topics.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-4xl mb-3">📚</div>
          <p className="text-gray-500">No lecture guides available for this age group yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {topics.map((topic, i) => (
            <LectureCard key={i} topic={topic} index={i} color={lectureData.color} />
          ))}
        </div>
      )}
    </div>
  );
}

function LectureCard({ topic, index, color }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 text-left flex items-center gap-3"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ backgroundColor: color }}
        >
          {index + 1}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-800">{topic.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{topic.summary}</p>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
        )}
      </button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 pb-4 space-y-4"
        >
          {/* Key Points */}
          <div className="bg-green-50 rounded-xl p-3 border border-green-100">
            <h4 className="text-sm font-bold text-green-800 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" /> Key Points to Teach
            </h4>
            <ul className="space-y-1.5">
              {topic.keyPoints.map((point, i) => (
                <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Activities */}
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
            <h4 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-1.5">
              <Beaker className="w-4 h-4" /> Activities to Try at Home
            </h4>
            <ul className="space-y-1.5">
              {topic.activities.map((activity, i) => (
                <li key={i} className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="bg-blue-200 text-blue-800 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Misconceptions */}
          {topic.commonMisconceptions && (
            <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
              <h4 className="text-sm font-bold text-amber-800 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Common Misconceptions
              </h4>
              <ul className="space-y-1.5">
                {topic.commonMisconceptions.map((item, i) => (
                  <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5 flex-shrink-0">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Real-World Examples */}
          {topic.realWorldExamples && (
            <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
              <h4 className="text-sm font-bold text-purple-800 mb-2 flex items-center gap-1.5">
                <Globe className="w-4 h-4" /> Real-World Examples
              </h4>
              <ul className="space-y-1.5">
                {topic.realWorldExamples.map((example, i) => (
                  <li key={i} className="text-sm text-purple-700 flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5 flex-shrink-0">🌍</span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
