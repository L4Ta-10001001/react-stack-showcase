import { create } from 'zustand';
import type { Todo } from '../types';

interface TodoStore {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
  setFilter: (filter: 'all' | 'active' | 'completed') => void;
  // Derived value as a selector — computed on the fly
  filteredTodos: () => Todo[];
}

let nextId = 1;

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [
    { id: nextId++, text: 'Learn Zustand', completed: true },
    { id: nextId++, text: 'Build with MUI', completed: false },
    { id: nextId++, text: 'Fetch data with TanStack Query', completed: false },
  ],
  filter: 'all',

  addTodo: (text) =>
    set((state) => ({
      todos: [...state.todos, { id: nextId++, text, completed: false }],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),

  setFilter: (filter) => set({ filter }),

  filteredTodos: () => {
    const { todos, filter } = get();
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  },
}));
