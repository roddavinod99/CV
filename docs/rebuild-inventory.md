# Pre-rebuild inventory — archive snapshot (2026-12-17)

Migration source inventory for the Astro rebuild. Written on branch
`archive/pre-rebuild-2026-12-17` after the archive commit; line numbers and
byte sizes below refer to the archived files (the dirty Phase-1+2 working
tree committed unchanged in content).

- Live base (main HEAD before archive): `80c88f35c6361419cb6b1e5ac84b6cbe9d51642e`
  (`80c88f3 Remove sitemap.xsl - served as application/xml, confuses Google sitemap parser`)
- Archive commit (this branch, first commit): `9b5704f archive: pre-rebuild site (Phase 1+2 state)`
- Environment recorded (Step 1): Node `v26.12.1` (≥ 22 locally; CI pins 24), npm `11.12.0`.
  Initial `git status --short`: modified `.gitignore`, `README.md`, `contact.html`,
  `hobbies.html`, `index.html`, `manifest.json`, `resume.html`, `style.css`;
  untracked `404.html`, `llms.txt`, `Image/icon-192.png`, `Image/icon-512.png`,
  `Image/og-image.png`, `Image/vinod-kumar-rodda-520.png`,
  `Image/vinod-kumar-rodda-520.webp`. All 15 files were committed on the
  archive branch; `main` itself was not modified.

## URLs that must not change (Global Constraints)

Public URLs MUST NOT change — Astro must use `base: '/CV'` and
`build.format: 'file'` so pages still emit `.html` files:

- `/CV/`
- `/CV/resume.html`
- `/CV/contact.html`
- `/CV/hobbies.html`
- `/CV/Vinod_Kumar_Rodda_Quality_Analyst_Resume.pdf`
- `/CV/sitemap.xml`
- `/CV/robots.txt`

Other public files present in the archived site (preserve by default unless a
later task explicitly changes them): `/CV/404.html`, `/CV/llms.txt`,
`/CV/manifest.json`, `/CV/Image/og-image.png`, `/CV/Image/icon-192.png`,
`/CV/Image/icon-512.png`, `/CV/Image/vinod-kumar-rodda-520.webp`,
`/CV/Image/vinod-kumar-rodda-520.png`, `/CV/Image/doodle-reading.svg`,
`/CV/Image/Vinod Kumar Rodda.png` (original portrait source file name contains spaces).

Current `sitemap.xml` (2097 B, 4 urls exactly): `https://roddavinod99.github.io/CV/`,
`https://roddavinod99.github.io/CV/resume.html`,
`https://roddavinod99.github.io/CV/contact.html`,
`https://roddavinod99.github.io/CV/hobbies.html`.
Current `robots.txt` (142 B): `User-agent: *`, `Allow: /`,
`Sitemap: https://roddavinod99.github.io/CV/sitemap.xml`.

GA4 measurement ID stays `G-9ET07EVSZQ` (present in every HTML page).
No consent banner (documented exception in plan/README).

## Page inventory — sections / headings with source lines

Line numbers are 1-based in the archived files.

### index.html — 474 lines, 28005 B, SHA256 `4698c9ebb8dd332c2a8079e172ff52b6c247fbd9a8a1679c2a6b3bba47078602`

- L16 `<title>Vinod Kumar Rodda - Quality Analyst</title>`
- L39, L56: two `application/ld+json` blocks — WebSite (L39) and Person (L56); see “Facts” below.
- L118 skip-link `#main`; L123–134 header brand + primary nav
  (`#experience` Experience, `#achievements` Impact, `#skills` Skills,
  `#education` Education, `#websites` Websites, `hobbies.html` Hobbies, `contact.html` Contact).
