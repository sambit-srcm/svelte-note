# Note-on (notes-ssr-app)

Note-on is a personal notes app for capturing ideas, meeting takeaways, and everyday reminders — then finding them again when you need them.

Built with SvelteKit SSR. Separate from `prod-react-app` and `my-capacitor-app`.

## Stack

- SvelteKit 3 + Svelte 5
- TypeScript
- `@sveltejs/adapter-vercel` for Vercel SSR (web)
- `@sveltejs/adapter-static` for the Capacitor bundle (`mobile/`)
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

## JSON API

Pages load data through a typed client (`src/lib/api/notes-client.ts`) that calls these routes, so web (SSR) and mobile (static bundle) share one data path.

| Method | Path              | Result                              |
| ------ | ----------------- | ----------------------------------- |
| GET    | `/api/notes`      | `{ notes }`                         |
| POST   | `/api/notes`      | `201 { note }`                      |
| GET    | `/api/notes/[id]` | `{ note }` or `404`                 |
| PUT    | `/api/notes/[id]` | `{ note }`                          |
| DELETE | `/api/notes/[id]` | `204`                               |
| GET    | `/api/stats`      | `{ stats: { total, latestTitle } }` |

Errors are `{ error: { code, message } }`. Mutating requests must send `content-type: application/json`
(SvelteKit's CSRF check rejects cross-origin writes that could skip a CORS preflight).

CORS is enabled for `/api/*` for the Capacitor origins (`https://localhost`, `http://localhost`,
`capacitor://localhost`). Add more with `CORS_ALLOWED_ORIGINS` (comma-separated).

## API request logs

Every `/api/*` request writes one structured JSON line (Vercel: Project -> Logs -> Runtime Logs;
locally: the terminal running the dev server):

```json
{
	"event": "api_request",
	"level": "info",
	"method": "PUT",
	"route": "/api/notes/[id]",
	"status": 200,
	"durationMs": 13,
	"client": "mobile",
	"origin": "capacitor://localhost"
}
```

- `client` is `web`, `mobile` or `unknown`. The apps send an `x-note-on-client` header; older mobile builds
  are recognised by their Capacitor `origin`. The label is for debugging only, never for authorization.
- `route` is the route pattern, so note ids, titles and bodies are never logged.
- Filter in Vercel with `"client":"mobile"` or `"status":500`. `OPTIONS` lines are CORS preflights
  (cross-origin callers such as the mobile app).

## Mobile (Capacitor)

`mobile/` bundles a static build of this app (`npm run build:mobile`, needs `VITE_API_BASE`) that hydrates from the API above.
See [mobile/README.md](./mobile/README.md).

## Scripts

```bash
npm run dev           # local SSR dev server
npm run build         # production Vercel build
npm run dev:mobile    # dev server reachable from an emulator (--host)
npm run build:mobile  # static bundle -> mobile/www (VITE_API_BASE required)
npm run preview       # preview production build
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
