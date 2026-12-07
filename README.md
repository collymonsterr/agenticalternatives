# Agentic Alternatives

**[agenticalternatives.pages.dev](https://agenticalternatives.pages.dev)** — free, open-source apps that can replace software you pay for.

Each listing is a straight comparison: what you get, what you give up, and whether you can switch today. Ratings are cautious — Daily driver, Good for most jobs, Promising, or Too early to tell.

Built by [Colin Fitzpatrick](https://colinfitzpatrick.io).

## How it's built

A static [Astro](https://astro.build) site hosted on [Cloudflare Pages](https://pages.cloudflare.com). The app list is maintained in a Google Sheet, synced into the repo, and published when a row is marked Published. A nightly GitHub Action pulls fresh data, fetches GitHub signals (stars, last commit, latest release), updates screenshots, and deploys through the Pages build on `main`.

The build brief is `CLAUDE-CODE-BUILD-BRIEF.md`.

## Where the content lives

The Google Sheet ["agenticalternatives.to · app list"](https://docs.google.com/spreadsheets/d/1nvzJcGvEdns21e8iaB0M1yJVs8h4cd-h4kTlIQ3Ogck/edit) is the master list. Its **How to use** tab explains the workflow. A page goes live only when its row has **Status = Published** and **Publish** ticked.

Text cells use one item per line:

- **What you get:** one feature per line.
- **What you give up:** `What you lose | Source, date`
- **Review sources:** `Publisher, date | Quote (optional) | https://link`
- **Gallery:** `https://image-url | caption | credit`, one image per line
- **Tagline:** one sentence on what's different about the app
- **Summary (draft):** the "About" section. **Verdict:** the "Can I switch today?" answer
- **Rating:** Daily driver, Good for most jobs, Promising, or Too early to tell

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

## Share cards (link previews)

Every page has a 1200×630 JPG share card in `public/og/` (used for X, LinkedIn, Slack, WhatsApp and iMessage previews).
After data or screenshot changes, run:

    npm run build:preview && npm run og

`npm run og` renders only cards whose content changed (`--force` redoes all), using headless Google Chrome and the site's own fonts.
Pages without a card fall back to `home.jpg`. In preview mode `robots.txt` still blocks search engines but lets link-preview bots in.
