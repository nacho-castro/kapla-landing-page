import type { APIRoute } from 'astro';
import { absoluteUrl } from '../utils/urls';

// Everything is crawlable (CSS, JS, images included); the sitemap lists the canonical URLs.
export const GET: APIRoute = ({ site }) => {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml', site)}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
