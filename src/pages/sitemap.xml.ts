import type { APIRoute } from 'astro';
import { destinations } from '../data/destinations';
import { services } from '../data/services';
import { navigation } from '../data/site';
import { sitePath } from '../data/site-path';

const paths = [
  '/',
  '/consultations/',
  ...navigation.map(({ href }) => href),
  ...services.map(({ id }) => `/services/${id}/`),
  ...destinations.map(({ id }) => `/destinations/${id}/`),
];

export const GET: APIRoute = ({ site }) => new Response(
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => {
      const location = new URL(sitePath(path), site).href.replaceAll('&', '&amp;');
      return `  <url><loc>${location}</loc></url>`;
    }),
    '</urlset>',
    '',
  ].join('\n'),
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
);
