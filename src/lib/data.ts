// Reads the sheet export (data/apps.csv, data/paid-apps.csv) and turns it into
// typed objects for the pages. All publish and index rules live here.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = process.cwd();
import { parse } from 'csv-parse/sync';
import { SECTIONS, sectionSlug } from './site';

/** PREVIEW=1 shows drafts (marked noindex) so the site can be reviewed before anything is published. */
export const PREVIEW = process.env.PREVIEW === '1';

export type RatingLabel = 'Daily driver' | 'Good for most jobs' | 'Promising' | 'Too early to tell';
export const RATING_STEPS: Record<RatingLabel, number> = { 'Daily driver': 4, 'Good for most jobs': 3, 'Promising': 2, 'Too early to tell': 0 };
export const RATING_TEXT: Record<RatingLabel, string> = {
  'Daily driver': 'Several independent users say they use it for everyday work.',
  'Good for most jobs': 'Reviews say the main jobs work well, with a few gaps or rough edges.',
  'Promising': 'Already useful for simpler jobs, but early: expect rough edges.',
  'Too early to tell': "Looked into, but there isn't enough independent feedback yet to judge.",
};
/** Earlier label names, still accepted from the sheet. */
const RATING_ALIASES: Record<string, RatingLabel> = { 'Basics done': 'Good for most jobs', 'For the odd job': 'Promising', 'Not enough evidence': 'Too early to tell' };

export type Platform = 'Mac' | 'Windows' | 'Linux' | 'Browser';
export const PLATFORMS: Platform[] = ['Mac', 'Windows', 'Linux', 'Browser'];

export interface Source { label: string; url?: string; quote?: string }
export interface Point { text: string; source?: string }
export interface GalleryImage { src: string; small: string; caption: string; credit: string }
/** Pixel width of a WebP file (sharp writes VP8 or VP8X), or 0 if unknown. */
function webpWidth(file: string): number {
  try {
    const b = readFileSync(file).subarray(0, 30);
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return 1 + b.readUIntLE(24, 3);
    if (kind === 'VP8 ') return b.readUInt16LE(26) & 0x3fff;
    if (kind === 'VP8L') return 1 + (((b[22] & 0x3f) << 8) | b[21]);
  } catch {}
  return 0;
}

/** File name for a gallery image; scripts/fetch-shots.mjs uses the same rule. */
export const galleryFile = (slug: string, url: string) => `${slug}-${createHash('sha1').update(url).digest('hex').slice(0, 10)}`;

export interface App {
  slug: string;
  name: string;
  status: 'To review' | 'Draft' | 'Published' | 'Excluded';
  published: boolean; // Status Published and Publish ticked
  visible: boolean; // rendered in this build
  featured: boolean;
  rating: RatingLabel | null;
  replacesText: string;
  paid: PaidApp[];
  category: string;
  platformLabel: string;
  platforms: Platform[];
  website: string | null;
  repo: string | null;
  repoShort: string | null;
  summary: string;
  tagline: string; // one line: what's different about it
  verdict: string; // the 'Can I switch today?' answer
  gains: string[];
  losses: Point[];
  reviews: Source[];
  licence: string;
  stars: number | null;
  firstReleased: string | null; // ISO date
  lastCommit: string | null;
  latestRelease: string | null;
  lastSynced: string | null;
  lastmod: string; // last meaningful change (data/lastmod.json)
  shot: string | null; // public path
  shotKind: 'product-ui' | 'banner' | null;
  shotCredit: string | null;
  gallery: GalleryImage[];
  setup: string;
  lastReviewed: string | null;
  aiLevel: 'Strong' | 'Medium' | 'Weak' | null;
  aiSummary: string;
  note: string;
  indexable: boolean;
  url: string;
}

export interface PaidApp {
  slug: string;
  name: string;
  section: string;
  sectionSlug: string;
  url: string;
  onHomepage: boolean;
  match: string;
  logo: string | null;
  apps: App[]; // visible alternatives
  rejected: App[];
  indexable: boolean;
  lastmod: string;
}

