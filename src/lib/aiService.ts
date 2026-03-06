import { Question, AIQuestionRequest, STEMCategory } from './types';

const AI_TOPICS: Record<STEMCategory, Record<string, string[]>> = {
  science: {
    '5-6': ['animals', 'plants', 'weather', 'senses', 'seasons', 'water', 'colors in nature'],
    '7-8': ['solar system', 'ecosystems', 'rocks and minerals', 'sound', 'light', 'magnets', 'food chains'],
    '9-10': ['cells', 'genetics basics', 'chemistry', 'forces', 'electricity', 'climate', 'evolution basics'],
  },
  technology: {
    '5-6': ['what is technology', 'how we use screens', 'robots around us', 'patterns'],
    '7-8': ['coding basics', 'internet safety', 'how computers work', 'apps and software'],
    '9-10': ['algorithms', 'binary', 'programming logic', 'artificial intelligence', 'cybersecurity'],
  },
  engineering: {
    '5-6': ['building with blocks', 'bridges', 'shapes in buildings', 'wheels and ramps'],
    '7-8': ['simple machines', 'design process', 'materials', 'water engineering'],
    '9-10': ['circuits', 'renewable energy', 'robotics', 'aerospace', 'structural engineering'],
  },
  mathematics: {
    '5-6': ['counting', 'shapes', 'addition', 'patterns', 'comparing numbers'],
    '7-8': ['multiplication', 'fractions', 'geometry', 'time', 'measurement'],
    '9-10': ['decimals', 'area and perimeter', 'data analysis', 'pre-algebra', 'ratios'],
  },
};

function getRandomTopic(category: STEMCategory, age: number): string {
  const ageKey = age <= 6 ? '5-6' : age <= 8 ? '7-8' : '9-10';
  const topics = AI_TOPICS[category][ageKey];
  return topics[Math.floor(Math.random() * topics.length)];
}

