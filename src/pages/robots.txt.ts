// robots.txt: dopóki strona jest wersją roboczą (PUBLIC_NOINDEX inne niż "false"), blokuje wszystkie roboty.
import type { APIRoute } from 'astro';

const noindex = import.meta.env.PUBLIC_NOINDEX !== 'false';

export const GET: APIRoute = ({ site }) => {
  const body = noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
