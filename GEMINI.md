# Project Mandates: Universal Agency Stack

## Core Stack
- **Frontend:** Next.js (App Router) + React 19
- **Language:** TypeScript (Strict mode, no `any`)
- **Styling:** Tailwind CSS + shadcn/ui (New York style, Zinc base, CSS variables)
- **Backend & DB:** Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Auth:** Supabase Auth (Built-in)
- **ORM / Query:** Supabase JS client + optional Drizzle ORM
- **Deployment:** Vercel (Frontend) + Supabase (Backend)

## Architectural Patterns
- **Database Access:** Use the Supabase JS client for client-side interactions and Drizzle ORM (optional) for complex server-side queries/migrations.
- **Auth:** Leverage Supabase Auth hooks and middleware for route protection.
- **Components:** Functional components with named exports. Use shadcn/ui primitives.
- **State Management:** Leverage Supabase's Realtime features for live updates; use Zustand for complex client-side state.

## Structure
- `src/app/`: Next.js App Router root.
  - `(auth)/`: Auth routes (login, signup, etc.).
  - `(dashboard)/`: Protected/Private dashboard routes.
  - `api/`: Backend API routes (when needed).
- `src/components/`: React components (shadcn/ui and custom UI).
- `src/lib/`:
  - `supabase/`: Supabase client and server-side helper initialization.
  - `utils.ts`: General utility functions.
- `src/hooks/`: Custom React hooks (e.g., Auth, Realtime).
- `src/styles/`: Global CSS and Tailwind configurations.
- `middleware.ts`: Auth protection and session management (Supabase SSR).

## Implementation Rules
- Always use TypeScript (`.tsx`) for new files.
- Follow shadcn/ui accessibility and naming conventions.
- Ensure environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) are checked and validated.
- Database changes should be managed via Supabase migrations or Drizzle kit.
- Deployment: Vercel (CI/CD, preview deployments).
