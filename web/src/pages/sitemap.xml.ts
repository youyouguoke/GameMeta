import type { APIRoute } from 'astro';

const pages = [
  '',
  'games/',
  'tools/',
  'guides/',
  'games/halloween-the-game/',
  'games/halloween-the-game/escape-decision/',
  'games/halloween-the-game/escapes/',
  'games/command-an-army/',
  'games/command-an-army/codes/',
  'games/command-an-army/tools/star-limit/',
  'games/command-an-army/tools/why-did-my-army-fail/',
  'games/command-an-army/guides/star-limit/',
  'games/command-an-army/guides/how-to-redeem-codes/',
  'games/narinig-mo-ba/',
  'games/narinig-mo-ba/tools/what-should-i-check-next/',
  'games/narinig-mo-ba/guides/what-should-i-do-when-progression-stops/',
  'games/narinig-mo-ba/guides/how-to-know-what-to-check-next/',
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
