// Downloads each app's screenshot once, checks it is an image, resizes it to
// 1600px wide max and stores it as public/shots/{slug}.webp.
// Skips placeholders and apps that already have a file. Run: npm run shots
import { readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { slugify, assignSlugs } from './lib.mjs';

const OUT = 'public/shots';
mkdirSync(OUT, { recursive: true });
const rows = parse(readFileSync('data/apps.csv'), { columns: true, skip_empty_lines: true });

// Convert any hand-added .jpg/.png in public/shots to .webp first.
for (const f of readdirSync(OUT)) {
  const m = f.match(/^(.+)\.(jpe?g|png)$/i);
  if (!m || existsSync(`${OUT}/${m[1]}.webp`)) continue;
  await sharp(`${OUT}/${f}`).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}/${m[1]}.webp`);
  console.log('converted', f);
}

let ok = 0, skipped = 0, failed = 0;
const slugs = assignSlugs(rows.map((r) => r['App']));
for (const [i, r] of rows.entries()) {
  const slug = slugs[i];
  const url = r['Screenshot URL'];
  const quality = r['Screenshot quality'] || '';
  if (!url || /placeholder/i.test(quality) || r['Status'] === 'Excluded') { skipped++; continue; }
  if (existsSync(`${OUT}/${slug}.webp`)) { skipped++; continue; }
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'agenticalternatives-screenshot-fetch' }, redirect: 'follow' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.startsWith('image/') || type.includes('svg')) throw new Error(`${res.status} ${type}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf, { animated: false }).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}/${slug}.webp`);
    ok++;
    console.log('saved', slug);
  } catch (e) {
    failed++;
    console.warn('failed', slug, String(e.message || e));
  }
}
// Gallery: one image per line in the "Gallery" column, as "URL | caption | credit".
// Saved as public/shots/gallery/{slug}-{hash}.webp so reordering lines costs nothing.
const GAL = `${OUT}/gallery`;
mkdirSync(GAL, { recursive: true });
let gOk = 0, gFailed = 0;
for (const [i, r] of rows.entries()) {
  if (r['Status'] === 'Excluded') continue;
  const urls = String(r['Gallery'] || '').split('\n').map((l) => l.split('|')[0].trim()).filter((u) => /^https?:\/\//.test(u));
  for (const url of urls) {
    const file = `${GAL}/${slugs[i]}-${createHash('sha1').update(url).digest('hex').slice(0, 10)}`;
    if (existsSync(`${file}.webp`)) continue;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'agenticalternatives-screenshot-fetch' }, redirect: 'follow' });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.startsWith('image/') || type.includes('svg')) throw new Error(`${res.status} ${type}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await sharp(buf, { animated: false }).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${file}.webp`);
      await sharp(`${file}.webp`).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${file}-800.webp`);
      gOk++;
    } catch (e) {
      gFailed++;
      console.warn('gallery failed', slugs[i], url, String(e.message || e));
    }
  }
}
console.log({ gallerySaved: gOk, galleryFailed: gFailed });

// 800px copies for cards (srcset), made for any shot that lacks one.
for (const f of readdirSync(OUT)) {
  const m = f.match(/^(.+?)(?<!-800)\.webp$/);
  if (!m || existsSync(`${OUT}/${m[1]}-800.webp`)) continue;
  await sharp(`${OUT}/${f}`).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${OUT}/${m[1]}-800.webp`);
}
console.log({ ok, skipped, failed });
