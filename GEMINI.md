# Project Mandates: Universal Agency Stack

## Core Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (Strict mode, no `any`)
- **Styling:** Tailwind CSS (No inline styles)
- **UI:** shadcn/ui (New York style, Zinc base, CSS variables)
- **CMS:** Sanity (GROQ, `next-sanity`, real-time preview)
- **State/Data:** TanStack Query (Server state), Zustand (Client state)

## Architectural Patterns
- **API Calls:** Use TanStack Query hooks. No direct `fetch` in components.
- **Sanity:** Use GROQ for queries. All Sanity types must be generated/typed.
- **Components:** Functional components with named exports. Use shadcn primitives.
- **Structure:** 
  - `src/app/`: Routes and layouts
  - `src/components/`: Reusable UI components
  - `src/hooks/`: Custom React hooks
  - `src/lib/`: Utilities and Sanity client
  - `src/store/`: Zustand stores

## Implementation Rules
- Always use TypeScript (`.tsx`) for new files.
- Follow shadcn/ui accessibility and naming conventions.
- Ensure environment variables (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`) are checked/validated.
- Deployment: Vercel (CI/CD, preview deployments)
