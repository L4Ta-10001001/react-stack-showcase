import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'React Handbook', price: 29.99, category: 'Books', description: 'Complete guide to modern React development.' },
  { id: 2, name: 'TypeScript Mastery', price: 24.99, category: 'Books', description: 'From basics to advanced TypeScript patterns.' },
  { id: 3, name: 'Mechanical Keyboard', price: 89.99, category: 'Hardware', description: 'Tactile switches, perfect for coding sessions.' },
  { id: 4, name: 'Standing Desk Mat', price: 39.99, category: 'Hardware', description: 'Anti-fatigue mat for long work sessions.' },
  { id: 5, name: 'VS Code Theme Pack', price: 9.99, category: 'Software', description: 'Curated collection of beautiful themes.' },
  { id: 6, name: 'Zod Validator Course', price: 19.99, category: 'Courses', description: 'Master schema validation with Zod.' },
];
