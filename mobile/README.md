# Note-on mobile (Capacitor shell)

This folder wraps Note-on in native Android and iOS apps.

The native app **bundles a static build** of the SvelteKit app (HTML, CSS, JS) and **hydrates its data
from the Note-on JSON API** (`/api/*`) on the server. The web app keeps using SSR on Vercel; mobile is a
client-rendered SPA built from the same source.

```
Phone (Capacitor WebView)                 Server (Vercel, or local dev server)
  bundled HTML/CSS/JS  --- fetch --->     /api/notes, /api/notes/[id], /api/stats
  origin: https://localhost               CORS allows the Capacitor origins
```

## How the two builds differ

|           | Web                    | Mobile                                          |
| --------- | ---------------------- | ----------------------------------------------- |
| Command   | `npm run build`        | `npm run build:mobile` (repo root)              |
| Adapter   | `adapter-vercel` (SSR) | `adapter-static` (SPA fallback) -> `mobile/www` |
| Rendering | Server + hydration     | Client only (`ssr = false`)                     |
| API base  | same-origin (`''`)     | `VITE_API_BASE` (required, baked at build)      |

## Prerequisites

| Target  | Needs                                                          |
| ------- | -------------------------------------------------------------- |
| Android | Android Studio (bundles JDK + SDK) and an AVD emulator         |
| iOS     | macOS, full Xcode (not just Command Line Tools), iOS simulator |

## Test locally (file store, no deploy needed)

1. Start the API/web server so the emulator can reach it (repo root):

   ```bash
   npm run dev:mobile      # vite dev --host, http://localhost:5173
   ```

2. Build the bundle, sync, and open the IDE (in `mobile/`):

   ```bash
   npm install
   npm run android:local   # API at http://10.0.2.2:5173 (emulator -> your Mac)
   npm run ios:local       # API at http://localhost:5173
   ```

3. Press Run in Android Studio / Xcode.

Notes you create in the app are saved by the dev server in `.data/notes.json`, so they also show up
on `http://localhost:5173/notes` in your browser. Changing web UI code means re-running the script
(the bundle is rebuilt and synced). API changes apply immediately.

## Run on a physical iPhone

The phone can't reach `localhost`, so the bundle is built against your Mac's Wi-Fi IP.

1. Put the iPhone and the Mac on the same Wi-Fi network.
2. Start the dev server in the repo root: `npm run dev:mobile`.
3. In `mobile/`, run `npm run ios:device` (detects the IP, checks the server, builds, syncs, opens Xcode).
4. In Xcode: select the **App** target -> Signing & Capabilities -> tick _Automatically manage signing_, pick your
   Apple ID team, and change the bundle identifier to something unique (e.g. `com.<yourname>.noteon`).
   Keep `appId` in `capacitor.config.ts` in sync with it.
5. On the iPhone enable **Settings -> Privacy & Security -> Developer Mode** (restarts the phone), connect via USB,
   and choose the iPhone as the run destination.
6. Press Run. On first launch trust the developer profile at **Settings -> General -> VPN & Device Management**,
   and allow **Local Network** access when iOS asks.

If the phone shows "Can't reach Note-on", check that both devices are on the same network, the dev server was
started with `npm run dev:mobile`, and the macOS firewall isn't blocking Node.

## Against the deployed API

```bash
npm run android   # API at https://svelte-note.vercel.app
npm run ios
```

This needs the `/api/*` routes deployed. Note that Vercel currently uses an in-memory notes store, so data
resets between serverless instances until a real database is added.

## Notes

- `VITE_API_BASE` is read both by the web build and by `capacitor.config.ts`. The scripts set it for both;
  if you run `cap sync` by hand, export it first.
- Plain-HTTP APIs are only enabled for local development (`androidScheme: http`, cleartext, iOS local
  networking). Production uses HTTPS only.
- `appId` is `com.noteon.app`; change it in `capacitor.config.ts` before publishing.
- `mobile/www` is generated and gitignored. This folder is excluded from root ESLint/Prettier and Vercel uploads.
