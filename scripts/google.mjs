// Minimal Google Sheets access with no extra dependencies.
// Auth: a service account JSON in GOOGLE_SERVICE_ACCOUNT_JSON (share the sheet with its email).
// Without it, reading falls back to the public CSV export, which needs the sheet set to
// "Anyone with the link can view". Writing always needs the service account.
import { createSign } from 'node:crypto';
import { parse } from 'csv-parse/sync';

export const SHEET_ID = process.env.SHEET_ID || '1nvzJcGvEdns21e8iaB0M1yJVs8h4cd-h4kTlIQ3Ogck';
const API = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}`;

let cached;
async function token() {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const sa = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = createSign('RSA-SHA256').update(unsigned).sign(sa.private_key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`Google auth failed: ${res.status} ${await res.text()}`);
  const j = await res.json();
  cached = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return cached.token;
}

export const hasServiceAccount = () => Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);

/** Returns the tab as an array of row arrays (header first), as displayed in the sheet. */
export async function readTab(tab) {
  if (hasServiceAccount()) {
    const res = await fetch(`${API}/values/${encodeURIComponent(`'${tab}'`)}?valueRenderOption=FORMATTED_VALUE`, {
      headers: { Authorization: `Bearer ${await token()}` },
    });
    if (!res.ok) throw new Error(`Reading ${tab} failed: ${res.status} ${await res.text()}`);
    return (await res.json()).values ?? [];
  }
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`;
  const res = await fetch(url);
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.includes('csv')) {
    throw new Error(`Can't read the "${tab}" tab. Either set GOOGLE_SERVICE_ACCOUNT_JSON, or share the sheet as "Anyone with the link can view". (${res.status} ${type})`);
  }
  return parse(await res.text(), { relax_column_count: true });
}

/** Writes values: updates is [{ range: "Apps!R2", values: [[...]] }]. */
export async function writeRanges(updates) {
  if (!updates.length) return;
  const res = await fetch(`${API}/values:batchUpdate`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ valueInputOption: 'USER_ENTERED', data: updates }),
  });
  if (!res.ok) throw new Error(`Writing to the sheet failed: ${res.status} ${await res.text()}`);
}

export const colLetter = (i) => {
  let s = '';
  for (i += 1; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + ((i - 1) % 26)) + s;
  return s;
};
