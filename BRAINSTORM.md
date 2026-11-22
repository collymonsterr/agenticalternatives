# agenticalternatives.to: brainstorm before the build

22 Nov 2026. Sources: `CLAUDE-CODE-BUILD-BRIEF.md`, `claude-artifact-prompts.md`, `Open_Source_App_Catalogue_Brief.md`, `free-alternatives-directory-categories.md`, `agentic-software-alternatives.md`, the Grok site plan (it summarises the build brief section by section), and a look at VibeAlt and ForkFree today.

The brief is strong on SEO plumbing, data honesty and design rules. The gaps are further up: what the site is *for* in a searcher's eyes, what it has that competitors don't, and what will actually be on the pages on launch day. That's where most of this document goes.

---

## 1. What we're really trying to do

The brief's objective: *"Let people know there are excellent free alternatives to paid software that are only now possible because of agentic development."*

There are three tensions in that sentence.

1. **"Excellent" against "honest".** On our own data, almost nothing is excellent yet. PhotoCraft calls itself early alpha. Every other app is "Not yet rated". If the site promises excellent and then shows 2/5 badges, it reads as a contradiction.
2. **"Agentic" against what searchers want.** Nobody searches "AI-built CapCut alternative". They search "free CapCut alternative". The AI angle is why the apps exist and why the press cares, but searchers care whether the app works.
3. **Two audiences, two jobs.** Searchers want an answer. Journalists, developers and your LinkedIn audience want the story and the data. Those need different pages, and both matter.

**Proposed restatement (two layers):**

- **For searchers (the SEO engine):** *the most trusted answer to "can I replace [paid app] for free yet, and what will I lose?"*
- **For the story (the link and audience engine):** *the record of the agentic-software wave: what got rebuilt, how well it works, and whether it lasts.*

"Built with AI" becomes the **lens and the inclusion rule**. It isn't the selling point on search pages, and it doesn't make the search pitch. The one-sentence explainer already works this way ("…built in months with AI coding agents, and checked by us"), so keep it.

## 2. The competitors are already here, so what's ours?

The build brief doesn't mention them. Both are live today:

| | VibeAlt | ForkFree |
|---|---|---|
| Concept | "Independent index of AI-built software". Nearly our concept | All open source, "shown working" |
| URLs | `/alternatives/capcut/`, `/apps/x/`, `/compare/capcut-vs-concat/` | `/tool/owner-repo`, `/alternatives`, `/switch` |
| Size | 53 alternatives; CapCut page has 3 | 1,296 tools; 11 actually run or used |
| Evidence | Docs only: *"We have not functionally tested these"* | Video demos on a few; README only for most |
| Screenshots | None, icons only | Video on a few |
| Health signals | Licence and platform only | Star growth and a "star watch" |
| Grades | Status plus provenance label | Verdict labels plus "the catch" plus yearly saving |

**What neither does, and what we can own:**

1. **Real, dated, own-capture screenshots of the same job done in each app.** This is the visual signature, and it gives Google first-hand experience that a README copy can't. VibeAlt's comparison pages are documentation-only.
2. **A per-job capability checklist** (see 4). Neither competitor has one.
3. **Maintenance health up front** (last commit, releases, contributors, "one main developer").
4. **A consumer reading level:** "can a non-technical person install this on a Mac in ten minutes?" Both competitors lean towards developers and self-hosting.
5. **Better design.** VibeAlt is tidy but has no images. ForkFree is dense and utility-first.

**What doesn't set us apart:** the listings, the URL pattern, provenance labels, the "AI-built" framing. VibeAlt already has all of those. **If we launch 88 untested profiles, we're VibeAlt with screenshots.** The tests are the moat.

## 3. SEO: where the traffic will actually come from

A new domain with no links won't rank for "free Photoshop alternative" for a long time. AlternativeTo, Zapier, TechRadar and Reddit own that. Rank query families by demand and by how winnable they are:

| Query family | Example | Competition | Winnable early? |
|---|---|---|---|
| **New-app branded** | "photocraft review", "is photocraft safe", "photocraft vs gimp", "concat video editor" | Low. The apps are weeks old and few authoritative pages exist | **Yes, best bet** |
| Niche paid-app | "free wispr flow alternative", "granola alternative open source", "cleanshot x alternative free" | Medium | Yes, with depth |
| Brand exodus | "leaving adobe", "adobe alternatives free", "cancel adobe subscription alternatives" | High, but timely | Partly, using the story |
| Head paid-app | "free capcut alternative", "free photoshop alternative" | Very high | Not at first. Build towards it |

What this means:

