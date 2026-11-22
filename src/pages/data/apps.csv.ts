import { feed } from './apps.json';

const esc = (v: unknown) => {
  const s = Array.isArray(v) ? v.join('; ') : v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function GET() {
  const rows = feed();
  const cols = ['name', 'url', 'replaces', 'platforms', 'licence', 'website', 'repo', 'githubStars', 'firstReleased', 'rating', 'aiBuildEvidence'] as const;
  const body = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
