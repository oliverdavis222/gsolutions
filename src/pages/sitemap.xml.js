import { site } from '../site.config.mjs';

const pages = [
  { path: '/', priority: '1.0' },
  { path: '/services/', priority: '0.9' },
  { path: '/approach/', priority: '0.8' },
  { path: '/approach/strategy-brief/', priority: '0.7' },
  { path: '/company/', priority: '0.8' },
  { path: '/contact/', priority: '0.8' },
  { path: '/privacy/', priority: '0.3' },
  { path: '/legal/', priority: '0.3' },
];

export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url><loc>${new URL(p.path, site.url).href}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
