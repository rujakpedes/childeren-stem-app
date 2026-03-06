# STEMQuest Academy

An interactive, mobile-first educational web game for children ages 5-10 that makes daily STEM learning fun through gamification, colorful animations, and age-appropriate content.

## Features

### STEM Subjects
- **Science** - Animals, plants, weather, solar system, chemistry, ecosystems
- **Technology** - Computers, coding basics, internet, AI, binary numbers
- **Engineering** - Simple machines, structures, circuits, renewable energy
- **Mathematics** - Counting, arithmetic, fractions, geometry, algebra basics

### Game Modes
- **Normal Mode** - 500+ curated questions from a built-in database, organized by age group and difficulty
- **AI Mode** - OpenAI-powered dynamic question generation with personalized difficulty and topics

### Age-Adaptive Content
- **Ages 5-6**: Simple concepts with very basic vocabulary
- **Ages 7-8**: Intermediate topics with proper scientific terms
- **Ages 9-10**: Advanced concepts with critical thinking challenges

### Gamification
- Daily Challenges (20 questions across 4 subjects)
- XP system with streak multipliers (up to 5x)
- 10 levels from "STEM Sprout" to "STEM Master"
- 22+ collectible achievement badges
- Confetti celebrations and animated rewards
- Consecutive day streak tracking

### Parent Dashboard
- PIN-protected parent section
- Progress monitoring with accuracy stats per subject
- Detailed lecture guides with teaching tips, activities, and common misconceptions
- Personalized recommendations based on child's performance
- Session history tracking

## Tech Stack

- **React 18** + **Vite** for fast development and builds
- **TailwindCSS** for mobile-first responsive design
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **localStorage** for persistent progress
- **OpenAI API** (optional) for AI mode

## Getting Started

```bash
cd stemquest-academy
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### AI Mode Setup
To enable AI-generated questions:
1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Open the AI Mode section in the app
3. Enter your API key (stored locally on the device only)

## Project Structure

```
stemquest-academy/
├── src/
│   ├── components/
│   │   ├── animations/   # Mascot, celebrations, confetti
│   │   ├── common/       # Reusable UI components
│   │   └── layout/       # Header, navigation, layout
│   ├── context/          # React context for game state
│   ├── data/
│   │   ├── questions/    # 500+ STEM questions by subject
│   │   ├── badges.js     # Achievement definitions
│   │   └── lectures.js   # Parent lecture guides
│   └── pages/            # Route pages
├── public/               # Static assets
└── index.html
```

## Deployment

```bash
npm run build
```

The `dist/` folder can be deployed to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).
