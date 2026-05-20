<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Repository Instructions

## Stack

- Next.js App Router with TypeScript, React, Tailwind CSS, and npm.
- Use Node.js `>=20.9.0`; this repo includes `.nvmrc` for local consistency.
- Keep server-only logic in Server Components, Route Handlers, or files that are not imported by Client Components.

## Commands

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Validate code: `npm run lint`
- Type-check: `npm run typecheck`
- Production build: `npm run build`
- Start production build locally: `npm run start`

## Project Conventions

- Prefer App Router routes under `src/app`.
- Pages and layouts are Server Components by default. Add `"use client"` only for components that need browser APIs, state, effects, or event handlers.
- Put reusable server/domain logic under `src/lib`.
- Use Route Handlers under `src/app/api/**/route.ts` for backend endpoints.
- Do not expose secrets to the browser. Only variables prefixed with `NEXT_PUBLIC_` may be read by Client Components.
- Keep `.env.example` updated when adding required environment variables. Do not commit `.env`, `.env.local`, or Vercel-generated files.

## Deployment Notes

- The intended deployment target is Vercel importing the GitHub repository.
- Configure environment variables in Vercel Project Settings before production deploys.
- Every meaningful change should pass `npm run lint`, `npm run typecheck`, and `npm run build` before pushing.
