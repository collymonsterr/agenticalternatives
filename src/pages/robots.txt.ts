import { SITE } from '../lib/site';
import { PREVIEW } from '../lib/data';

export function GET() {
  const body = PREVIEW
    ? // Keep search engines out, but let link-preview bots fetch pages and share cards.
      ['Twitterbot', 'facebookexternalhit', 'LinkedInBot', 'Slackbot', 'Slackbot-LinkExpanding', 'WhatsApp', 'TelegramBot', 'Discordbot']
        .map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') + '\nUser-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