- L141 `<section class="hero" id="top" aria-labelledby="hero-title">`
  - L144 badge: `Open to Quality Analyst roles`
  - L145 `<h1 id="hero-title">Quality Analyst turning calls into <span class="accent">coaching &amp; results.</span></h1>`
  - L146 hero-role: `Call Quality Auditing | RCA | Process Improvement`
  - L147 hero-desc (full text in “Facts” below)
  - L149–150 actions: `Get in Touch` (`#contact`), `Download Resume` (PDF, `download`)
  - L152–170 hero-socials + `<details class="share">` share menu
    (`data-native-share`, `data-share=linkedin|x|whatsapp|facebook|telegram`, `data-copy-link`)
  - L172–187 profile card: L174–177 `<picture>` WebP `Image/vinod-kumar-rodda-520.webp` /
    PNG `Image/vinod-kumar-rodda-520.png`, alt `Portrait of Vinod Kumar Rodda`, 520×520;
    L180–181 `Vinod Kumar Rodda` / `Essencea Infoserv | Hyderabad`;
    L184–185 chips `95%+ audit accuracy`, `30+ audits / day`
- L192–199 stats strip (not a `<section>`): `3+ yrs / QA experience`,
  `30+ / day / call audits`, `95%+ / audit accuracy`, `25+ / agents coached`
- L202 `<section id="experience" aria-labelledby="experience-title">`, L204 `<h2 id="experience-title">Work experience</h2>`
  - L209–211 `Jan 2023 - Feb 2026` / `<h3>Call Quality Analyst</h3>` / `Essencea Infoserv | Gachibowli, Hyderabad`; bullets L213–218
  - L224–226 `Aug 2022 - Jan 2023` / `<h3>Customer Care Professional</h3>` / `Essencea Infoserv | Gachibowli, Hyderabad`; bullets L228–230
- L238 `<section id="achievements">`, L240 `<h2 id="achievements-title">Key achievements</h2>`; cards L243–246
- L251 `<section id="process">`, L253 `<h2 id="process-title">How I audit</h2>`
  - L256 comment: Open Doodles “Reading Side” by Pablo Stanley (CC0, opendoodles.com)
  - L257 doodle `<img src="Image/doodle-reading.svg" … width="1024" height="768">`
  - L259–262 step cards: `Sample &amp; listen`, `Score the framework`, `Find the root cause`, `Coach &amp; re-audit`
- L268 `<section id="skills">`, L270 `<h2 id="skills-title">Professional skills</h2>`
  - L273–278 cards: `Quality Assurance &amp; Auditing`, `Microsoft Excel (Advanced)`,
    `Google Sheets &amp; IMPORTRANGE`, `Root Cause Analysis (RCA)`,
    `Process Improvement &amp; Coaching`, `Ameyo + Call Calibration` (Verint familiar)
  - L281–283 cards: `Quality metrics I track` (CSAT | AHT | FCR | QA scorecards),
    `Methodologies`, `Core competencies`
- L288 `<section id="education">`, L290 `<h2 id="education-title">Education</h2>`
  - L295 `<h3>Malla Reddy College of Engineering, Hyderabad</h3>` (L296–297: B.Tech CSE, `2017 - 2021 | Course Incomplete`)
  - L301 `<h3>Sri Chaitanya Junior College, Kukatpally</h3>` (L302–303: Intermediate Mathematics and Science, `2015 - 2017`)
- L309 `<section id="websites">`, L311 `<h2 id="websites-title">My websites</h2>`
  - L316 `<h3>DevStackIO</h3>` → `https://www.devstackio.com/`
  - L321–322 icon `wrench`, `<h3>DevStackIO Tools</h3>` → `https://tools.devstackio.com/` (`172 free developer tools`)
- L330 `<section id="languages">`, L332 `<h2 id="languages-title">Languages</h2>`; L335–337 cards English/Fluent, Hindi/Fluent, Telugu/Native
- L342 `<section id="hobbies">`, L344 `<h2 id="hobbies-title">Hobbies &amp; interests</h2>`; L346 teaser → `hobbies.html`
- L350 `<section id="contact">`, L352 `<h2 id="contact-title">Get in touch</h2>`
  - L356 `<h3>Vinod Kumar Rodda</h3>` info-card rows L357–362 (address, phone, both emails, LinkedIn, GitHub, PDF download)
  - L365 `<h3>Direct lines</h3>` form-card/actions L367–374 (`mailto:…?subject=Hello%20Vinod`, `#copy-email`, `#announcer`, `tel:`)

