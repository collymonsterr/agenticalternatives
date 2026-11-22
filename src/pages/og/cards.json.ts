import { visibleApps, paidWithPages, sectionsWithPaid, appsInSection, sortApps, appByName } from '../../lib/data';
import { sectionSlug, HERO } from '../../lib/site';
import { ogKey } from '../../lib/og';

export interface CardSpec { key: string; eyebrow: string; title: string; sub: string; shot: string | null; banner?: boolean; badge: string }

export function GET() {
  const cards: CardSpec[] = [];
  const home = [appByName(HERO.app), ...sortApps(visibleApps.filter((a) => a.featured && a.shotKind === 'product-ui'))].find((a) => a?.visible && a.shot);
  cards.push({
    key: 'home',
    eyebrow: 'A directory of AI-built software',
    title: 'Free alternatives to the apps you pay for.',
    sub: `${visibleApps.length} free, open-source replacements for Photoshop, Office, CapCut, Granola and more.`,
    shot: home?.shot ?? null,
    badge: '',
  });
  for (const a of visibleApps) {
    const paid = a.paid[0]?.name;
    cards.push({
      key: ogKey(a.url),
      eyebrow: paid ? `Free ${paid} alternative` : 'Free, open-source app',
      title: a.name,
      sub: a.tagline || a.summary.split(/(?<=\.)\s/)[0] || '',
      // A logo banner makes a poor card; use the first real screenshot if there is one.
      shot: a.shotKind === 'banner' && a.gallery[0] ? a.gallery[0].src : a.shot,
      banner: a.shotKind === 'banner' && !a.gallery[0],
      badge: a.rating && a.rating !== 'Too early to tell' ? a.rating : '',
    });
  }
  for (const p of paidWithPages) {
    const n = p.apps.length;
    cards.push({
      key: ogKey(p.url),
      eyebrow: p.section,
      title: `Free ${p.name} alternatives`,
      sub: n === 1 ? `A free, open-source replacement: ${p.apps[0].name}.` : `${n} free, open-source apps, including ${p.apps.slice(0, 3).map((a) => a.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
      shot: p.apps.find((a) => a.shot && a.shotKind !== 'banner')?.shot ?? p.apps.find((a) => a.shot)?.shot ?? null,
      banner: !p.apps.some((a) => a.shot && a.shotKind !== 'banner'),
      badge: '',
    });
  }
  for (const s of sectionsWithPaid()) {
    const apps = appsInSection(s.name);
    cards.push({
      key: ogKey(`/category/${sectionSlug(s.name)}/`),
      eyebrow: s.sub,
      title: `Free ${s.name.toLowerCase()} apps`,
      sub: `${apps.length} open-source replacements for ${s.paid.slice(0, 4).map((p) => p.name).join(', ')}.`,
      shot: apps.find((a) => a.shot && a.shotKind !== 'banner')?.shot ?? null,
      badge: '',
    });
  }
  return new Response(JSON.stringify(cards, null, 1), { headers: { 'Content-Type': 'application/json' } });
}
