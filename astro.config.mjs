// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Preferred production origin: https + www (Vercel redirects http and the bare domain here).
// Single source for canonical, hreflang, og:url, JSON-LD, sitemap.xml and robots.txt. No trailing slash.
const SITE_URL = 'https://www.kaplatech.com.ar';

export default defineConfig({
  output: 'static',
  site: SITE_URL,
  // URLs never end in "/" (except the root). Keep in sync with "trailingSlash": false in vercel.json.
  trailingSlash: 'never',
  // Spanish at / and English at /en.
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
  // Content-Security-Policy as a <meta> tag with automatic hashes for the inline scripts.
  security: { csp: { directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"] } },
  vite: {
    plugins: [tailwindcss()],
  },
});
