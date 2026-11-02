# PreQuit Landing

The marketing site. Next.js App Router, TypeScript, exported as static HTML.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # writes out/
```

`next.config.ts` sets `output: 'export'`, so the build produces plain static files with no
Node server to run. `PreQuit/infra` mounts `../../preQuitLanding/out` into nginx, which is
why a rebuild is all that is needed to deploy.

Preview the built output exactly as nginx will serve it:

```bash
cd out && python3 -m http.server 4175
```

## Checks

```bash
npm run typecheck
npm run build
```

## Theming

Light and dark are both first-class. Light is a lavender-to-sky gradient hero over white
content; dark swaps every surface for a deep violet-black rather than inverting to white, so
the violet accent reads the same way in both modes.

Colours live as custom properties in `app/globals.css`: the light palette on `:root`, and
only the tokens that change redefined under `[data-theme='dark']`. Nothing hardcodes a
colour, so a component is themed by construction. The `--sky-*` tokens are the hero gradient
specifically, kept separate because that section sits on the gradient rather than on `--page`
and needs its own ink colours for contrast.

## The hero illustration

`public/hero-art.webp` is bottom-right anchored and bleeds off both edges. Its left edge is
feathered with a `mask-image` gradient, and `.sky` paints a blue radial haze on the right that
the artwork's own sky melts into — without that haze the image reads as a pasted-on rectangle
instead of part of the gradient. If the art is ever replaced, re-check `--sky-blue` against the
new image's mid-right colour.

Headings use Newsreader (serif, italic for the emphasised phrase) and UI text uses Inter, both
via `next/font/google`, so they are self-hosted at build time with no runtime font request.

`app/theme/ThemeScript.tsx` renders a small inline script in `<head>`. It runs before first
paint, reads the stored preference, falls back to `prefers-color-scheme`, and sets
`data-theme` on `<html>`. Without this the page would paint light and then snap to dark on
hydration. It is the one place `dangerouslySetInnerHTML` is justified, because the script
has to execute before React exists.

`app/theme/useTheme.ts` drives the toggle: it reads the attribute the script already set
rather than keeping a second source of truth, then writes both the attribute and
`localStorage`. The toggle only renders its icon once mounted, so the server and client
markup agree.

## Account creation

Sign-up and sign-in are owned by `prequitweb`, not this site — the landing page only links out
to them. "Get started" / "Log in" point at `${NEXT_PUBLIC_APP_URL}/sign-up` and
`${NEXT_PUBLIC_APP_URL}/sign-in`. Set `NEXT_PUBLIC_APP_URL` to wherever that app is deployed
(see `.env.example`); it defaults to `http://localhost:3000` for local development against the
root `docker-compose` stack. `app/config/appLinks.ts` is the single place these URLs are built,
so every button reads from one source instead of hardcoding the path.

## Layout

```
app/
├── config/appLinks.ts     where sign-up / sign-in live (the prequitweb app)
├── globals.css            design tokens for both themes
├── layout.tsx             metadata, fonts, viewport theme-colour, theme script
├── page.tsx               composes Nav + Hero + Sections
├── theme/                 no-flash script and the toggle hook
└── components/            Nav, Hero, Sections, each with a CSS module
public/
└── hero-art.webp          the hero illustration
```

CSS Modules rather than a utility framework: the design leans on a small token set and a
handful of layouts, so scoped stylesheets keep the markup readable and add no dependency.
