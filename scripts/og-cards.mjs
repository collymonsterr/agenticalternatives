// Renders social share cards (1200x630 JPG) for every page into public/og/.
// Needs a build first (reads dist/og/cards.json) and Google Chrome installed.
//   npm run build:preview && npm run og        (add --force to redo every card)
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const run = promisify(execFile);
const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'public', 'og');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FORCE = process.argv.includes('--force');
const VERSION = 'v6'; // bump when the card design changes

const cardsFile = join(ROOT, 'dist', 'og', 'cards.json');
if (!existsSync(cardsFile)) { console.error('Run a build first: npm run build:preview'); process.exit(1); }
if (!existsSync(CHROME)) { console.error(`Chrome not found at ${CHROME} (set CHROME=...)`); process.exit(1); }
const cards = JSON.parse(readFileSync(cardsFile, 'utf8'));
mkdirSync(OUT, { recursive: true });
const manifestFile = join(OUT, 'manifest.json');
const manifest = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : {};

const fileUrl = (p) => 'file://' + encodeURI(p);
const font = (p) => fileUrl(join(ROOT, 'node_modules', p));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const STEPS = { 'Daily driver': 4, 'Good for most jobs': 3, Promising: 2 };

function html(c) {
  const shot = c.shot ? fileUrl(join(ROOT, 'public', c.shot)) : null;
  const steps = STEPS[c.badge] ?? 0;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url('${font('@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
@font-face { font-family: Plex; src: url('${font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')}') format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #fff; color: #111; font-family: Archivo, sans-serif; }
.text { position: absolute; left: 64px; top: 60px; bottom: 56px; width: ${shot ? 540 : 1000}px; display: flex; flex-direction: column; }
.eyebrow { font-family: Plex; font-size: 19px; letter-spacing: .06em; text-transform: uppercase; color: #c2410c; }
h1 { margin-top: 18px; font-size: 64px; line-height: 1.03; font-weight: 750; letter-spacing: -.025em; font-stretch: 125%; }
p { margin-top: 22px; font-size: 27px; line-height: 1.32; color: #444; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.wide h1 { font-size: 104px; } .wide p { font-size: 34px; max-width: 900px; }
.foot { margin-top: auto; display: flex; align-items: center; gap: 24px; }
.brand { font-size: 26px; letter-spacing: -.01em; font-stretch: 125%; }
.brand b { font-weight: 800; } .brand i { font-style: normal; color: #c2410c; font-weight: 700; }
.badge { font-family: Plex; font-size: 18px; border: 1px solid #cfcfcf; border-radius: 8px; padding: 6px 12px; white-space: nowrap; flex-shrink: 0; display: flex; align-items: center; gap: 10px; }
.meter { display: flex; gap: 3px; } .meter span { width: 11px; height: 11px; border-radius: 2px; background: #e4e4e4; } .meter .on { background: #111; }
.panel { position: absolute; left: 650px; top: 0; right: 0; bottom: 0; background: #f6f6f4; }
.shot { position: absolute; left: 690px; top: 60px; width: 640px; max-height: 640px; border: 1px solid #cfcfcf; border-radius: 14px; overflow: hidden; background: #fff; box-shadow: 0 10px 40px rgba(0,0,0,.08); }
.shot.banner { width: 470px; top: 50%; transform: translateY(-50%); }
.shot img { width: 100%; height: auto; display: block; }
</style></head><body>
${shot ? `<div class="panel"></div><div class="shot${c.banner ? ' banner' : ''}"><img src="${shot}"></div>` : ''}
<div class="text${shot ? '' : ' wide'}">
  <div class="eyebrow">${esc(c.eyebrow)}</div>
  <h1>${esc(c.title)}</h1>
  ${c.sub ? `<p>${esc(c.sub)}</p>` : ''}
  <div class="foot">
    <div class="brand"><b>agentic</b>alternatives<i>.to</i></div>
    ${steps ? `<div class="badge"><span class="meter">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= steps ? 'on' : ''}"></span>`).join('')}</span>${esc(c.badge)}</div>` : ''}
  </div>
</div>
<script>
  // Very wide images are logo banners: show them whole rather than cropped.
  const im = document.querySelector('.shot img');
  const wide = () => { if (im.naturalWidth / im.naturalHeight > 2.6) im.parentElement.classList.add('banner'); };
  if (im) im.complete ? wide() : im.addEventListener('load', wide);
  // Shrink long titles so title + subtitle fit above the footer.
  const h = document.querySelector('h1'), t = document.querySelector('.text'), f = document.querySelector('.foot');
  let size = parseInt(getComputedStyle(h).fontSize);
  const fits = () => f.offsetTop - 24 >= (document.querySelector('p') || h).offsetTop + (document.querySelector('p') || h).offsetHeight && h.offsetHeight <= size * 1.03 * 3 + 2;
  while (!fits() && size > 40) { size -= 2; h.style.fontSize = size + 'px'; }
</script>
</body></html>`;
}

const hashOf = (c) => {
  const shotStat = c.shot && existsSync(join(ROOT, 'public', c.shot)) ? statSync(join(ROOT, 'public', c.shot)).size : 0;
  return createHash('sha1').update(VERSION + JSON.stringify(c) + shotStat).digest('hex').slice(0, 12);
};

const ONLY = process.env.ONLY?.split(',');
const todo = cards.filter((c) => (!ONLY || ONLY.includes(c.key))).filter((c) => FORCE || manifest[c.key] !== hashOf(c) || !existsSync(join(OUT, `${c.key}.jpg`)));
console.log(`${cards.length} cards, ${todo.length} to render`);
const tmp = join(tmpdir(), 'og-cards-' + process.pid);
mkdirSync(tmp, { recursive: true });

async function render(c, i) {
  const page = join(tmp, `${c.key}.html`), png = join(tmp, `${c.key}.png`);
  writeFileSync(page, html(c));
  await run(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'profile-' + (i % 6))}`,
    '--virtual-time-budget=3000', '--window-size=1200,630', `--screenshot=${png}`, fileUrl(page),
  ], { timeout: 60000 });
  await sharp(png).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(OUT, `${c.key}.jpg`));
  manifest[c.key] = hashOf(c);
}

let next = 0, done = 0;
await Promise.all(Array.from({ length: 6 }, async (_, w) => {
  while (next < todo.length) {
    const c = todo[next++];
    try { await render(c, w); } catch (e) { console.error(`✗ ${c.key}: ${e.message.split('\n')[0]}`); }
    if (++done % 20 === 0) console.log(`${done}/${todo.length}`);
  }
}));
// Drop cards for pages that no longer exist.
const keys = new Set(cards.map((c) => c.key));
for (const k of Object.keys(manifest)) if (!keys.has(k)) { delete manifest[k]; rmSync(join(OUT, `${k}.jpg`), { force: true }); }
writeFileSync(manifestFile, JSON.stringify(manifest, null, 1) + '\n');
rmSync(tmp, { recursive: true, force: true });
console.log('done');
