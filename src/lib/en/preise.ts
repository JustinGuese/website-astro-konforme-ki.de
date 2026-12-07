import type { Stufe, Tarif } from '../preise';
import { tarifAlsTier } from '../preise';

export type { Stufe, Tarif } from '../preise';
export { tarifAlsTier };

/** `/en/germany-inference#zugang` with tier attribution — see `Tarif.tarifId`. */
export const zugangHref = (tarifId: string) => `/en/germany-inference?tarif=${tarifId}#zugang`;

/** `/en/checkout` with product selection — for fixed-price Stripe plans (dossier, chat, pro). */
export const kaufHref = (produktKey: string) => `/en/checkout?produkt=${produktKey}`;

/** Section 203 Clearance Dossier (€39) via Stripe Checkout. */
export const dossierHref = kaufHref('dossier');

export const LEITER: Stufe[] = [
  {
    nummer: '01',
    tarifId: 'checkliste',
    name: 'Clearance Checklist',
    preis: '€0',
    einheit: 'PDF, one page',
    beschreibung: 'The 12 points your data protection officer checks before approving AI.',
    eignung: 'When you are still clarifying whether AI is permitted at your organization at all.',
    leistungen: [
      'EU AI Act, GDPR and Section 203 StGB on one page',
      'Verification steps in the order they arise',
      'Ready to forward directly to your DPO',
      'Email only, no further details required',
    ],
    cta: { label: 'Request checklist', href: '/en/eu-ai-law#infografik' },
  },
  {
    nummer: '02',
    tarifId: 'dossier',
    name: 'Section 203 Clearance Dossier',
    preis: '€39',
    einheit: 'one-time',
    beschreibung: 'The complete document pack to get internal clearance approved — fillable, not just for reading.',
    eignung: 'When you are actively pursuing clearance and need paperwork ready to sign.',
    leistungen: [
      'DPA template pursuant to Art. 28 GDPR',
      'Section 203(3) StGB secrecy addendum',
      'Pre-filled Art. 30 ROPA entry',
      'DPO approval template with rationale text',
      'TOM description and subprocessor list',
    ],
    cta: { label: 'Order dossier', href: dossierHref },
    hervorgehoben: true,
    hinweis: 'Fully credited toward a subsequent Compliance subscription.',
  },
  {
    nummer: '03',
    tarifId: 'compliance',
    name: 'Compliance',
    preis: '€290',
    einheit: '/ month',
    beschreibung: 'The ongoing audit trail: every request provable, exportable at any time, countersigned.',
    eignung: 'When AI is running in production and the audit-trail obligation is permanent.',
    leistungen: [
      'Signed audit exports (PDF + CSV)',
      'Automatic Art. 30 ROPA entry per request',
      'Subprocessor change notification',
      'Countersigned DPA',
      'Section 203 addendum (with Germany Inference)',
    ],
    cta: { label: 'Request access key', href: zugangHref('compliance') },
  },
];

/** Anchor tier below the ladder — high-ticket, personal onboarding. */
export const ANKER: Tarif = {
  tarifId: 'onboarding',
  name: 'Feasibility Check & Integration',
  preis: '€1,900–9,000',
  einheit: 'one-time',
  beschreibung:
    'We review your existing systems, integrate the endpoint into your primary channel and support you personally until your data protection officer grants written approval.',
  leistungen: [
    'Review of your existing systems',
    'Integration into your primary channel',
    'Individual Section 203 addendum (with Germany Inference)',
    'Support through to DPO approval',
    'Optional: dedicated servers in your data center (Pillar 3)',
  ],
  cta: { label: 'Request feasibility check', href: '/en/contact?interesse=onboarding' },
};

