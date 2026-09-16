import type { APIRoute } from 'astro';

const pages = [
  '',
  'games/halloween-the-game/',
  'games/halloween-the-game/escape-decision/',
  'games/halloween-the-game/escapes/',
  'privacy/',
  'terms/',
  'contact/',
  'about/',
];

export const GET: APIRoute = () => {
  const base = 'https://gamemeta.org';
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${base}/${p}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
