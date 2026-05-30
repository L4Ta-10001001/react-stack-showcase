# Branch 03 — MobX, Tailwind CSS & React Router

## Purpose

A Notes + Contact app demonstrating reactive OOP-style state with MobX,
utility-first styling with Tailwind CSS, and E2E testing with Cypress.

## Technologies

| Technology | Role |
|---|---|
| Tailwind CSS v3 | Utility-first styling |
| MobX v6 | Reactive observable state |
| mobx-react-lite | `observer()` HOC for React |
| React Router v6 | Navigation |
| React Hook Form | Form state |
| Zod | Validation |
| Cypress | E2E browser testing |

## Run

```bash
npm install
npm run dev          # http://localhost:5173

# E2E tests (requires dev server running)
npm run cypress:open  # interactive
npm run cypress:run   # headless CI
```

## Key Concepts

- **MobX `makeAutoObservable`** — turns class fields into observables and methods into actions
- **`observer()`** — wraps React components so they re-render when observables change
- **Computed values** — `get filteredNotes()` is cached and recomputes only on dependencies
- **Tailwind CSS** — `content` config with `./src/**/*.{ts,tsx}`, utility classes in JSX
- **Cypress** — `cy.visit()`, `cy.get()`, `data-testid` selectors, custom `cy.dataCy()` command

## Folder Structure

```
src/
├── components/
│   ├── Layout.tsx         # Tailwind shell
│   └── Navbar.tsx         # observer() — live note count from MobX
├── pages/
│   ├── HomePage.tsx       # observer() — live store stats
│   ├── NotesPage.tsx      # MobX actions + RHF + Zod
│   └── ContactPage.tsx    # Multi-field RHF + Zod
├── schemas/index.ts
├── store/
│   └── noteStore.ts       # MobX class store (singleton)
└── types/index.ts
cypress/
├── e2e/
│   ├── notes.cy.ts        # Notes CRUD E2E tests
│   └── contact.cy.ts      # Form validation E2E tests
└── support/
    ├── commands.ts        # Custom cy.dataCy() command
    └── e2e.ts
```
