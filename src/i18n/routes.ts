export type Locale = 'de' | 'en';

export const DEFAULT_LOCALE: Locale = 'de';
export const LOCALES: readonly Locale[] = ['de', 'en'];

/**
 * Canonical route pairs between German (default, root) and English (`/en/`).
 * Legal pages (`/impressum`, `/datenschutz`, `/agb`, `/rdg-hinweis`),
 * individual documents (`/unterlagen/*`), and `/ratgeber/*` are German-only.
 */
export const DE_TO_EN: Record<string, string> = {
  '/': '/en/',
  '/deutschland-inferenz': '/en/germany-inference',
  '/preise': '/en/pricing',
  '/kontakt': '/en/contact',
  '/playground': '/en/playground',
  '/ki-check': '/en/ai-check',
  '/eu-ki-recht': '/en/eu-ai-law',
  '/unterlagen': '/en/documents',
  '/kasse': '/en/checkout',
  '/danke': '/en/thank-you',
};

export const EN_TO_DE: Record<string, string> = Object.fromEntries(
  Object.entries(DE_TO_EN).map(([de, en]) => [en, de]),
);

export const ROUTE_PAIRS: readonly { de: string; en: string }[] = Object.entries(DE_TO_EN).map(
  ([de, en]) => ({ de, en }),
);

function normalizePath(path: string): string {
  if (path === '' || path === '/') return '/';
  const stripped = path.replace(/\/+$/, '');
  return stripped === '' ? '/' : stripped;
}

const NORM_DE_TO_EN: Record<string, string> = Object.fromEntries(
  Object.entries(DE_TO_EN).map(([de, en]) => [normalizePath(de), en]),
);

const NORM_EN_TO_DE: Record<string, string> = Object.fromEntries(
  Object.entries(EN_TO_DE).map(([en, de]) => [normalizePath(en), de]),
);

function splitHref(href: string): { path: string; query: string; hash: string } {
  const hashIdx = href.indexOf('#');
  const beforeHash = hashIdx === -1 ? href : href.slice(0, hashIdx);
  const hash = hashIdx === -1 ? '' : href.slice(hashIdx);
  const queryIdx = beforeHash.indexOf('?');
  const path = queryIdx === -1 ? beforeHash : beforeHash.slice(0, queryIdx);
  const query = queryIdx === -1 ? '' : beforeHash.slice(queryIdx);
  return { path, query, hash };
}

/**
 * Maps an internal path (with optional `?query` and `#hash`) into `lang`.
 * Preserves anchors, query strings, external URLs, and hash/query-only links.
 * German-only paths (legal pages, `/unterlagen/*`, `/ratgeber/*`, `/downloads/*`)
 * fall back to their German path unchanged.
 */
export function localeHref(href: string, lang: Locale): string {
  if (!href) return href;
  const { path, query, hash } = splitHref(href);
  if (!path || !path.startsWith('/')) return href;

  const norm = normalizePath(path);
  let targetPath = path;

  if (lang === 'en') {
    if (norm in NORM_DE_TO_EN) {
      targetPath = NORM_DE_TO_EN[norm];
    } else if (norm in NORM_EN_TO_DE) {
      const deNorm = normalizePath(NORM_EN_TO_DE[norm]);
      targetPath = NORM_DE_TO_EN[deNorm];
    }
  } else {
    if (norm in NORM_EN_TO_DE) {
      targetPath = NORM_EN_TO_DE[norm];
    } else if (norm in NORM_DE_TO_EN) {
      targetPath = norm;
    }
  }

  return `${targetPath}${query}${hash}`;
}

/**
 * Returns the canonical counterpart pathname in `targetLang` if `pathname` is
 * one of the bilingual routes, or `null` for German-only pages.
 */
export function counterpartHref(pathname: string, targetLang: Locale): string | null {
  const { path } = splitHref(pathname);
  const norm = normalizePath(path);
  let deNorm: string | null = null;

  if (norm in NORM_DE_TO_EN) {
    deNorm = norm;
  } else if (norm in NORM_EN_TO_DE) {
    deNorm = normalizePath(NORM_EN_TO_DE[norm]);
  }

  // `/` und `/en/` verkaufen Verschiedenes (eigenes Modell bzw. AI front desk),
  // sind also keine Übersetzungen voneinander: kein hreflang. `localeHref()`
  // und der Sprachschalter verbinden sie trotzdem.
  if (!deNorm || deNorm === '/') return null;
  return targetLang === 'en' ? NORM_DE_TO_EN[deNorm] : deNorm;
}

/**
 * Target URL for the language switcher. On bilingual pages, links to the
 * counterpart; on German-only pages, switching to `'en'` links to `/en/`.
 */
export function switchHref(pathname: string, targetLang: Locale): string {
  const counterpart = counterpartHref(pathname, targetLang);
  if (counterpart) return counterpart;
  if (targetLang === 'en') return '/en/';
  // EN-Seiten ohne deutsches Gegenstück führen auf die deutsche Startseite.
  return localeFromPath(pathname) === 'en' ? '/' : pathname || '/';
}

/** Infers the active locale from a URL pathname. */
export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';
}
