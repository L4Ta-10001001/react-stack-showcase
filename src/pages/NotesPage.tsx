import { observer } from 'mobx-react-lite';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { noteStore } from '../store/noteStore';
import { noteSchema, type NoteFormData } from '../schemas';

// observer() — component subscribes to noteStore.filteredNotes automatically
export const NotesPage = observer(function NotesPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NoteFormData>({ resolver: zodResolver(noteSchema) });

  const onSubmit = (data: NoteFormData) => {
    noteStore.addNote(data.title, data.content);
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Notes</h2>
        <p className="text-gray-500 text-sm mt-1">
          State managed with <strong>MobX observables</strong> — add or delete notes and{' '}
          <code className="bg-gray-100 px-1 rounded">observer()</code> components re-render automatically.
        </p>
      </div>

      {/* Add note form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border border-gray-200 rounded-lg p-4 space-y-3"
        data-testid="note-form"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            {...register('title')}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Note title"
            data-testid="note-title"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <textarea
            {...register('content')}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Note content..."
            data-testid="note-content"
          />
          {errors.content && (
            <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
          data-testid="add-note-btn"
        >
          Add Note
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search notes..."
        value={noteStore.searchQuery}
        onChange={(e) => noteStore.setSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        data-testid="search-input"
      />

      {/* Notes list */}
      <div className="space-y-3" data-testid="notes-list">
        {noteStore.filteredNotes.length === 0 && (
          <p className="text-gray-400 text-sm">No notes found.</p>
        )}
        {noteStore.filteredNotes.map((note) => (
          <div
            key={note.id}
            className="bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-start"
            data-testid="note-card"
          >
            <div>
              <h3 className="font-semibold text-gray-900">{note.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{note.content}</p>
            </div>
            <button
              onClick={() => noteStore.deleteNote(note.id)}
              className="text-red-400 hover:text-red-600 text-sm ml-4 shrink-0"
              data-testid="delete-note-btn"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
});
