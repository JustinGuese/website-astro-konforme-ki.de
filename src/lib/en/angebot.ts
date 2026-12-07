import type { Schritt } from '../angebot';

export type { Schritt } from '../angebot';

/**
 * English sibling of `src/lib/angebot.ts` (post-2026-12-01 positioning).
 * Same export names, types, ids, statuses (`verfuegbar` / `pilot`), and copy guardrails.
 */
export const MOTTO = 'Your ChatGPT bill becomes your own AI.';
export const MOTTO_NEUTRAL = 'Your AI bill becomes your own AI.';
export const MOTTO_KURZ = 'Stop renting AI. Own it.';
export const MARKEN_HINWEIS =
  'ChatGPT is a trademark of OpenAI, L.L.C. konforme-ki.de is not affiliated with OpenAI.';

export const PILOT_HREF = '/en/contact?interesse=eigenmodell';
export const PILOT_CTA = 'Request a pilot';
export const START_HREF = '/en/germany-inference#zugang';
export const START_CTA = 'Start compliant for free';

export const SCHRITTE: Schritt[] = [
  {
    nummer: '01',
    id: 'konform',
    titel: 'Become compliant',
    kurz: 'Your existing AI calls run through our German gateway — just change the base_url, with a DPA, documentation and a hash-chained audit trail from day one.',
    punkte: [
      'OpenAI-compatible endpoint: swap base_url and key, nothing else',
      'With Germany Inference: zero content retention, no training on your data',
      'DPA, exportable audit trail for every request, Section 203 documentation (with Germany Inference)',
    ],
    status: 'verfuegbar',
    preis: 'from €0',
  },
  {
    nummer: '02',
    id: 'eigenes-modell',
    titel: 'Your own model',
    kurz: 'From your data, your tasks and your approved examples (opt-in), we train a small, open model in the EU — evaluated upfront on your own test cases.',
    punkte: [
      'Training data only with explicit opt-in approval from your tasks',
      'Training in the EU on an open base model, with no in-house ML team',
      'Evaluated on your test cases: if it does not keep up, you stay on the large model',
    ],
    status: 'pilot',
    preis: 'on request',
  },
  {
    nummer: '03',
    id: 'behalten',
    titel: 'Keep it',
    kurz: 'We run your model on our hardware in Germany — or you download the weights and run it yourself. Your cost per request drops because a small model costs less.',
    punkte: [
      'Hosted on German servers or download the model weights as safetensors',
      'Open base-model license, own server or offline box on request',
      'No cloud lock-in and no permanent dependency on big clouds',
    ],
    status: 'pilot',
    preis: 'on request',
  },
];

export const LIEFERUMFANG: { schluessel: string; wert: string }[] = [
  { schluessel: 'modellgewichte', wert: 'safetensors (download for self-hosting)' },
  { schluessel: 'basismodell_lizenz', wert: 'open model, e.g. Apache-2.0' },
  { schluessel: 'eval_bericht', wert: 'evaluation on your own test cases' },
  { schluessel: 'trainingsprotokoll', wert: 'hash-chained audit trail per training run' },
  { schluessel: 'betrieb', wert: 'hosted with us in Germany or on your own servers' },
];
