# React Dojo — University Assignment Repository

Curated React learning repository built for Web Programming evaluation.
Each branch is an independent `React + TypeScript + Vite` project focused on a specific technology stack.

## Goal

Demonstrate practical usage of the modern React ecosystem through small, focused, runnable examples.

## Prerequisites

- Node.js 18+
- npm 9+

## Branch Matrix

| Branch | UI Library | State Management | Router | Forms & Validation | Testing | Learning Objective |
|---|---|---|---|---|---|---|
| `01-hooks-context-chakra` | Chakra UI | Context API | React Router | React Hook Form + Zod | Jest + RTL | React fundamentals: hooks, context, routing |
| `02-zustand-mui-tanstack-query` | Material UI | Zustand + TanStack Query | React Router | React Hook Form + Zod | Jest + RTL | Global state + server state in one app |
| `03-mobx-tailwind-react-router` | Tailwind CSS | MobX | React Router | React Hook Form + Zod | Cypress | Reactive state model + utility-first styling |
| `04-tanstack-router-zustand-tailwind` | Tailwind CSS | Zustand | TanStack Router | React Hook Form + Zod | Jest + RTL + Cypress | Type-safe routing and cart state architecture |
| `05-tanstack-query-forms-mui` | Material UI | TanStack Query (server state) | React Router | React Hook Form + Zod | Jest + RTL | Mutations, optimistic updates, async form workflows |

## Learning Roadmap

Recommended order:

1. `01-hooks-context-chakra`
2. `02-zustand-mui-tanstack-query`
3. `03-mobx-tailwind-react-router`
4. `04-tanstack-router-zustand-tailwind`
5. `05-tanstack-query-forms-mui`

This progression moves from core React concepts to increasingly advanced state/routing/data patterns.

## How to Run Any Branch

```bash
git checkout <branch-name>
npm install
npm run dev
```

## Test Commands

Depending on the branch:

```bash
# Jest + RTL branches
npm test

# Cypress branches (03 and 04)
npm run cypress:open
npm run cypress:run
```

## Branch Strategy and Conventions

- Each branch is **self-contained** and independently runnable.
- Examples are intentionally small for academic evaluation.
- Folder naming conventions:
  - Components: `PascalCase.tsx`
  - Hooks: `useX.ts`
  - Stores: `useXStore.ts` or `xStore.ts`
  - Schemas: `xSchema.ts` or `schemas/index.ts`
  - Tests: `*.test.ts` / `*.test.tsx`

## Suggested Commit Sequence (Per Branch)

1. `feat: init vite react ts project`
2. `feat: add ui library setup`
3. `feat: configure router`
4. `feat: add state management example`
5. `feat: add forms with zod validation`
6. `test: add unit/e2e tests`
7. `docs: add branch-specific README`

## Notes for Evaluation

- This repository is designed as a learning showcase, not an enterprise app.
- Every branch prioritizes conceptual clarity over architectural complexity.
