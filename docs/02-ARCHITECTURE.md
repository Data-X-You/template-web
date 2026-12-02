# Architecture

## 1. System overview

TODO: the pieces and how they talk to each other.

## 2. Stack

See the README for versions. Changes to the stack get an ADR below.

### Environments

| Environment | Supabase project | Where it runs |
| --- | --- | --- |
| development | `TODO` | Local, Vercel previews |
| production | `TODO` | Vercel production |

A client must never be able to reach production from a development build. Configuration has no defaults or fallbacks: a missing value fails at startup.

## 3. Architecture decision records

Number them and never reuse a number. When a decision is reversed, mark the old one `(REVISED)` and explain why in place.

### ADR-001: Supabase for database, auth and storage

- **Decision:** Postgres with row-level security on every table is the authorization layer. The browser and app only ever hold the publishable key.
- **Why:** TODO
- **Consequences:** every table needs RLS, grants, policies and a policy test in the same pull request.

## 4. Data model

TODO: tables, what each one is for, and who can read or write it.
