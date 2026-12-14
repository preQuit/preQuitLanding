# PreQuit Landing

Next.js App Router, TypeScript and CSS Modules, exported as static HTML.

## Run and check

```bash
npm install
npm run dev -- --port 3001
npm run typecheck
npm test
npm run build
```

The build writes `out/`. Preview the exported site with:

```bash
python3 -m http.server 4175 --directory out
```

## Design

The landing page is dark-only. `app/globals.css` owns the near-black surface
ladder, hairline borders, white actions, 96px section rhythm and compact radii.
Inter is self-hosted through `next/font/google`, with `calt`, `kern`, `liga`
and `ss03` enabled globally. Cards have no drop shadows. Three red diagonal
stripes appear only in the top hero.

The desktop hero puts the wordmark, text and actions on the left, and an actual
PreQuit Web screenshot on the right. Below 900px these stack. The navigation
becomes a native modal drawer at 768px, with keyboard focus containment, Escape
to close, and scroll locking. Its action becomes solid white when the in-page
primary actions are offscreen, keeping one prominent action per viewport.

## Animated wordmark

`BeamTitle` adapts the GIF-filled title from
`../prequitweb/src/presentation/components/AuthSplit.tsx`. Its bundled Arexa
font comes from `../prequitweb/public/font/arexa/ArexaDemo-Regular.otf`.

The wordmark reveals a GIF automatically on desktop and touch devices. Each
letter has a separate 1.5px white outline above the GIF. Hovering fades the GIF
into darkness; leaving restores it. Reduced-motion visitors see the outlined
wordmark without animated GIFs. Hidden tabs and offscreen titles stop rotation.

Set `NEXT_PUBLIC_GIPHY_API_KEY` in `.env.local` using the same public key as
prequitweb. The key is intentionally a public browser integration and is never
hardcoded into tracked source. The topic pool and G rating match prequitweb.

`app/lib/heroGifs.ts` enforces at most ten discovery requests per seven-day
window, starting with the first visit:

- Reuses the `@prequit/deviceId` identity convention from prequitweb.
- Persists the allowance and GIF pool under `@prequit/landing/heroGifs/v1` in
  localStorage; mirrors the pool into sessionStorage for the browsing session.
- Reserves each request before fetching. Failed requests and duplicate results
  consume allowance too, so a network failure cannot cause unlimited retries.
- Uses Web Locks to serialize updates between tabs and React remounts. When
  persistent storage or locking is unavailable, it makes no new discoveries.
- Shows a cached GIF immediately on repeat visits. While visible, it discovers
  another every 12 seconds until the allowance is spent, then cycles the pool.
- Caches media bytes in browser Cache Storage and displays them through local
  blob URLs. It removes obsolete weekly caches and releases blob URLs on cleanup.

The allowance is per browser profile and origin. Clearing site data creates a
new identity; separate origins cannot share localStorage. Enforcing a quota
across browsers or physical devices would require a server-side identity.

The tests cover concurrent reservations, reloads, session reuse, cached bytes,
failures, duplicates, weekly rollover and unavailable storage/locks.

## Actual application screenshots

`public/screenshots/` contains captures of the real components from the sibling
`prequitweb` project, using sample API responses in an isolated browser context:

- `FeedScreen` at `/feed`, with its real navigation and post cards.
- `SearchScreen` at `/search`, with a sample GRUB query.
- `DirectMessageScreen` at `/chats/preview-chat`.

The live app's layout and styling are unchanged. Each screenshot is labeled
“Sample content” and opens at full size. The capture script uses mocked API
responses and never creates accounts or sends messages to the real backend.

To refresh the assets, install Playwright in a temporary directory, run
prequitweb on port 3101, then run `scripts/capture-screenshots.cjs` with
`PREQUIT_PLAYWRIGHT_PATH` pointing to that Playwright installation. Optionally
set `CHROME_PATH` to a local Chromium/Chrome executable; otherwise Playwright
uses its installed Chromium.

## Account links

Sign-up and sign-in remain owned by `prequitweb`. Set `NEXT_PUBLIC_APP_URL` to
that app's origin; it defaults to `http://localhost:3000`. Every account link
reads from `app/config/appLinks.ts`.
