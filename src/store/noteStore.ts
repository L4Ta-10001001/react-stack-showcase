import { makeAutoObservable } from 'mobx';
import type { Note } from '../types';

// MobX store — state is observable, mutations are actions
class NoteStore {
  notes: Note[] = [
    {
      id: 1,
      title: 'Learn MobX',
      content: 'MobX uses observable state and reacts to changes automatically.',
      createdAt: new Date(),
    },
    {
      id: 2,
      title: 'Try Tailwind CSS',
      content: 'Tailwind is a utility-first CSS framework that lets you build UIs rapidly.',
      createdAt: new Date(),
    },
  ];

  private nextId = 3;
  searchQuery = '';

  constructor() {
    // makeAutoObservable turns all fields into observables and methods into actions
    makeAutoObservable(this);
  }

  // Actions — MobX tracks these mutations
  addNote(title: string, content: string) {
    this.notes.push({ id: this.nextId++, title, content, createdAt: new Date() });
  }

  deleteNote(id: number) {
    this.notes = this.notes.filter((n) => n.id !== id);
  }

  setSearch(query: string) {
    this.searchQuery = query;
  }

  // Computed — MobX caches this and recomputes only when notes or searchQuery change
  get filteredNotes(): Note[] {
    const q = this.searchQuery.toLowerCase();
    if (!q) return this.notes;
    return this.notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }

  get totalNotes(): number {
    return this.notes.length;
  }
}

// Single shared instance — imported across the app
export const noteStore = new NoteStore();
