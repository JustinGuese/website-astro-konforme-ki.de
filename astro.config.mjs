// @ts-check
import sitemap from '@astrojs/sitemap';
import { sitemapConfig } from '@justinguese/astro-kit/lib/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://konforme-ki.de',

  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // `/eu-inferenz` wurde zu `/deutschland-inferenz` umbenannt; die übrigen
  // alten Routen wurden am 2026-12-01 auf das einheitliche Angebot (`/`)
  // zusammengeführt. Deploy läuft auf GitHub Pages — dort gibt es keine
  // Server-Weiterleitungen, also erzeugt Astro im statischen Build jeweils die
  // Meta-Refresh-Seite mitsamt Canonical. Alle alten Pfade sind aus der Sitemap
  // ausgeschlossen, damit die Weiterleitungsseiten nicht neben dem Ziel
  // indexiert werden.
  redirects: {
    // Self-serve checkout removed 2026-12-19: contact form / cal.com only.
    '/kasse': '/kontakt',
    '/en/checkout': '/en/contact',
    '/eu-inferenz': '/deutschland-inferenz',
    '/router': '/',
    '/sidecar': '/',
    '/einstufung': '/',
    '/integrationen': '/',
    '/mittelstand': '/',
    '/mittelstand/website': '/',
    '/mittelstand/digitales-buero': '/',
    '/mittelstand/rechtssicher-online': '/',
    '/mittelstand/check': '/',
  },

  integrations: [
    sitemap(
      sitemapConfig({
        priorities: { '/': 1.0, '/ratgeber/': 0.9 },
        legalPaths: ['/impressum', '/datenschutz', '/agb', '/rdg-hinweis'],
        exclude: [
          '/pdf-quelle',
          '/kasse',
          '/en/checkout',
          '/eu-inferenz',
          '/router',
          '/sidecar',
          '/einstufung',
          '/integrationen',
          '/mittelstand',
          '/mittelstand/website',
          '/mittelstand/digitales-buero',
          '/mittelstand/rechtssicher-online',
          '/mittelstand/check',
        ],
      }),
    ),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Required while the kit is consumed via `npm link`: Astro keys its compile
    // cache by resolved path, so a symlinked .astro component's scoped <style>
    // can never be found. Harmless once installed from the registry.
    resolve: { preserveSymlinks: true },
  },
});
