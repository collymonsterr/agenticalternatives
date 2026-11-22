// Exports the Google Sheet's Apps and Paid apps tabs to data/apps.csv and
// data/paid-apps.csv. The site builds only from these files. Run: npm run sync
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { stringify } from 'csv-stringify/sync';
import { readTab, SHEET_ID } from './google.mjs';

const TABS = [
  { tab: 'Apps', file: 'data/apps.csv', required: ['App', 'Status', 'Publish', 'Replaces', 'GitHub repo'] },
  { tab: 'Paid apps', file: 'data/paid-apps.csv', required: ['Paid app', 'Site section', 'Page URL', 'Match text'] },
];

let changed = false;
for (const { tab, file, required } of TABS) {
  const rows = await readTab(tab);
  if (!rows.length) throw new Error(`The "${tab}" tab is empty.`);
  const header = rows[0].map((h) => String(h).trim());
  const missing = required.filter((c) => !header.includes(c));
  if (missing.length) throw new Error(`The "${tab}" tab is missing columns: ${missing.join(', ')}. Was a column renamed?`);
  const width = header.length;
  const body = rows
    .slice(1)
    .filter((r) => String(r[0] ?? '').trim())
    .map((r) => Array.from({ length: width }, (_, i) => (r[i] ?? '').toString()));
  const out = stringify([header, ...body]);
  const before = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (before !== out) {
    writeFileSync(file, out);
    changed = true;
    console.log(`${file}: ${body.length} rows (updated)`);
  } else {
    console.log(`${file}: ${body.length} rows (no change)`);
  }
}
console.log(changed ? `Synced from sheet ${SHEET_ID}.` : 'Sheet unchanged.');
