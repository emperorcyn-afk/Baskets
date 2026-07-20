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
│   │   │   └── auth/
│   │   │       ├── login/
│   │   │       └── signup/
│   │   ├── (dashboard)/        # Protected route group
│   │   │   ├── dashboard/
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

## Authentication

Baskets uses **Supabase Auth** with email/password sign-up and login. Sessions are stored in HTTP-only cookies and refreshed automatically by Next.js middleware.

### Authentication Flow

1. **Sign up** — User submits full name, email, and password at `/auth/signup`. Supabase creates the account and stores `full_name` in user metadata.
2. **Sign in** — User submits email and password at `/auth/login`. Supabase returns a session persisted in cookies.
3. **Session refresh** — Middleware calls `supabase.auth.getUser()` on every matched request to keep the session valid across page refreshes.
4. **Protected routes** — Unauthenticated users accessing `/dashboard` (and other dashboard routes) are redirected to `/auth/login`.
5. **Auth route guard** — Authenticated users visiting `/auth/login` or `/auth/signup` are redirected to `/dashboard`.
6. **Logout** — The dashboard logout button calls `supabase.auth.signOut()`, clears the session, and redirects to `/auth/login`.

### Folder Structure (Auth)

```
src/features/auth/
├── components/
│   ├── auth-card.tsx          # Shared auth page shell
│   ├── auth-error-alert.tsx   # Supabase error display
│   ├── login-form.tsx         # Login form (RHF + Zod)
│   ├── logout-button.tsx      # Dashboard logout control
│   └── signup-form.tsx        # Signup form (RHF + Zod)
├── hooks/
│   ├── use-login.ts           # Login state + redirect
│   ├── use-logout.ts          # Logout state + redirect
│   └── use-signup.ts          # Signup state + redirect
├── schemas/
│   ├── login.schema.ts        # Zod login validation
│   └── signup.schema.ts       # Zod signup validation
├── services/
│   └── auth.service.ts        # Supabase auth API calls
└── index.ts                   # Public barrel export
```

Supabase client helpers live in `src/utils/supabase/` and are shared across features — do not duplicate client code.

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:

| Variable | Description |
| -------- | ----------- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon) key |

Find these values in the [Supabase Dashboard](https://supabase.com/dashboard) under **Project Settings → API**.

### Running Authentication

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
Copy-Item .env.example .env.local
# Edit .env.local with your Supabase URL and publishable key

# 3. Enable Email provider in Supabase Dashboard
#    Authentication → Providers → Email (enabled by default)

# 4. Start the dev server
npm run dev

# 5. Open the app
#    http://localhost:3000/auth/signup  — create an account
#    http://localhost:3000/auth/login   — sign in
#    http://localhost:3000/dashboard    — protected welcome page
```

**Verification checklist:**

- Sign up with a new email/password
- Log in with existing credentials
- Confirm `/dashboard` is inaccessible when logged out
- Confirm `/auth/login` redirects to `/dashboard` when logged in
- Click **Log out** and confirm redirect to login
- Refresh the page while logged in — session should persist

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
