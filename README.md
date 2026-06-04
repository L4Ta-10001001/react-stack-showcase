# Branch 02 — Zustand, Material UI & TanStack Query

## Purpose

A Todo + Blog Posts app that combines client state management with server state.
Demonstrates Zustand for local/global state, TanStack Query for API data,
and Material UI for the component layer.

## Technologies

| Technology | Role |
|---|---|
| Material UI v5 | Component library and theming |
| Zustand v5 | Global client state (todos) |
| TanStack Query v5 | Server state cache (posts) |
| React Router v6 | Client-side routing, nested layouts |
| React Hook Form | Form state and submission |
| Zod | Schema validation |
| useState / useEffect / useRef | Local state, side effects, DOM refs |
| Jest + RTL | Unit and component tests |

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # Jest + RTL
```

## Folder Structure

```
src/
├── api/
│   └── posts.ts              # TanStack Query fetcher function
├── components/
│   ├── Layout.tsx            # Shell with Navbar + <Outlet />
│   └── Navbar.tsx            # MUI AppBar with live Zustand todo counter
├── context/
│   └── AuthContext.tsx       # React Context API (educational comparison)
├── hooks/
│   ├── usePosts.ts           # Custom hook: useEffect + useState fetch
│   └── useInputFocus.ts      # useRef for DOM focus
├── pages/
│   ├── HomePage.tsx          # Landing with live Zustand store stats
│   ├── TodosPage.tsx         # Zustand CRUD + React Hook Form + Zod
│   └── PostsPage.tsx         # TanStack Query fetching
├── schemas/index.ts          # Zod validation schemas
├── store/
│   └── useTodoStore.ts       # Zustand store: todos, filter, actions
├── types/index.ts            # TypeScript interfaces
├── App.tsx                   # Root: QueryClient + MUI Theme + Router
├── main.tsx                  # Vite entry point
└── __tests__/
    ├── useTodoStore.test.ts
    ├── TodosPage.test.tsx
    ├── AuthContext.test.tsx
    ├── schemas.test.ts
    └── useInputFocus.test.ts
```

## Key Concepts

- **Zustand** — lightweight store (`create<T>((set) => ({...}))`) with selector-based subscriptions. No Provider wrapper needed.
- **TanStack Query** — `useQuery({ queryKey, queryFn })` for server data with automatic caching, loading/error states, and refetch controls.
- **Material UI** — declarative layout with `Container`, `Paper`, `AppBar`, `Chip`, and forms with `TextField`.
- **React Hook Form** — uncontrolled inputs via `register()`, `zodResolver` bridges Zod errors into `formState.errors`.
- **Zod** — schema-first validation with inferred TypeScript types (`z.infer<typeof schema>`).

## Author

Erik Herrera — esherrera@uce.edu.ec
