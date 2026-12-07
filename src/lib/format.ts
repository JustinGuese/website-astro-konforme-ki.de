import type { Locale } from '../i18n/routes';

/** `2026-08-07` -> `7. August 2026`. UTC pinned so a date-only ISO string never shifts a day from the local timezone. */
export function formatDeDatum(iso: string): string {
  return new Date(iso).toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Locale-aware date formatter (`de` -> `7. August 2026`, `en` -> `August 7, 2026`). UTC pinned. */
export function formatDatum(iso: string, lang: Locale = 'de'): string {
  if (lang === 'de') return formatDeDatum(iso);
  return new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
