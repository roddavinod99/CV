# Post-launch checklist — Astro rebuild

**Launch date:** 2026-12-17
**Live URL:** https://roddavinod99.github.io/CV/
**Deploy:** push to `main` → `.github/workflows/deploy.yml` → GitHub Pages
(Workflow source: **GitHub Actions**)

---

## 1. Deployment verification (automated)

| Check | Command | Expected |
| --- | --- | --- |
| Production build | `npm run build` | 7 pages built |
| Types / Astro diagnostics | `npm run check` | 0 errors |
| Internal links + fragments | `npm run check:links` | 0 broken; sitemap URLs resolve |
| Functional + a11y suites | `npm test` | 44 passed, 0 failed |
| Performance budgets | `node scripts/lighthouse.mjs` | home Perf ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.05, ≤ 600 KiB |
| Public URLs | `curl -I` each URL below | `200` |

### Public URL contract (must never change)

```
/CV/
/CV/resume.html
/CV/contact.html
/CV/hobbies.html
/CV/Vinod_Kumar_Rodda_Quality_Analyst_Resume.pdf
/CV/sitemap.xml
/CV/robots.txt
```

Additional routes now live: `/CV/privacy.html` (noindex), `/CV/case-study.html`,
`/CV/404.html` (noindex), `/CV/llms.txt`, `/CV/manifest.json`.

---

## 2. Manual checks (30 minutes after deploy)

- [ ] Home page renders with hero image (AVIF/WebP), stats and timeline
- [ ] Theme toggle flips light/dark and persists across a reload
- [ ] Share popover opens and its links target the live URL
- [ ] Resume PDF downloads and is byte-identical to the archived copy
- [ ] Print button on `/CV/resume.html` opens the print dialog
- [ ] `/CV/robots.txt` points to `/CV/sitemap.xml`
- [ ] `/CV/sitemap.xml` lists 5 indexable URLs, each returning `200`
- [ ] GA4 **Realtime** shows the visit within ~30 s (one page view per
      navigation, including view transitions)

---

## 3. Search engines

### Google Search Console

- [ ] Add/verify the property for `https://roddavinod99.github.io/CV/`
- [ ] **Sitemaps** → submit `sitemap.xml`
- [ ] **URL Inspection** → request indexing for `/CV/`, `/CV/resume.html`,
      `/CV/contact.html`, `/CV/hobbies.html`, `/CV/case-study.html`
- [ ] **Pages** → confirm no "Page with redirect" / "Not found" for the URLs
      above; confirm `/CV/privacy.html` and `/CV/404.html` are excluded
- [ ] **Enhancements** → check *Social metadata* and *Site names* (WebSite +
      Person schema from `src/lib/schema.ts`)

### Bing Webmaster Tools

- [ ] Import the site and submit `sitemap.xml`
- [ ] Confirm the same URL set is crawled without errors

### Google Search Console — canonical URLs

`/CV/` is canonical for the home page. Subpages declare their own canonical
(`/CV/resume.html`, …). Do not point any canonical at a URL ending without
`.html` — those do not exist under `build.format: 'file'`.

---

## 4. Analytics (GA4 `G-9ET07EVSZQ`)

- [ ] Realtime → confirm live traffic after the launch
- [ ] **Engagement → Pages and screens** → 5 page views per full navigation
- [ ] **Engagement → Events** → `resume_download`, `print_resume`, `copy_email`,
      `copy_link`, `share`, `email_click`, `phone_click`, `theme_toggle`
- [ ] Mark `resume_download` and `print_resume` as **Key events** if they are
      not already
- [ ] Confirm no double counting on client-side navigations (view transitions)

---

## 5. Regression watch (first 7 days)

- [ ] Re-run `npm test` and `node scripts/lighthouse.mjs` after any change
- [ ] Check Actions tab: both `CI` and `Deploy to GitHub Pages` green on `main`
- [ ] Watch `main` for unexpected commits — the repository is the only deploy path

---

## 6. Rollback

| Situation | Action |
| --- | --- |
| Deploy fails | Fix on `main`; the previous Pages deployment stays live until a new one succeeds |
| Live site broken | Actions tab → redeploy the last successful run |
| Bad content published | `git revert <commit>` on `main` and let CI redeploy |
| Need the pre-Astro site | Branch `archive/pre-rebuild-2026-12-17` (local copy of the old static site) |

---

## 7. Deferred / known items

- Service worker: intentionally skipped — Chrome's install menu no longer
  requires one.
- Consent banner: intentionally skipped — owner-approved exception to the
  `ai-resources.yaml` policy; revisit if EEA/UK traffic grows.
- Legacy static files still present at the repository root (`index.html`,
  `resume.html`, `contact.html`, `hobbies.html`, `style.css`, `Image/`, …):
  they are not published (Pages serves `dist/`), and they remain as history.
  They can be deleted in a follow-up commit once the live site is confirmed
  stable.