const csv = (file: string) =>
  parse(readFileSync(join(ROOT, 'data', file)), { columns: true, skip_empty_lines: true, trim: true }) as Record<string, string>[];

export function slugify(name: string): string {
  return name
    .replace(/\(.*?\)/g, '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Names that clash once brackets are dropped keep the bracketed part. Keep in step with scripts/lib.mjs. */
export function assignSlugs(names: string[]): string[] {
  const base = names.map(slugify);
  const count = base.reduce((m, s) => m.set(s, (m.get(s) || 0) + 1), new Map<string, number>());
  return names.map((n, i) => (count.get(base[i])! > 1 && /\(.*\)/.test(n) ? slugify(n.replace(/[()]/g, ' ')) : base[i]));
}

const clean = (v?: string) => {
  const t = (v ?? '').trim();
  return t && t !== '—' && t !== '-' ? t : '';
};
const lines = (v?: string) => clean(v).split(/\r?\n/).map((l) => l.replace(/^[-•·]\s*/, '').trim()).filter(Boolean);
const isoDate = (v?: string) => {
  const t = clean(v);
  if (!t) return null;
  const d = new Date(t);
  return isNaN(+d) ? null : d.toISOString().slice(0, 10);
};

function parsePlatforms(label: string): Platform[] {
  const l = label.toLowerCase();
  const out = new Set<Platform>();
  if (/\bmac|macos\b/.test(l)) out.add('Mac');
  if (/\bwin/.test(l)) out.add('Windows');
  if (/linux/.test(l)) out.add('Linux');
  if (/web|browser|self-host/.test(l)) out.add('Browser');
  return PLATFORMS.filter((p) => out.has(p));
}

/** "Label | quote | url" per line. Quote and url are optional; a bare URL also works. */
function parseSources(v?: string): Source[] {
  return lines(v).map((line) => {
    const parts = line.split('|').map((p) => p.trim());
    const url = parts.find((p) => /^https?:\/\//.test(p));
    const rest = parts.filter((p) => p !== url);
    return { label: rest[0] || (url ? new URL(url).hostname.replace(/^www\./, '') : line), quote: rest[1], url };
  });
}

/** "Text | source" per line. */
function parsePoints(v?: string): Point[] {
  return lines(v).map((line) => {
    const [text, source] = line.split('|').map((p) => p.trim());
    return { text, source: source || undefined };
  });
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

interface Signal { stars?: number; licence?: string | null; lastCommit?: string | null; latestRelease?: string | null; createdAt?: string | null; fetchedOn?: string; archived?: boolean }
function loadSignals(): Record<string, Signal> {
  const f = join(ROOT, 'data', 'signals.json');
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).apps ?? {} : {};
}

function loadLastmod(): Record<string, { date: string }> {
  const f = join(ROOT, 'data', 'lastmod.json');
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')).apps ?? {} : {};
}

function load() {
  const signals = loadSignals();
  const lastmod = loadLastmod();
  const paidRows = csv('paid-apps.csv');
  const paid: PaidApp[] = paidRows.map((r) => {
    const name = clean(r['Paid app']);
    const section = clean(r['Site section']);
    const url = clean(r['Page URL']) || `/free-${slugify(name)}-alternatives/`;
    return {
      slug: url.replace(/^\/free-|-alternatives\/$/g, ''),
      name,
      section,
      sectionSlug: sectionSlug(section),
      url,
      onHomepage: clean(r['On homepage']).toUpperCase() === 'TRUE',
      match: (clean(r['Match text']) || name).toLowerCase(),
      logo: clean(r['Logo']) || null,
      apps: [],
      rejected: [],
      indexable: false,
      lastmod: '2026-11-22',
    };
  });

  const appRows = csv('apps.csv').filter((r) => clean(r['App']));
  const slugs = assignSlugs(appRows.map((r) => clean(r['App'])));
  const apps: App[] = appRows
    .map((r, idx) => {
      const name = clean(r['App']);
      const slug = slugs[idx];
      const status = (clean(r['Status']) || 'To review') as App['status'];
      const published = status === 'Published' && clean(r['Publish']).toUpperCase() === 'TRUE';
      // Drafts stay on the live site (marked noindex) so people can still find them; only published apps go into Google.
      const visible = PREVIEW ? status !== 'Excluded' && status !== 'To review' : published || status === 'Draft';
      const replacesText = clean(r['Replaces']);
      const rep = replacesText.toLowerCase();
      const ratingRaw = clean(r['Rating']) as RatingLabel;
      const repo = clean(r['GitHub repo']) || null;
      const quality = clean(r['Screenshot quality']).toLowerCase();
      const hasFile = existsSync(join(ROOT, 'public', 'shots', `${slug}.webp`));
      const baseKind: App['shotKind'] = !hasFile ? null : quality.startsWith('marketing banner') ? 'banner' : 'product-ui';
      const gallery: GalleryImage[] = lines(r['Gallery'])
        .map((l) => l.split('|').map((x) => x.trim()))
        .filter(([u]) => /^https?:\/\//.test(u) && u !== clean(r['Screenshot URL']))
        .map(([u, caption = '', credit = '']) => ({ base: galleryFile(slug, u), caption, credit }))
        .filter((g) => existsSync(join(ROOT, 'public', 'shots', 'gallery', `${g.base}.webp`)))
        .map((g) => ({ src: `/shots/gallery/${g.base}.webp`, small: `/shots/gallery/${g.base}-800.webp`, caption: g.caption, credit: g.credit }));
      // A real interface screenshot beats a banner or logo: promote the first gallery image,
      // if it is big enough to fill the page-width slot without looking blown up.
      const promote = baseKind !== 'product-ui' && gallery.length > 0 && webpWidth(join(ROOT, 'public', gallery[0].src)) >= 1400;
      const shotKind: App['shotKind'] = promote ? 'product-ui' : baseKind;
      const ai = clean(r['AI build evidence']);
      const aiMatch = ai.match(/^(Strong|Medium|Weak)\s*[:.]?\s*(.*)$/s);
      const starsRaw = clean(r['GitHub stars']).replace(/,/g, '');
      const sig = signals[slug] ?? {};
      const app: App = {
        slug,
        name,
        status,
        published,
        visible,
        featured: clean(r['Featured']).toUpperCase() === 'TRUE',
        rating: ratingRaw in RATING_STEPS ? ratingRaw : RATING_ALIASES[ratingRaw] ?? null,
        replacesText,
        paid: paid.filter((p) => rep.includes(p.match)),
        category: clean(r['Category']),
        platformLabel: clean(r['Platform']),
        platforms: parsePlatforms(clean(r['Platform'])),
        website: clean(r['Website']) || null,
        repo,
        repoShort: repo ? repo.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : null,
        summary: clean(r['Summary (draft)']),
        tagline: clean(r['Tagline']),
        verdict: clean(r['Verdict']),
        gains: lines(r['What you get (draft)']),
        losses: parsePoints(r['What you give up (draft)']),
        reviews: parseSources(r['Review sources']),
        licence: clean(r['Licence']) || sig.licence || 'Unclear',
        stars: sig.stars ?? (starsRaw && !isNaN(+starsRaw) ? +starsRaw : null),
        firstReleased: isoDate(r['Repo created']) ?? sig.createdAt ?? null,
        lastCommit: sig.lastCommit ?? isoDate(r['Last commit']),
        latestRelease: sig.latestRelease ?? (clean(r['Latest release']) || null),
        lastSynced: sig.fetchedOn ?? isoDate(r['Last synced']),
        lastmod: lastmod[slug]?.date ?? '2026-11-22',
        shot: promote ? gallery[0].src : hasFile ? `/shots/${slug}.webp` : null,
        shotKind,
        gallery: promote ? gallery.slice(1) : gallery,
        setup: clean(r['Setup needed']),
        lastReviewed: isoDate(r['Last reviewed']),
        shotCredit: repo ? repo.replace(/^https?:\/\/(www\.)?/, '') : clean(r['Website']).replace(/^https?:\/\/(www\.)?/, '') || null,
        aiLevel: (aiMatch?.[1] as App['aiLevel']) ?? null,
        aiSummary: ((t) => t.charAt(0).toUpperCase() + t.slice(1))(aiMatch ? aiMatch[2].trim() : ai),
        note: clean(r['Research note']),
        indexable: false,
        url: `/apps/${slug}/`,
      };
      // Profile index bar (brief section 8): a real product screenshot, a sourced loss,
      // a review source and enough of our own text. Never indexed in preview builds.
      app.indexable =
        !PREVIEW && published && app.shotKind === 'product-ui' && app.losses.length > 0 && app.reviews.length > 0 && words(app.summary) >= 40;
      return app;
    });

  for (const p of paid) {
    p.apps = sortApps(apps.filter((a) => a.visible && a.paid.includes(p)));
    p.rejected = apps.filter((a) => a.status === 'Excluded' && a.paid.includes(p));
    const pub = p.apps.filter((a) => a.published);
    p.indexable = !PREVIEW && pub.length >= 2 && pub.some((a) => a.rating);
    p.lastmod = p.apps.map((a) => a.lastmod).sort().pop() ?? '2026-11-22';
  }
  return { apps, paid };
}

export function sortApps(list: App[]): App[] {
  const rank = (a: App) => (a.rating ? RATING_STEPS[a.rating] : 0);
  return [...list].sort(
    (a, b) =>
      rank(b) - rank(a) ||
      Number(b.featured) - Number(a.featured) ||
      Number(b.shotKind === 'product-ui') - Number(a.shotKind === 'product-ui') ||
      (b.stars ?? 0) - (a.stars ?? 0),
  );
}

const DATA = load();
export const allApps = DATA.apps;
export const visibleApps = DATA.apps.filter((a) => a.visible);
export const excludedApps = DATA.apps.filter((a) => a.status === 'Excluded');
export const allPaid = DATA.paid;
/** Paid apps that get a page: at least one visible alternative. */
export const paidWithPages = DATA.paid.filter((p) => p.apps.length > 0);
export const appBySlug = (slug: string) => DATA.apps.find((a) => a.slug === slug);
export const appByName = (name: string) => DATA.apps.find((a) => a.name === name);

export function sectionsWithPaid() {
  return SECTIONS.map((s) => ({ ...s, paid: paidWithPages.filter((p) => p.section === s.name) })).filter((s) => s.paid.length);
}

export function appsInSection(sectionName: string): App[] {
  return sortApps(visibleApps.filter((a) => a.paid.some((p) => p.section === sectionName)));
}

/** The date the visible data last really changed (not nightly star counts). */
export const DATA_DATE = DATA.apps.filter((a) => a.visible).map((a) => a.lastmod).sort().pop() ?? '2026-11-22';

export function fmtDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
export const fmtNum = (n: number | null) => (n == null ? '' : n.toLocaleString('en-GB'));
export const platformShort = (a: App) => (a.platforms.length ? a.platforms.join(' · ') : a.platformLabel || 'Platform not listed');
export const metaLine = (a: App) => [platformShort(a), a.stars != null ? `${fmtNum(a.stars)} GitHub stars` : ''].filter(Boolean).join(' · ');

/** Meta description for an app page, 110–158 characters where the data allows. */
export function appDescription(a: App): string {
  const paid = a.paid.map((p) => p.name).join(', ') || a.replacesText;
  if (a.tagline && a.tagline.length >= 90) return a.tagline;
  if (a.summary && a.summary.length >= 110) return a.summary.length > 158 ? a.summary.slice(0, 155).replace(/\s+\S*$/, '') + '…' : a.summary;
  const bits = [
    `${a.name} is a free, open-source ${paid} alternative for ${platformShort(a).replace(/ · /g, ', ')}`,
    a.licence !== 'Unclear' ? `${a.licence} licence` : '',
    a.stars != null ? `${fmtNum(a.stars)} GitHub stars` : '',
  ].filter(Boolean).join(', ');
  return `${bits}. What you get, what you give up, and is it safe?`.slice(0, 158);
}
