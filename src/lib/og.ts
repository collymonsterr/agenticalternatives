// Social share cards (og:image). Specs are listed by /og/cards.json at build time;
// `npm run og` renders them to public/og/{key}.jpg (1200x630) with headless Chrome.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const ogKey = (pathname: string) => pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';

/** Card for this page if one was rendered, else the homepage card, else the raw fallback. */
export function ogImageFor(pathname: string, fallback?: string | null): string | null {
  const pub = join(process.cwd(), 'public', 'og');
  for (const key of [ogKey(pathname), 'home']) {
    if (existsSync(join(pub, `${key}.jpg`))) return `/og/${key}.jpg`;
  }
  return fallback ?? null;
}
