import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Sparkles, Send, Atom, Brain, Wrench, Calculator,
  CheckCircle2, XCircle, Loader2, ChevronRight, AlertCircle, Key
} from 'lucide-react';
import Celebration from '../components/animations/Celebration';

const subjects = [
  { key: 'science', name: 'Science', icon: Atom, emoji: '🔬', color: 'from-green-400 to-emerald-600' },
  { key: 'technology', name: 'Technology', icon: Brain, emoji: '💻', color: 'from-blue-400 to-blue-600' },
  { key: 'engineering', name: 'Engineering', icon: Wrench, emoji: '🔧', color: 'from-orange-400 to-orange-600' },
  { key: 'mathematics', name: 'Mathematics', icon: Calculator, emoji: '🔢', color: 'from-purple-400 to-purple-600' },
];

const API_KEY_STORAGE = 'stemquest_openai_key';

function getAgeDescription(age) {
  if (age <= 6) return 'kindergarten to 1st grade (very simple language, very basic concepts)';
  if (age <= 8) return '2nd to 3rd grade (simple but more detailed explanations, can handle basic scientific terms)';
  return '4th to 5th grade (can understand more complex concepts, introduce proper terminology)';
}

export default function AIModePage() {
  const navigate = useNavigate();
  const { state, dispatch, getStreakMultiplier } = useGame();
  const age = state.profile?.age || 7;

  const [apiKey, setApiKey] = useState(() => localStorage.getItem(API_KEY_STORAGE) || '');
  const [showKeyInput, setShowKeyInput] = useState(!localStorage.getItem(API_KEY_STORAGE));
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [error, setError] = useState('');
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [customTopic, setCustomTopic] = useState('');

  const multiplier = getStreakMultiplier(state.streak);

  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem(API_KEY_STORAGE, apiKey.trim());
      setShowKeyInput(false);
    }
  };

  const generateQuestion = useCallback(async (subject, topic = '') => {
    const key = localStorage.getItem(API_KEY_STORAGE);
    if (!key) { setShowKeyInput(true); return; }

    setLoading(true);
    setError('');
    setSelected(null);
    setShowResult(false);

    const subjectName = subjects.find(s => s.key === subject)?.name || subject;
    const ageDesc = getAgeDescription(age);
    const topicHint = topic ? ` Focus on the topic: ${topic}.` : '';

    const prompt = `Generate a STEM education multiple choice question for a ${age}-year-old child (${ageDesc}).

Subject: ${subjectName}${topicHint}

Requirements:
- The question should be based on current, accurate scientific facts
- Age-appropriate language and complexity
- Exactly 4 options (one correct, three plausible wrong answers)
- Include a fun, educational explanation that teaches the concept
- Make it engaging and interesting for children

Respond ONLY with valid JSON in this exact format:
{
  "question": "The question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correct": 0,
  "explanation": "A fun, clear explanation suitable for a ${age}-year-old",
  "topic": "Topic name",
  "funFact": "An interesting related fact that kids would love"
}`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are an expert children\'s STEM educator. Generate educational quiz questions. Always respond with valid JSON only, no markdown.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.8,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          setError('Invalid API key. Please check your OpenAI API key.');
          setShowKeyInput(true);
        } else {
          setError(errData.error?.message || 'Failed to generate question. Please try again.');
        }
        setLoading(false);
        return;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        setError('No response from AI. Please try again.');
        setLoading(false);
        return;
      }

      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleaned);

      if (!parsed.question || !parsed.options || parsed.correct === undefined) {
        throw new Error('Invalid question format');
      }

      setQuestion(parsed);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('AI returned an invalid response. Please try again.');
      } else {
        setError(err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [age]);

  const handleSelect = (optionIndex) => {
    if (showResult || !question) return;
    setSelected(optionIndex);
    setShowResult(true);

    const isCorrect = optionIndex === question.correct;
    setQuestionsAnswered(prev => prev + 1);
    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 100);
    }

    dispatch({
      type: 'ANSWER_QUESTION',
      payload: {
        subject: selectedSubject,
        correct: isCorrect,
        questionId: `ai-${Date.now()}`,
        xpEarned: isCorrect ? 12 : 0,
      }
    });
  };

  if (showKeyInput) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-xl font-black text-gray-800">AI Mode Setup</h1>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-2xl p-5 border border-purple-100">
          <div className="text-center mb-4">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center mb-3">
              <Key className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Connect to AI</h2>
            <p className="text-sm text-gray-500 mt-1">
              Enter your OpenAI API key to enable AI-powered questions.
              <br />
              <span className="text-xs">Parents: get a key at platform.openai.com</span>
            </p>
          </div>

          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-white mb-3 text-sm font-mono"
          />

          <button
            onClick={saveApiKey}
            disabled={!apiKey.trim()}
            className="w-full py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-bold shadow-lg shadow-purple-200 disabled:opacity-40 disabled:shadow-none transition-all"
          >
            Save & Continue
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-full mt-2 py-2 text-gray-500 text-sm font-medium"
          >
            Go Back
          </button>
        </div>

        <div className="bg-amber-50 rounded-xl p-3 border border-amber-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-700">
              <strong>For parents:</strong> The API key is stored locally on this device only. AI mode uses OpenAI's GPT to generate personalized educational content. Standard API usage fees apply.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!selectedSubject) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <Sparkles className="w-5 h-5 text-purple-500" />
          <h1 className="text-xl font-black text-gray-800">AI Learning Mode</h1>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-2xl p-4 border border-purple-100">
          <p className="text-sm text-gray-600">
            AI creates unique questions just for you! Pick a subject and optionally type a topic you want to learn about.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Pick a Subject</h3>
          {subjects.map((s, i) => (
            <motion.button
              key={s.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedSubject(s.key)}
              className={`w-full bg-gradient-to-r ${s.color} rounded-2xl p-4 text-white shadow-lg flex items-center gap-3`}
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm text-xl">
                {s.emoji}
              </div>
              <div className="text-left flex-1">
                <h3 className="font-bold">{s.name}</h3>
                <p className="text-xs text-white/80">AI-powered {s.name.toLowerCase()} questions</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80" />
            </motion.button>
          ))}
        </div>

        <button
          onClick={() => {
            localStorage.removeItem(API_KEY_STORAGE);
            setShowKeyInput(true);
          }}
          className="w-full text-xs text-gray-400 py-2"
        >
          Change API Key
        </button>
      </div>
    );
  }

  const subjectInfo = subjects.find(s => s.key === selectedSubject);

  return (
    <div className="space-y-4">
      <Celebration show={showCelebration} type="correct" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => { setSelectedSubject(null); setQuestion(null); setQuestionsAnswered(0); setCorrectCount(0); }} className="p-2 rounded-xl hover:bg-gray-100 touch-target">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="text-center">
          <span className="text-sm font-bold text-gray-800">{subjectInfo.emoji} AI {subjectInfo.name}</span>
          <p className="text-[11px] text-gray-500">Score: {correctCount}/{questionsAnswered}</p>
        </div>
        <div className="flex items-center gap-1 bg-purple-50 px-2 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-purple-500" />
          <span className="text-xs font-bold text-purple-700">AI</span>
        </div>
      </div>

      {/* Topic Input */}
      {!question && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <label className="text-sm font-bold text-gray-700 block mb-2">
              What do you want to learn about? (optional)
            </label>
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder={`e.g., "volcanoes", "robots", "fractions"...`}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 bg-gray-50 text-sm"
            />
          </div>

          <button
            onClick={() => generateQuestion(selectedSubject, customTopic)}
            className={`w-full py-4 bg-gradient-to-r ${subjectInfo.color} text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2`}
          >
            <Sparkles className="w-5 h-5" />
            Generate Question
          </button>
        </motion.div>
      )}

      {/* Loading */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Loader2 className="w-10 h-10 text-purple-500 animate-spin mx-auto mb-3" />
          <p className="text-gray-600 font-semibold">AI is creating a question for you...</p>
          <p className="text-sm text-gray-400 mt-1">This takes a few seconds</p>
        </motion.div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 rounded-xl p-4 border border-red-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-red-700 font-semibold">{error}</p>
              <button
                onClick={() => { setError(''); generateQuestion(selectedSubject, customTopic); }}
                className="text-sm text-red-600 underline mt-1"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question */}
      {question && !loading && (
        <AnimatePresence mode="wait">
          <motion.div
            key={question.question}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-2xl p-5 border border-purple-100">
              {question.topic && (
                <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full">
                  {question.topic}
                </span>
              )}
              <h2 className="text-lg font-bold text-gray-800 leading-relaxed mt-2">
                {question.question}
              </h2>
            </div>

            <div className="space-y-2.5">
              {question.options.map((option, i) => {
                const isCorrect = i === question.correct;
                const isSelected = i === selected;
                let optionStyle = 'bg-white border-2 border-purple-200 hover:border-purple-400';

                if (showResult) {
                  if (isCorrect) optionStyle = 'bg-green-100 border-2 border-green-500';
                  else if (isSelected) optionStyle = 'bg-red-100 border-2 border-red-400';
                  else optionStyle = 'bg-gray-50 border-2 border-gray-100 opacity-60';
                }

                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleSelect(i)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-xl text-left font-semibold text-gray-800 transition-all flex items-center gap-3 touch-target ${optionStyle}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      showResult && isCorrect ? 'bg-green-500 text-white' :
                      showResult && isSelected && !isCorrect ? 'bg-red-400 text-white' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {showResult && isCorrect ? <CheckCircle2 className="w-5 h-5" /> :
                       showResult && isSelected && !isCorrect ? <XCircle className="w-5 h-5" /> :
                       String.fromCharCode(65 + i)}
                    </div>
                    <span className="text-sm">{option}</span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="overflow-hidden space-y-3"
                >
                  <div className={`rounded-xl p-4 ${
                    selected === question.correct ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'
                  }`}>
                    <p className="text-sm font-bold text-gray-800 mb-1">
                      {selected === question.correct ? '🎉 Correct!' : '💡 Not quite!'}
                      {selected === question.correct && <span className="text-purple-600 ml-2">+{12 * multiplier} XP</span>}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">{question.explanation}</p>
                  </div>

                  {question.funFact && (
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                      <p className="text-xs font-bold text-blue-700 mb-0.5">🌟 Fun Fact</p>
                      <p className="text-sm text-blue-600">{question.funFact}</p>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setQuestion(null);
                      setSelected(null);
                      setShowResult(false);
                      generateQuestion(selectedSubject, customTopic);
                    }}
                    className={`w-full py-3.5 bg-gradient-to-r ${subjectInfo.color} text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg touch-target`}
                  >
                    <Sparkles className="w-5 h-5" /> Next AI Question
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
