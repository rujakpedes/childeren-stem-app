import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { subjectInfo } from '../data/stemDatabase';

const AI_TOPICS = {
  science: {
    5: ['Animals and their homes', 'Seasons and weather', 'Parts of a plant', 'Day and night', 'Ocean creatures'],
    6: ['Space and planets', 'Life cycles', 'Magnets', 'Sound and music', 'Dinosaurs'],
    7: ['Water cycle', 'Rocks and minerals', 'Food chains', 'Light and shadows', 'Volcanoes'],
    8: ['Electricity', 'Ecosystems', 'Human body organs', 'Earth\'s atmosphere', 'Fossils'],
    9: ['Cells and microscopes', 'Chemical reactions', 'Gravity and orbits', 'Photosynthesis', 'Evolution basics'],
    10: ['DNA and genetics', 'Periodic table intro', 'Climate and biomes', 'Atomic structure', 'Energy transformation'],
  },
  technology: {
    5: ['What is a computer?', 'Robots around us', 'Taking photos', 'Video calls', 'Digital drawing'],
    6: ['Coding basics', 'How the internet works', 'Video games', 'Smart devices', 'Digital music'],
    7: ['Internet safety', 'How websites work', 'Animation basics', 'Digital storytelling', 'Search engines'],
    8: ['App development', 'How WiFi works', '3D printing', 'Virtual reality', 'Social media safety'],
    9: ['AI and machine learning', 'Programming languages', 'Cloud computing', 'Databases', 'Digital privacy'],
    10: ['Cybersecurity', 'Blockchain basics', 'IoT devices', 'Open source', 'Tech ethics'],
  },
  engineering: {
    5: ['Building towers', 'Shapes in buildings', 'Wheels and ramps', 'Paper airplanes', 'Sand castles'],
    6: ['Simple machines', 'Bridge building', 'Pulleys', 'Gears', 'Boat design'],
    7: ['Bridge types', 'Earthquake-safe buildings', 'Water filters', 'Catapults', 'Windmills'],
    8: ['Robotics', 'Circuit design', 'Skyscraper engineering', 'Hydraulics', 'Solar ovens'],
    9: ['Renewable energy', 'Aerodynamics', 'Structural engineering', 'Bioengineering', 'Drone design'],
    10: ['Space engineering', 'Nanotechnology', 'Sustainable design', 'Mechanical advantage', 'Materials science'],
  },
  math: {
    5: ['Counting to 20', 'Basic shapes', 'Comparing sizes', 'Patterns', 'Sorting objects'],
    6: ['Addition fun', 'Subtraction stories', 'Telling time', 'Measuring length', 'Coin counting'],
    7: ['Multiplication', 'Division basics', 'Perimeter', 'Symmetry', 'Bar graphs'],
    8: ['Fractions', 'Decimals intro', 'Area calculation', 'Data and charts', 'Estimation'],
    9: ['Geometry and angles', 'Order of operations', 'Ratios', 'Probability', 'Volume'],
    10: ['Pre-algebra', 'Coordinate planes', 'Percentage', 'Negative numbers', 'Statistics basics'],
  },
};

function generateLocalLesson(subject, topic, age) {
  const complexityByAge = {
    5: 'very simple, use short sentences, relate to everyday things a 5-year-old knows',
    6: 'simple and fun, use analogies with toys and games',
    7: 'clear explanations with examples, introduce basic scientific terms',
    8: 'detailed but accessible, include cause-and-effect relationships',
    9: 'more technical, introduce proper terminology with clear definitions',
    10: 'approaching middle school level, include some abstract concepts',
  };

  return {
    title: topic,
    subject,
    icon: subjectInfo[subject]?.icon || '📚',
    lesson: `Let's learn about ${topic}! This is an exciting ${subjectInfo[subject]?.name} topic perfect for age ${age} learners. In AI Mode, an AI tutor would generate a detailed, age-appropriate lesson about ${topic} with ${complexityByAge[age]}. The lesson would include real-world examples, fun analogies, and interactive elements.`,
    funFact: `Here's a fascinating fact about ${topic} that will amaze you!`,
    parentGuide: `To teach your child about ${topic}: Start by asking what they already know. Use hands-on activities and real-world examples. Keep explanations at their level (${complexityByAge[age]}). Ask follow-up questions to check understanding.`,
    questions: generateQuestions(topic, age),
    id: `ai-${subject}-${Date.now()}`,
  };
}

