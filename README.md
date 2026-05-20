# Vercel Testbed

A small Next.js + TypeScript App Router project for testing a Codex-first workflow that can be pushed to GitHub and imported into Vercel.

## What Is Included

- A server-rendered homepage at `/`
- A backend Route Handler at `/api/status`
- Environment variable plumbing through `TESTBED_GREETING`
- A deploy-safe placeholder integration URL through `TESTBED_INTEGRATION_URL`
- Repo-specific Codex instructions in `AGENTS.md`

## Local Setup

Use Node.js `>=20.9.0`.

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

## Vercel Deployment

1. Push this repository to GitHub.
2. Import the GitHub repository into Vercel as a Next.js project.
3. Add the environment variables from `.env.example` in Vercel Project Settings.
4. Let Vercel create preview deployments for branches and production deployments from the selected production branch.
