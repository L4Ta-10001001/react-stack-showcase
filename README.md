# Branch 04 — TanStack Router, Zustand & Tailwind CSS

## Purpose

A Shopping Cart app demonstrating TanStack Router's type-safe routing,
Zustand for global cart state, Tailwind CSS for styling,
and a full test suite with Jest+RTL + Cypress E2E.

## Technologies

| Technology | Role |
|---|---|
| TanStack Router v1 | Type-safe routing — `createRoute`, `Link`, `useNavigate` |
| Zustand v5 | Global cart state with selector subscriptions |
| Tailwind CSS v3 | Utility-first styling |
| React Hook Form | Checkout form handling |
| Zod | Checkout schema validation |
| Jest + RTL | Unit tests for store and schemas |
| Cypress | E2E — full shopping flow |

## Run

```bash
npm install
npm run dev           # http://localhost:5173
npm test              # Jest unit tests

# E2E (requires dev server running)
npm run cypress:open  # interactive
npm run cypress:run   # headless
```

## Key Concepts

- **TanStack Router** — routes defined with `createRoute`, parent-child tree with
  `addChildren`, typed `Link to=` and `navigate({ to: })` — TypeScript catches wrong routes
- **Zustand selectors** — `useCartStore(s => s.items)` subscribes only to `items`,
  preventing unnecessary re-renders
- **Cypress** — tests the full user flow from browsing products to order confirmation

## Folder Structure

```
src/
├── data/products.ts         # Static product catalog
├── pages/
│   ├── ShopPage.tsx         # Product grid
│   ├── CartPage.tsx         # Cart with quantity controls
│   ├── CheckoutPage.tsx     # RHF + Zod form → navigate() on success
│   ├── SuccessPage.tsx      # Order confirmation
│   └── AboutPage.tsx        # Tech breakdown
├── router.tsx               # TanStack Router — all route definitions
├── schemas/index.ts
├── store/
│   └── useCartStore.ts      # Zustand cart store
└── __tests__/
    ├── useCartStore.test.ts
    └── schemas.test.ts
cypress/e2e/
└── shop.cy.ts               # Full shopping flow E2E
```
