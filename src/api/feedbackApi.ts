import type { Feedback, FeedbackInput } from '../types';

// Simple in-memory fake backend for demos
let feedbackDb: Feedback[] = [
  {
    id: 1,
    studentName: 'Ana Lopez',
    course: 'React Fundamentals',
    rating: 5,
    comment: 'Great introduction and clear examples.',
  },
  {
    id: 2,
    studentName: 'Carlos Perez',
    course: 'Web Programming',
    rating: 4,
    comment: 'Very useful exercises for practice.',
  },
];

let nextId = 3;

function delay(ms = 450) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getFeedbackList(): Promise<Feedback[]> {
  await delay();
  return [...feedbackDb].sort((a, b) => b.id - a.id);
}

export async function createFeedback(input: FeedbackInput): Promise<Feedback> {
  await delay();
  const item: Feedback = { id: nextId++, ...input };
  feedbackDb = [item, ...feedbackDb];
  return item;
}

export async function deleteFeedback(id: number): Promise<{ id: number }> {
  await delay(300);
  feedbackDb = feedbackDb.filter((item) => item.id !== id);
  return { id };
}
