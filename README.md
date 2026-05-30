# Branch 01 — Hooks, Context & Chakra UI

## Purpose

Demonstrates React fundamentals without external state management.
A simple blog reader + login app built with core React patterns.

## Technologies

| Technology | Role |
|---|---|
| Chakra UI v2 | Component library, theming |
| Context API | Global auth state (no external lib) |
| React Router v6 | Client-side routing, nested routes |
| React Hook Form | Form state and submission |
| Zod | Schema validation |
| useState | Local component state |
| useEffect | Data fetching with cleanup |
| useRef | DOM access without re-renders |
| Jest + RTL | Unit + component tests |

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # Jest + RTL
```

## Folder Structure

```
src/
├── components/
│   ├── Layout.tsx        # Shell with <Navbar> + <Outlet>
│   └── Navbar.tsx        # Navigation using useLocation + useAuth
├── context/
│   └── AuthContext.tsx   # Provider + useAuth hook
├── hooks/
│   ├── usePosts.ts       # useEffect + useState data fetching
│   └── useInputFocus.ts  # useRef for DOM access
├── pages/
│   ├── HomePage.tsx      # Landing page
│   ├── PostsPage.tsx     # useEffect demo
│   ├── HooksDemoPage.tsx # useState vs useRef comparison
│   └── LoginPage.tsx     # RHF + Zod + Context
├── schemas/index.ts      # Zod schemas
├── types/index.ts        # TypeScript interfaces
└── __tests__/
    ├── AuthContext.test.tsx
    ├── schemas.test.ts
    └── useInputFocus.test.ts
```

## Key Concepts

- **useState** — local state that triggers re-renders on change
- **useEffect** — side effects (fetching, subscriptions) with cleanup
- **useRef** — mutable value or DOM node that survives renders without causing them
- **Context API** — share state across the tree without prop drilling
- **React Router** — nested routes with `<Outlet>`, `useNavigate`, `useLocation`
- **React Hook Form** — uncontrolled form management with `register`, `handleSubmit`
- **Zod** — parse-based validation, integrates with RHF via `zodResolver`
