import { Link } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { noteStore } from '../store/noteStore';

const TECHS = [
  'Tailwind CSS', 'MobX', 'React Router v6',
  'React Hook Form', 'Zod', 'Cypress E2E',
];

export const HomePage = observer(function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Branch 03: MobX, Tailwind & React Router
        </h1>
        <p className="text-gray-600">
          Reactive OOP-style state with MobX, utility-first styling with Tailwind, and E2E tests with Cypress.
        </p>
      </div>

      {/* Live MobX state */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <p className="text-sm font-medium text-indigo-800">MobX Store (live observable):</p>
        <p className="text-indigo-700 mt-1">
          {noteStore.totalNotes} notes stored — changes propagate automatically via{' '}
          <code className="bg-indigo-100 px-1 rounded">observer()</code>
        </p>
      </div>

      {/* Technologies */}
      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Technologies</h2>
        <div className="flex flex-wrap gap-2">
          {TECHS.map((t) => (
            <span
              key={t}
              className="bg-indigo-600 text-white text-sm px-3 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <Link
          to="/notes"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Manage Notes (MobX)
        </Link>
        <Link
          to="/contact"
          className="border border-indigo-600 text-indigo-600 px-5 py-2 rounded-lg hover:bg-indigo-50 transition-colors"
        >
          Contact Form (RHF + Zod)
        </Link>
      </div>
    </div>
  );
});
