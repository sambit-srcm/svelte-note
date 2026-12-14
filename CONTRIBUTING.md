# Contributing to Note-on

Thanks for helping improve Note-on. Follow these conventions so web and future Capacitor clients stay maintainable.

## Prerequisites

- Node.js 22+
- npm 10+

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Quality gates

Run before opening a PR:

```bash
npm run quality
```

This runs typecheck, ESLint, Prettier check, and unit/component tests.

Additional commands:

| Script              | Purpose                       |
| ------------------- | ----------------------------- |
| `npm run lint`      | ESLint + Prettier check       |
| `npm run format`    | Write Prettier formatting     |
| `npm run test:unit` | Vitest unit + component tests |
| `npm run test:e2e`  | Playwright end-to-end tests   |
| `npm run build`     | Production SSR build          |

## Git hooks

Husky runs `lint-staged` on commit (ESLint + Prettier on staged files). CI enforces the same gates and must pass before merge.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat: add note search
fix: preserve note body whitespace
test: cover note delete action
chore: bump playwright
docs: update contributing guide
```

## Branch naming

```text
feature/note-search
fix/empty-note-validation
refactor/notes-repository
test/notes-e2e
```

## Pull request checklist

- [ ] Clear description and motivation
- [ ] `npm run quality` passes locally
- [ ] Tests added/updated for behavior changes
- [ ] No secrets committed
- [ ] UI changes include screenshots when useful
- [ ] Native/Capacitor impact called out when relevant

## Architecture expectations

1. Keep business logic out of Svelte components.
2. Keep server-only code under `#lib/server`.
3. Prefer `load()` for web SSR data; use `/api` for mobile clients when added.
4. Validate untrusted input (Zod once introduced).
5. Do not import server modules into browser code.
6. Keep Capacitor/native integrations behind `#lib/platform` adapters when added.

## Monitoring

Set `SENTRY_DSN` and `PUBLIC_SENTRY_DSN` in `.env` to enable Sentry. Without them, Sentry stays inactive.
