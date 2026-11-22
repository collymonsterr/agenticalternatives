// Fetches GitHub signals for every app with a repo and writes data/signals.json.
// With a Google service account set, also writes them into the sheet's grey columns.
// Needs GITHUB_TOKEN (Actions provides one). Run: npm run signals
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import { slugify, assignSlugs } from './lib.mjs';
import { hasServiceAccount, writeRanges, colLetter, readTab } from './google.mjs';

const GH = 'https://api.github.com';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'agenticalternatives-signals', 'X-GitHub-Api-Version': '2022-11-28' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const prev = existsSync('data/signals.json') ? JSON.parse(readFileSync('data/signals.json', 'utf8')) : { apps: {} };
const etags = prev.etags ?? {};
const rows = parse(readFileSync('data/apps.csv'), { columns: true, skip_empty_lines: true });
const today = new Date().toISOString().slice(0, 10);

async function gh(path) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const h = { ...headers };
    if (etags[path]) h['If-None-Match'] = etags[path].etag;
    const res = await fetch(GH + path, { headers: h });
    if (res.status === 304) return etags[path].body;
    if (res.status === 403 || res.status === 429) {
      const wait = Math.max(5, Number(res.headers.get('retry-after') || 0)) * 1000 * (attempt + 1);
      console.warn(`rate limited on ${path}, waiting ${wait / 1000}s`);
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    const body = await res.json();
    const etag = res.headers.get('etag');
    if (etag) etags[path] = { etag, body };
    return body;
  }
  throw new Error(`${path}: still rate limited`);
}

const slugs = new Map(assignSlugs(rows.map((r) => r['App'])).map((s, i) => [rows[i]['App'], s]));
const out = {};
const issues = [];
for (const r of rows) {
  const m = (r['GitHub repo'] || '').match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  if (!m || r['Status'] === 'Excluded') continue;
  const slug = slugs.get(r['App']);
  const full = `${m[1]}/${m[2].replace(/\.git$/, '')}`;
  try {
    const repo = await gh(`/repos/${full}`);
    if (!repo) { issues.push(`${r['App']}: repo not found (${full})`); continue; }
    const rel = await gh(`/repos/${full}/releases?per_page=1`);
    const latest = Array.isArray(rel) && rel[0] ? rel[0] : null;
    const before = prev.apps?.[slug];
    const s = {
      repo: repo.full_name,
      stars: repo.stargazers_count,
      licence: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : null,
      lastCommit: repo.pushed_at?.slice(0, 10) ?? null,
      archived: repo.archived,
      latestRelease: latest ? `${latest.tag_name} · ${latest.published_at?.slice(0, 10)}` : null,
      createdAt: repo.created_at?.slice(0, 10) ?? null,
      fetchedOn: today,
    };
    if (repo.full_name.toLowerCase() !== full.toLowerCase()) issues.push(`${r['App']}: repo moved to ${repo.full_name}`);
    if (repo.archived) issues.push(`${r['App']}: repo is archived`);
    if (before?.licence && s.licence && before.licence !== s.licence) issues.push(`${r['App']}: licence changed ${before.licence} → ${s.licence}`);
    out[slug] = s;
  } catch (e) {
    issues.push(`${r['App']}: ${e.message}`);
  }
}

writeFileSync('data/signals.json', JSON.stringify({ fetchedOn: today, apps: out, etags }, null, 1));
console.log(`signals for ${Object.keys(out).length} apps`);
if (issues.length) {
  writeFileSync('data/signals-issues.txt', issues.join('\n') + '\n');
  console.log(`${issues.length} things to check:\n` + issues.join('\n'));
}

// Write the grey columns back to the sheet.
if (hasServiceAccount()) {
  const sheet = await readTab('Apps');
  const header = sheet[0];
  const col = (name) => header.indexOf(name);
  const cols = { 'Licence': 'licence', 'GitHub stars': 'stars', 'Repo created': 'createdAt', 'Last commit': 'lastCommit', 'Latest release': 'latestRelease', 'Last synced': 'fetchedOn' };
  const updates = [];
  sheet.slice(1).forEach((row, i) => {
    const s = out[slugs.get(row[0]) ?? slugify(row[0] || '')];
    if (!s) return;
    for (const [name, key] of Object.entries(cols)) {
      const c = col(name);
      if (c < 0 || s[key] == null) continue;
      updates.push({ range: `Apps!${colLetter(c)}${i + 2}`, values: [[s[key]]] });
    }
  });
  await writeRanges(updates);
  console.log(`wrote ${updates.length} cells to the sheet`);
}
