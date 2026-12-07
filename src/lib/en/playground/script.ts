import type { PlaygroundTurn } from '../../playground/types';

/**
 * Recorded playground conversations (English sibling of `src/lib/playground/script.ts`).
 * Same turn ids, request ids, model names, token counts, timestamps, hashes, and statuses.
 */
export const PLAYGROUND_SCRIPT: PlaygroundTurn[] = [
  {
    id: 'mandantenschreiben',
    prompt: 'Summarize this client letter in three sentences.',
    varianten: {
      1: {
        antwort:
          'The client objects to the tax assessment dated 14 March due to an omitted special depreciation allowance under Section 7g of the German Income Tax Act (EStG). The deadline for filing an objection expires on 21 August. They ask us to review whether an application for suspension of enforcement should also be filed.',
        record: {
          anfrage_id: 'req_8f2a1c93',
          modell: 'mistral-large-2411',
          subprozessor: 'Mistral AI (Paris, FR)',
          rechenzentrum: 'eu-west-3 · Paris',
          retention: 'No training · 0-day retention',
          tokens_in: 412,
          tokens_out: 96,
          zeitstempel: '2026-08-04T09:12:47Z',
          hash: '7be1c4a9f3d820e6b1274af90c3d5e8b4a1f6209c7e3b48d925f1a0367ce904',
          vorgaenger_hash: 'a3f9d21caa7420b6e819cf305e8b41279f6203c8e7b4d92a1f5c0367ce90211',
          status: 'freigegeben',
        },
      },
      2: {
        antwort:
          'The client objects to the tax assessment dated 14 March due to an omitted special depreciation allowance under Section 7g of the German Income Tax Act (EStG). The deadline for filing an objection expires on 21 August. They ask us to review whether an application for suspension of enforcement should also be filed.',
        record: {
          anfrage_id: 'req_8f2a1c93',
          modell: 'qwen3.8-27b (DataFortress hosting)',
          subprozessor: 'No model provider — Hosting: Hetzner Online GmbH',
          rechenzentrum: 'Nuremberg, DE (Hetzner, own servers, shared)',
          retention: 'No training · 0-day retention',
          tokens_in: 412,
          tokens_out: 96,
          zeitstempel: '2026-08-04T09:12:47Z',
          hash: 'd2c6f184a903b7e5619cf4082ad35b1f9e6720ac8b437dd2915f0a4267cd813',
          vorgaenger_hash: '9e1a4c7203bd8156ae920fc751d3068b4a7c2f930e68d47b1c50a297decf164',
          status: 'freigegeben',
        },
      },
      3: {
        antwort:
          'The client objects to the tax assessment dated 14 March due to an omitted special depreciation allowance under Section 7g of the German Income Tax Act (EStG). The deadline for filing an objection expires on 21 August. They ask us to review whether an application for suspension of enforcement should also be filed.',
        record: {
          anfrage_id: 'req_8f2a1c93',
          modell: 'qwen3.8-27b (dedicated)',
          subprozessor: 'None — hardware in your own data center',
          rechenzentrum: 'Your data center / your colocation',
          retention: 'Configurable · default 0 days',
          tokens_in: 412,
          tokens_out: 96,
          zeitstempel: '2026-08-04T09:12:47Z',
          hash: '5f8b2ad713c904e6b8271fa093c5d61e8f2b47a06c9e3d81f47a2903bce7415',
          vorgaenger_hash: '3a6d1e94b2c07f58ad619be043c7f28d5a4e761f8b930cd21e59a748defc603',
          status: 'freigegeben',
        },
      },
    },
  },
  {
    id: 'steuerbescheid',
    prompt: 'Check this tax assessment for arithmetic discrepancies compared to the prior-year assessment.',
    varianten: {
      1: {
        antwort:
          'The tax base deviates by €1,240 from the prior year, plausibly explained by the depreciation adjustment. The solidarity surcharge applied is calculated correctly. A discrepancy in pension contributions (−€180) should be double-checked — possible cause: a changed contribution rate from the professional pension fund.',
        record: {
          anfrage_id: 'req_5d94e120',
          modell: 'ionos-mixtral-8x22b',
          subprozessor: 'IONOS SE (Berlin, DE)',
          rechenzentrum: 'de-fra-1 · Frankfurt',
          retention: 'No training · 0-day retention',
          tokens_in: 890,
          tokens_out: 143,
          zeitstempel: '2026-08-04T09:14:03Z',
          hash: 'c91a3e6f204b8d715ac930e7f4b12d968a5c3e0b71f4926dc80531e7af9c4b2',
          vorgaenger_hash: '7be1c4a9f3d820e6b1274af90c3d5e8b4a1f6209c7e3b48d925f1a0367ce904',
          status: 'freigegeben',
        },
      },
      2: {
        antwort:
          'The tax base deviates by €1,240 from the prior year, plausibly explained by the depreciation adjustment. The solidarity surcharge applied is calculated correctly. A discrepancy in pension contributions (−€180) should be double-checked — possible cause: a changed contribution rate from the professional pension fund.',
        record: {
          anfrage_id: 'req_5d94e120',
          modell: 'qwen3.8-27b (DataFortress hosting)',
          subprozessor: 'No model provider — Hosting: Hetzner Online GmbH',
          rechenzentrum: 'Nuremberg, DE (Hetzner, own servers, shared)',
          retention: 'No training · 0-day retention',
          tokens_in: 890,
          tokens_out: 143,
          zeitstempel: '2026-08-04T09:14:03Z',
          hash: 'b47d92e6f13a805cd7291bf640e3a5d9f1c2087b4e619ad073fc5218b96de40',
          vorgaenger_hash: 'd2c6f184a903b7e5619cf4082ad35b1f9e6720ac8b437dd2915f0a4267cd813',
          status: 'freigegeben',
        },
      },
      3: {
        antwort:
          'The tax base deviates by €1,240 from the prior year, plausibly explained by the depreciation adjustment. The solidarity surcharge applied is calculated correctly. A discrepancy in pension contributions (−€180) should be double-checked — possible cause: a changed contribution rate from the professional pension fund.',
        record: {
          anfrage_id: 'req_5d94e120',
          modell: 'qwen3.8-27b (dedicated)',
          subprozessor: 'None — hardware in your own data center',
          rechenzentrum: 'Your data center / your colocation',
          retention: 'Configurable · default 0 days',
          tokens_in: 890,
          tokens_out: 143,
          zeitstempel: '2026-08-04T09:14:03Z',
          hash: '82e4f7ac306b1d95e720ca438fb069d1e73a8c25046bd9137fc0a52de8619b7',
          vorgaenger_hash: '5f8b2ad713c904e6b8271fa093c5d61e8f2b47a06c9e3d81f47a2903bce7415',
          status: 'freigegeben',
        },
      },
    },
  },
  {
    id: 'anamnese',
    prompt: 'Structure this patient history according to the SOAP format.',
    varianten: {
      1: {
        antwort:
          'S: Patient reports exertional chest pain for three days. O: BP 138/86, HR 78, unremarkable ECG. A: Suspected musculoskeletal origin, cardiac cause not ruled out. P: Exercise ECG ordered, follow-up advised if symptoms worsen.',
        record: {
          anfrage_id: 'req_2b70f814',
          modell: 'scaleway-llama-3.3-70b',
          subprozessor: 'Scaleway SAS (Paris, FR)',
          rechenzentrum: 'fr-par-2 · Paris',
          retention: 'No training · 0-day retention',
          tokens_in: 276,
          tokens_out: 88,
          zeitstempel: '2026-08-04T09:16:29Z',
          hash: '4f0d8b2ec735a91f6b0284d7ce319a5f6082c3e719b4d0af8c25e3b706149d1',
          vorgaenger_hash: 'c91a3e6f204b8d715ac930e7f4b12d968a5c3e0b71f4926dc80531e7af9c4b2',
          status: 'freigegeben',
        },
      },
      2: {
        antwort:
          'S: Patient reports exertional chest pain for three days. O: BP 138/86, HR 78, unremarkable ECG. A: Suspected musculoskeletal origin, cardiac cause not ruled out. P: Exercise ECG ordered, follow-up advised if symptoms worsen.',
        record: {
          anfrage_id: 'req_2b70f814',
          modell: 'qwen3.8-27b (DataFortress hosting)',
          subprozessor: 'No model provider — Hosting: Hetzner Online GmbH',
          rechenzentrum: 'Nuremberg, DE (Hetzner, own servers, shared)',
          retention: 'No training · 0-day retention',
          tokens_in: 276,
          tokens_out: 88,
          zeitstempel: '2026-08-04T09:16:29Z',
          hash: 'f61c8a04e2b937d6a175c930fe4b28d0e7a5c3f186b9042de751a3c96087fb2',
          vorgaenger_hash: 'b47d92e6f13a805cd7291bf640e3a5d9f1c2087b4e619ad073fc5218b96de40',
          status: 'freigegeben',
        },
      },
      3: {
        antwort:
          'S: Patient reports exertional chest pain for three days. O: BP 138/86, HR 78, unremarkable ECG. A: Suspected musculoskeletal origin, cardiac cause not ruled out. P: Exercise ECG ordered, follow-up advised if symptoms worsen.',
        record: {
          anfrage_id: 'req_2b70f814',
          modell: 'qwen3.8-27b (dedicated)',
          subprozessor: 'None — hardware in your own data center',
          rechenzentrum: 'Your data center / your colocation',
          retention: 'Configurable · default 0 days',
          tokens_in: 276,
          tokens_out: 88,
          zeitstempel: '2026-08-04T09:16:29Z',
          hash: '19d7b3f0a586c2e491730fb862ad04e6c1f8a7503d94be21c67f0a839de5c47',
          vorgaenger_hash: '82e4f7ac306b1d95e720ca438fb069d1e73a8c25046bd9137fc0a52de8619b7',
          status: 'freigegeben',
        },
      },
    },
  },
  {
    id: 'us-modell',
    prompt: 'What happens if I request a US model?',
    varianten: {
      1: {
        antwort:
          'This request was blocked: gpt-4o (OpenAI, USA) is not a permitted subprocessor in your EU routing list. There is no automatic fallback outside the list — the request fails instead of being redirected. Upon your confirmation, it was routed to a permitted EU model instead:\n\nThe response is now generated with mistral-large-2411 (Paris, FR) and logged.',
        record: {
          anfrage_id: 'req_9c31a207',
          modell: 'gpt-4o → mistral-large-2411',
          subprozessor: 'OpenAI, Inc. (USA) — BLOCKED · Mistral AI (Paris, FR)',
          rechenzentrum: 'no EU location for gpt-4o · eu-west-3 Paris',
          retention: '—',
          tokens_in: 34,
          tokens_out: 61,
          zeitstempel: '2026-08-04T09:18:55Z',
          hash: 'e0a72c9f4d3186b5e920af7c34d18b6f209c5e3a71b4d086c9251e7af304b9c',
          vorgaenger_hash: '4f0d8b2ec735a91f6b0284d7ce319a5f6082c3e719b4d0af8c25e3b706149d1',
          status: 'gesperrt',
          hinweis: 'No fallback outside the EU routing list. Forwarding occurred only after confirmation.',
        },
      },
      2: {
        antwort:
          'That question does not arise on Pillar 2: this instance knows only models operated directly by DataFortress.cloud GmbH. There is no third-party routing — neither to EU nor to US providers — that could be bypassed or requested.',
        record: {
          anfrage_id: 'req_9c31a207',
          modell: 'qwen3.8-27b (DataFortress hosting)',
          subprozessor: 'No third-party routing — Hosting: Hetzner Online GmbH',
          rechenzentrum: 'Nuremberg, DE (Hetzner, own servers, shared)',
          retention: 'No training · 0-day retention',
          tokens_in: 22,
          tokens_out: 44,
          zeitstempel: '2026-08-04T09:18:55Z',
          hash: '6c3a90e751d2b8f047a6c19e0f3b5d82a9c74e106bf35d821a6907cfe4b83d1',
          vorgaenger_hash: 'f61c8a04e2b937d6a175c930fe4b28d0e7a5c3f186b9042de751a3c96087fb2',
          status: 'freigegeben',
          hinweis: 'No route to a third-party provider exists — the question is answered by the architecture, not by a block.',
        },
      },
      3: {
        antwort:
          'On Pillar 3 the question arises even less: the hardware sits physically in your own data center, operated by DataFortress.cloud GmbH. There is no network connection to any third-party model, whether EU or US.',
        record: {
          anfrage_id: 'req_9c31a207',
          modell: 'qwen3.8-27b (dedicated)',
          subprozessor: 'None — hardware in your own data center',
          rechenzentrum: 'Your data center / your colocation',
          retention: 'Configurable · default 0 days',
          tokens_in: 22,
          tokens_out: 41,
          zeitstempel: '2026-08-04T09:18:55Z',
          hash: 'a58d3f710e2b9c604ad7192fb063e8d5c1a7409f2b638ed059c7a12df4b6035',
          vorgaenger_hash: '6c3a90e751d2b8f047a6c19e0f3b5d82a9c74e106bf35d821a6907cfe4b83d1',
          status: 'freigegeben',
          hinweis: 'No network path to a third-party provider exists — excluded physically, not just contractually.',
        },
      },
    },
  },
];

export const findTurn = (id: string): PlaygroundTurn | undefined =>
  PLAYGROUND_SCRIPT.find((t) => t.id === id);