### resume.html — 247 lines, 14489 B, SHA256 `bfda976981c693237e811ae7c13a752bf56b9be443af1e849396544be1017b37`

- L16 title `Resume - Vinod Kumar Rodda, Quality Analyst`
- L39, L56: WebSite + Person JSON-LD blocks (same as index)
- L162–165 resume sheet head: L164 `<h1>Vinod Kumar Rodda</h1>`; L165 contact line
  (KPHB Colony address, `tel:+918897325746`, both emails, LinkedIn, GitHub)
- L168 `<h2>PROFESSIONAL SUMMARY</h2>` (summary text L169; wording variant — see Facts)
- L171 `<h2>PROFESSIONAL EXPERIENCE</h2>`
  - L172–173 `Call Quality Analyst` / `January 2023 - February 2026`, `Essencea Infoserv, Gachibowli, Hyderabad`; bullets L175–181
  - L183–184 `Customer Care Professional` / `August 2022 - January 2023`, same employer; bullets L186–188
- L191 `<h2>TECHNICAL SKILLS &amp; QUALITY METRICS</h2>`; bullets L193–197
- L200 `<h2>KEY ACHIEVEMENTS</h2>`; bullets L202–204
- L207 `<h2>EDUCATION</h2>`; bullets L209–210
- L213 `<h2>ADDITIONAL INFORMATION</h2>`; L214 languages (English Fluent, Hindi Fluent, Telugu Native)
- Actions include `#print-resume` (GA `print_resume` handler L237) and PDF download (`resume_download` L238)

### contact.html — 258 lines, 14989 B, SHA256 `ea31e71e48624c541985a9949b89af523cc01b5ee9b06ab94a54be5815ef7406`

- L16 title `Contact - Vinod Kumar Rodda`; L39, L56 JSON-LD WebSite + Person
- L121–129 primary nav (same 7 links as index; `aria-current="page"` on Contact L128)
- L135 `<section class="section" id="contact" aria-labelledby="contact-title">`
  - L137 `<h1 id="contact-title">Get in touch</h1>`
  - L141 `<h2>Direct details</h2>` info-card rows L142–147 (same address/phone/emails/socials/PDF as index L357–362)
  - L150 `<h2>Direct lines</h2>`; actions L153–159 (Email Me, Email Work, `#copy-email` + `#announcer`, Call Me, LinkedIn, GitHub); share `<details>` L161–172

### hobbies.html — 179 lines, 9282 B, SHA256 `0260838342d12a3b8bf0e807825be996abc458b4be268082311bf4344ef97062`

- L16 title `Hobbies - Vinod Kumar Rodda`; L39, L56 JSON-LD WebSite + Person
- L121–129 primary nav (`aria-current="page"` on Hobbies L127)
- L135 `<section class="section" aria-labelledby="hobbies-title">`
  - L137 `<h1 id="hobbies-title">Hobbies &amp; interests</h1>`
  - L140–143 cards: `<h2>Football</h2>`, `<h2>Running</h2>`, `<h2>Anime</h2>`, `<h2>Manga</h2>`
  - L146 `<h2>Fun fact</h2>` (text L147)

### 404.html — 86 lines, 4700 B, SHA256 `10b4c1c8c12e1dcefc44bf819a14e24203a2414356cf72d1565843869c51c356`

