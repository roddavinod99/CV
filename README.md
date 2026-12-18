# Vinod Kumar Rodda — Portfolio (CV)

Personal portfolio of **Vinod Kumar Rodda**, Quality Analyst (call quality
auditing, RCA, process improvement).

Live site: **https://roddavinod99.github.io/CV/** (GitHub Pages)

Built with [Astro](https://astro.build) as a static site with local Pagefind search.

---

## Quick start

```bash
npm ci          # install exact dependency versions
npm run build   # create the search index; repeat after changing content
npm run dev     # http://localhost:4321/CV/
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload at `/CV/` |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | `astro check` — TypeScript + Astro diagnostics |
| `npm run check:links` | Internal link + fragment checker over `dist/` |
| `npm test` | Playwright smoke + axe-core accessibility suites |

Full gate before shipping (what CI runs):

```bash
npm ci && npm run build && npm run check && npm run check:links && npm test
```

---

## Architecture

```
src/
  data/         single source of truth (person facts, site/nav config)
  lib/          schema.org graph builder + withBase() URL helper
  layouts/      BaseLayout — head, theme, GA4, view transitions
  components/   SeoHead, Header, Footer, ShareMenu, Icon
  pages/        one file per route (+ robots.txt, llms.txt, sitemap.xml endpoints)
  scripts/      site.ts — analytics events, clipboard actions, scroll-spy
  styles/       design tokens, base, components, utilities
  icons/        inline Lucide SVG paths (no CDN runtime)
public/         static assets copied verbatim (images, manifest, resume PDF)
tests/          Playwright smoke + axe-core accessibility specs
scripts/        link checker, Lighthouse budget runner, screenshot generator
```

### Key decisions

| Decision | Why |
| --- | --- |
| `base: '/CV'`, `trailingSlash: 'never'`, `build.format: 'file'` | Keeps every historical URL byte-identical (`/CV/resume.html`, not `/CV/resume`) |
| Static output, no server runtime | A portfolio needs to be fast and unbreakable, not dynamic |
| Facts live in `src/data/person.ts` | One edit updates page copy, JSON-LD, sitemap and OG tags together |
| Inline Lucide SVGs from pinned `lucide-static` | Removes a 122 KB CDN dependency and a render-blocking request |
| Custom `src/pages/sitemap.xml.ts` | `@astrojs/sitemap` always writes `sitemap-index.xml` + `sitemap-0.xml` and derives URLs from route paths (`/resume`), which 404s with `build.format: 'file'`. The endpoint emits the canonical `/CV/sitemap.xml` with real `.html` URLs |
| GA4 `send_page_view: false` + manual `page_view` | The view-transition router swaps pages without a full load; manual tracking counts each view exactly once |

### Routes

| URL | Source | Notes |
| --- | --- | --- |
| `/CV/` | `src/pages/index.astro` | Hero, stats, experience, skills, contact |
| `/CV/resume.html` | `src/pages/resume.astro` | Print / Save-as-PDF button |
| `/CV/contact.html` | `src/pages/contact.astro` | Contact details and actions |
| `/CV/hobbies.html` | `src/pages/hobbies.astro` | Hobbies & interests |
| `/CV/case-study.html` | `src/pages/case-study.astro` | KPI dashboard case study |
| `/CV/privacy.html` | `src/pages/privacy.astro` | `noindex` |
| `/CV/404.html` | `src/pages/404.astro` | `noindex` |
| `/CV/sitemap.xml` | `src/pages/sitemap.xml.ts` | 5 indexable URLs |
| `/CV/robots.txt` | `src/pages/robots.txt.ts` | Points at `/CV/sitemap.xml` |
| `/CV/llms.txt` | `src/pages/llms.txt.ts` | Plain-text summary for AI crawlers |

---

## Design

- Palette: `#27374D` navy · `#526D82` slate · `#9DB2BF` muted · `#DDE6ED` mist
- Type: Sora headings, Inter body text and JetBrains Mono controls via Google Fonts.
- Brand Light and Brand Dark follow the system preference until you choose a palette.
  The bottom-left button opens 32 more color schemes inspired by
  [Astro Palette](https://github.com/joshruggles/astro-palette#license).
  Type to filter, preview with ↑/↓, save with Enter or cancel with Escape.
  Color values live in `public/css/palette.css`, brand and shared roles in
  `src/styles/tokens.css`, and names in `src/lib/palette.ts`.
- Open Search with Ctrl/Cmd+K. Use ↑ at the empty prompt to recall chosen searches.
  The development server uses the last index built in `dist/pagefind/`.
- Inline Lucide icons, `prefers-reduced-motion` respected, print stylesheet
  included, skip link and visible focus rings for keyboard users

---

## Deploy

Push to `main` — `.github/workflows/deploy.yml` runs the full test gate, builds
with `withastro/action`, and publishes `dist/` through `actions/deploy-pages`.

- Pages source: **GitHub Actions** (Settings → Pages → Build and deployment)
- Least privilege: `contents: read` for build, `pages: write` + `id-token: write`
  only on the deploy job
- `.github/workflows/ci.yml` runs the same checks on every branch and pull request
- Rollback: redeploy the previous commit from the Actions tab, or
  `git revert` the offending commit on `main` and let CI redeploy

### Branches

| Branch | Purpose |
| --- | --- |
| `main` | Deployed source of truth |
| `archive/pre-rebuild-2026-12-17` | Snapshot of the pre-Astro static site |
| `rebuild/astro-v2` | Original rebuild branch, merged into `main` |

---

## Analytics

GA4 property `G-9ET07EVSZQ`. Page views are sent on `astro:page-load`; custom
events: `resume_download`, `print_resume`, `email_click`, `phone_click`,
`copy_email`, `copy_link`, `share`, `linkedin_click`, `github_click`,
`outbound_click`, `theme_toggle`.

No consent banner: owner-approved exception, documented in `ai-resources.yaml`
(local reference copy, intentionally not committed). Revisit if EEA/UK traffic
grows.

---

## Notes

- Contact actions are plain `mailto:` / `tel:` links plus copy-to-clipboard —
  no backend or form service.
- Share menus build share-intent URLs at runtime from `location.href`, with
  native Web Share and copy-link fallbacks.
- Local-only tooling (`.agents/`, `.superpowers/`, `opencode.json`,
  `ai-resources.yaml`, build and test output) is git-ignored.
