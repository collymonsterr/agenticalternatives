// Sitemap of indexable pages only (brief section 8). lastmod is the data date,
// which the sync only moves on meaningful changes, not nightly star counts.
import { SITE, sectionSlug } from '../lib/site';
import { PREVIEW, visibleApps, paidWithPages, sectionsWithPaid, DATA_DATE } from '../lib/data';

export function GET() {
  const urls: { loc: string; lastmod: string }[] = [];
  if (!PREVIEW) {
    urls.push({ loc: '/', lastmod: DATA_DATE }, { loc: '/story/', lastmod: '2026-11-22' }, { loc: '/alternatives/', lastmod: DATA_DATE }, { loc: '/rejected/', lastmod: DATA_DATE });
    for (const s of sectionsWithPaid()) if (s.paid.some((p) => p.indexable)) urls.push({ loc: `/category/${sectionSlug(s.name)}/`, lastmod: DATA_DATE });
    for (const p of paidWithPages) if (p.indexable) urls.push({ loc: p.url, lastmod: p.lastmod });
    for (const a of visibleApps) if (a.indexable) urls.push({ loc: a.url, lastmod: a.lastmod });
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u.loc, SITE.url).href}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
