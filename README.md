# prashamsaa.com.np

Personal portfolio of **Prashamsa Aryal** — AI & Full-Stack Engineer.

Built with React 19, Vite, Tailwind CSS v4, GSAP and Motion.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Deploy

Deployed on **Vercel** at [prashamsaa.com.np](https://prashamsaa.com.np).
Pushes to `main` trigger a production deployment.

`vercel.json` pins the Vite framework preset and rewrites all non-asset
routes to `/index.html`, so client-side routes such as `/my-art` work on
direct visits and refreshes.

## Structure

- `src/App.tsx` — page composition and scroll-driven scene transitions
- `src/components/` — sections, pixel mascot, art gallery, paint-brush transition
- `src/data/` — portfolio content (`portfolioData.ts`) and artworks (`artworks.ts`)
- `public/` — images, art-supply icons and generated videos
