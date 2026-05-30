import { Link, useLocation } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { noteStore } from '../store/noteStore';

// observer() makes the component re-render when MobX observables change
export const Navbar = observer(function Navbar() {
  const location = useLocation();

  const link = (to: string, label: string) => (
    <Link
      to={to}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        location.pathname === to
          ? 'bg-indigo-700 text-white'
          : 'text-indigo-100 hover:bg-indigo-600'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-indigo-600 shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
        <span className="text-white font-bold text-lg mr-4">React Dojo 03</span>
        {link('/', 'Home')}
        {link('/notes', 'Notes')}
        {link('/contact', 'Contact')}
        <span className="ml-auto text-indigo-200 text-sm">
          {noteStore.totalNotes} notes
        </span>
      </div>
    </nav>
  );
});
