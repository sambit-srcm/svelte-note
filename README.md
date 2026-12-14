# Note-on (notes-ssr-app)

Note-on is a personal notes app for capturing ideas, meeting takeaways, and everyday reminders — then finding them again when you need them.

Built with SvelteKit SSR. Separate from `prod-react-app` and `my-capacitor-app`.

## Stack

- SvelteKit 3 + Svelte 5
- TypeScript
- `@sveltejs/adapter-node` for production SSR
- File-backed notes store in `.data/notes.json`
- ESLint, Prettier, Husky, lint-staged
- Vitest + Testing Library
- Playwright
- Optional Sentry (`SENTRY_DSN` / `PUBLIC_SENTRY_DSN`)

## Routes

| Path          | Purpose                   |
| ------------- | ------------------------- |
| `/`           | Landing page              |
| `/features`   | Features                  |
| `/pricing`    | Pricing                   |
| `/notes`      | Notes list + delete       |
| `/notes/new`  | Create note               |
| `/notes/[id]` | View / edit / delete note |

## Scripts

```bash
npm run dev           # local SSR dev server
npm run build         # production Node build → build/
npm run preview       # preview production build
npm start             # run adapter-node server
npm run check         # svelte-check
npm run lint          # ESLint
npm run format        # Prettier write
npm run format:check  # Prettier check
npm run test:unit     # Vitest unit + component tests
npm run test:e2e      # Playwright e2e
npm run quality       # check + lint + format:check + unit tests
```

## Docs

- [CONTRIBUTING.md](./CONTRIBUTING.md) — developer workflow and PR checklist

## Notes storage

Notes persist on the server under `.data/notes.json` (gitignored). Seed notes are created on first load.

If you already ran the app with older seed data, delete `.data/notes.json` once to pick up the updated Welcome notes.
