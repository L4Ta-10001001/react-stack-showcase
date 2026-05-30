# Branch 02 — Zustand, MUI & TanStack Query

## Purpose

A Todo Manager + Posts Browser demonstrating global client state with Zustand,
server state with TanStack Query, and Material UI components.

## Technologies

| Technology | Role |
|---|---|
| Material UI v5 | Component library, theming |
| Zustand | Global client state (todos) |
| TanStack Query v5 | Server state, caching, loading/error |
| React Router v6 | Navigation |
| React Hook Form | Form handling |
| Zod | Validation |
| Jest + RTL | Unit + component tests |

## Run

```bash
npm install
npm run dev    # http://localhost:5173
npm test
```

## Key Concepts

- **Zustand** — minimal global store with `create()`, state + actions in one place,
  `useStore(selector)` pattern to subscribe to slices
- **TanStack Query** — `useQuery` with `queryKey` + `queryFn`, automatic caching,
  background refetch, `staleTime`, Skeleton UI while loading
- **MUI** — `ThemeProvider`, `CssBaseline`, composition with `Stack`, `Card`, `Paper`

## Folder Structure

```
src/
├── api/
│   └── posts.ts          # Standalone fetch functions for TanStack Query
├── components/
│   ├── Layout.tsx
│   └── Navbar.tsx        # Reads Zustand store for live badge count
├── pages/
│   ├── HomePage.tsx      # Landing with live Zustand state display
│   ├── TodosPage.tsx     # Zustand store + RHF + Zod form
│   └── PostsPage.tsx     # TanStack Query with Skeleton loading
├── schemas/index.ts
├── store/
│   └── useTodoStore.ts   # Zustand store — todos, filter, actions
├── types/index.ts
└── __tests__/
    ├── useTodoStore.test.ts
    ├── schemas.test.ts
    └── TodosPage.test.tsx
```
