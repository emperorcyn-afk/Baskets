# Baskets — Financial Operating System

Automatically organize your salary into purpose-based virtual baskets.

---

## Tech Stack

| Layer        | Technology                         |
| ------------ | ---------------------------------- |
| Framework    | Next.js 15, TypeScript, App Router |
| Styling      | Tailwind CSS 4, shadcn/ui          |
| Backend      | Supabase (Database, Auth, Storage) |
| State        | Zustand                            |
| Forms        | React Hook Form + Zod              |
| Charts       | Recharts                           |
| Animations   | Framer Motion                      |
| Icons        | Lucide React                       |
| Utilities    | date-fns                           |
| Code Quality | ESLint, Prettier                   |
| Testing      | Vitest (unit), Playwright (e2e)    |

---

## Architecture

The project follows **clean architecture** with **feature-based organization**.

```
BASKETS/
├── src/
│   ├── app/                    # Next.js App Router (routes only)
│   │   ├── (auth)/             # Auth route group
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (dashboard)/        # Protected route group
│   │   │   ├── baskets/
│   │   │   ├── transactions/
│   │   │   └── settings/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── features/               # Feature modules (domain logic)
│   │   ├── auth/
│   │   │   ├── components/     # Feature-specific UI
│   │   │   ├── hooks/          # Feature-specific hooks
│   │   │   ├── schemas/        # Zod validation schemas
│   │   │   ├── services/       # API/business logic
│   │   │   ├── types/          # TypeScript types
│   │   │   └── index.ts        # Public barrel export
│   │   ├── baskets/
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   └── settings/
│   │
│   ├── shared/                 # Cross-feature shared code
│   │   ├── components/
│   │   │   ├── layout/         # Shell, Sidebar, Header
│   │   │   └── feedback/       # Toasts, Modals, Alerts
│   │   ├── hooks/              # Generic reusable hooks
│   │   ├── types/              # Global type definitions
│   │   └── constants/          # App-wide constants
│   │
│   ├── components/ui/          # shadcn/ui primitives (auto-generated)
│   ├── lib/                    # Utility functions (cn, etc.)
│   ├── stores/                 # Zustand stores
│   ├── services/               # Global services (API client wrappers)
│   ├── config/                 # App config (site metadata, env)
│   ├── utils/supabase/         # Supabase client helpers
│   └── middleware.ts           # Auth session refresh middleware
│
├── tests/
│   ├── unit/                   # Vitest unit tests
│   ├── e2e/                    # Playwright end-to-end tests
│   └── setup.ts                # Test setup file
│
├── public/                     # Static assets
├── .env.local                  # Local environment variables (git-ignored)
├── .env.example                # Template for env vars
├── vitest.config.ts
├── playwright.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

---

## Design Principles

1. **Feature isolation** - Each feature owns its components, hooks, schemas, services, and types. No cross-feature imports; shared code goes in `shared/`.

2. **Thin routes** - `app/` pages only compose feature components and handle data fetching. No business logic in route files.

3. **Barrel exports** - Each feature exposes a public API via `index.ts`. Internal details stay private.

4. **Colocation** - Tests, types, and schemas live next to the code they describe.

5. **Progressive disclosure** - Start simple, promote to `shared/` only when a second feature needs it.

---

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
Copy-Item .env.example .env.local
# Fill in your Supabase credentials

# Run development server
npm run dev

# Run unit tests
npm test

# Run e2e tests
npm run test:e2e

# Format code
npm run format

# Lint
npm run lint
```

---

## Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start dev server (Turbopack) |
| `npm run build`        | Production build             |
| `npm run start`        | Serve production build       |
| `npm run lint`         | ESLint check                 |
| `npm run format`       | Prettier format all files    |
| `npm run format:check` | Prettier check (CI)          |
| `npm test`             | Vitest in watch mode         |
| `npm run test:run`     | Vitest single run            |
| `npm run test:e2e`     | Playwright e2e tests         |