- L15 title `Page Not Found - Vinod Kumar Rodda`; no JSON-LD blocks (0)
- L31–39 primary nav (same 7 links, no `aria-current`)
- L45 `<section class="section" aria-labelledby="not-found-title">`
  - L47 `.not-found-code` `404`; L48 `<h1 id="not-found-title">Page not found</h1>`; L49 lede
  - L51–53 actions: `Back to Portfolio` (`index.html`), `Contact` (`contact.html`), `Download Resume` (PDF)

### Other archived root files

| File | Bytes | SHA256 / notes |
|---|---|---|
| `style.css` | 17916 | `5528091325fc372e4f5d16583f585d5f7ef8c72c0226e94dde43cb3d9734201a`; 375 lines — CSS source to port in Task 4 (class names `.site-header`, `.hero`, `.card`, `.timeline-*`, `.info-card`, `.form-card`, `.share-*`, `.btn*`, `.stats-*`, `.not-found-code`, `.fun-fact`, …) |
| `manifest.json` | 1172 | `e5f06fd1ed9149c9842463639c790705ce3aa9d9969e335a098ab43709951845`; name `Vinod Kumar Rodda - Quality Analyst Portfolio`, short_name `Vinod Rodda QA`, `start_url`/`scope` `/CV/`, theme/background `#27374D`, icons `Image/icon-192.png` + `Image/icon-512.png` (`any`) + inline SVG data-URI (`any maskable`), `screenshots: []` |
| `llms.txt` | 1897 | `5c35f17eb8d09a28e75d4fe363ac0a8417b2965d5cc4366ed3d46411aa631a15`; 33 lines — summary, key facts, page/PDF/contact URLs, DevStackIO sites (mirror content in rebuilt `llms.txt.ts` endpoint, Task 8) |
| `robots.txt` | 142 | `d6141e915855b379ffaec167fe942a11312c34f14fc5d88031feccb28bf5d5a1` |
| `sitemap.xml` | 2097 | `90f10d2d94e32dee561c855d743421a91aab36b9b74f5982e9ebd0471dd80188`; 4 urls (see above) |
| `README.md` | 2563 | Modified in Phase-1+2 state; rewritten on rebuild branch in Task 12 |
| `.gitignore` | 264 | Pre-existing user change included in archive commit (`+.agents/`, `opencode.json`, zip/archives, OS/editor artefacts, `ai-resources.yaml`) |
| `.nojekyll` | 0 | Tracked on main, carried through unchanged |
| `LICENSE` | 1095 | Tracked on main, unchanged |

Local-only / not archived (git-ignored, intentionally absent from archive
branch): `.agents/`, `opencode.json`, `ai-resources.yaml` (14008 B locally),
and `.superpowers/` SDD scratch. Do not commit them in later tasks except as
already governed by `.gitignore`.

## Asset inventory (byte sizes verified 2026-12-17)

| Asset | Bytes | Dimensions / format | SHA256 |
|---|---|---|---|
| `Image/Vinod Kumar Rodda.png` (original portrait source) | 647805 | 882×882 PNG | `76bcda68e1f44205ac1c417de0934dc89003e49212a9d19fe11b543ae9d3760e` |
| `Image/doodle-reading.svg` | 60495 | SVG, `width="1024px" height="768px" viewBox="0 0 1024 768"`, Sketch 58 generator comment; Open Doodles “Reading Side” CC0 per index L256 | `bc98d93429c03fe206050649841d0cecab51c928fcb6f7e842ff4af6a5585593` |
| `Vinod_Kumar_Rodda_Quality_Analyst_Resume.pdf` | 81903 | PDF (resume download, must stay byte-identical) | `9f9656271cdfb01ef5c631d66e6ec158388a7c3d087f92511f263a450923f2c2` |
| `Image/og-image.png` (generated) | 35974 | 1200×630 PNG | `84a9aa803a5ecfe74ab65c13c59af69378c85f014d446555bf4d4dad2f175dcb` |
| `Image/icon-192.png` (generated) | 2624 | 192×192 PNG | `11042566dea9ae892a8423bbc8f7ff7d03591e2766d26afb3e746b4b9e5d242f` |
| `Image/icon-512.png` (generated) | 7150 | 512×512 PNG | `f3b8facf473ba9038afcd08f4781a2b36c3ebd0b7592bb3f28578169809d0255` |
| `Image/vinod-kumar-rodda-520.png` (generated derivative) | 242736 | 520×520 PNG | `8372120c1418dc554673e534a379cabdfb686064f62afec0e5c249fc76a8a7ab` |
| `Image/vinod-kumar-rodda-520.webp` (generated derivative) | 18372 | 520×520 WEBP | `36e81110b57df6baf52b1d7fb61dc35081d5b3aa2ccb3203a48106f5fe5bd939` |

