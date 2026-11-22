# agenticalternatives.to: build brief for Claude Code

Owner: Colin Fitzpatrick. Prepared 22 Nov 2026, revised 22 Nov 2026 after the brainstorm (`BRAINSTORM.md`). This brief guides the important parts of the build. Colin will refine the details with you, so treat anything not marked **Decided** as a proposal where you and Colin make the final call. Items marked **(rev.)** are new in this revision and still need Colin's sign-off (section 14). Items marked **(rev. 2)** are Colin's decisions from the homepage review: the Google Sheet is the master list, and **we don't test apps ourselves**. Ratings come from published reviews and the makers' own statements. Where an older passage still talks about our own tests, the (rev. 2) rules win.

---

## 0. First prompt to paste into Claude Code

```
Read CLAUDE-CODE-BUILD-BRIEF.md end to end. Don't write production code yet.

Step 1, design first: produce mockups for these pages as self-contained HTML files in /mockups,
using real data from the app list (data/apps.csv, exported from the Google Sheet) and the design tokens in section 9:
  (a) /free-capcut-alternatives/ (desktop and 390px mobile), with the job checklist table (section 5.3),
  (b) homepage, (c) /apps/photocraft/ including its "Is it safe?" section,
  (d) /leaving/adobe/, (e) /story/.
Give me two clearly different design options for (a) and (b), both inside the section 9 rules.
Where a job result isn't in the data yet, show "No info yet", never a guess.
The first screen of every page must say what the site is in one sentence.

Step 2: list anything in the brief you'd push back on, and the questions you need answered.

Step 3: once I've picked a direction, propose a step-by-step plan for Milestone 1 (section 12),
SEO plumbing first, naming the files you'll create.

Rules: use only facts from the app list or a cited source, and never invent stats, ratings or reviews.
Never commit secrets: tokens go in .env (git-ignored) and in GitHub/Cloudflare secrets.
```

