# Askwell

An AI support chat widget for any website. See `docs/project.md` for what we build and `docs/plan.md` for the phases.

## Layout

| Path | What |
|---|---|
| `apps/web` | Next.js app (App Router, TypeScript, Tailwind) |
| `apps/widget` | Vanilla TS loader, bundled to `apps/widget/dist/widget.js` |
| `packages/shared` | Shared contract: types, API shapes, plan limits, `APP_NAME` |
| `packages/db` | Generated Supabase types + pglite test helper (Phase 1) |
| `supabase/migrations` | SQL migrations |

## Install

Needs Node 26 (see `.nvmrc`) and pnpm 10 (pinned in `package.json`; `corepack enable` picks it up).

```bash
pnpm install
cp .env.example .env.local   # fill in values as phases need them
```

## Run

```bash
pnpm dev     # web app on http://localhost:3000, widget rebuilds on change
```

## Checks

All must pass before a PR.

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Deploy

Vercel builds `apps/web` (Root Directory `apps/web`) with a preview per PR.
