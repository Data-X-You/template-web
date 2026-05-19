# template-web

> Data X You — Web app starter

Next.js 16 · React 19 · TypeScript 5.8 · Tailwind 4 · Supabase · tRPC v11 · Zod 3.24

## Quick start

Click **Use this template** on GitHub, create your repo, then:

```bash
pnpm install
cp .env.example .env.local   # fill in your Supabase keys
pnpm dev
```

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.1 (App Router) |
| Language | TypeScript 5.8 (strict) |
| Styling | Tailwind CSS 4.1 (CSS-first) |
| Database | Supabase (Postgres + RLS) |
| Auth | Supabase Auth (SSR cookies) |
| API | tRPC v11 + TanStack Query v5 |
| Validation | Zod 3.24 |
| Linting | ESLint 9 flat config |
| Formatting | Prettier 3 |
| Testing | Vitest 3 |
| Deploy | Vercel |

## Project structure

```
src/
  app/              # Next.js App Router pages + layouts
  lib/
    supabase/       # Browser + server Supabase clients
  server/
    trpc.ts         # tRPC init, context, procedure helpers
    routers/        # tRPC routers (_app.ts is the root)
```

## Secrets

Set in `.env.local` — never commit these:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

For GitHub Actions deployments, also add as repository secrets:
`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`

## Security defaults

- RLS must be enabled on every Supabase table (no exceptions)
- Auth via HTTPOnly cookies — never localStorage
- All user input validated with Zod before any DB write
- Service role key is server-side only
