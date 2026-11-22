# agenticalternatives.to

Free, open-source apps that replace the software you pay for. Static Astro site, hosted on Cloudflare Pages. The build brief is `CLAUDE-CODE-BUILD-BRIEF.md`.

## Where the content lives

The Google Sheet ["agenticalternatives.to · app list"](https://docs.google.com/spreadsheets/d/1nvzJcGvEdns21e8iaB0M1yJVs8h4cd-h4kTlIQ3Ogck/edit) is the master list. Its **How to use** tab explains the workflow. A page goes live only when its row has **Status = Published** and **Publish** ticked.

Text cells use one item per line:
- **What you get:** one feature per line.
- **What you give up:** `What you lose | Source, date`
- **Review sources:** `Publisher, date | Quote (optional) | https://link`
- **Gallery:** `https://image-url | caption | credit`, one image per line
- **Tagline:** one sentence on what's different about the app (cards and the top of its page)
- **Summary (draft):** the "About" section. **Verdict:** the "Can I switch today?" answer
- **Rating:** Daily driver, Good for most jobs, Promising, or Too early to tell. Be cautiously optimistic: a few bad reports don't pull an app down

Category intros and "Where to start" picks live in `SECTION_INTROS` in `src/lib/site.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local preview at http://localhost:4321 with drafts shown (noindex) |
| `npm run build` | Production build: published rows only, then checks every page |
| `npm run build:preview` | Build with drafts, for review |
| `npm run sync` | Pull the sheet into `data/apps.csv` and `data/paid-apps.csv` |
| `npm run signals` | Fetch GitHub stars, last commit and latest release (`GITHUB_TOKEN`) |
| `npm run shots` | Download new screenshots into `public/shots/` as WebP |
| `npm run lastmod` | Record which apps really changed (drives sitemap dates) |
| `npm run validate` | Check the sheet data (add `-- --dist` after a build to check pages) |

## Nightly job

`.github/workflows/nightly.yml` runs sync → signals → shots → lastmod → validate, commits the data changes, and opens an issue if the sheet has a problem. Cloudflare Pages is connected to this repo and builds every push to `main` (build command `npm run build`, output `dist`, `NODE_VERSION=22.22.0`), so the nightly commit is what deploys.

For now the Cloudflare project has `PREVIEW=1` set (Settings → Variables and secrets), so the live site shows drafts with an "Early preview" banner, every page is noindex and robots.txt blocks crawlers. Delete that variable when rows are published and the site should go into Google.

Repository secret: `GOOGLE_SERVICE_ACCOUNT_JSON`, a Google Cloud service account key. Share the sheet with its email as Editor so it can fill the grey columns. Until it is set, the sheet pull is skipped and the committed CSVs are used.

Node 22.22 or later. Astro is pinned to 7.4.1, the newest release that supports Node 22.22; newer releases need Node 22.23.4.
