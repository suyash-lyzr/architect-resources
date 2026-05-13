# Architect Resources

Standalone frontend-only app showcasing Architect's **Programmatic Pages** (use case landing pages) and **Tutorials** (Tella videos). No backend required.

## Stack

- Vite + React + TypeScript
- React Router
- Plain CSS (no framework)

## Run locally

```bash
cd resources-app
npm install
npm run dev
```

App runs at http://localhost:5174

## Build

```bash
npm run build
```

Outputs static files to `dist/` — deploy anywhere (Vercel, Netlify, S3, etc.). For SPAs, route all paths to `index.html`.

## Structure

- `public/programmatic-pages/` — original HTML use case pages, served as-is and shown via `<iframe>` in the viewer route.
- `src/data.ts` — metadata for programmatic pages and tutorial video list. Edit this file to add/remove entries.
- `src/pages/` — Home, Programmatic Pages list & viewer, Tutorials grid + Tella modal player.
