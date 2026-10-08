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

Light and dark are both first-class. Light is the Runway-style white; dark replaces every
bright surface with pure black (`#000`), as specified.

Colours live as custom properties in `app/globals.css`: the light palette on `:root`, and
only the tokens that change redefined under `[data-theme='dark']`. Nothing hardcodes a
colour, so a component is themed by construction.

`app/theme/ThemeScript.tsx` renders a small inline script in `<head>`. It runs before first
paint, reads the stored preference, falls back to `prefers-color-scheme`, and sets
`data-theme` on `<html>`. Without this the page would paint light and then snap to dark on
hydration. It is the one place `dangerouslySetInnerHTML` is justified, because the script
has to execute before React exists.

`app/theme/useTheme.ts` drives the toggle: it reads the attribute the script already set
rather than keeping a second source of truth, then writes both the attribute and
`localStorage`. The toggle only renders its icon once mounted, so the server and client
markup agree.

## Layout

```
app/
├── globals.css            design tokens for both themes
├── layout.tsx             metadata, viewport theme-colour, theme script
├── page.tsx               composes Nav + Hero + Sections
├── theme/                 no-flash script and the toggle hook
└── components/            Nav, Hero, Sections, each with a CSS module
```

CSS Modules rather than a utility framework: the design leans on a small token set and a
handful of layouts, so scoped stylesheets keep the markup readable and add no dependency.
