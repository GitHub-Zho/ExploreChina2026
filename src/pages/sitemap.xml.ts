import type { APIRoute } from 'astro';
import { getOpenTrips } from '../data/registry';

// Static routes (both language trees). Trip detail routes are derived
// from the registry below — adding a trip updates the sitemap automatically.
const staticRoutes = [
  '',
  '/about',
  '/china-visa-guide',
  '/handbook',
  '/privacy',
  '/apply',
  '/trips',
  '/zh',
  '/zh/about',
  '/zh/china-visa-guide',
  '/zh/handbook',
  '/zh/privacy',
  '/zh/apply',
  '/zh/trips',
];

const tripRoutes = getOpenTrips().flatMap(t => [t.url, t.urlZh]);

const routes = [...staticRoutes, ...tripRoutes];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL('https://www.explorechina.ca');
  const now = new Date().toISOString();

  const urls = routes
    .map((route) => {
      const url = new URL(route || '/', baseUrl).toString();
      return [
        '  <url>',
        `    <loc>${url}</loc>`,
        `    <lastmod>${now}</lastmod>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