function generateQuestions(topic, age) {
  return [
    {
      q: `What is the most important thing about ${topic}?`,
      options: ['It helps us understand the world', 'It is not important', 'It is only for adults', 'Nobody knows'],
      answer: 0,
      explanation: `${topic} helps us understand how the world works! Learning about it makes us smarter and more curious.`,
    },
    {
      q: `Who studies ${topic}?`,
      options: ['Only old people', 'Scientists and students', 'Nobody', 'Only robots'],
      answer: 1,
      explanation: `Scientists, students, and curious people of all ages study ${topic}!`,
    },
    {
      q: `Why should we learn about ${topic}?`,
      options: ['To get bored', 'To watch TV', 'To understand and improve our world', 'No reason'],
      answer: 2,
      explanation: `Learning helps us make the world a better place!`,
    },
    {
      q: `Can kids learn about ${topic}?`,
      options: ['No way', 'Absolutely yes!', 'Maybe when older', 'Only with a lab'],
      answer: 1,
      explanation: `Kids are amazing learners! You're proving it right now! 🌟`,
    },
    {
      q: `What's the best way to learn about ${topic}?`,
      options: ['Never try', 'Ask questions and explore', 'Wait until you\'re old', 'Give up'],
      answer: 1,
      explanation: `Asking questions and exploring are the best ways to learn anything! Keep being curious! 🔍`,
    },
  ];
}

