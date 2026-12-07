import type { CompareColumn, CompareRow } from '@justinguese/astro-kit/lib/compare';
import type { InferenzTarif } from '../deutschlandInferenz';

export type { InferenzTarif } from '../deutschlandInferenz';

export const inferenzHref = (tarifId: string) => `/en/germany-inference?tarif=de-inferenz-${tarifId}#zugang`;

export const INFERENZ_TARIFE: InferenzTarif[] = [
  {
    tarifId: 'test',
    name: 'Test',
    preis: '€0',
    einheit: '/ month',
    enthalten: '5M tokens/month',
    ueberschreitung: 'Throttled — no automatic billing',
    ctaLabel: 'Test for free',
  },
  {
    tarifId: 'compliance',
    name: 'Compliance',
    preis: '€290',
    einheit: '/ month',
    enthalten: '25M tokens/month',
    ueberschreitung: '€1.00 / 1M input, €7.50 / 1M output',
    ctaLabel: 'Request access',
    hervorgehoben: true,
  },
  {
    tarifId: 'dediziert',
    name: 'Dedicated',
    preis: 'from €2,900',
    einheit: '/ month',
    enthalten: 'Reserved GPU, ~20B tokens/month',
    ueberschreitung: '—',
    ctaLabel: 'Schedule a call',
  },
];

export const INFERENZ_VERGLEICH_SPALTEN: CompareColumn[] = [
  { id: 'konforme', label: 'konforme-ki.de', note: 'DataFortress.cloud GmbH', highlight: true },
  { id: 'openai', label: 'OpenAI' },
  { id: 'anthropic', label: 'Anthropic' },
  { id: 'google', label: 'Google' },
  { id: 'azure', label: 'Azure OpenAI', note: 'Microsoft' },
];

export const INFERENZ_VERGLEICH_ZEILEN: CompareRow[] = [
  {
    label: 'Operator headquarters',
    values: {
      openai: 'USA',
      anthropic: 'USA',
      google: 'USA',
      azure: 'USA',
      konforme: 'Germany',
    },
  },
  {
    label: 'Subject to US CLOUD Act',
    values: { openai: true, anthropic: true, google: true, azure: true, konforme: false },
  },
  {
    label: 'DPA pursuant to Art. 28 GDPR',
    values: {
      openai: 'Standard DPA',
      anthropic: 'Standard DPA',
      google: 'Standard DPA',
      azure: 'Standard DPA',
      konforme: 'individually countersignable',
    },
  },
  {
    label: 'Section 203 StGB addendum',
    values: { openai: false, anthropic: false, google: false, azure: false, konforme: true },
  },
  {
    label: 'No fallback outside the EU on failure',
    values: { openai: false, anthropic: false, google: false, azure: false, konforme: true },
  },
];
