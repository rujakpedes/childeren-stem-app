'use client';

import { useGame } from '@/lib/gameContext';
import QuizQuestionView from './QuizQuestionView';

export default function QuizScreen() {
  const { state, dispatch } = useGame();
  const session = state.currentSession;

  if (!session) return null;

  const currentIndex = session.currentIndex;
  const question = session.questions[currentIndex];
  if (!question) return null;

  return (
    <QuizQuestionView
      key={`q-${currentIndex}`}
      question={question}
      session={session}
      dispatch={dispatch}
    />
  );
}
