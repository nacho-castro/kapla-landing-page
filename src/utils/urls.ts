import { pagePath, type Lang, type PageName } from '../data/content';

// Every absolute URL (canonical, hreflang, og:url, JSON-LD, sitemap, robots) is built here, from
// `site` in astro.config.mjs plus the paths in content.ts, so they can never disagree.

/** Absolute URL for a root-relative path, on the preferred origin. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) throw new Error('Set `site` in astro.config.mjs to build absolute URLs.');
  return new URL(path, site).href;
}

/** Absolute URL of a page in a language (no trailing slash, except the root). */
export function pageUrl(lang: Lang, page: PageName, site: URL | undefined): string {
  return absoluteUrl(pagePath(lang, page), site);
}

/** Canonical URL of the page plus its hreflang alternates. */
export function pageUrls(lang: Lang, page: PageName, site: URL | undefined) {
  const es = pageUrl('es', page, site);
  const en = pageUrl('en', page, site);
  return { canonical: lang === 'es' ? es : en, es, en, xDefault: es };
}