**Setup for Colin (rev. 2):** create an empty Git repo and put this file at its root. The app list lives in the Google Sheet [agenticalternatives.to · app list](https://docs.google.com/spreadsheets/d/1nvzJcGvEdns21e8iaB0M1yJVs8h4cd-h4kTlIQ3Ogck/edit) (section 6). Share it with the service account the nightly job uses (read-only), or publish the Apps tab as CSV.

**Do not import** `agentic-software-alternatives.md` **(rev.)**. It contains invented apps (MotionCraft, PageCraft), a made-up shared repo (`storytold/craft-anything`) and unsourced prices. The Google Sheet is the source of truth. Also don't use the unsourced "600,000 downloads in ten days" figure from the categories brief: use the GitHub-API numbers in section 2.

Research Pages (for humans): [Site plan](https://cursor.com/canvas/store-4099624b-2e51-4583-82ee-7d207c336918/8dcfab2d-60ca-47da-a17b-3b80e89768e2) · [Catalogue](https://cursor.com/canvas/store-4099624b-2e51-4583-82ee-7d207c336918/6693a314-ac91-42f3-8fa9-00ceb7a671d5)

---

## 1. Objective

**Let people know there are free alternatives to paid software that are only now possible because of agentic development, and tell them honestly which ones work.**

**(rev.) Two layers, two engines:**
- **For searchers (the SEO engine):** be *the most trusted answer to "can I replace [paid app] for free yet, and what will I lose?"* Search pages lead with usefulness: what works for which job, what you lose, and whether it's safe and maintained.
- **For the story (the link and audience engine):** be *the record of the agentic-software wave*: what got rebuilt, how well it works, and whether it lasts. This is `/story/` and the tracker (section 7). It's what journalists, developers and Colin's LinkedIn audience share and link to.

"Built with AI" is the **lens and the inclusion rule**, shown as evidence. It isn't the selling point on search pages, because people search "free CapCut alternative", not "AI-built CapCut alternative". Don't call apps "excellent" or "ready" unless reviews say so.

Who needs what:
- **Searchers** land from Google ("free capcut alternative", "is photocraft safe") and need an honest answer on the first screen.
- **Developers and insiders** need to trust it, so we show the repo, licence, stars, last commit and AI-build evidence for every app, publish the method, offer an open JSON feed and take corrections on GitHub.

### 1.1 Competitors and what sets us apart (rev.)

Checked 22 Nov 2026. Both sites are live:

| | VibeAlt (vibealt.com) | ForkFree (forkfree.dev) |
|---|---|---|
| Concept | "Independent index of AI-built software". Nearly ours | All open source, "shown working" |
| URLs | `/alternatives/capcut/`, `/apps/x/`, `/compare/capcut-vs-concat/` | `/tool/owner-repo`, `/alternatives`, `/switch` |
| Size | 53 alternatives; CapCut page lists 3 | 1,296 tools; 11 run or used, the rest README-only |
| Evidence | Docs only: says it hasn't functionally tested the apps | Video demos for a few |
| Screenshots | None, icons only | Video on a few |
| Health | Licence and platform | Star growth and "star watch" |
| Verdict | Status plus provenance label | Verdict label, "the catch", yearly saving |

**The listings, the URL pattern, the provenance labels and the "AI-built" framing are not what sets us apart.** VibeAlt has all of them. Ours:
1. **(rev. 2) An honest, sourced rating** for every app (section 5.1): Daily driver, Basics done or For the odd job, based on what reviewers and the makers say, with the quotes and links shown. We don't run our own tests.
2. **A job checklist per paid app** (section 5.3) that says which jobs each alternative can do, from reviews, docs and the maker.
3. **Maintenance health and an "Is it safe?" answer** on every app.
4. **Written for people who've never used GitHub:** "can I install this on a Mac in ten minutes?"
5. **Better design:** screenshot-led, calm and dense where it helps.

**One-sentence explainer (first screen, every page type) (rev. 2, Decided):** "Free, open-source apps that replace the software you pay for." Never say "checked by us", "tested" or "reviewed by us" anywhere on the site.

**Scope:** consumer and prosumer apps first released in 2023 or later, with linked evidence that they were built mainly with AI coding agents (Claude Code, Codex, Cursor and similar). Developer tools are out of scope. Older open-source apps (GIMP, Krita) get no profile and appear in a clearly labelled "Established options" section. **(rev.)** That section is standard on every paid-app page that has a credible established option, not only on thin pages. A searcher for "free Photoshop alternative" who never hears of GIMP or Photopea is badly served. Where an established app is better today, say so.

**Tone:** honest and specific. "Built with AI" is evidence we show, not a sales line. Every app says what it can't do yet.

---

## 2. The story (section of the brief, and a page at `/story/`)

What prompted the site: in autumn 2026, one developer and an AI coding agent rebuilt most of Adobe's line-up and the core of Microsoft Office as free, open-source apps, and they work. Use only the facts below (checked 22 Nov 2026). Each carries its source.

| Date | Fact | Source |
|---|---|---|
| 30 Sep–1 Oct 2026 | ArtCraft (GitHub org `storytold`) creates the repos for PhotoCraft (Photoshop), VectorCraft (Illustrator), FilmCraft (Premiere Pro), LightCraft (Lightroom), PdfCraft (Acrobat Pro), EffectCraft (After Effects) and DesignCraft (InDesign). | GitHub API, `created_at` |
| 3 Oct 2026 | Brandon Thomas (@echelon) posts: "I've vibe coded replacements to 7 of Adobe's apps in Rust. They're open source." | Digital Trends, 10 Oct 2026: https://www.digitaltrends.com/computing/artcraft-free-adobe-clones-have-promise-but-are-they-ready/ |
| Motive | Thomas says he'd been hit by Adobe's "cancellation fee" one too many times. | The Watchtower, 17 Oct 2026: https://joshifyed.com/watchtower/artcraft-adobe-clones-claude ; SIG, 4 Nov 2026 |
| How | Built with Claude Opus 5.5, in Rust. Thomas said the team uses "vanilla Claude Code". | Gizmodo, 7 Oct 2026: https://gizmodo.com/someone-vibe-coded-a-free-knockoff-of-adobe-creative-suite-2000823322 ; The Watchtower |
| 7 Oct 2026 | Word, Excel and PowerPoint stand-ins follow: WordCraft, GridCraft, DeckCraft (also CADCraft for AutoCAD and SoundCraft for Pro Tools). | GitHub API `created_at` |
| 7 Oct 2026 | Gizmodo's hands-on: "It's janky for now, but it sort of works", and PhotoCraft "feels like using glitchy, but real, Photoshop". | Gizmodo |
| Honest status | PhotoCraft's own README: "it is not yet a Photoshop replacement for daily professional work". Thomas on Hacker News: "not anywhere close to ready … These are still super early alpha." FilmCraft's docs estimate about 87% feature-checklist coverage but 50–60% readiness for real projects. WordCraft reports about 60% parity by its own count. | github.com/storytold/photocraft README; Digital Trends; WordCraft repo |
| Code quality | An outside code analysis scored all seven Adobe apps 1.6–1.9 out of 5 for maintainability (market average 3). | Software Improvement Group, 4 Nov 2026: https://www.softwareimprovementgroup.com/blog/artcraft-adobe-clone-ai-code-quality/ |
| Licence | Free, Apache-2.0/MIT; Windows, macOS, Linux and the browser. | Repos |
| 22 Nov 2026 | GitHub stars: PhotoCraft 80,984 · PdfCraft 21,449 · FilmCraft 18,826 · WordCraft 18,417 · LightCraft 16,284 · VectorCraft 12,011 · EffectCraft 9,116 · GridCraft 7,747 · DesignCraft 5,362 · DeckCraft 4,928 (195,124 together). Latest releases are all dated 12 Nov 2026. | GitHub API |
| 22 Nov 2026 | Release-file downloads: PhotoCraft 5,634,706 across 27 releases; 33,182,421 across those ten apps. These count every file fetch (installers, updates, browser bundles), not people. | GitHub API, sum of release `download_count` |

**The honest framing for `/story/`:** these aren't perfect one-to-one clones and they don't have every feature. For most people who only need the basics (resize, crop, layers, a simple edit, a letter, a spreadsheet) they're probably good enough already, and they're free. That something like this can now be built in weeks is why the site exists. ArtCraft is the headline, but the directory already holds 88 listed apps from many makers (Concat for CapCut, Handy for Wispr Flow, Capso for CleanShot X, Minutes for Granola…).

`/story/` uses `Article` JSON-LD (author, datePublished, dateModified) and is linked from the home page and the footer. Interlink it with `/leaving/adobe/` and `/leaving/microsoft/`.

---

## 3. SEO shapes the infrastructure (decision order)

SEO is the most important requirement.

**(rev.) Where traffic will come from.** A new domain with no links won't rank early for "free Photoshop alternative". AlternativeTo, the big tech sites and Reddit own those searches. Rank query families by demand × how winnable they are:

| Query family | Example | Winnable early? |
|---|---|---|
| New-app branded | "photocraft review", "is photocraft safe", "photocraft vs gimp" | **Yes, the best bet.** The apps are weeks old with few authoritative pages |
| Niche paid-app | "free wispr flow alternative", "granola alternative open source" | Yes, with depth |
| Brand exodus | "leaving adobe", "free adobe alternatives" | Partly, through the story |
| Head paid-app | "free capcut alternative" | Not at first. Earned through links |

So: **app profiles are SEO pages too.** The top 10–15 by demand get full depth (review round-up, good screenshots, "Is it safe?"). Head terms come later, through links earned by `/story/` and the tracker. **Choose the launch set from keyword data** (search demand × winnability × apps we have) rather than app count alone. Validate it in Ahrefs, Semrush, Keyword Planner or Search Console first, and never invent volumes.

Make decisions in this order and don't let a later layer compromise an earlier one:

1. **Rendering:** every content page is static HTML at build time. Title, meta, canonical, JSON-LD and body text must be in the HTML response, never injected by JS. (Lesson from Colin's Tuberizer: an SPA shell plus near-duplicate pages got it de-indexed.)
2. **URL scheme:** one stable, readable URL per entity (section 7). It's fixed before templates and never changes without a 301.
3. **Data model:** typed so every page can state facts with dates and sources (section 5).
4. **Templates:** answer first, then evidence. Each page has unique hand-written text, and thin pages aren't built (section 8).
5. **Schema:** JSON-LD per type, which must validate (section 7).
6. **Sitemaps:** `lastmod` = the real data or content change date.
7. **Internal linking:** rules in code, with orphans failing CI.
8. **Performance:** budgets enforced in CI (section 11).

---

## 4. Stack (Decided) and repo

| Layer | Choice |
|---|---|
| Framework | **Astro, `output: "static"`.** Pre-rendered HTML, zero JS by default, content collections with Zod validation. JS "islands" only for filters and sort, and the page must work with JS off. |
| Hosting | **Cloudflare Pages** (static `dist/`). Later, server bits (submissions, votes) are Pages Functions + D1 + Turnstile, kept out of the content build. |
| Language | TypeScript, strict. |
| Data (rev. 2) | **The Google Sheet is the master list** (section 6). The nightly job exports it to `data/apps.csv`, commits it, and the import script turns it into `src/content/**`. Generated signals go in `data/signals.json`. |
| Images | `sharp` → AVIF + WebP. Stored in the repo at first, moving to Cloudflare R2 on a custom domain when the repo gets large. |
| Jobs | GitHub Actions: nightly sheet export → signals fetch → write signals back to the sheet → rebuild → deploy. |
| Search (rev.) | **Pagefind**: a static index built after `astro build`, with no server. Powers the header and hero search. With JS off, the search form falls back to an A–Z list of paid apps at `/alternatives/`. |
| OG images (rev.) | Generated at build (Satori + resvg, or similar) from the page title and a real screenshot. |

**Proposed repo layout:**
```
data/        apps.csv (exported from the sheet), paid-products.yaml, brands.yaml, categories.yaml, overrides.yaml, signals.json (generated)
scripts/     sync-sheet.ts, import-apps.ts, validate.ts, fetch-signals.ts, shots-fetch.ts, shots-capture.ts, build-feed.ts
src/content/ apps/*.json, apps-notes/*.md, paid/*.md (incl. jobs), comparisons/*.md, pages/(story|how-it-works|about).md
src/         layouts/, components/, lib/ (seo, schema, linking, rating, health), pages/ (routes)
public/      shots/{slug}/*.avif|webp, og/
mockups/     design options (step 1 of the first prompt)
.github/workflows/  ci.yml, nightly.yml
```

---

## 5. Data model (proposal)

Based on the CSV's 21 columns plus an earlier schema idea (target with name/vendor/cost; replacement with repo, licence, agent used, release date, parity checklist, downloads).

```ts
App {
  slug, name, status: "feature" | "listed" | "excluded", excludeReason?
  replaces: PaidSlug[]; categories: CategorySlug[]; maker?: string /* e.g. "ArtCraft" */
  website?, repo?, licence: { spdx: string | null; label: string; clear: boolean }
  platforms: ("windows"|"macos"|"linux"|"android"|"ios"|"web"|"self-hosted"|"bsd")[]; platformsLabel: string
  firstReleased: date
  rating: Rating                    // (rev. 2) editorial, from reviews, section 5.1
  aiBuild: { level: "strong"|"medium"|"weak"; summary; evidence: Source[]; agents?: string[] }
  gains: Point[]; losses: Point[]   // "What you get" / "What you lose", each sourced and dated
  parity?: { percent?: number; source: Source }   // maker's own figure, always attributed
  screenshots: Screenshot[]; sources: Source[]
  jobResults: Record<JobSlug, JobResult>   // (rev.) section 5.3, keyed per paid product's jobs
  safety: Safety                           // (rev.) "Is it safe?" section
  indexable: boolean                       // (rev.) computed from the profile bar in section 8, never hand-set
  provenance: string[]              // research origin, internal only, never rendered
  lastChecked: date
}
PaidProduct { slug, name, vendor, brand?, category, job, shortAnswer, jobs: Job[] /* (rev.) */,
              price?: {amount, currency, period, source, checkedOn}, established?: {name,url,note,betterToday?: boolean}[], faqs? }
Job { slug, label /* "Auto-captions" */, core: boolean /* counts towards "Covers the basics" */, description }
JobResult { status: "yes"|"partial"|"no"|"unknown"; note?; basis: "review"|"docs"|"maker"; source: Source; checkedOn }  // (rev. 2)
Safety { signed: "yes"|"no"|"unchecked"; maker: string /* who is behind it */; codePublic: boolean;
         licence; singleMaintainer: boolean; notes: Point[] }
Rating { label: "daily-driver"|"basics-done"|"odd-job"|null; summary; sources: Source[]; setOn }  // (rev. 2) null = not rated yet
Brand { slug, name, products: PaidSlug[], intro }        // MVP: adobe, microsoft
Category { slug, name, intro }
Comparison { slug /* app-vs-paid */, app, paid, verdict, rows: {label, app: Cell, paid: Cell}[], sources, updatedOn }
Point { text; source: Source; date }      // (rev. 2) every point is sourced
Screenshot { file, alt, width, height, kind: "product-ui"|"banner"|"own-capture"|"placeholder",  // own-capture = a screenshot Colin took, not a test
             origin: "readme"|"readme-attachment"|"og-image"|"playwright"|"maker",
             sourceUrl, credit, rights: "repo-licence"|"readme-upload"|"owner-og"|"own-capture"|"maker-permission"|"unclear",
             fetchedOn, approved: boolean }
Source { title, url, publisher?, date?, accessedOn, kind: "repo"|"commits"|"maker"|"press"|"review"|"docs" }
Signals (generated, see section 5.2)
```

### 5.1 Rating: what reviewers say (rev. 2, Decided)

We don't test apps ourselves. Each app's rating summarises what published reviews, user reports and the maker say, and the sources are shown next to it. Colin sets the label in the sheet. Claude drafts the summary and collects the sources.

| Label | Meaning | Typical evidence |
|---|---|---|
| — **Not rated yet** | Default. Listed on evidence (real, recent, AI-built, free, open licence). | — |
| **Daily driver** | Reviewers say it can replace the paid app for everyday work. | Two or more independent reviews or write-ups saying so, recent releases |
| **Basics done** | The core features work. Expect gaps and rough edges. | A review or hands-on that gets the basic job done, or the maker's own feature list |
| **For the odd job** | Fine for occasional use. Early or limited. | The maker calls it alpha or early, or reviewers say it's rough (e.g. PhotoCraft: README says not a daily professional tool) |

Rules:
- Shown as a neutral badge with text, never colour alone. Example: `Basics done · from 3 reviews`.
- Every rating links its sources. No source, no rating: the app stays **Not rated yet**.
- Stars and downloads never set the rating.
- The page always says the rating comes from reviews and the maker, not our own testing (one line, e.g. "Rating based on 3 reviews and the maker's notes").
- **Abandoned** is shown separately when the health indicator says Dormant or Archived and Colin confirms it.

### 5.2 Live signals and the maintenance health indicator (automatic, separate from the rating)

Fetched nightly and shown in each app's facts panel with "as of {date}":

| Signal | How |
|---|---|
| GitHub stars | `GET /repos/{o}/{r}` |
| Last commit / last update | default-branch commit date; `pushed_at` |
| Latest release and date | `GET /releases?per_page=1` |
| Release cadence | releases in the last 90 days; median days between the last 10 releases |
| Contributors | `GET /contributors?anon=0` count (humans; list bot and AI co-authors separately) |
| Issues open vs closed | Search API counts (`is:issue is:open` / `is:closed`), as a ratio |
| Downloads | sum of release asset `download_count`, plus Homebrew/Flathub stats where they exist. Labelled "file downloads, not people" |
| Licence | SPDX from the API; flag a change |
| Platforms | release asset names (`.dmg`, `.msi`/`.exe`, `.AppImage`/`.deb`, `.apk`) plus the web URL |
| Code-signed / notarised | macOS: `codesign -dv` and `spctl -a -t open` / `xcrun stapler validate` on a macOS runner (weekly). Windows: Authenticode check (`osslsigncode verify`). Shown as Yes, No or Unchecked. |
| First release date | earliest release `published_at`, else repo `created_at` |
| AI-build evidence | weekly scan of the last 100 commits for `Co-authored-by:` trailers (Claude, Codex, Cursor, Copilot) and agent files (CLAUDE.md, AGENTS.md, .claude, .cursor) |

**Health indicator (proposal):** a score of 0–100 from commit recency (40), release recency and cadence (25), issue throughput (closed vs open in the last 90 days, 15), active contributors in the last 90 days (10) and signed builds (10). It maps to a neutral label:
- **Active:** score 70 or more.
- **Steady:** 45–69.
- **Slowing:** 20–44, or no commit for 90 days or more.
- **Dormant:** no commit for 180 days or more.
- **Archived:** the repo is archived.

It's computed, never hand-set, and a Dormant or Archived result opens an editorial task to confirm Abandoned. The badge reads e.g. "Health: Active · last commit 22 Nov 2026".

### 5.3 The job checklist: the core content unit (rev.)

For each paid product, define the **5–10 jobs people actually use it for**, and mark the ones a basic user needs as `core`. Example for CapCut: trim and split (core), auto-captions (core), 9:16 export (core), text overlays (core), music and sound, templates, effects library, phone editing.

Each listed app gets a `JobResult` per job: **Yes / Partial / No / No info yet**, with its basis (a review, the docs or the maker), a source link and a date. Rendered as:
- a real `<table>` on the paid-app page (jobs as rows, apps as columns; stacked on mobile), which is also good for featured snippets;
- a per-app strip on its card and on its profile.

Why it matters:
- It answers "can I switch for *my* job?", which a single rating can't.
- It's unique, sourced content on every paid-app page, the best guard against thin pages.
- It feeds the rating (5.1) and the "What you give up" list: every "No" on a job becomes a sourced loss.
- It shows honestly where nothing works yet (e.g. phone editing for CapCut). Those rows feed "Most wanted".

**(rev. 2) No in-house testing.** Job results come from reviews, the app's docs and the maker. Claude researches and drafts them; Colin approves them in the sheet. Where nothing is known, the cell says "No info yet".

---

## 6. The app list: a Google Sheet (rev. 2, Decided)

The master list is the Google Sheet [agenticalternatives.to · app list](https://docs.google.com/spreadsheets/d/1nvzJcGvEdns21e8iaB0M1yJVs8h4cd-h4kTlIQ3Ogck/edit). Colin edits it; the site never edits Colin's columns. It was loaded on 22 Nov 2026 from `alternatives-directory.csv` (115 rows: 88 Draft, 27 Excluded, 22 Featured).

**Tabs:**
- **How to use:** the workflow and live counts (published, drafts, suggestions waiting).
- **Apps:** one row per app (columns below).
- **Paid apps:** the paid products the site has pages for: site section, page URL, whether it's on the homepage logo wall, the text to match in Replaces, and a live count of listed alternatives.
- **Categories:** live counts per research category.
- **Suggestions:** "Suggest an app" submissions land here (date, app, website, repo, replaces, note, status New / Added / Rejected).

**Apps columns, by who fills them** (header colours in the sheet):

| Who | Columns |
|---|---|
| Colin fills in (blue) | App, Replaces, Category, Platform, Website, GitHub repo |
| Colin decides (yellow) | Status (To review / Draft / Published / Excluded), Rating (Daily driver / Basics done / For the odd job), Publish (checkbox), Featured (checkbox) |
| Claude drafts, Colin edits (purple) | Summary, What you get, What you give up, Review sources |
| Nightly job fills in (grey) | Licence, GitHub stars, Repo created, Last commit, Latest release, Last synced |
| Research notes (white) | Screenshot URL, quality and permission, OG image URL, AI build evidence, research note, check result, found via, screenshot type, content type, verified |

**Adding an app:** add a row with the blue columns and Status "To review". Overnight the grey columns fill in and Claude drafts the purple ones. Colin reads them, sets a Rating, sets Status to Published and ticks Publish.

**The nightly sync (`scripts/sync-sheet.ts`, in `nightly.yml`):**
1. Read the Apps and Paid apps tabs with the Google Sheets API (service account, read access; key in GitHub secrets, never committed).
2. Write `data/apps.csv` and `data/paid-apps.csv`, and commit only if they changed.
3. Fetch GitHub signals (section 5.2) for every repo and write the grey columns back to the sheet (this needs edit access on those columns only; protect the other columns).
4. Validate (below). On failure, don't deploy: open a GitHub issue listing the bad rows.
5. Import into `src/content/**`, build and deploy.

**Rules for the import:**
- Only rows with **Publish ticked and Status Published** become public pages. Draft, To review and Excluded rows never render, except Excluded rows on `/rejected/`.
- A published row must have Summary, at least one source in Review sources, a website or repo, and a mapped Replaces value. Otherwise the build fails and names the row.
- Slug: drop parentheticals ("Anarlog (ex-Hyprnote)" → `anarlog`). Once a page is published its slug never changes; store it and 301 on rename.
- Replaces: split on `,` `/` `+`, strip parentheticals, map through the Paid apps tab, and fail on unmapped values.
- Platform: free text → normalised `platforms` + `platformsLabel`; the site's platform switch (Mac / Windows / Linux / Browser) filters on `platforms`.
- AI build evidence: starts "Strong:", "Medium:" or "Weak:" → `aiBuild.level`, and the rest is the summary.
- Found via and Check result are internal and never rendered.
- Screenshot quality "Placeholder: recapture" means don't publish that image.
- The import is idempotent: running it twice gives no diff.

---

## 7. Page types (URL, title, schema)

Lowercase kebab-case with trailing slashes. Filters and sorts never create indexable URLs.

| Page | URL | Title template | JSON-LD |
|---|---|---|---|
| Home | `/` | `Agentic Alternatives: Free, AI-Built Replacements for Paid Apps` | WebSite, Organization |
| **Paid-app page (SEO lead)** | `/free-{paid}-alternatives/` | `Free {Paid} Alternatives ({year}): {n} Open-Source Apps` | CollectionPage + ItemList → SoftwareApplication + BreadcrumbList |
| App profile | `/apps/{slug}/` | `{App}: Free {Paid} Alternative ({year})` | SoftwareApplication (offers price 0, operatingSystem, applicationCategory, license, sameAs repo) + BreadcrumbList |
| Brand hub | `/leaving/{brand}/` | `Leaving {Brand}? Free Replacements for {Brand} Apps ({year})` | CollectionPage + ItemList + BreadcrumbList |
| Story | `/story/` | `The Story: How AI Agents Rebuilt Adobe and Office for Free` | Article |
| Comparison (M2) | `/compare/{app}-vs-{paid}/` | `{App} vs {Paid} ({year}): What You Lose by Switching` | WebPage + ItemList (2 SoftwareApplication) + BreadcrumbList |
| Category | `/category/{slug}/` | `Free {Category} Apps Built With AI Agents` | CollectionPage + ItemList |
| New | `/new/` + `/feed.xml` | `New Free Alternatives, {date}` | ItemList |
| Tracker (rev.) | `/tracker/` | `The AI-Rebuilt Software Tracker: Stars, Downloads and Health, Updated Daily` | Dataset + ItemList |
| A–Z (rev.) | `/alternatives/` | `Free Alternatives to Paid Apps, A–Z` | CollectionPage + ItemList |
| How it works (rev. 2) | `/how-it-works/` | `How We List Apps and Where Ratings Come From` | AboutPage. Not linked from the homepage until Colin signs off the wording |
| Rejected | `/rejected/` | `Apps We Didn't List, and Why` | ItemList |
| Open data | `/data/apps.json`, `/data/apps.csv` | (published rows only, linked from `/how-it-works/`) | Dataset on `/how-it-works/` |

**Meta descriptions** are 155 characters or fewer, built from data, e.g. `{n} free, open-source {Paid} alternatives, updated {date}: {top3}. Ratings from reviews, platforms and what you give up.`

**Paid-app page order:**
1. Breadcrumb and "Updated {date}".
2. H1 "Free {Paid} alternatives".
3. Hand-written short answer (2–3 sentences: top pick, an option for other platforms, the main catch). **(rev.)** Plus a mono line with the paid app's dated price and the yearly saving (if open question 5 is yes).
4. **(rev.)** Signature visual: the paid app and the top pick side by side doing the same job, captioned with version and date (the top pick's approved screenshot alone until a side-by-side exists).
5. Platform filter.
6. At-a-glance table (app, runs on, licence, stars, last commit, rating, health).
7. **(rev.)** Job checklist table (section 5.3).
8. One card per app: screenshot, facts, rating with its sources, job strip, what you get and what you give up, AI-build evidence link, "Get {App}".
9. Established options (standard where one is credible; section 1).
10. Rejected apps (collapsed).
11. FAQ, a one-line note on where ratings come from, related pages.

The first screen (desktop and 390px mobile) must hold the H1, the short answer naming the top pick, and the start of the table or the top pick's card.

**Candidate pool** (paid products with 3 or more listed apps): Figma 7, Wispr Flow 7, CleanShot X 6, Granola 6, CapCut 5, Screen Studio 4, Otter 4, Raycast 4, Claude Design 3, Canva 3, Loom 3, Superwhisper 3, Notion 3. Photoshop (2 AI-built) needs Established options.

**(rev.) Launch in waves rather than all at once.** The ArtCraft news peaked in early October, so speed matters more than breadth:
- **Wave 1 (ship first):** `/story/`, `/leaving/adobe/`, `/tracker/`, and about 5 paid-app pages chosen from the pool by keyword data, each with sourced ratings and job results. Proposed: CapCut, Wispr Flow, Granola, CleanShot X, Screen Studio. Plus every published profile, indexed only once it passes the profile bar (section 8).
- **Then weekly:** one or two more paid-app pages, each with a LinkedIn post. A steady stream of new pages also signals freshness.

**Schema honesty:** no AggregateRating and no Review markup (we don't review apps ourselves; our rating label is not a star rating). FAQ markup is optional (Google limits FAQ rich results to government and health sites).

**Developer credibility on every app page:** repo link, licence, stars, last commit, latest release, contributors, AI-build evidence with links, and "Suggest a correction" (a GitHub issue link pre-filled with the app slug). The open JSON feed is listed on `/how-it-works/`.

**(rev.) "Is it safe?" on every profile** (H2 with that wording, because it's a real consumer search): signed or notarised (Yes, No or Unchecked), who is behind it, whether the code is public, the licence, single-maintainer risk, and any dated notes. Facts only, no reassurance we can't back.

**(rev.) Profile depth for the top apps by search demand** (start with PhotoCraft, Concat, Handy, OpenCut, FilmCraft, PdfCraft, WordCraft): a full "What reviewers say" round-up with quotes and links, good screenshots, the safety section, and links to their `/compare/` pages when those exist. The PhotoCraft mockup in the design canvas shows the layout.

---

## 8. SEO rules

- **Canonical:** self-referencing absolute URL; one host (apex), trailing slash; `*.pages.dev` previews send `X-Robots-Tag: noindex`.
- **Breadcrumbs:** visible, matching BreadcrumbList.
- **Sitemap:** `sitemap-index.xml`, indexable 200 pages only. robots.txt points to it. **(rev.) `lastmod` bumps only on meaningful changes:** editorial text, a rating, a job result, a health-label change, a new release or a new app on the page. Nightly star and download counts don't count, or every page would claim a daily change.
- **(rev.) Year in titles:** derived from the page's last real re-check, never from the build date, so "(2026)" only becomes "(2027)" after a page is re-checked in 2027.
- **(rev.) Images:** own captures get descriptive filenames (`photocraft-layers-panel.avif`) and specific alt text. These can rank in Google Images, whereas README images copied across GitHub and other directories won't.
- **Internal linking (in `src/lib/linking.ts`):**
  - A paid-app page links to every app on it, its brand hub, its category and 3 related paid-app pages.
  - A profile links back to every paid-app page it's on, plus its comparisons and 3 siblings.
  - Hubs link to all their paid pages; every page links to `/story/`.
  - Anchors use the query phrase ("free CapCut alternatives"). CI fails on orphan pages.
- **OG images:** generated at build, 1200×630: the page title plus the top app's real screenshot. No third-party logos.
- **Thin and duplicate guards (CI):**
  - A paid-app page needs 3 or more listed apps (or 2 plus Established options) and 150+ words of hand-written text.
  - Profiles need a non-placeholder screenshot or "Screenshot pending", 1 or more sourced loss or "None recorded yet", a rating state and AI-build evidence links.
  - **(rev.) Profile index bar:** every profile is built, but it gets `noindex` and stays out of the sitemap until it has an approved product screenshot (not pending, not a banner), 1+ sourced loss, sourced job results for its paid product's `core` jobs, and 150+ words of our own text that isn't paraphrased README. `indexable` is computed in `validate.ts`, so dozens of near-identical pages never go to Google at once.
  - **(rev.)** Paid-app pages also need job results for every listed app (No info yet is allowed but must not be the majority of core cells) and at least one rated app before indexing.
  - Comparisons are hand-written only, with 6 or more sourced rows.
  - No per-platform URLs until a platform has 3 or more apps and its own intro.
  - No placeholder, "lorem" or "TODO" content in builds.
  - The year appears in a title only when the data is from that year.
  - Excluded or removed apps get a 301 to their paid-app page.

---

## 9. Design principles (tokens and rules; mockups decide the rest)

**(rev. 2) Chosen direction:** "Option C · Browse-first (revised)" in the design canvas (https://claude.ai/artifact/44MC5jiBj8XALxJVT8KFYo), plus the PhotoCraft app page. Where this section and that mockup differ, the mockup wins. Changes it brings: **Archivo** (UI and body) with **IBM Plex Mono** (numbers, dates, licences) instead of Geist; a homepage **logo wall of paid apps** ("What do you pay for?", 20–24 logos grouped by site section, Photo and design and Office first), which Colin approved, so the "no logo walls, no third-party logos" rule below no longer applies to paid-app logos; a platform switch (All / Mac / Windows / Linux / Browser) instead of per-platform sections. Homepage order: hero with the PhotoCraft screenshot → logo wall → category rows (Dictation, Meeting notes, Video, Screen capture, Office) → Worth a look → the story with the three rating labels → Just added → footer. No "How we check" section.

**Feel:** clean, fresh and calm, like a well-made reference tool. Real product screenshots are the main visual. Generous whitespace, crisp 1px borders and dense, well-aligned facts.

**Type:** **Geist** (UI and body) with **Geist Mono** (numbers, dates, licences, star counts, URLs). Why: one family designed for interfaces, with tabular figures that line up in tables, free under the SIL Open Font License, and self-hostable from the `geist` npm package (no third-party font requests). Fallback: `system-ui, sans-serif`.
Scale: H1 40/44 600 (mobile 30/36), H2 24/32 600, H3 18/26 600, body 16/26 400, small 14/20, mono 13/20.

**Palette:**
```
--bg: #FFFFFF        page
--bg-subtle: #FAFAFA panels, table header
--ink: #0A0A0A       text
--ink-2: #525252     secondary text
--ink-3: #737373     meta (AA on white for 14px+)
--line: #E5E5E5      1px borders and dividers
--line-strong: #D4D4D4
--accent: #C2410C    one restrained burnt orange: links, focus ring, one primary action per screen
--accent-ink: #9A3412 accent text on hover
```
Rating and health badges are neutral: 1px `--line-strong` border, `--ink` text, a five-step meter filled in `--ink` and unfilled in `--line`. No colour coding.

**Layout:** max content 1200px, 12-column grid, 24px gutters, 8px spacing scale, radius 8px on cards and 6px on badges, borders not elevation. Screenshots sit in 16:10 frames with a 1px border and a caption: "Screenshot: {App}, via {source}".

**(rev.) Making it look good, not just correct:**
- **Screenshots carry the colour.** With no logos and a neutral palette, they're the only rich visual, so keep them consistent: 16:10, light mode, real content (never an empty canvas), the same crop logic.
- **Signature visual:** the paid app and the free app side by side doing the same job. Use it on paid-app pages and in OG images.
- **Paid-app tiles** (homepage, hubs) mustn't read as a plain text list. Show a small screenshot of the top alternative on each tile, or a strong typographic tile: "CapCut → 5 free alternatives · save £X/yr".
- **Density and calm:** cards stay calm and spacious, while tables are dense and aligned. Readers choose their depth.

**Copy:** plain British/Irish English, specific, dated ("Updated 22 Nov 2026"). Never claim we tested or checked an app. Every paragraph holds a fact, a date or a decision.

**Never use:** gradients, purple or blue accents, emoji, serif fonts, glassmorphism, drop shadows or glow, decorative blobs, stock illustrations, hype words ("revolutionise", "supercharge", "seamless", "unlock").

---

## 10. Pipelines

**Screenshots.** For each listed app, in order:
1. README image from the repo (filter out badges, logos, SVGs, charts).
2. README user-attachment.
3. The official `og:image`.
4. A Playwright capture (1440×900, light mode) of the live web app or landing page.
5. Maker-supplied.

**(rev.)** Screenshots Colin takes himself (`origin: "own-capture"`) outrank all of these once they exist.

Never use GitHub social cards or video thumbnails; show "Screenshot pending" instead. Each image is downloaded once and checked for an `image/*` content type, then resized to 1600px max, converted to AVIF and WebP with width and height, and stored as `public/shots/{slug}/{n}` (or R2). It's recorded with `credit`, `sourceUrl`, `rights` and `fetchedOn`, and published only when `approved: true`. A takedown contact goes on `/about/`. The seed already has verified image URLs for all 88 listed apps (55 product UI, 26 banners, 7 placeholders to recapture: Compositor, OpenReel Video, Bloom, Look, Zero (Mail0), GnaegiCut, ashot).

**GitHub signals job.**
- `nightly.yml` runs `scripts/fetch-signals.ts`, writes `data/signals.json` and commits only if it changed, then deploys.
- Auth is `GITHUB_TOKEN` from Actions secrets (`.env` locally, git-ignored, with placeholders in `.env.example`). **Never commit tokens;** run a secret scan (gitleaks) in CI.
- Use ETags and back off on 403 or 429.
- Commit scans and signing checks run weekly.
- The job opens a summary issue for: archived repos, renames or redirects, licence changes, health label changes, and star jumps over 50% in 7 days.

**Editorial workflow (rev. 2: all of it happens in the sheet).**
1. Intake: a new row in Apps (Colin) or Suggestions (form), Status To review.
2. Checks:
   - real and loads;
   - first released 2023 or later;
   - AI-build evidence: strong = maker or press statement or 25+ trailers; medium = agent files or a few trailers; weak = 1–2 signals; none = reject. An AI feature inside the app isn't build evidence;
   - open licence;
   - core job free;
   - not a developer tool.
3. Claude drafts the summary, what you get, what you give up and review sources from published reviews and the maker.
4. Colin sets the Rating, Status Published and ticks Publish.
5. The nightly build publishes it (or a manual run of the workflow).
6. Re-check the rating every 90 days, or when signals flag a change.

**Submissions and Most wanted (M3).** A "Suggest an app" form (Pages Function + Turnstile) that appends a row to the Suggestions tab, where makers supply the repo, screenshots and how AI was used. Nothing auto-publishes. "Most wanted" lets visitors request a paid app or vote on what we cover next (one vote per browser, no accounts), shown at `/most-wanted/`. A "Listed on agenticalternatives.to" badge for makers.

**Analytics.** Cloudflare Web Analytics (cookieless) and Search Console plus Bing Webmaster (sitemap submitted; watch "Crawled – currently not indexed"). Outbound "Get {App}" clicks are counted per page and app, with no personal data.

---

## 11. Budgets

- Lighthouse mobile: Performance ≥ 95, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95.
- LCP ≤ 2.0s, CLS ≤ 0.05, INP ≤ 200ms.
- JS ≤ 30 KB gzip per page, CSS ≤ 30 KB, first-screen image ≤ 120 KB AVIF; lazy-load below the fold; always set width and height.
- WCAG 2.2 AA:
  - landmarks and one H1;
  - visible focus and full keyboard use;
  - descriptive alt text ("PhotoCraft with the layers panel open");
  - badges carry text;
  - tables use `<th scope>`;
  - respect `prefers-reduced-motion`.

---

## 12. Milestones

- **M0, design:** mockups and two options (first prompt). Colin picks one.
- **M1, MVP (rev.: wave 1):**
  - repo, the sheet sync, import and validation, data model (including jobs, ratings and safety);
  - `/story/`, `/leaving/adobe/`, `/tracker/`, `/rejected/`, `/about/`, `/alternatives/` A–Z;
  - about 5 paid-app pages chosen by keyword data (section 7), with sourced job checklists;
  - every published app profile, indexed only when it passes the profile bar;
  - the open JSON/CSV feed, Pagefind search;
  - all SEO plumbing, the screenshot pipeline, the nightly signals and health job, analytics;
  - deploy on agenticalternatives.to.
- **M1.5 (rev.), weekly waves:** the remaining paid-app pages from the pool, plus `/leaving/microsoft/`.
- **M2, comparisons:**
  - about 10 hand-picked `/compare/` pages with real search demand (start with photocraft-vs-photoshop, photocraft-vs-gimp, photocraft-vs-photopea; Google autocomplete shows these searches);
  - `/new/` + RSS.
- **M3, community:** submissions, Most wanted voting, maker badge, email digest.

---

## 13. Acceptance criteria and test checklist

- [ ] `view-source` of every template shows title, meta, canonical, OG and JSON-LD without JS; pages work with JS off.
- [ ] `scripts/validate.ts` passes: schema, unique slugs, enums, thin-content guards, orphan check, no unapproved or placeholder screenshots, no test content.
- [ ] Running the import twice gives no diff, and editorial fields survive.
- [ ] Every template validates in validator.schema.org and Google's Rich Results Test with no errors.
- [ ] Lighthouse CI meets section 11 on home, one paid-app page, one profile and `/story/`.
- [ ] A crawl (linkinator or Screaming Frog) finds no broken links, no redirect chains and no orphans. Every sitemap URL is 200, indexable and self-canonical.
- [ ] Previews are noindex.
- [ ] axe passes; keyboard walkthrough done.
- [ ] The nightly job runs green, health labels compute, no token appears in logs or the repo, and the gitleaks scan is clean.
- [ ] Every number on a page traces to the sheet export (`data/apps.csv`), `data/signals.json` or a cited Source.
- [ ] The first screen of each page type explains the site in one sentence (checked in the mockups and in the build).
- [ ] (rev. 2) Every job cell and every rating links a review, docs or maker source, or says "No info yet" / "Not rated yet".
- [ ] (rev. 2) Only rows with Publish ticked and Status Published appear; unticking Publish removes the page on the next build (301 to its paid-app page).
- [ ] (rev. 2) The words "tested by us", "checked by us" and "our test" appear nowhere in the build (CI grep).
- [ ] (rev.) Profiles below the index bar are `noindex` and absent from the sitemap. Nightly signal-only changes don't move `lastmod`.
- [ ] (rev.) Pagefind search works, and the search form falls back to `/alternatives/` with JS off.

---

## 14. Open questions for Colin

**(rev.) Sign-off on this revision first.** Each has a proposed default already written into the brief:
- A. The two-layer positioning (section 1), with "AI-built" as the lens rather than the pitch.
- B. ~~Testing 15–25 apps before launch.~~ **Decided (rev. 2): no in-house testing.** Ratings and job results come from reviews and the makers.
- C. Launching in waves, about 5 paid-app pages first (section 7), rather than all 13.
- D. Established options as a standard section (section 1).
- E. Keyword data: is there Ahrefs, Semrush or Search Console access to pick the wave-1 pages?

Original questions:

1. Who writes the hand-written parts? **Decided (rev. 2):** Claude drafts into the sheet's purple columns; Colin edits and publishes.
2. ~~Who runs the same-task tests?~~ **Decided (rev. 2):** nobody; we don't test.
3. Rating labels: **Decided (rev. 2):** Daily driver, Basics done, For the odd job (section 5.1).
4. Public category names (the seed uses research buckets like "Other pro tools").
5. Show paid-app prices and yearly savings (each needs a dated source), or leave them out at launch? (rev.) Recommended: yes. It's every paid-app page's hook and the headline for social posts, and ForkFree already does it.
6. Allow established, non-AI apps in a separate box on thin pages (e.g. GIMP and Krita for Photoshop)?
7. Image storage: repo first, then R2? Is there an R2 bucket and an image subdomain?
8. Analytics: Cloudflare Web Analytics only, or Plausible as well?
9. Monetisation later (sponsor slot, affiliate, none)? This affects layout and disclosure. (rev.) Recommended: none at launch, stated on `/about/`. That's a real trust difference from ForkFree's shop and sponsors.
10. A contact and takedown address for makers.
11. Should `/story/` carry a byline (your name) for credibility? (rev.) Recommended: yes, on `/story/`. It helps with E-E-A-T and ties in with LinkedIn.
12. (rev. 2) Google service account for the nightly sync: who creates it, and should the job write signals back into the sheet (needs edit access, with Colin's columns protected) or only read it?
13. (rev. 2) Wording for `/how-it-works/`, the page that explains where ratings come from. Not linked until signed off.
