# Contributing to HTTP Reference

Thanks for helping make HTTP easier to understand. **Accuracy is the top priority** of this project, so please read the content rules below.

## Ways to contribute

- **Fix or improve content** (the most valuable contribution). All reference data lives in `lib/data.ts`.
- **Report inaccuracies** using the *Content correction* issue template.
- **Report bugs** or **suggest features** via issues.
- Improve accessibility, performance, docs or tests.

## Content rules

1. Use authoritative sources: [RFC Editor](https://www.rfc-editor.org/), [IANA HTTP registries](https://www.iana.org/assignments/http-status-codes), [WHATWG specs](https://spec.whatwg.org/). MDN is acceptable as a supplementary explanation only.
2. **Never invent** headers, status codes, methods, specs or behaviour. Cite the exact RFC section (e.g. `RFC 9110 §15.5.5`) only after checking it.
3. Prefer current standards (RFC 9110/9111/9112/9113/9114). Clearly label deprecated, obsolete or non-standard items.
4. Write original explanations. Do not paste text from RFCs, MDN or other docs; short quotes must be attributed.
5. Examples must be valid, realistic HTTP.

## Development setup

```bash
git clone https://github.com/OWNER/http-reference.git
cd http-reference
npm install
npm run dev        # http://localhost:3000
```

Before opening a PR run:

```bash
npm run typecheck
npm run build
```

Requires Node.js 18.18 or later (see `.nvmrc`).

## Project layout

| Path | Purpose |
| --- | --- |
| `lib/data.ts` | Reference content, sections and tool list |
| `lib/shell.tsx` | App shell, sidebar, favorites, keyboard shortcuts |
| `lib/search.tsx` | Lazy-loaded global search |
| `lib/ui.tsx` | Shared UI and interactive tools |
| `app/` | Next.js routes (static export) |
| `public/` | Icon and service worker |

## Pull requests

- Keep PRs focused; one topic per PR.
- Describe *what* changed and *why*, and link sources for content changes.
- Tools must run entirely in the browser; do not add network calls that transmit user input.
- Avoid new dependencies unless clearly justified.
- Keep the UI accessible: semantic HTML, keyboard support, adequate contrast.
- Update `CHANGELOG.md` under **Unreleased**.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/) are encouraged (`feat:`, `fix:`, `docs:`, `chore:`).

## Licensing of contributions

By contributing you agree that your contributions are licensed under the project's [MIT License](LICENSE). Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).
