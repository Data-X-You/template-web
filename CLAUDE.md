# CLAUDE.md

Standing rules for every session in this repository. Fill in the TODOs when the project starts, and keep "Where we are" current.

## What this is

TODO: one paragraph. Who it is for, what it does, and what is out of scope.

## Where we are

- **Done:** nothing yet. The repo is a fresh copy of the Data X You web template.
- **Next:** Phase 0 in `docs/03-PHASE-PLAN.md`.

## The docs are the contract

Read `docs/` before proposing changes. `docs/00-README.md` is the map. The ADRs in `docs/02-ARCHITECTURE.md` are decisions, not suggestions: if you believe one is wrong, say so and stop; do not quietly build something different. `docs/04-OPEN-QUESTIONS.md` lists what is deliberately unresolved. Anything deferred gets written there, not left in your head.

## Where things live

- `src/app/`: pages, layouts, route handlers (Next.js App Router).
- `src/lib/site.ts`: business facts (name, contact, description). One source for every page and the structured data.
- `src/lib/env.ts`: environment values. `src/lib/supabase/`: browser, server, admin and session clients.
- `src/proxy.ts`: Supabase session refresh (Next.js 16 renamed middleware to proxy).
- `supabase/migrations/`, `supabase/tests/`: schema and access-rule tests.
- `scripts/`: repo checks. Keep scripts as files here rather than long inline commands.

## How we work

- Check before finishing: `pnpm check` (format, lint, typecheck, tests, copy rules) and `pnpm build`.
- Small commits, one logical change each. The message says what and why.
- Work on a branch and open a pull request. CI must pass before merging to `main`.
- Server Components by default; add `'use client'` only where needed. Validate every input with Zod before it reaches the database.
- Do not delete users, files or data without asking the owner first.

## Attribution

Never add AI attribution anywhere. No Co-Authored-By trailers, no "Generated with Claude Code", no robot emoji, no "AI-assisted" notes: not in commit messages, pull request descriptions, code comments, README files or docs. `.claude/settings.json` turns off the automatic trailers, and the commit-msg hook and CI reject them. This rule also covers text you write yourself.

## Database rules

- Every schema change is a migration file under `supabase/migrations/`. Never click-edit the schema in the Supabase dashboard.
- **Every new table needs, in the same PR:** RLS enabled (nothing readable by default), explicit GRANTs (new Supabase projects grant the API roles nothing), explicit policies, and a test in `supabase/tests/` that tries each operation as each role. A table without a passing test is treated as an open table. Copy `profiles` as the pattern.
- Use `(select auth.uid())` in policies; never hard-code ids.
- After a schema change, run `pnpm db:types` and commit `src/lib/supabase/database.types.ts`.
- Push to production only deliberately: `supabase db push --dry-run` first, and confirm which project is linked.

## Environment and secrets

- Environment values have no fallbacks by design (`src/lib/env.ts`). Missing configuration must fail loudly; never add a default to make an error go away.
- Only the publishable key reaches the browser. The secret key is used only in `src/lib/supabase/admin.ts`, which imports `server-only`. Never print or commit a secret.

## Copy

User-facing copy never uses em dashes (owner preference). Use a period, comma or colon instead. This covers page text, titles, meta descriptions, form labels, emails and any string a visitor can see. Code comments and docs are exempt. `pnpm check:copy` enforces it in `src/`.

## Services and decisions

- GitHub: `Data-X-You/TODO`. Vercel project: TODO. Domain: TODO.
- Supabase project refs: dev `TODO`, prod `TODO`. `.env.local` points at dev.
- Things only the owner can do: TODO (domain and DNS, paid accounts, legal pages, anything customer-facing that needs their voice).
