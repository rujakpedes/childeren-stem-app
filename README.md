# STEMQuest - Interactive STEM Education Game for Kids (Ages 5-10)

A mobile-first, interactive web game designed for daily STEM education for children ages 5-10. Built with age-appropriate content, gamification, and dual learning modes (Normal + AI).

## Features

### Core Learning
- **Age-Adaptive Content**: Automatically adjusts difficulty and topics based on child's age (5-10)
- **STEM Curriculum**: Science, Technology, Engineering, and Mathematics lessons with real science facts
- **Interactive Quizzes**: Multiple-choice questions with explanations, timer, and visual feedback
- **Daily Challenges**: Fresh daily content to encourage consistent learning habits

### Game Modes
- **Normal Mode**: Curated database of STEM lessons organized by subject and age
- **AI Mode**: Connect an AI API (OpenAI compatible) for dynamically generated, personalized lessons

### Gamification
- **XP & Levels**: Earn experience points for completing quizzes
- **Streak System**: Track consecutive daily learning streaks
- **15 Achievement Badges**: Unlock badges for milestones (streaks, perfect scores, subject mastery)
- **Daily Goals**: Configurable daily lesson targets with visual progress tracking
- **Progress Rings & Animations**: Engaging visual feedback for all achievements

### Parent Section
- **Lecture Guides**: Detailed parent guides for every lesson explaining how to teach the material
- **Progress Dashboard**: Track child's scores, streaks, subject strengths, and quiz history
- **PIN Protection**: Optional PIN lock for parent section
- **Settings**: Configure daily goals, AI API key, and manage progress

### Design
- **Mobile-First**: Optimized for phone and tablet use
- **Colorful Animations**: Animated mascot, confetti, floating particles, and smooth transitions
- **Child-Friendly UI**: Large touch targets, fun colors, emojis, and encouraging messages
- **Accessible**: Clear fonts (Fredoka + Nunito), high contrast, simple navigation

## Tech Stack

- **React 19** with Vite
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **LocalStorage** for progress persistence

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in a browser.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── MascotSVG.jsx    # Animated mascot, stars, confetti, progress rings
│   ├── Navigation.jsx   # Bottom tab navigation
│   └── TopBar.jsx       # Top status bar (XP, level, streak)
├── context/
│   └── GameContext.jsx  # Global state management (progress, XP, badges)
├── data/
│   └── stemDatabase.js  # STEM curriculum database + badge definitions
├── pages/
│   ├── WelcomePage.jsx  # Onboarding (name, age, avatar selection)
│   ├── HomePage.jsx     # Main dashboard
│   ├── LearnPage.jsx    # Browse & read lessons by subject
│   ├── QuizPage.jsx     # Interactive quiz with timer
│   ├── DailyPage.jsx    # Daily challenge & streak tracking
│   ├── BadgesPage.jsx   # Achievements & badge collection
│   ├── ParentPage.jsx   # Parent guides, progress, settings
│   └── AIModePage.jsx   # AI-powered learning mode
├── App.jsx
├── main.jsx
└── index.css
```

## AI Mode Setup

To enable AI-generated lessons:

1. Go to the Parent section (bottom nav → Parent)
2. Navigate to Settings tab
3. Enter an OpenAI-compatible API key
4. Save the key

The AI mode will then generate personalized, age-appropriate lessons on any STEM topic.

## Content Coverage

Each age level (5-10) includes lessons across all four STEM subjects:

| Age | Science | Technology | Engineering | Mathematics |
|-----|---------|------------|-------------|-------------|
| 5   | Animals, Senses, Plants, Weather | Computers | Building Shapes | Counting, Shapes |
| 6   | Solar System, Matter, Insects | Coding Basics | Simple Machines | Addition |
| 7   | Water Cycle, Forces, Human Body | Internet Safety | Bridge Engineering | Multiplication |
| 8   | Ecosystems, Electricity | App Development | Robotics | Fractions |
| 9   | Cells, Chemical Reactions | AI & Machine Learning | Renewable Energy | Geometry & Angles |
| 10  | DNA & Genetics, Plate Tectonics | Cybersecurity | Space Engineering | Pre-Algebra |
