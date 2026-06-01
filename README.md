# React Stack Showcase

Repository designed for a Web Programming university assignment.
Its purpose is educational: showcase modern React ecosystem technologies through small, focused, fully runnable examples.

## Assignment Intent

- Build a curated multi-branch learning repository, not a complex enterprise app.
- Use `React + TypeScript + Vite` in all practical branches.
- Keep examples intentionally simple, meaningful, and easy to evaluate.
- Ensure each branch runs independently and includes relevant tests.

## Technology Coverage

This repository covers all required topics across branches:

- UI Libraries: Chakra UI, Material UI, Tailwind CSS
- State Management: React Context API, Zustand, MobX
- Server State & Data Fetching: TanStack Query
- Routing: React Router, TanStack Router
- Forms & Validation: React Hook Form, Zod
- Hooks: useState, useEffect, useRef
- Testing: Jest, React Testing Library, Cypress

## Branch Matrix

| Branch | UI Library | State Management | Router | Forms | Validation | Testing | Learning Objective |
|---|---|---|---|---|---|---|---|
| `01-hooks-context-chakra` | Chakra UI | Context API | React Router | React Hook Form | Zod | Jest + RTL | Learn React fundamentals (hooks + context + routing) with a clean baseline stack |
| `02-zustand-mui-tanstack-query` | Material UI | Zustand + TanStack Query | React Router | React Hook Form | Zod | Jest + RTL | Combine client global state with server state in a simple practical app |
| `03-mobx-tailwind-react-router` | Tailwind CSS | MobX | React Router | React Hook Form | Zod | Cypress | Understand reactive store patterns with utility-first UI and E2E validation |
| `04-tanstack-router-zustand-tailwind` | Tailwind CSS | Zustand | TanStack Router | React Hook Form | Zod | Jest + RTL + Cypress | Practice type-safe routing architecture and predictable state composition |
| `05-tanstack-query-forms-mui` | Material UI | TanStack Query (server-first) | React Router | React Hook Form | Zod | Jest + RTL | Focus on async forms, mutations, and data synchronization workflows |

## Branch Strategy

- Total branches for implementation: **5** (minimum coherent set to cover all requested technologies).
- Each branch represents a focused learning stack.
- Branches are intentionally independent to allow isolated evaluation.
- `main` acts as repository index and academic summary.

## Repository Architecture (Per Branch)

Although each branch adapts details to its stack, the shared structure is:

```txt
.
|- src/
|  |- components/
|  |- pages/
|  |- hooks/
|  |- stores/          # when state library requires it
|  |- context/         # when using Context API
|  |- schemas/         # zod schemas
|  |- routes/          # when router setup is modularized
|  |- __tests__/       # unit/component tests
|  |- main.tsx
|  |- App.tsx
|- public/
|- package.json
|- tsconfig.json
|- vite.config.ts
```

### Shared Conventions

- Components: `PascalCase.tsx`
- Hooks: `useX.ts`
- Stores: `useXStore.ts` or `xStore.ts`
- Schemas: `xSchema.ts` or `schemas/index.ts`
- Tests: `*.test.ts` / `*.test.tsx`

These conventions prioritize readability for academic review and avoid unnecessary abstraction.

## Learning Roadmap (Beginner -> Advanced)

1. `01-hooks-context-chakra`
2. `02-zustand-mui-tanstack-query`
3. `03-mobx-tailwind-react-router`
4. `04-tanstack-router-zustand-tailwind`
5. `05-tanstack-query-forms-mui`

Why this order:

- Starts with core hooks/context fundamentals.
- Introduces separation of client/server state next.
- Adds alternative reactive mental model with MobX.
- Moves to TanStack Router for stronger route typing patterns.
- Ends with async form workflows and mutation-driven UI flows.

## Suggested Commit Strategy (Per Branch)

Recommended sequence:

1. `feat: initialize react typescript vite base`
2. `feat: add ui library and theme setup`
3. `feat: configure router and route pages`
4. `feat: implement state management example`
5. `feat: add forms with react-hook-form and zod`
6. `test: add unit and/or e2e tests for branch scope`
7. `docs: add branch README and learning notes`

## How to Run a Branch

```bash
git checkout <branch-name>
npm install
npm run dev
```

## How to Run Tests

```bash
# Jest/RTL branches
npm test

# Cypress branches
npm run cypress:open
npm run cypress:run
```

## Evaluation Notes

- This repository is intentionally educational, not enterprise-oriented.
- Examples are small but functional, demonstrating realistic integration points.
- Architectural choices favor conceptual clarity, composition, and maintainability for university assessment.
