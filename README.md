# HTTP Reference
Next.js (App Router) + TypeScript + Tailwind static reference site. All content lives in `lib/data.ts`.
## Develop
`npm install && npm run dev` → http://localhost:3000
## Build & deploy
`NEXT_PUBLIC_SITE_URL=https://your.domain npm run build` produces a static site in `out/`.
Upload `out/` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3). `npm start` serves it locally.
Offline: a service worker (`public/sw.js`) caches visited pages and assets.
## Adding content
Append entries to the arrays in `lib/data.ts`; pages, search and sitemap pick them up automatically. Cite RFC section numbers only after verifying them.
## Organising & speed
- Sidebar is a collapsible tree (state remembered) with its own filter; star pages to pin Favorites, and the last pages you viewed appear under Recent (all stored locally).
- The search index loads lazily (prefetched after first paint), so first load stays small. Pages are pre-rendered; a service worker serves repeat visits from cache.
