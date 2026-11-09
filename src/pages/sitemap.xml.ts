import type { APIRoute } from 'astro';
import { pageUrls } from '../utils/urls';

// Every indexable page with its alternate-language twin (hreflang). Regenerated on every build.
const pages = ['home', 'projects', 'about', 'privacy'] as const;

export const GET: APIRoute = ({ site }) => {
  // Build date: the site is static, so a deploy is when content can change.
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = pages.flatMap((page) =>
    (['es', 'en'] as const).map((lang) => {
      const urls = pageUrls(lang, page, site);
      const links = [
        `<xhtml:link rel="alternate" hreflang="es" href="${urls.es}"/>`,
        `<xhtml:link rel="alternate" hreflang="en" href="${urls.en}"/>`,
        `<xhtml:link rel="alternate" hreflang="x-default" href="${urls.xDefault}"/>`,
      ].join('');
      return `  <url><loc>${urls.canonical}</loc><lastmod>${lastmod}</lastmod>${links}</url>`;
    }),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
