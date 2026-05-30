const TECHS = [
  { name: 'TanStack Router v1', desc: 'Type-safe routing with createRoute, Outlet, Link, useNavigate. Routes declared in code — fully inferred TypeScript types.' },
  { name: 'Zustand v5', desc: 'Minimal global store for cart state. Uses selector subscriptions for performance.' },
  { name: 'Tailwind CSS v3', desc: 'Utility-first styling. No separate CSS files — classes live in JSX.' },
  { name: 'React Hook Form', desc: 'Uncontrolled form management with Zod resolver.' },
  { name: 'Zod', desc: 'Schema-first validation. Types are inferred automatically from schemas.' },
  { name: 'Jest + RTL', desc: 'Unit tests for the Zustand store and Zod schemas.' },
  { name: 'Cypress', desc: 'E2E tests for the full shopping flow: browse → add → cart → checkout.' },
];

export function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">About Branch 04</h1>
      <p className="text-gray-600">
        A shopping cart app demonstrating TanStack Router's type-safe routing combined with Zustand global state.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TECHS.map((t) => (
          <div key={t.name} className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-violet-700 mb-1">{t.name}</h3>
            <p className="text-gray-600 text-sm">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
