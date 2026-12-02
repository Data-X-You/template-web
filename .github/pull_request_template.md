## Summary

<!-- What does this change, and why? -->

## Type of change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Refactor
- [ ] Documentation / chore

## Affected areas

- [ ] Pages and components (`src/app`, `src/components`)
- [ ] Server code and Supabase clients (`src/lib`, `src/proxy.ts`)
- [ ] Database (`supabase`)
- [ ] Docs (`docs`, `CLAUDE.md`, `README.md`)
- [ ] CI and repo config (`.github`, `package.json`, `next.config.ts`)

## Checklist

- [ ] `pnpm check` passes (format, lint, typecheck, tests, copy rules)
- [ ] New tables have RLS, grants, policies and a test in `supabase/tests/`
- [ ] `pnpm db:types` re-run and committed after schema changes
- [ ] No secrets committed; new env vars added to `.env.example` and Vercel
- [ ] UI changes checked in the Vercel preview, at phone width too
- [ ] Docs and `CLAUDE.md` updated if a decision or the phase changed
- [ ] No AI attribution in commits or in this description

## Screenshots

<!-- For UI changes: before and after. -->

## Related issues

<!-- Closes #123 -->
