// Open data feed: published apps only (or drafts in a preview build).
import { SITE } from '../../lib/site';
import { visibleApps, DATA_DATE } from '../../lib/data';

export const feed = () =>
  visibleApps.map((a) => ({
    name: a.name,
    url: new URL(a.url, SITE.url).href,
    replaces: a.paid.map((p) => p.name),
    platforms: a.platforms,
    licence: a.licence,
    website: a.website,
    repo: a.repo,
    githubStars: a.stars,
    firstReleased: a.firstReleased,
    rating: a.rating,
    ratingSources: a.reviews.map((r) => ({ label: r.label, url: r.url ?? null })),
    aiBuildEvidence: a.aiLevel,
  }));

export function GET() {
  return new Response(JSON.stringify({ updated: DATA_DATE, licence: 'CC BY 4.0', apps: feed() }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