- **App profiles are SEO pages too, not just evidence pages.** PhotoCraft has 80,984 stars and 5.6M release-file downloads, and those people search for it. Pages like "PhotoCraft review", "Is PhotoCraft safe?" and "PhotoCraft vs GIMP" are the earliest traffic. Give the top 10–15 profiles real depth: tested, screenshots, a safety section.
- **"Is X safe?" is a real consumer query** for unknown AI-built apps. Answer it on every profile with code signing, who the maker is, licence, whether the code is public, and "one main developer". It's a strong section heading and a trust builder.
- **Head terms come later and are earned through links.** Links come from the story, the data and the tracker (see 6), not from the directory pages.
- **Answer the searcher's whole question.** Someone searching "free Photoshop alternative" who gets no mention of GIMP, Krita or Photopea is badly served, and Google will notice. Make **"Established options" a standard section on every paid-app page**, not just a fallback for thin pages. Be honest when an established app is better today. It costs nothing and earns trust.
- **Get real numbers before choosing the launch set.** The brief picks the 13 paid-app pages by how many apps we have (3+). They should be picked by search demand × winnability × the apps we have. Run the candidate list through Ahrefs, Semrush or Keyword Planner first. I haven't invented volumes here.

**Technical SEO in the brief is right. Keep it as written:** static HTML, canonicals, JSON-LD, sitemaps, orphan checks in CI, no AggregateRating. Some tweaks:

