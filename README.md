<div align="center">

# HTTP Reference

**A fast, searchable, offline-capable reference for HTTP, in the spirit of DevDocs and MDN.**

[![CI](https://github.com/OWNER/http-reference/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/http-reference/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

</div>

## Features

- **Reference:** status codes, methods, headers and MIME types with descriptions, examples and RFC/spec citations.
- **Search:** global search with `/` or `Ctrl/Cmd+K`, highlighted matches, keyboard navigation and recent searches.
- **Organisable:** collapsible sidebar tree with its own filter, plus favorites and recently viewed pages (stored locally).
- **Tools:** Status Code Lookup, URL Parser, Cache-Control Builder and Cookie Builder. Everything runs in your browser; **no input is ever transmitted**.
- **Fast and offline:** static export, lazily loaded search index, service worker caching, installable PWA.
- **Accessible and themed:** semantic HTML, keyboard support, light/dark themes, responsive layout.

## Tech stack

Next.js (App Router, static export), React, TypeScript, Tailwind CSS, Lucide icons. No database.

## Quick start

```bash
git clone https://github.com/OWNER/http-reference.git
cd http-reference
npm install
npm run dev
```

Open <http://localhost:3000>. Requires Node.js 18.18+ (see `.nvmrc`).

| Script | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Static production build into `out/` |
| `npm start` | Serve `out/` locally |

## Deployment

Set the public URL (used by the sitemap) and build:

```bash
NEXT_PUBLIC_SITE_URL=https://your.domain npm run build
```

Upload `out/` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3). When deploying under a sub-path, set `basePath` in `next.config.mjs`.

## Adding or correcting content

All reference content is in [`lib/data.ts`](lib/data.ts). Add an entry to the relevant array and the page, search, sidebar and sitemap update automatically. Content must come from authoritative sources and cite the exact specification section; see [CONTRIBUTING.md](CONTRIBUTING.md).

## Roadmap

- [ ] Articles: authentication, cookies, caching, CORS, HTTP versions, concepts
- [ ] Header Builder, HTTP request/response formatters, MIME finder, CORS config generator
- [ ] "On this page" outline and per-entry spec panel
- [ ] Larger status code, header and MIME datasets
- [ ] PNG icons for broader PWA install support

## Project policies

[Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Changelog](CHANGELOG.md)

## Sources and attribution

Content is written from, and links to, the [IETF RFC Editor](https://www.rfc-editor.org/), [IANA registries](https://www.iana.org/protocols), and [WHATWG](https://spec.whatwg.org/) specifications, with [MDN Web Docs](https://developer.mozilla.org/) as supplementary reading. Explanations are original; specifications remain the property of their respective authors and organisations. This project is not affiliated with the IETF, IANA, WHATWG or Mozilla.

## License

[MIT](LICENSE) © 2026 Muhammad Hasan Zarif
