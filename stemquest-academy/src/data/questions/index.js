import { scienceQuestions } from './science';
import { technologyQuestions } from './technology';
import { engineeringQuestions } from './engineering';
import { mathematicsQuestions } from './mathematics';

export const allQuestions = {
  science: scienceQuestions,
  technology: technologyQuestions,
  engineering: engineeringQuestions,
  mathematics: mathematicsQuestions,
};

export function getAgeGroup(age) {
  if (age <= 6) return '5-6';
  if (age <= 8) return '7-8';
  return '9-10';
}

export function getQuestionsForSubject(subject, age) {
  const ageGroup = getAgeGroup(age);
  return allQuestions[subject]?.[ageGroup] || [];
}

export function getDailyQuestions(age, completedIds = []) {
  const subjects = ['science', 'technology', 'engineering', 'mathematics'];
  const daily = {};
  const dateStr = new Date().toISOString().split('T')[0];
  const dateSeed = dateStr.split('-').join('');

  subjects.forEach((subject, sIdx) => {
    const questions = getQuestionsForSubject(subject, age);
    const available = questions.filter(q => !completedIds.includes(q.id));
    const pool = available.length >= 5 ? available : questions;

    const seed = parseInt(dateSeed) + sIdx;
    const shuffled = [...pool].sort((a, b) => {
      const hashA = (seed * 31 + a.id.charCodeAt(a.id.length - 1)) % 1000;
      const hashB = (seed * 31 + b.id.charCodeAt(b.id.length - 1)) % 1000;
      return hashA - hashB;
    });

    daily[subject] = shuffled.slice(0, 5);
  });

  return daily;
}

export function getQuestionsByTopic(subject, age) {
  const questions = getQuestionsForSubject(subject, age);
  const topics = {};
  questions.forEach(q => {
    if (!topics[q.topic]) topics[q.topic] = [];
    topics[q.topic].push(q);
  });
  return topics;
}

export { scienceQuestions, technologyQuestions, engineeringQuestions, mathematicsQuestions };
