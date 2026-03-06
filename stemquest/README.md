# 🚀 STEMQuest Kids

**Interactive STEM Education Game for Children Ages 5-10**

A mobile-first, colorful, and engaging web application that teaches Science, Technology, Engineering, and Math (STEM) to children through daily quizzes, challenges, and gamification.

## Features

### 🎮 Two Game Modes
- **Normal Mode** — Curated database of age-appropriate STEM questions across all categories
- **AI Mode** — OpenAI-powered question generation for custom topics and unlimited content

### 📚 Age-Appropriate Content
- Content automatically adjusts based on child's age (5-10 years)
- Age 5-6: Basic concepts with simple language and visual cues
- Age 7-8: Intermediate topics with more detailed explanations
- Age 9-10: Advanced concepts preparing for middle school

### 🔬 STEM Categories
- **Science** — Animals, plants, weather, solar system, chemistry, physics
- **Technology** — Computers, coding, internet safety, AI, binary
- **Engineering** — Structures, bridges, simple machines, energy, aerospace
- **Math** — Counting, shapes, fractions, algebra, probability

### 🏆 Gamification System
- XP points for correct answers with streak bonuses
- Daily login streaks with milestone rewards
- 14+ collectible badges across all categories
- Level progression system
- Confetti celebrations for great performance

### 📅 Daily Challenges
- Fresh themed challenge every day (5 mixed STEM questions)
- Bonus XP rewards for completion
- Themed days (Space Explorer, Ocean Discovery, Math Wizard, etc.)

### 👨‍👩‍👧 Parent Dashboard
- PIN-protected parent area
- Child's learning progress overview
- STEM category breakdown with accuracy metrics
- Personalized recommendations
- **Lecture Guides** for every topic including:
  - Key concepts to explain
  - Real-world examples
  - Activities to try at home
  - Conversation starters
  - Common misconceptions to address
  - Further learning resources

## Tech Stack

- **Next.js 16** (App Router) — React framework
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Utility-first styling
- **Framer Motion** — Smooth animations
- **localStorage** — Client-side persistence
- **OpenAI API** — AI Mode question generation

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### AI Mode Setup
To use AI Mode, you need an OpenAI API key:
1. Get a key from [platform.openai.com](https://platform.openai.com)
2. In the app, navigate to AI Mode
3. Enter the API key when prompted (stored locally)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing/onboarding
│   ├── dashboard/page.tsx    # Main dashboard
│   ├── play/
│   │   ├── normal/page.tsx   # Normal mode
│   │   └── ai/page.tsx       # AI mode
│   ├── daily/page.tsx        # Daily challenge
│   ├── rewards/page.tsx      # Badges & rewards
│   ├── parent/
│   │   ├── page.tsx          # Parent dashboard
│   │   └── guide/page.tsx    # Topic lecture guides
│   └── api/ai/route.ts       # AI API endpoint
├── components/
│   ├── FloatingElements.tsx   # Animated background
│   ├── Confetti.tsx           # Celebration effects
│   ├── ProgressBar.tsx        # Animated progress bars
│   ├── CategoryCard.tsx       # STEM category cards
│   ├── QuizEngine.tsx         # Core quiz component
│   ├── ScoreScreen.tsx        # Results display
│   └── StreakBanner.tsx       # Streak notification
├── data/
│   └── curriculum.ts          # STEM content database
└── lib/
    ├── types.ts               # TypeScript types
    └── store.ts               # Game state management
```