/** How you pay for tokens — pay-per-token or subscription (Pillar 1 EU auto-routing). */
export const NUTZUNGSMODELLE: Tarif[] = [
  {
    tarifId: 'pay-per-token',
    name: 'Pay-per-Token',
    preis: '€3.50',
    einheit: '/ 1M input tokens',
    beschreibung: 'No subscription, billed from the first token.',
    leistungen: [
      'First 5M tokens free',
      'Output tokens: €16.00 / 1M',
      'EU routing (Pillar 1) included',
      'Browser log view',
    ],
    cta: { label: 'Request access key', href: zugangHref('pay-per-token') },
  },
  {
    tarifId: 'chat',
    name: 'Chat',
    preis: '€29',
    einheit: '/ month',
    beschreibung: 'Web interface like ChatGPT/Claude — for teams without statutory secrecy obligations.',
    leistungen: [
      '~15M tokens/month included',
      'Chat interface, no API setup required',
      'EU routing (Pillar 1)',
      'Fair-use message limit',
    ],
    cta: { label: 'Subscribe now', href: kaufHref('chat') },
    hervorgehoben: true,
    hinweis:
      'Without Section 203 addendum: Pillar 1 routes to EU providers whom we cannot bind to statutory secrecy. For statutory secrets: Germany Inference.',
  },
  {
    tarifId: 'pro',
    name: 'Pro',
    preis: '€99',
    einheit: '/ month',
    beschreibung: 'API and CLI access for developer teams — Claude-Code-style agentic workflow.',
    leistungen: [
      '~60M tokens/month included',
      'API + CLI/agent access',
      'Pillar 1 or 2 selectable',
      'Priority queue',
    ],
    cta: { label: 'Subscribe now', href: kaufHref('pro') },
  },
];

/** The compliance layer — orthogonal to usage tiers. */
export const SERVICE_TARIFE: Tarif[] = [
  {
    tarifId: 'dossier',
    name: 'Section 203 Clearance Dossier',
    preis: '€39',
    einheit: 'one-time',
    beschreibung: 'The complete document pack, ready to sign for your data protection officer.',
    leistungen: [
      'DPA template pursuant to Art. 28 GDPR',
      'Section 203(3) StGB secrecy addendum',
      'Pre-filled Art. 30 ROPA entry',
      'DPO approval template with rationale text',
      'Fully credited toward a later Compliance subscription',
    ],
    cta: { label: 'Order dossier', href: dossierHref },
  },
  {
    tarifId: 'compliance',
    name: 'Compliance',
    preis: '€290',
    einheit: '/ month',
    beschreibung: 'The clearance your data protection officer requires.',
    leistungen: [
      'Signed audit exports (PDF + CSV)',
      'Automatic Art. 30 ROPA entry',
      'Subprocessor change notification',
      'Countersigned DPA',
      'Section 203 addendum (with Germany Inference)',
    ],
    cta: { label: 'Request access key', href: zugangHref('compliance') },
    hervorgehoben: true,
  },
  {
    tarifId: 'onboarding',
    name: 'Onboarding',
    preis: '€1,900–9,000',
    einheit: 'one-time',
    beschreibung: 'Personal Section 203 / GDPR feasibility check and integration.',
    leistungen: [
      'Review of your existing systems',
      'Integration into your primary channel',
      'Individual Section 203 addendum (with Germany Inference)',
      'Support through to DPO approval',
      'Optional: dedicated servers in your data center (Pillar 3) — priced individually',
    ],
    cta: { label: 'Request feasibility check', href: '/en/contact?interesse=onboarding' },
  },
];

const KAUFBARE_TARIFE: Record<string, Tarif> = {
  dossier: LEITER.find((t) => t.tarifId === 'dossier')!,
  chat: NUTZUNGSMODELLE.find((t) => t.tarifId === 'chat')!,
  pro: NUTZUNGSMODELLE.find((t) => t.tarifId === 'pro')!,
};

export const findKaufTarif = (produktKey: string | null): Tarif | undefined =>
  produktKey ? KAUFBARE_TARIFE[produktKey] : undefined;
