# Branch 05 — TanStack Query, Forms & Material UI

## Purpose

Student feedback manager focused on async form workflows:
- loading server state with TanStack Query
- creating/deleting data with mutations
- optimistic updates and rollback on error

## Technologies

| Technology | Role |
|---|---|
| Material UI v5 | Component library and visual structure |
| React Router v6 | Page navigation |
| TanStack Query v5 | Query cache + mutation lifecycle |
| React Hook Form | Form state and submission |
| Zod | Form validation schema |
| Jest + RTL | Unit and component tests |

## Run

```bash
npm install
npm run dev
npm test
```

## Key Concepts

- `useQuery` for feedback list retrieval
- `useMutation` with `onMutate`, `onError`, `onSettled`
- optimistic insertion/deletion in query cache
- RHF + Zod integration using `zodResolver`
- simple fake API layer that simulates network latency