Copy destinations in the rebuild (per plan): portrait →
`src/assets/portrait.png`, doodle → `src/assets/doodle-reading.svg`,
generated og/icons → `public/Image/…`, PDF → `public/…` byte-identical
(verify SHA256 above in Task 8).

## Facts to single-source into `person.ts` / `site.ts` (Task 3)

Copy these exact strings; invent nothing. Sources: Person JSON-LD
(index/resume/contact/hobbies L56 block) + visible content noted per item.

Person identity:

- `name`: `Vinod Kumar Rodda`
- `jobTitle`: `Quality Analyst`
- `description` (long version, JSON-LD + index hero L147 verbatim):
  `Quality Analyst with 3+ years in call monitoring, quality auditing, and performance coaching within BPO environments. Skilled in finding root causes of quality gaps, building KPI dashboards, and lifting agent performance through data-driven insights and process optimization.`
  - Note resume L169 variant wording differs (“with 3+ years of experience … Skilled in identifying … developing … improving … through data-driven insights…”). Task 3 uses the JSON-LD/hero long version as canonical.
- `email`: `roddavinod99@gmail.com`
- `workEmail`: `vinod.rodda@devstackio.com` (visible in hero/contact/resume; not in JSON-LD)
- `phoneDisplay`: `+91-8897325746`; `phoneHref`: `tel:+918897325746`
- Address (JSON-LD): locality `Hyderabad`, region `Telangana`, country `IN`.
  Visible fuller address: `KPHB Colony, Kukatpally, Hyderabad, Telangana, India` (index L357, contact L142, resume L165).
- `worksFor`: `Essencea Infoserv` (JSON-LD Organization, Hyderabad/Telangana/IN; visible location `Gachibowli, Hyderabad`)
- `sameAs` in current JSON-LD (3): `https://www.linkedin.com/in/vinodkumarrodda/`,
  `https://www.devstackio.com/`, `https://tools.devstackio.com/`
  - Plus `https://github.com/roddavinod99` — present in visible links (index L156/L361, contact L146, resume L165) and `llms.txt`, but omitted from current JSON-LD. Task 3 must include GitHub in `sameAs` (fixes the omission).
- `knowsAbout` (JSON-LD, 9): `Quality Assurance`, `Call Quality Auditing`,
  `Root Cause Analysis`, `Process Improvement`, `Agent Coaching`,
  `KPI Dashboard Development`, `Ameyo`, `Microsoft Excel`, `Google Sheets`

Stats (`index.html` L194–197, also chips/achievements):

- `3+ yrs` — QA experience
- `30+ / day` — call audits
- `95%+` — audit accuracy
- `25+` — agents coached
- Related allowed case-study facts (plan Global Constraints, no new claims):
  KPI dashboard cut manual reporting `60%`, tools Ameyo + Excel/Google Sheets.

Experience (index L209–230; resume L172–188):

1. `Call Quality Analyst`, `Jan 2023 - Feb 2026` (resume: `January 2023 - February 2026`),
   `Essencea Infoserv | Gachibowli, Hyderabad` — 30+ daily audits, 25+ agents evaluated/coached,
   real-time KPI dashboard in Excel + Google Sheets (cut manual reporting 60%), Ameyo,
   RCA on recurring defects, calibration sessions, 95%+ audit accuracy.