export async function generateAIQuestion(request: AIQuestionRequest): Promise<Question | null> {
  const topic = request.topic || getRandomTopic(request.category, request.age);
  const apiKey = getApiKey();

  if (!apiKey) {
    return generateFallbackQuestion(request.category, request.age, topic);
  }

  try {
    const prompt = buildPrompt(request.category, request.age, topic);
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are an educational content creator for children. Create age-appropriate STEM questions. Always respond with valid JSON only, no markdown formatting.',
          },
          { role: 'user', content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      console.error('AI API error:', response.status);
      return generateFallbackQuestion(request.category, request.age, topic);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    if (!content) return generateFallbackQuestion(request.category, request.age, topic);

    const parsed = JSON.parse(content.replace(/```json\n?|\n?```/g, '').trim());
    return {
      id: `ai_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      category: request.category,
      ageRange: [request.age, request.age],
      difficulty: request.difficulty || (request.age <= 6 ? 'easy' : request.age <= 8 ? 'medium' : 'hard'),
      topic: parsed.topic || topic,
      question: parsed.question,
      options: parsed.options,
      correctAnswer: parsed.correctAnswer,
      explanation: parsed.explanation,
      funFact: parsed.funFact,
      parentLecture: parsed.parentLecture,
    };
  } catch (error) {
    console.error('AI generation error:', error);
    return generateFallbackQuestion(request.category, request.age, topic);
  }
}

function buildPrompt(category: STEMCategory, age: number, topic: string): string {
  return `Create a ${category} question about "${topic}" for a ${age}-year-old child.

Requirements:
- Age-appropriate language and difficulty
- 4 multiple choice options
- Educational and based on current science facts
- Include a fun fact to engage the child
- Include a parent lecture section with deeper explanation

Respond ONLY with this JSON format:
{
  "topic": "${topic}",
  "question": "The question text",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 0,
  "explanation": "Why the answer is correct, explained for a ${age}-year-old",
  "funFact": "An interesting related fact",
  "parentLecture": "Detailed explanation for parents to help teach this concept"
}`;
}

function getApiKey(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('stemquest_ai_key');
  }
  return null;
}

export function setApiKey(key: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('stemquest_ai_key', key);
  }
}

export function hasApiKey(): boolean {
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('stemquest_ai_key');
  }
  return false;
}

export function removeApiKey(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('stemquest_ai_key');
  }
}

function generateFallbackQuestion(category: STEMCategory, age: number, topic: string): Question {
  const fallbacks: Record<STEMCategory, () => Question> = {
    science: () => ({
      id: `fb_${Date.now()}`,
      category: 'science',
      ageRange: [age, age],
      difficulty: age <= 6 ? 'easy' : age <= 8 ? 'medium' : 'hard',
      topic,
      question: age <= 6
        ? 'Which of these animals lives in water?'
        : age <= 8
          ? 'What is the main gas that makes up Earth\'s atmosphere?'
          : 'What is the chemical symbol for water?',
      options: age <= 6
        ? ['Dog', 'Fish', 'Cat', 'Bird']
        : age <= 8
          ? ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen']
          : ['H2O', 'CO2', 'O2', 'NaCl'],
      correctAnswer: 1,
      explanation: age <= 6
        ? 'Fish live in water! They breathe through gills.'
        : age <= 8
          ? 'Nitrogen makes up about 78% of Earth\'s atmosphere!'
          : 'Water is H₂O — two hydrogen atoms bonded to one oxygen atom.',
      funFact: 'Science is all around us!',
      parentLecture: 'Use this as an opportunity to explore this topic deeper with your child through hands-on activities.',
    }),
    technology: () => ({
      id: `fb_${Date.now()}`,
      category: 'technology',
      ageRange: [age, age],
      difficulty: age <= 6 ? 'easy' : age <= 8 ? 'medium' : 'hard',
      topic,
      question: age <= 6
        ? 'What do you use to take a photo on a phone?'
        : age <= 8
          ? 'What does "www" stand for in a website address?'
          : 'What type of file stores a picture on a computer?',
      options: age <= 6
        ? ['The screen', 'The camera', 'The speaker', 'The battery']
        : age <= 8
          ? ['World Wide Web', 'Wonderful Web World', 'Wire Web Way', 'Web World Wide']
          : ['An image file (JPG, PNG)', 'A text file (TXT)', 'A sound file (MP3)', 'A video file (MP4)'],
      correctAnswer: age <= 6 ? 1 : 0,
      explanation: age <= 6
        ? 'The camera on a phone captures pictures!'
        : age <= 8
          ? '"www" stands for World Wide Web — the system that lets us browse websites!'
          : 'Image files like JPG and PNG store picture data using millions of tiny colored pixels.',
      funFact: 'Technology helps us do amazing things!',
      parentLecture: 'Explore this topic further with your child by looking at the technology devices in your home.',
    }),
    engineering: () => ({
      id: `fb_${Date.now()}`,
      category: 'engineering',
      ageRange: [age, age],
      difficulty: age <= 6 ? 'easy' : age <= 8 ? 'medium' : 'hard',
      topic,
      question: age <= 6
        ? 'What helps a building stay standing?'
        : age <= 8
          ? 'What simple machine helps you go up a hill more easily?'
          : 'What material is best for conducting electricity?',
      options: age <= 6
        ? ['A strong base or foundation', 'Lots of windows', 'Bright paint', 'A tall roof']
        : age <= 8
          ? ['A lever', 'A pulley', 'An inclined plane (ramp)', 'A wedge']
          : ['Copper', 'Wood', 'Rubber', 'Glass'],
      correctAnswer: age <= 6 ? 0 : age <= 8 ? 2 : 0,
      explanation: age <= 6
        ? 'A strong foundation keeps buildings safe and standing!'
        : age <= 8
          ? 'A ramp (inclined plane) makes it easier to go up by spreading the effort over a longer distance!'
          : 'Copper is an excellent conductor of electricity, which is why it is used in most electrical wires.',
      funFact: 'Engineers solve problems and build amazing things!',
      parentLecture: 'Engineering concepts can be explored through building activities at home.',
    }),
    mathematics: () => ({
      id: `fb_${Date.now()}`,
      category: 'mathematics',
      ageRange: [age, age],
      difficulty: age <= 6 ? 'easy' : age <= 8 ? 'medium' : 'hard',
      topic,
      question: age <= 6
        ? 'What is 2 + 3?'
        : age <= 8
          ? 'What is 7 × 8?'
          : 'What is 15% of 200?',
      options: age <= 6
        ? ['4', '5', '6', '7']
        : age <= 8
          ? ['54', '56', '58', '48']
          : ['20', '25', '30', '35'],
      correctAnswer: 1,
      explanation: age <= 6
        ? '2 + 3 = 5! Count on your fingers: start at 2, count 3 more.'
        : age <= 8
          ? '7 × 8 = 56! Think of 7 groups of 8.'
          : '15% of 200 = 0.15 × 200 = 30. Percent means "per hundred."',
      funFact: 'Math is the language of the universe!',
      parentLecture: 'Practice math with real-world examples: cooking measurements, shopping calculations, and pattern recognition.',
    }),
  };

  return fallbacks[category]();
}
