import type { Saeule, SaeuleId } from '../saeulen';

export type { Saeule, SaeuleId } from '../saeulen';

export const SAEULEN: Saeule[] = [
  {
    id: 1,
    kurzname: 'Pillar 1',
    name: 'EU provider auto-routing',
    beschreibung:
      'Your request is automatically routed to one of four vetted EU providers — Scaleway, IONOS, Mistral AI, OVHcloud — depending on availability and model.',
    kosten: '€',
    eignung: 'Getting started and standard workloads without heightened confidentiality.',
    subprozessor: 'rotating — Scaleway SAS, IONOS SE, Mistral AI or OVHcloud',
    rechenzentrum: 'France / Germany, depending on provider',
    akzent: 'neutral',
  },
  {
    id: 2,
    kurzname: 'Pillar 2',
    name: 'DataFortress.cloud GmbH, shared servers',
    beschreibung:
      'Your request leaves third-party EU providers completely and runs exclusively on servers operated by DataFortress.cloud GmbH in Hetzner Online GmbH’s Nuremberg data center — shared with other customers, without an external model provider.',
    kosten: '€€',
    eignung: 'When you want no external subprocessor, without needing dedicated hardware.',
    subprozessor: 'No model provider — Hosting: Hetzner Online GmbH',
    rechenzentrum: 'Nuremberg, DE (Hetzner, own servers, shared)',
    akzent: 'accent',
  },
  {
    id: 3,
    kurzname: 'Pillar 3',
    name: 'DataFortress.cloud GmbH, dedicated in your data center',
    beschreibung:
      'Dedicated servers operated by DataFortress.cloud GmbH, physically placed in your own data center or colocation.',
    kosten: '€€€',
    eignung: 'Highly sensitive mandates or when your data protection officer requires physical control.',
    subprozessor: 'None — hardware in your own data center',
    rechenzentrum: 'Your data center / your colocation',
    akzent: 'premium',
  },
];

export const findSaeule = (id: SaeuleId): Saeule => SAEULEN.find((s) => s.id === id)!;

export const STANDARD_SAEULE: SaeuleId = 2;
