import type { APIRoute } from 'astro';
import { indexable } from '../data/release.mjs';
import { sitePath } from '../data/site-path';

export const GET: APIRoute = ({ site }) => new Response(
  indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL(sitePath('/sitemap.xml'), site).href}\n`
    : 'User-agent: *\nDisallow: /\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
