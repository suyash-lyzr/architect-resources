# Architect Resources

Standalone frontend app showcasing Architect's **Use Cases**, **Tutorials**, and **Landing Pages**. Pure static site, single serverless function for fetching Tella video thumbnails.

## Stack

- Vite + React + TypeScript
- Plain CSS (no framework)
- Vercel Edge function for the Tella thumbnail proxy

## Run locally

```bash
npm install
npm run dev
```

App runs at http://localhost:5174. In dev, `/api/tella-thumb` is served by Vite middleware (see [vite.config.ts](vite.config.ts)).

## Build

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy to Vercel

Zero-config — just import the repo in Vercel and it Just Works™. Configuration in [vercel.json](vercel.json):

- `framework: "vite"` so Vercel runs `npm run build` and serves `dist/`
- [`api/tella-thumb.ts`](api/tella-thumb.ts) is auto-deployed as an Edge function on `/api/tella-thumb`
- HTML pages get a 5-minute browser cache + 1-hour CDN cache with stale-while-revalidate
- `assets/*` gets immutable 1-year caching (Vite fingerprints filenames)

Or via CLI:

```bash
npx vercel       # preview
npx vercel --prod
```

## Project structure

```
api/tella-thumb.ts        Vercel Edge function — proxies Tella OG image
public/
  programmatic-pages/     10 use case HTML landing pages
  landing-pages/          14 marketing/template landing pages
  architect-mascot.svg    Avatar used on tutorial cards
  lyzr-full.webp, lyzr.png
src/
  data.ts                 Use cases, tutorials, landing pages metadata
  pages/Resources.tsx     Main UI (sidebar + tabbed content)
  styles.css              All styles
vite.config.ts            Vite config + dev-only /api/tella-thumb proxy
vercel.json               Vercel framework + cache headers
```

## How the Tella thumbnail proxy works

Tella's `og:image` URLs are signed and short-lived, so we can't store them. Both the Vite dev middleware ([vite.config.ts](vite.config.ts)) and the Vercel Edge function ([api/tella-thumb.ts](api/tella-thumb.ts)) handle a request to `/api/tella-thumb?slug=<tella-slug>` the same way:

1. Fetch `https://www.tella.tv/video/<slug>` server-side
2. Parse the `og:image` meta tag out of the HTML
3. 302-redirect to the signed CDN URL with a 1-hour `Cache-Control` header

The tutorial card `<img>` points at this endpoint; if it fails, the card falls back to a gradient.