- **`lastmod`:** the nightly job changes star counts every day. If that bumps `lastmod`, it tells Google every page changed daily, which is noise. Only bump it for editorial changes, a grade or health-label change, or a new release.
- **"(2026)" in titles** turns over in five weeks. Automate the year from the last-checked date, and only change it when a page has really been re-checked.
- **Thin-content guard for profiles:** set `noindex` on profiles until they meet a bar (own screenshot or approved product image, 1+ sourced loss, 150+ words that aren't from the README). Ship them all for users and index them as they earn it. This handles the risk of 88 near-identical pages, the same issue that sank Tuberizer.
- **Images:** own captures with descriptive filenames and alt text can rank in Google Images ("photocraft layers panel"). README images that are copied across GitHub and every directory won't.

## 4. The core content unit: a job checklist per paid app

This is the main idea I'd add.

For each paid app, define the **5–10 jobs people actually use it for**. For CapCut that might be: trim and split, auto-captions, 9:16 export, music and sound, text overlays, templates, effects, phone editing. Then each alternative gets ✓ / partial / ✗ / not tested for each job, with a source or our test date.

Why it matters:

- It answers "can I switch?" for *your* job, which a 1–5 grade can't.
- It's unique, structured, hand-checked content on every paid-app page, which is the best guard against thin content.
- It makes a great at-a-glance table (a real `<table>`, good for featured snippets).
- It drives the grade. "Covers the basics" means it ticks the core jobs. That makes grading less subjective and easier to defend.
- It drives the "What you lose" section, which comes straight from the ✗ rows.
- It says honestly where nothing works yet ("phone editing": none of them). That's also a "Most wanted" item.

Data model addition: `PaidProduct.jobs[]` and `App.jobResults{jobSlug: {status, source|testedOn}}`.

## 5. Launch-day reality and grades

As briefed, launch day is **13 paid-app pages, 88 profiles, every grade "Not yet rated"**. The grade badge then shows the system without showing any judgement, and that is the part competitors can't copy.

Proposal:

- **Test before launch**, with a small fixed task script per paid app (the job checklist), the top 1–2 apps on each launch page and your own screenshots. That's roughly 15–25 apps at maybe 30–45 minutes each on a Mac. That decides question 2 in the brief: who tests, and on which systems.
- **Launch with fewer pages done properly** rather than all 13. For example: CapCut, Wispr Flow, Granola, CleanShot X, Screen Studio, plus Leaving Adobe and the story. Add the rest weekly. Each addition is a fresh crawl signal and a LinkedIn post.
- **Keep the 1–5 grade and the health label**, but put the job checklist next to them so the grade has visible reasons.
- **Speed matters.** The ArtCraft news peaked in early October, seven weeks ago. The story page and Leaving Adobe should ship first, even ahead of the full directory.

## 6. Earning links and an audience (what makes the SEO work)

- **`/story/`** is a solid start.
- **A live tracker page:** "The AI-rebuilt software tracker". A table of every notable agentic rebuild with stars, downloads, health and grade, updated nightly. Journalists cite and link to live data. The open JSON and CSV feed helps too.
- **Dated findings posts** from our own tests: "We tested 5 free CapCut alternatives on the same 60-second clip". These are shareable and linkable, and they hold up as first-hand experience.
- **A savings hook.** ForkFree's "Up to £240 a year" is good. Showing dated paid-app prices and the yearly saving gives every paid-app page its emotional hook and gives social posts their headline. I'd answer question 5 in the brief with *yes, with a source and a check date*.
- **A maker badge ("Listed on…")**, built early, because makers link back.
- **Your LinkedIn audience** is the cold-start for traffic, and every new tested page is a post.

## 7. Information architecture: small changes

The brief's IA is good: paid-app pages, profiles, brand hubs, categories, comparisons, method, rejected. Additions:

- **Categories by job, not research bucket:** Video editing · Photo & design · Screen recording · Screenshots · Dictation · Meeting notes · Documents & PDF · Mac utilities. The category hubs target "free [job] apps" queries.
- **An "Is it safe?" section on each profile**, and later perhaps a `/safety/` explainer on how we check signing and makers.
- **Comparisons (M2)** start with PhotoCraft vs Photoshop/GIMP/Photopea, as briefed, plus Concat vs CapCut once tested.
- **Site search:** use **Pagefind**. It's static, needs no server and works well with Astro. The hero's "Which app do you want to stop paying for?" box needs a real index behind it, plus a JS-off fallback to the A–Z list of paid apps.

## 8. Design direction

The design system in the brief is right for a trust-led reference site: calm, bordered, Geist, one burnt-orange accent, no logos. Thoughts on making it *look good* rather than just correct:

- **Screenshots carry the colour.** With no logos and a neutral palette, product screenshots are the only rich visuals, so they have to be large, sharp and consistent. Use 16:10 frames, the same crop, light mode and real content (not empty canvases). Own captures help here as well.
- **Signature visual: a paid-app vs free-app split.** The same job, side by side, with a caption saying which version and what was done. Use it in the hero of paid-app pages and OG images.
- **Paid-app tiles without logos risk looking like a text list.** Put a small screenshot of the top alternative on each tile, or a strong typographic tile ("CapCut → 5 free alternatives · save £X/yr").
- **The first screen of a paid-app page** should hold: H1, the short answer naming the top pick, and the start of the at-a-glance table or the top pick's card. Desktop and mobile both need checking.
- **Density versus calm:** the brief asks for both. Keep cards calm and the table dense. Let people choose their depth.

## 9. Stack

**Astro static on Cloudflare Pages is the right call.** It gives zero-JS pages, content collections with Zod, cheap hosting and fast TTFB, and there's nothing here that needs a server at launch. Keep it. Add:

- **Pagefind** for search.
- **Playwright** captures in the screenshot pipeline for our own same-task screenshots, not only landing pages.
- **The OG image generator** (Satori or `@vercel/og`-style rendering at build time) using the real screenshots.

## 10. Data-quality warnings from the source files

- **Don't import `agentic-software-alternatives.md`.** It contains invented or wrong items: "MotionCraft" and "PageCraft" (the real apps are EffectCraft and DesignCraft), a single `storytold/craft-anything` repo for every app, and unsourced prices. The prompts file already lists MotionCraft as a rejected invention. Treat that file as unreliable and use the CSV as the source of truth.
- The categories brief cites "~600,000 downloads in ten days" for PhotoCraft without a source. Don't use it, since the brief's GitHub-API figure is sourced.
- Several catalogue entries are marked "Investigate" for AI-build evidence (OpenPencil, Yogurt, Humla, PureMac…). Check that the CSV verdicts match before import.

## 11. Decisions to make (in priority order)

1. **Positioning:** do the two layers (the searcher answer plus the wave record) work for you, with "AI-built" as the lens rather than the pitch?
2. **Testing before launch:** will you (or a tester) run the job checklists on 15–25 apps before launch? Everything about setting the site apart depends on this.
3. **Launch scope:** a smaller tested set first (about 5 paid-app pages, Leaving Adobe and the story) or all 13 as briefed?
4. **Established options** on every paid-app page: yes or no?
5. **Prices and savings:** show them, with dated sources?
6. **Keyword data:** do you have Ahrefs, Semrush or Search Console access to validate the launch set?
7. **Byline:** your name on the story and test posts (good for E-E-A-T and LinkedIn)?
8. **Monetisation stance:** none at launch, and say so on `/about/`? It's a real trust difference from ForkFree's shop and sponsors.

## 12. Suggested next step

Settle 1–4, update `CLAUDE-CODE-BUILD-BRIEF.md` (add the job checklist model, Established options as standard, the profile index threshold, the `lastmod` rule, Pagefind and the tracker page), then run the brief's M0 prompt to produce mockups. The first mockup should be `/free-capcut-alternatives/` with the job checklist table, because that page proves the concept.
