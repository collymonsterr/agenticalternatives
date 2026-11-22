// Checks the sheet export before a build, and the built site after it.
// Run: npm run validate (data) · node scripts/validate.mjs --dist (built pages)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';
import { slugify, assignSlugs } from './lib.mjs';

const errors = [];
const warn = [];
const apps = parse(readFileSync('data/apps.csv'), { columns: true, skip_empty_lines: true, trim: true });
const paid = parse(readFileSync('data/paid-apps.csv'), { columns: true, skip_empty_lines: true, trim: true });
const STATUSES = ['To review', 'Draft', 'Published', 'Excluded'];
const RATINGS = ['', 'Daily driver', 'Good for most jobs', 'Promising', 'Too early to tell', 'Basics done', 'For the odd job', 'Not enough evidence'];
const matches = paid.map((p) => (p['Match text'] || p['Paid app']).toLowerCase());

const slugs = new Map();
const assigned = assignSlugs(apps.map((a) => a['App']));
apps.forEach((a, i) => {
  const row = i + 2;
  const name = a['App'];
  const slug = assigned[i];
  if (slugs.has(slug)) errors.push(`Row ${row} ${name}: same page address as row ${slugs.get(slug)} (/apps/${slug}/)`);
  slugs.set(slug, row);
  if (!STATUSES.includes(a['Status'])) errors.push(`Row ${row} ${name}: Status "${a['Status']}" isn't one of ${STATUSES.join(', ')}`);
  if (!RATINGS.includes(a['Rating'] || '')) errors.push(`Row ${row} ${name}: Rating "${a['Rating']}" isn't a known label`);
  const published = a['Status'] === 'Published' && String(a['Publish']).toUpperCase() === 'TRUE';
  if (String(a['Publish']).toUpperCase() === 'TRUE' && a['Status'] !== 'Published') warn.push(`Row ${row} ${name}: Publish is ticked but Status is ${a['Status']}, so it stays hidden`);
  if (!published) return;
  if (!(a['Summary (draft)'] || '').trim()) errors.push(`Row ${row} ${name}: published without a Summary`);
  if (!(a['Review sources'] || '').trim()) errors.push(`Row ${row} ${name}: published without Review sources`);
  if (a['Rating'] && !(a['Review sources'] || '').trim()) errors.push(`Row ${row} ${name}: has a Rating but no sources`);
  if (!a['Website'] && !a['GitHub repo']) errors.push(`Row ${row} ${name}: published without a website or repo`);
  const rep = (a['Replaces'] || '').toLowerCase();
  if (!matches.some((m) => rep.includes(m))) errors.push(`Row ${row} ${name}: Replaces "${a['Replaces']}" doesn't match any row on the Paid apps tab`);
  if (!existsSync(`public/shots/${slug}.webp`)) warn.push(`Row ${row} ${name}: published without a screenshot (shows "Screenshot pending")`);
});

// Built-site checks.
if (process.argv.includes('--dist')) {
  const BANNED = [/tested by us/i, /checked by us/i, /we tested/i, /lorem ipsum/i, /\bTODO\b/];
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  const pages = walk('dist').filter((f) => f.endsWith('.html'));
  for (const f of pages) {
    const html = readFileSync(f, 'utf8');
    const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    for (const re of BANNED) if (re.test(text)) errors.push(`${f}: contains ${re}`);
    if (!f.endsWith("404.html") && !/<link rel="canonical"/.test(html)) errors.push(`${f}: no canonical`);
    if ((html.match(/<h1[\s>]/g) || []).length !== 1 && !f.endsWith('404.html')) errors.push(`${f}: should have exactly one h1`);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { errors.push(`${f}: invalid JSON-LD`); }
    }
    for (const m of html.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(m[0])) errors.push(`${f}: image without alt`);
  }
  // Internal links must resolve.
  const exists = (href) => {
    const p = href.split(/[?#]/)[0];
    return existsSync(join('dist', p)) || existsSync(join('dist', p, 'index.html'));
  };
  const broken = new Set();
  for (const f of pages) {
    for (const m of readFileSync(f, 'utf8').matchAll(/href="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !exists(m[1])) broken.add(`${m[1]} (in ${f.replace('dist/', '')})`);
  }
  for (const b of broken) errors.push(`broken internal link ${b}`);
  console.log(`checked ${pages.length} pages`);
}

if (warn.length) console.log(`${warn.length} warnings:\n  ` + warn.join('\n  '));
if (errors.length) {
  console.error(`${errors.length} errors:\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('validation passed');