2. `Customer Care Professional`, `Aug 2022 - Jan 2023` (resume: `August 2022 - January 2023`),
   same employer/location — high-volume inbound calls, consistently high CSAT, SOPs/compliance, documentation.

Skills (index L273–283; resume L193–197):

- Quality Assurance &amp; Auditing / Quality audit frameworks, call calibration, compliance sampling
- Microsoft Excel (Advanced) — KPI dashboard development and reporting
- Google Sheets &amp; IMPORTRANGE — real-time data integration across sources
- Root Cause Analysis (RCA) — recurring issues, defect-reduction recommendations
- Process Improvement &amp; Coaching — actionable feedback, coaching sessions
- Ameyo + Call Calibration — call monitoring/QA workflows; Verint familiar
- Metrics tracked: CSAT, AHT, FCR, QA scorecards
- Methodologies: RCA, process improvement, quality framework implementation
- Core competencies: agent coaching, performance management, compliance monitoring, calibration

Education (index L293–304; resume L209–210):

- `Malla Reddy College of Engineering, Hyderabad` — B.Tech in Computer Science and Engineering, `2017 - 2021 | Course Incomplete` (llms.txt: `course incomplete`)
- `Sri Chaitanya Junior College, Kukatpally` — Intermediate in Mathematics and Science, `2015 - 2017`

Languages (index L335–337; resume L214; llms.txt):

- English — Fluent (`Audit-ready business communication.`)
- Hindi — Fluent (`Customer &amp; team conversations.`)
- Telugu — Native (`First language, full nuance.`)

Websites / socials / hobbies:

- DevStackIO — `https://www.devstackio.com/` (blog: developer tools, AI, Cloud &amp; DevOps)
- DevStackIO Tools — `https://tools.devstackio.com/` (`172 free developer tools`, 100% client-side, no login)
- LinkedIn `https://www.linkedin.com/in/vinodkumarrodda/`; GitHub `https://github.com/roddavinod99`
- Hobbies: Football, Running, Anime, Manga (index teaser L346; hobbies.html L140–143)

Site-level facts → `site.ts` (Task 3 Step 1):

- `name` in plan: `Vinod Kumar Rodda Portfolio` — note current WebSite JSON-LD
  `name` is `Vinod Kumar Rodda - Quality Analyst Portfolio` (index L39 block) and
  manifest `name` matches the JSON-LD form; record both, Task 3/5 decides canonical.
- `gaId`: `G-9ET07EVSZQ`
- Nav (hrefs without base in rebuilt `site.ts`; current visible nav index L128–134):
  Experience `index.html#experience`, Impact `index.html#achievements`,
  Skills `index.html#skills`, Education `index.html#education`,
  Websites `index.html#websites`, Hobbies `hobbies.html`, Contact `contact.html`
- Palette/fonts preserved (plan): navy `#27374D`, slate `#526D82`, muted `#9DB2BF`,
  mist `#DDE6ED`; Sora 700/800 headings + Inter 400/500/600/700 body
  (font link index L112).
- Share targets (preserve verbatim intent URLs): LinkedIn share-offsite,
  X/Twitter intent, WhatsApp `wa.me`, Facebook sharer, Telegram `t.me/share/url`
  (index L162–166, contact L165–169), text `Vinod Kumar Rodda — Quality Analyst`.

## Rollback path

- Archive branch: `archive/pre-rebuild-2026-12-17` (this file lives here).
- `main` at `80c88f3` is untouched by this task and remains the branch Pages
  deploys from until cutover; rollback = redeploy/serve from `main` (pre-rebuild)
  or reset a rebuild branch to the archive commit.
- PDF rollback check: rebuilt `public/Vinod_Kumar_Rodda_Quality_Analyst_Resume.pdf`
  must match SHA256 `9f9656271cdfb01ef5c631d66e6ec158388a7c3d087f92511f263a450923f2c2`.
