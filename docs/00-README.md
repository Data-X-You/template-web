# Project documentation

The docs are the contract for this project. Read them before proposing changes, and change them in the same pull request as the code when a decision changes.

## Document set

| File | What it holds |
| --- | --- |
| `01-PRD.md` | The problem, who it is for, scope and non-goals |
| `02-ARCHITECTURE.md` | Stack, environments, decisions (ADRs) and the data model |
| `03-PHASE-PLAN.md` | Phases, their tasks and acceptance criteria |
| `04-OPEN-QUESTIONS.md` | What is deliberately unresolved, and what was decided |

## The one-paragraph version

TODO: what this is, who it is for, and the one thing it must do well.

## Hard constraints

- TODO: budget, launch date, platforms, legal or brand rules that are not up for debate.
- User-facing copy never uses em dashes. Use a period, comma or colon.

## Accounts already in hand

| Service | Account / project | Notes |
| --- | --- | --- |
| GitHub | `Data-X-You/TODO` | |
| Supabase | dev `TODO`, prod `TODO` | Project refs |
| Vercel | TODO | Connected to the repo; pushes to `main` deploy |
| Domain | TODO | Registrar and DNS host |

## How to use these docs

- An ADR is a decision, not a suggestion. If one looks wrong, raise it; do not quietly build something different.
- Anything deferred gets written into `04-OPEN-QUESTIONS.md`.
- Keep `CLAUDE.md` at the repo root in step with the current phase.
