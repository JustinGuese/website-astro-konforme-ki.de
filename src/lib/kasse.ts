import { FUNNEL_SITE, marketingUrl } from '../config/site';
import type { Locale } from '../i18n/routes';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export type CheckoutResult = { ok: true } | { ok: false; message: string };

const ERROR_MESSAGES: Record<Locale, { network: string; notFound: string; unavailable: string }> = {
  de: {
    network: 'Verbindung zum Server fehlgeschlagen. Bitte versuchen Sie es erneut.',
    notFound: 'Dieses Produkt ist derzeit nicht über den Kauf-Assistenten verfügbar.',
    unavailable: 'Checkout ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.',
  },
  en: {
    network: 'Connection to the server failed. Please try again.',
    notFound: 'This product is currently not available via checkout.',
    unavailable: 'Checkout is currently unavailable. Please try again later.',
  },
};

/**
 * Startet eine Stripe-Checkout-Session für `produkt` und leitet dorthin
 * weiter. `event_id` wird auch an den Browser-Pixel gegeben, damit Meta den
 * clientseitigen und den serverseitigen InitiateCheckout dedupliziert, statt
 * zwei Conversions zu zählen.
 */
export async function startCheckout(produkt: string, lang: Locale = 'de'): Promise<CheckoutResult> {
  const messages = ERROR_MESSAGES[lang];
  const eventId = crypto.randomUUID();
  const fbp = readCookie('_fbp');
  const fbc = readCookie('_fbc');

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', { content_name: produkt }, { eventID: eventId });
  }

  let response: Response;
  try {
    response = await fetch(marketingUrl('/v1/checkout/session'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        site: FUNNEL_SITE,
        produkt,
        event_id: eventId,
        fbp,
        fbc,
        page: window.location.href,
      }),
    });
  } catch {
    return { ok: false, message: messages.network };
  }

  if (!response.ok) {
    const message = response.status === 404 ? messages.notFound : messages.unavailable;
    return { ok: false, message };
  }

  const data = (await response.json()) as { url: string };
  window.location.href = data.url;
  return { ok: true };
}