export default function AIModePage() {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLesson, setGeneratedLesson] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleTopicSelect = async (topic) => {
    setIsGenerating(true);
    setChatMessages(prev => [
      ...prev,
      { role: 'user', content: `I want to learn about: ${topic}` },
      { role: 'assistant', content: `Great choice! Let me create a fun lesson about "${topic}" for you... 🧠`, isLoading: true },
    ]);

    if (state.aiApiKey) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.aiApiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: `You are a fun, encouraging STEM tutor for a ${state.childAge}-year-old child. Create an engaging lesson about the topic. Respond in this exact JSON format:
{
  "lesson": "A fun, age-appropriate explanation (3-4 paragraphs)",
  "funFact": "An amazing fun fact related to the topic",
  "parentGuide": "Tips for parents to reinforce this learning at home",
  "questions": [
    {"q": "Question text", "options": ["A", "B", "C", "D"], "answer": 0, "explanation": "Why this is correct"}
  ]
}
Include exactly 5 questions. Make options age-appropriate. The answer field is the index (0-3) of the correct option.`,
              },
              { role: 'user', content: `Create a lesson about: ${topic}` },
            ],
            temperature: 0.7,
          }),
        });

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;

        if (content) {
          try {
            const parsed = JSON.parse(content);
            const lesson = {
              id: `ai-${selectedSubject}-${Date.now()}`,
              subject: selectedSubject,
              title: topic,
              icon: subjectInfo[selectedSubject]?.icon || '🤖',
              lesson: parsed.lesson,
              funFact: parsed.funFact,
              parentGuide: parsed.parentGuide,
              questions: parsed.questions,
            };
            setGeneratedLesson(lesson);
            setChatMessages(prev => [
              ...prev.slice(0, -1),
              { role: 'assistant', content: `✅ Lesson ready! Here's what you'll learn about "${topic}":\n\n${parsed.lesson.slice(0, 200)}...`, lesson },
            ]);
          } catch {
            throw new Error('Failed to parse AI response');
          }
        }
      } catch (error) {
        const fallback = generateLocalLesson(selectedSubject, topic, state.childAge);
        setGeneratedLesson(fallback);
        setChatMessages(prev => [
          ...prev.slice(0, -1),
          { role: 'assistant', content: `I created a lesson about "${topic}" for you! (Using built-in content — connect an AI API in Parent Settings for dynamic lessons)`, lesson: fallback },
        ]);
      }
    } else {
      await new Promise(r => setTimeout(r, 1500));
      const fallback = generateLocalLesson(selectedSubject, topic, state.childAge);
      setGeneratedLesson(fallback);
      setChatMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'assistant', content: `Here's your lesson about "${topic}"! 🎉\n\n${fallback.lesson.slice(0, 200)}...\n\n💡 Tip: Connect an AI API in Parent Settings for more dynamic, personalized lessons!`, lesson: fallback },
      ]);
    }
    setIsGenerating(false);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const msg = inputValue.trim();
    setInputValue('');

    setChatMessages(prev => [...prev, { role: 'user', content: msg }]);

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `That's a great question about "${msg}"! 🌟 In AI Mode with an API key connected, I can answer any STEM question in detail. For now, try selecting a topic from the list above to start a structured lesson! You can connect an AI API in the Parent Settings for full interactive conversations.`,
        },
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-blue-50 via-white to-teal-50 pb-24 pt-16 flex flex-col">
      <div className="max-w-lg mx-auto px-4 flex-1 flex flex-col w-full">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/home')} className="text-gray-400 text-sm">← Back</button>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mt-2">🤖 AI Learning Mode</h1>
          <p className="text-sm text-gray-400 mt-1">
            {state.aiApiKey ? 'Connected to AI — ask anything!' : 'Select a topic or connect an AI API for dynamic learning'}
          </p>
        </motion.div>

        {/* Subject Selector */}
        {!selectedSubject ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <h3 className="font-bold text-gray-800 mb-3">Choose a Subject</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(subjectInfo).map(([key, info]) => (
                <motion.button
                  key={key}
                  onClick={() => setSelectedSubject(key)}
                  className="bg-white rounded-2xl p-5 text-center shadow-sm border border-purple-50 card-hover"
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-4xl">{info.icon}</span>
                  <h4 className="font-bold text-gray-800 mt-2">{info.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{info.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            {/* Topic List */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-800 text-sm">
                  {subjectInfo[selectedSubject]?.icon} {subjectInfo[selectedSubject]?.name} Topics
                </h3>
                <button
                  onClick={() => { setSelectedSubject(null); setChatMessages([]); setGeneratedLesson(null); }}
                  className="text-xs text-primary font-semibold"
                >
                  Change Subject
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {(AI_TOPICS[selectedSubject]?.[state.childAge] || []).map((topic) => (
                  <motion.button
                    key={topic}
                    onClick={() => !isGenerating && handleTopicSelect(topic)}
                    className="shrink-0 px-4 py-2 bg-white rounded-full text-xs font-semibold text-gray-700 border border-purple-100 shadow-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isGenerating}
                  >
                    {topic}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Chat Interface */}
            <div className="mt-4 flex-1 flex flex-col min-h-0">
              <div className="flex-1 overflow-y-auto space-y-3 pb-4">
                {chatMessages.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <span className="text-5xl">🤖</span>
                    <p className="mt-3 font-semibold">Pick a topic above to start!</p>
                    <p className="text-sm mt-1">Or type a STEM question below</p>
                  </div>
                )}

                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-primary text-white rounded-br-md'
                        : 'bg-white border border-purple-50 text-gray-700 rounded-bl-md shadow-sm'
                    }`}>
                      {msg.isLoading ? (
                        <div className="flex items-center gap-2">
                          <motion.div
                            className="flex gap-1"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <span className="w-2 h-2 bg-gray-300 rounded-full" />
                            <span className="w-2 h-2 bg-gray-300 rounded-full" />
                            <span className="w-2 h-2 bg-gray-300 rounded-full" />
                          </motion.div>
                          <span className="text-xs text-gray-400">Generating lesson...</span>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm whitespace-pre-line">{msg.content}</p>
                          {msg.lesson && (
                            <motion.button
                              onClick={() => navigate('/quiz', { state: { lesson: msg.lesson } })}
                              className="mt-3 w-full py-2 bg-accent-green text-white rounded-xl text-xs font-bold"
                              whileTap={{ scale: 0.95 }}
                            >
                              🎯 Take the Quiz!
                            </motion.button>
                          )}
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-100 pt-3 pb-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask a STEM question..."
                    className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm"
                  />
                  <motion.button
                    onClick={handleSendMessage}
                    className="px-4 py-3 bg-primary text-white rounded-2xl font-bold text-sm"
                    whileTap={{ scale: 0.9 }}
                  >
                    Send
                  </motion.button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
