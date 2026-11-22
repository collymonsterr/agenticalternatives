// Keeps data/lastmod.json: the date each app last changed in a way readers would notice
// (text, rating, status, platforms, licence, a new release, the screenshot).
// Star counts and commit dates are left out on purpose, so the sitemap's lastmod and the
// "Updated" dates only move for real changes (brief section 8). Run after sync and signals.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parse } from 'csv-parse/sync';
import { assignSlugs } from './lib.mjs';

const FIELDS = ['Status', 'Publish', 'Rating', 'Replaces', 'Platform', 'Website', 'GitHub repo', 'Summary (draft)', 'What you get (draft)', 'What you give up (draft)', 'Review sources', 'Licence'];
// Added later: only hashed when filled, so adding the columns didn't move every app's date.
const EXTRA = ['Gallery', 'Setup needed', 'Tagline', 'Verdict'];
const today = process.env.LASTMOD_DATE || new Date().toISOString().slice(0, 10);
const file = 'data/lastmod.json';
const prev = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { apps: {} };
const signals = existsSync('data/signals.json') ? JSON.parse(readFileSync('data/signals.json', 'utf8')).apps : {};
const rows = parse(readFileSync('data/apps.csv'), { columns: true, skip_empty_lines: true, trim: true });
const slugs = assignSlugs(rows.map((r) => r['App']));

const apps = {};
let changed = 0;
rows.forEach((r, i) => {
  const slug = slugs[i];
  const release = signals[slug]?.latestRelease ?? r['Latest release'] ?? '';
  const shot = existsSync(`public/shots/${slug}.webp`) ? 'shot' : '';
  const hash = createHash('sha1').update(JSON.stringify([...FIELDS.map((f) => r[f] ?? ''), release, shot, ...EXTRA.filter((f) => r[f]).map((f) => [f, r[f]])])).digest('hex').slice(0, 12);
  const before = prev.apps[slug];
  if (before && before.hash === hash) apps[slug] = before;
  else { apps[slug] = { hash, date: today }; changed++; }
});
writeFileSync(file, JSON.stringify({ apps }, null, 1) + '\n');
console.log(`${changed} apps with a new lastmod date (${today})`);
