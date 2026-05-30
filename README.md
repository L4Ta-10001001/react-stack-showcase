# react-dojo

A curated learning repository demonstrating the modern React ecosystem through small, focused, fully functional examples.

Built for a Web Programming university assignment. Each branch is a **self-contained Vite + React + TypeScript** project.

---

## Prerequisites

- Node.js >= 18
- npm >= 9

---

## Branch Index

| Branch | UI Library | State | Router | Forms | Testing | Difficulty |
|---|---|---|---|---|---|---|
| `01-hooks-context-chakra` | Chakra UI | Context API | React Router | RHF + Zod | Jest + RTL | Beginner |
| `02-zustand-mui-tanstack-query` | Material UI | Zustand + TanStack Query | React Router | RHF + Zod | Jest + RTL | Intermediate |
| `03-mobx-tailwind-react-router` | Tailwind CSS | MobX | React Router | RHF + Zod | Cypress | Intermediate |
| `04-tanstack-router-zustand-tailwind` | Tailwind CSS | Zustand | TanStack Router | RHF + Zod | Jest + RTL + Cypress | Advanced |
| `05-tanstack-query-forms-mui` | Material UI | TanStack Query | React Router | RHF + Zod | Jest + RTL | Advanced |

---

## How to Run Any Branch

```bash
git checkout <branch-name>
npm install
npm run dev
```

## How to Run Tests

```bash
# Unit tests (Jest + RTL)
npm test

# E2E tests (Cypress)
npm run cypress:open
# or headless:
npm run cypress:run
```

---

## Learning Roadmap

1. **`01-hooks-context-chakra`** — Start here. Pure React fundamentals: hooks, Context, simple routing.
2. **`02-zustand-mui-tanstack-query`** — Add real global state and server state (data fetching).
3. **`03-mobx-tailwind-react-router`** — Explore reactive/OOP state and utility-first CSS.
4. **`04-tanstack-router-zustand-tailwind`** — Modern file-based, type-safe routing.
5. **`05-tanstack-query-forms-mui`** — Complex async forms with mutations and optimistic updates.

---

## Technology Coverage

| Technology | Branches |
|---|---|
| Chakra UI | 01 |
| Material UI | 02, 05 |
| Tailwind CSS | 03, 04 |
| Context API | 01 |
| Zustand | 02, 04 |
| MobX | 03 |
| TanStack Query | 02, 05 |
| React Router | 01, 02, 03, 05 |
| TanStack Router | 04 |
| React Hook Form | 01, 02, 03, 04, 05 |
| Zod | 01, 02, 03, 04, 05 |
| useState / useEffect / useRef | 01 (explicit), all |
| Jest + React Testing Library | 01, 02, 04, 05 |
| Cypress | 03, 04 |
