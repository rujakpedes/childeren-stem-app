# STEM Quest - Interactive STEM Learning Game for Children

An engaging, mobile-first educational web game designed for children ages 5-10. STEM Quest provides daily science, technology, engineering, and mathematics challenges with gamification, AI-powered content generation, and a comprehensive parent teaching section.

## Features

### For Children
- **Age-Adaptive Content**: Questions and explanations tailored for ages 5-10
- **Four STEM Categories**: Science, Technology, Engineering, Mathematics
- **Two Game Modes**:
  - **Normal Mode**: Curated database of expert-reviewed questions
  - **AI Mode**: AI-generated questions for unlimited variety (requires OpenAI API key)
- **Gamification**: Stars, XP, levels, daily streaks, and achievement badges
- **Interactive Feedback**: Explanations, fun facts, and celebrations for every answer
- **Timer-Based Challenges**: 30-second timer per question for engagement

### For Parents
- **PIN-Protected Parent Section**: Secure access with a 4-digit PIN
- **Progress Dashboard**: Track your child's performance across all categories
- **Teaching Lectures**: Detailed guides for each topic including:
  - Key concepts to teach
  - Hands-on activities to try at home
  - Recommended learning resources
- **AI Settings**: Configure AI-powered question generation

### Curriculum Coverage

| Age | Science | Technology | Engineering | Mathematics |
|-----|---------|------------|-------------|-------------|
| 5-6 | Living things, senses, weather, animals | What is technology, patterns, sequences | Building structures, bridges, shapes | Counting, shapes, basic addition |
| 7-8 | Solar system, states of matter, magnets | Coding basics, internet safety, computers | Simple machines, design process | Multiplication, fractions, geometry |
| 9-10 | Human body, forces, electricity, chemistry | Algorithms, binary, programming logic | Circuits, renewable energy, robotics | Decimals, area/perimeter, pre-algebra |

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your mobile device or browser.

### Production Build

```bash
npm run build
npm start
```

## AI Mode Setup

AI Mode is optional and requires an OpenAI API key:

1. Go to Parent Section (bottom navigation bar)
2. Enter your PIN
3. Navigate to Settings → Configure AI Settings
4. Enter your OpenAI API key (stored locally on device only)

Normal Mode works without any API key and includes hundreds of curated questions.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: React Context + useReducer
- **Storage**: localStorage (client-side persistence)
- **AI Integration**: OpenAI GPT-4o-mini API

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main app router
│   └── globals.css         # Global styles
├── components/
│   ├── Onboarding.tsx      # Name, age, avatar, PIN setup
│   ├── Dashboard.tsx       # Main hub with categories and stats
│   ├── ModeSelect.tsx      # Normal vs AI mode selection
│   ├── QuizScreen.tsx      # Quiz orchestrator
│   ├── QuizQuestionView.tsx# Individual question UI
│   ├── ResultScreen.tsx    # Score and rewards display
│   ├── AchievementsScreen.tsx # Badge collection
│   ├── ParentLogin.tsx     # PIN entry for parent access
│   ├── ParentDashboard.tsx # Progress, lectures, settings
│   ├── AISettings.tsx      # API key configuration
│   └── animations/
│       ├── FloatingParticles.tsx  # Background decorations
│       ├── CelebrationEffect.tsx  # Confetti/stars effects
│       └── MascotCharacter.tsx    # Animated mascot
└── lib/
    ├── types.ts            # TypeScript type definitions
    ├── gameContext.tsx      # Global state management
    ├── stemDatabase.ts     # Curated STEM question bank
    ├── achievements.ts     # Achievement definitions & checking
    ├── storage.ts          # localStorage utilities
    └── aiService.ts        # OpenAI API integration
```
