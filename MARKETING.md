# konforme-ki.de — business plan

> **The brand is the domain.** Until 2026-08-26 `site.name` was `Nachweis` while the
> header read `konforme-ki.de` and the same word carried the value proposition in body
> copy ("Wir liefern beiden den Nachweis") — a reader could not tell whether it named
> the company or the proof trail. _Nachweis_ is now exclusively the noun, which is what
> makes it the strongest word on the site. Never reintroduce it as an absender.

## Status 2026-12-16 — first real CTR/lead data, 3 leads followed up, harvey CPU incident resolved

**Meta Ads — CTR since launch (2 days, Dec 14→16), same 4 campaigns + AI Front Desk for reference:**

| Campaign | Spend | Impr. | Clicks | CTR | Leads |
|---|---|---|---|---|---|
| DE Schritt 1 (Nachweis-Gateway) | €35.26 | 532 | 45 | **8.46%** | 3 |
| DE Eigenes-Modell-Pilot (Schritt 2+3) | €27.62 | 637 | 46 | **7.22%** | 0 |
| EN become-compliant (Step 1) | €37.05 | 444 | 47 | **10.59%** | 0 |
| EN own-your-model-pilot (Step 2+3) | €38.76 | 463 | 40 | **8.64%** | 0 |
| AI Front Desk (unrelated, reference) | €42.00 | 1,416 | 31 | 2.19% | — |

All 4 new campaigns beat the old best (6.53%, the original §203 lawyer campaign) on CTR. **The flagged CEO/CTO channel-fit risk from Dec 14 has not materialized** — the pilot campaigns (DE 7.22%, EN 8.64%) are converting at least as well on CTR as the gateway ones. Total spend across the 4: €138.69 over 2 days, on pace with the €40/day plan.

**But only one ad is actually producing leads.** All 3 leads so far (0 from the other 3 campaigns) came from a single creative — the **"a5-kurz" short-form variant** in the DE Schritt 1 campaign. Traced them in the funnel DB (`ecommercefunnel` namespace, `lead`/`submission` tables): all 3 used the "Zugang" form on `/deutschland-inferenz/`, all reported `ki_nutzung: keine` (no current AI use), low volume (<1000 req/mo), and the "Firma" field was junk on all three (a placeholder, a repeated email, a username) — these read as curious individual clickers from the broad Advantage+ audience, not vetted B2B buyers. Worth noting for later: if "a5-kurz" keeps being the only converter, that's a signal to lean into short-form over the longer story-driven angles, not proof the story angles don't work (too few leads to tell yet).

Sent each of the 3 a personalized reply from **info@konforme-ki.de** (now a working mailbox, credentials saved — see project memory) acknowledging their specific stated profession, asking their actual pain point/goal, and offering either immediate trial access (base_url + credits) or a cal.com call. No replies yet (sent same-day). Re-check in a few days.

**Harvey (EN front-desk cold outreach) — status + an incident:**
- 503 emails sent (up from 478 on Dec 14), ~150 more drafted/approved and queued, discovery actively importing more businesses (HVAC pool now 1,190).
- Two new verticals added since Dec 14: roofing contractor, auto repair.
- Still only **2 replies total**, both auto out-of-office, unchanged from Dec 14 — **re-verified as a real number, not stale**: the reply poller (`harvey-inbox-tick`) had been failing for ~4 hours today due to a cluster-wide CPU over-commit (shared node, unrelated namespaces reserving more CPU than available — not a harvey or konforme-ki bug). Jguese fixed the scheduling, confirmed harvey-tick and harvey-inbox-tick are running cleanly again (drafts grew 1114→1159 in the next cycle), and a fresh DB check post-fix still shows 2 replies — so the flat number is genuine, not a backlog artifact.

**Next check-in:** a few days — watch for replies to the 3 personalized emails, watch whether EN campaigns start producing leads, keep letting harvey's new verticals ramp.

## Status 2026-12-14 — Meta Ads live, DE+EN, check again tomorrow

**Live campaigns (all €10.00/day, Ad account "John" 929229471945003, pixel `1590666016030768`):**

| Campaign | Product | Audience/geo | Status |
|---|---|---|---|
| "AI Front Desk \| Trades + Practices + Law \| US CA UK AU \| Lead" | unrelated product (AI phone receptionist) | US/CA/UK/AU | ACTIVE, running since 2026-12-12, low volume so far |
| DE "Schritt 1 Nachweis-Gateway" (`120253316207160374`) | Step 1 compliance gateway (`konform werden`) | Germany, Kanzlei/Steuerberater/Arztpraxis | ACTIVE, launched today |
| DE "Eigenes-Modell-Pilot Schritt 2+3" (`120253316207280374`) | Step 2+3 custom-model pilot | Germany, Geschäftsführer/CTO | ACTIVE, launched today |
| EN "become-compliant 2026-12 — Step 1 Nachweis-Gateway" (`120253316320980374`) | EN sibling of Step 1, same product/geo | Germany, law firms/tax advisors/medical practices (EN copy) | ACTIVE, launched today |
| EN "own-your-model-pilot 2026-12 — Step 2+3" (`120253316322010374`) | EN sibling of Step 2+3 | Germany, CEO/CTO (EN copy) | ACTIVE, launched today |

Total new-positioning spend run-rate: **4 campaigns × €10/day = €40/day (~€1,200/mo)**, on top of AI Front Desk's own budget. All 4 new campaigns were built same-session, DE first then EN immediately after per the "always keep DE/EN in sync" rule — no performance data yet, literally launched today.

**What to watch, not act on yet:**
- Too early to judge any of the 4 new campaigns — zero/near-zero impressions as of launch. Give it 1–2 weeks before pruning or adding creative.
- **Flagged risk, not yet confirmed:** the CEO/CTO "own your model" pilot campaigns (DE + EN) may underperform — this account's own historical data showed regulated-profession framing (§203 StGB) beating CTO/technical-buyer framing by a lot (10.25% CTR vs 1.31% CTR, Sept 2026). A bespoke, contact-us, priced-on-request pilot product is also often a better fit for LinkedIn/direct outbound than cold Meta feed ads aimed at job titles. Watch this pair first if anything needs reallocating.
- No new ad creative recommended right now — adding more variants before any CTR/lead data exists would be guessing, not iterating.

**Next check-in:** tomorrow — pull CTR/CPL across all 5 campaigns and decide prune vs. hold.

## Repositionierung 2026-12-01 — erst konform, dann eigenes Modell

> **Supersedes the 2026-09-15 §203 repositioning and the 2026-08-26 nine selling points
> (both kept below as history).** `src/lib/angebot.ts` is the single source of truth.
> Neither the nine selling points nor „Kostenlos testen" is canonical any more.

### Motto & rationale

- **Motto (dominant — H1, `<title>` lead, closing band, OG description):** **„Aus Ihrer ChatGPT-Rechnung wird Ihre eigene KI."** (`MOTTO`)
- **Trademark-safe fallback (ads, Meta review, anywhere „ChatGPT" is risky):** **„Aus Ihrer KI-Rechnung wird Ihre eigene KI."** (`MOTTO_NEUTRAL`)
- **Short form (secondary tagline / marquee / closing band):** **„Hören Sie auf, KI zu mieten. Besitzen Sie sie."** (`MOTTO_KURZ`)
- **Trademark note (`MARKEN_HINWEIS`):** *ChatGPT ist eine Marke der OpenAI, L.L.C. konforme-ki.de steht in keiner Verbindung zu OpenAI.* (Kurzform: *ChatGPT ist eine Marke der OpenAI, L.L.C.; kein Bezug zu OpenAI.*)

Why this motto works:
1. It starts from the bill the buyer already feels every month instead of selling abstract compliance.
2. It turns existing API/chat usage into the buyer's own model with zero migration — „konform" is how we get there safely (Step 1), not a competing headline.
3. „Own" (*Ihre eigene KI*) is the one thing US/EU rental platforms cannot credibly promise because their business model depends on recurring token rent and lock-in.

### The concept & the 3 steps

One concept, three sequential steps (not three competing products — `/router`, `/sidecar`, `/einstufung`, `/integrationen`, and `/mittelstand/*` are removed and redirect to `/`):

1. **Konform werden (`01`, `status: 'verfuegbar'`, `ab €0`)** — Existing AI calls (OpenAI, Claude, …) run through our German OpenAI-compatible gateway — change one `base_url`. From day 1: AVV, §203 documents, hash-chained audit trail (*der Nachweis*). Everything shipped today (`Kette`, `RekordKarte`, `/unterlagen`, `LEITER` €0/€39/€290, `/deutschland-inferenz` free tier) belongs to this step.
2. **Eigenes Modell (`02`, `status: 'pilot'`, `auf Anfrage`)** — From the customer's tasks, data, and approved examples (opt-in only), we train a small open model in the EU. Before any switch: evaluation on **the customer's own test cases** („Evals sind das Produkt"). If it does not match the bar, the customer stays on the large model — and stays compliant.
3. **Behalten (`03`, `status: 'pilot'`, `auf Anfrage`)** — We operate the model on our hardware in Germany — or the customer downloads the weights (`safetensors`, open base-model license e.g. Apache-2.0) and runs it on their own server (Offline-Box as premium „auf Anfrage"). No lock-in, no cloud binding. `LIEFERUMFANG`: `modellgewichte`, `basismodell_lizenz`, `eval_bericht`, `trainingsprotokoll`, `betrieb`.

CTAs:
- Primary CTA site-wide: **„Pilotprojekt anfragen"** (`PILOT_CTA` → `/kontakt?interesse=eigenmodell`, reusing the `kontakt` form).
- Secondary CTA on homepage / closing band: **„Kostenlos konform starten"** (`START_CTA` → `/deutschland-inferenz#zugang`).
- `/deutschland-inferenz` stays as „Schritt 1 + 3: wo Ihr Modell läuft" (running ads and `/eu-inferenz` redirect point there).

### Audience & market gaps

- **Audience:** German Mittelstand and regulated firms (including § 203 StGB Berufsgeheimnisträger) **without ML teams** — CTOs and Geschäftsführer who do not write training code, not ML engineers.
- **Gap 1 — Developer fine-tuning platforms:** Competitors sell to ML engineers and run in US clouds; a Mittelstand CTO has neither the ML staff nor a legal path to send proprietary workflows there.
- **Gap 2 — EU inference providers:** European players sell tokens and hosting (inference), not the path from day-one compliant gateway usage to an owned, eval-verified model.
- **Gap 3 — Neutral, non-cloud-bound ownership:** No lock-in to our GPUs or any hyperscaler — the customer receives downloadable weights, an open license, an eval report on their own test cases, and a hash-chained training log.

### Hard copy guardrails (verbatim from `PLAN-eigenmodell.md`)

- **No numbers that aren't real.** No „80 % günstiger", no savings %, no eval/benchmark scores, no customer names, no testimonials, no latency figures. Write „Ihre Rechnung pro Anfrage sinkt, weil ein kleines Modell weniger kostet" — qualitative only.
- **Unshipped = Pilot.** Fine-tuning is not built yet. Every mention of Step 2/3 is framed as **Pilotprogramm** („wir nehmen aktuell wenige Pilotprojekte an"). Never `verfuegbar`, never „sofort".
- **No distillation claim.** Never say „wir trainieren auf den Antworten von GPT/Claude" (OpenAI/Anthropic ToS forbid training competing models on outputs). Say „auf Ihren Daten, Ihren Aufgaben und Ihren freigegebenen Beispielen".
- **Training data is opt-in.** The gateway logs content only if the customer enables it for the pilot; the Deutschland-Inferenz 0-day retention claim stays true for everyone else.
- **Competitors as categories only** („US-Fine-Tuning-Plattformen", „große Clouds") — no names (OpenPipe, Together, CoreWeave …), no factual accusations.
- Existing AGENTS.md rules still apply: „Nachweis" is a noun, never a name; each page's `| konforme-ki.de` title suffix is hardcoded; no RDG-violating „§ 203 gilt für Sie"; no third-party vendor name in the hero; no hardcoded dates; Consent gating in `Site.astro` untouched; `apiUrl()` for hostnames; every CTA carries `data-cta`.
- German only. Tone: concrete, sachlich, for a CTO/Geschäftsführer who doesn't write training code.

### Honest risks

- **Falling frontier prices:** Frontier API token prices keep dropping, so a pure cost-savings pitch decays over time. The pitch therefore rests on **data control, predictability, and genuine ownership** (*Ihre eigene KI* / downloadable weights / no provider term changes) as much as on per-request cost.
- **ToS on distillation:** Major frontier API providers prohibit using their outputs to train competing models. Pilot training must strictly use the customer's own data, tasks, and approved input/output examples (opt-in), never synthetic distillation from third-party model responses.
- **GPU hosts must be EU datacenters:** Both Step 1 inference and Step 2 EU training must run on named EU datacenters disclosed in the Subprozessorenliste / AVV — never anonymous consumer GPU marketplaces or US-parented clouds. (The 2026-09-15 open infrastructure blockers below still apply to production Step 1 / Deutschland-Inferenz claims.)

### Validation next step

- Sign and run pilot projects with **3 German firms spending > €2k/month on AI APIs** that have recurring workflows and want compliance plus an owned model without hiring an ML team.

## review 15.9.26

"The only compliant one" is off by roughly a dozen

The German market is one of the most crowded in Europe for this:

IONOS — first German cloud provider with BSI C5 Type 1 + ISO 27001 per BSI IT-Grundschutz, since November 2023. AI Model Hub, H200 VMs, hourly pricing, no minimum term.
STACKIT (Schwarz Group) — datacenters exclusively in Germany and Austria, German group with no US parent, C5-attested, and contractually doesn't evaluate requests.
T-Systems AI Foundation Services — Industrial AI Cloud in Munich, one of Europe's largest AI datacenters with 10,000 B200 GPUs, 51 models, 100% German hosting, ISO 27001, BSI C5, Gaia-X, plus a published EU AI Act compliance framework.
Aleph Alpha — Heidelberg, PhariaAI for highest-compliance sectors, already selling to Bosch, Deutsche Bank, SAP and federal agencies.
plusserver, Mittwald, LLMBase, plus Scaleway, OVH, Infomaniak, Gcore across the EU.

And critically: for procurement and data-protection reviews, IONOS and STACKIT already have everything on the table — AVV, subprocessor list, C5 attestation. That proof block I told you to build is the thing they hand over as an audited artifact.

The barrier is attestation, and it's expensive

BSI C5 is a third-party attestation by a Wirtschaftsprüfer — mid five figures and months of process, requiring documented operations you don't yet have. DORA additionally requires banks to maintain ICT third-party registers with contractual audit rights, subcontracting controls and exit plans. A single-person GmbH with one GPU and no redundancy cannot satisfy a bank's DORA register, at any price. Automotive and banking are effectively closed to you until you're a multi-person operation with certifications.

Worse for the premise: a German provider isn't required for DSGVO at all. What matters is an EU server location, an AVV, and no training on inputs. "Deutsche GmbH" is a trust signal, not a legal necessity — and three of your competitors have it plus a C5 certificate.

Where there is a genuine gap

§203 StGB. It's criminal law, not regulatory, and it requires the provider's personnel to be formally obligated to secrecy under §203 Abs. 4. Large providers' legal departments generally won't sign that addendum — personal criminal liability isn't something an enterprise counsel approves. A one-person operation can, and that's a real, structural advantage that doesn't shrink as competitors grow.

But notice what that implies. The §203 market is Anwälte, Notare, Steuerberater, Ärzte, Psychotherapeuten — small practices buying a solution to a specific problem, not per-token inference. They won't evaluate your endpoint against IONOS's; they'll buy something that answers a Prüfanfrage or drafts an Aktenvermerk without their Schweigepflicht being breached.

Which means the defensible shape isn't "German LLM provider." It's a §203-bound vertical application with inference as an implementation detail the customer never sees. That's pruefanfrage.de, and you've already built the landing page for it.

The realistic plan is therefore to stop selling tokens and sell the §203 addendum with a working application on top — same GPU, same stack, but the compliance artifact is the product and the model is plumbing. Competing with T-Systems on inference is a fight you lose; being the only provider who'll sign a Schweigepflicht-Verpflichtung is one you win by default.

## Repositionierung 2026-09-15 — the homepage sells §203, not "compliant AI for everyone" *(superseded 2026-12-01 — kept as history)*

> **Superseded 2026-12-01** by „Repositionierung 2026-12-01 — erst konform, dann eigenes Modell" above.
> Kept as historical record (the §203 rationale and the open infrastructure blockers below remain relevant for Step 1 / Deutschland-Inferenz).

Why: the broad pitch ("Der Betriebsrat blockt. Der DSB blockt.") targets exactly the buyer
that IONOS, STACKIT and T-Systems win — BSI C5, ISO 27001, redundancy, published AI Act
frameworks. A one-GPU GmbH loses that comparison on procurement, not on copy. DORA closes
banking outright. What a small operator *can* offer credibly is a §203 Verschwiegenheits-
vereinbarung for Deutschland-Inferenz, signed by the person who runs the servers, with no
foreign model provider in the chain.

**Do not claim to be the only one who signs.** Microsoft (incl. Azure OpenAI), Open Telekom
Cloud, STACKIT and vertical tools (Beck-Noxtua, Taxy.io, Logicc, ASCADI) offer §203
agreements. The defensible differences are: no US parent (CLOUD Act), the signer operates the
servers with personal Verpflichtungserklärungen (Anlage 1), no third-party model provider,
and the per-request proof trail. The homepage says this openly (#unterschrift, #grenzen).

Rules that follow:

1. **Hero audience: Kanzleien, Steuerberatung, Praxen.** Router and Sidecar stay full
   products but live in `#weitere-wege` after `#zugang`, not in the first viewport.
2. **§203 is offered for Deutschland-Inferenz only.** Router/Säule 1 route to providers we
   cannot bind (§ 203 Abs. 4 S. 2 Nr. 2 StGB makes *us* liable if they aren't); Sidecar sends
   data to the customer's own cloud. Every tier line mentioning the addendum says
   „(bei Deutschland-Inferenz)".
3. **Historical 2026-09-15 CTA string (superseded 2026-12-01 by „Pilotprojekt anfragen"):** was „Kostenlos testen" → `/kontakt?interesse=de-inferenz-test`. Secondary was:
   „Vereinbarung lesen" → `/unterlagen/203-zusatzvereinbarung`.
4. **`#grenzen` stays.** Telling C5/DORA/HA/frontier-model buyers to go elsewhere is the
   credibility, not a leak.
5. **Infrastructure claims must match production**, which a DSB can check with `dig`. As of
   2026-09-15 they did not — see "Open blockers" below.

### Open blockers (2026-09-15) — the pitch is not true in production yet

- `ai-sidecar-api.datafortress.cloud` runs through a **Cloudflare Tunnel**: Cloudflare, Inc.
  (US) terminates TLS and sees prompts. It is not in the Subprozessorenliste and contradicts
  "keine US-Beteiligung". Fix: serve the endpoint directly (own TLS on the origin) or list it.
- The gateway runs on the k3s VPS in **Frankfurt (AS58087)**, not Hetzner Nürnberg; that
  hoster is not in the Subprozessorenliste.
- The deployed gateway has **no `SELFHOSTED_BASE_URL`** — the public endpoint is not wired to
  the German GPU, so Deutschland-Inferenz is not served through it.
- Gateway defaults `STORE_CONTENT_DEFAULT=true`, `DEFAULT_RETENTION_DAYS=180` (OpenRouter
  plane; the self-hosted plane defaults to off). Router copy must not imply 0-day retention.
- The §203 addendum is still `ENTWURF` — needs legal review, and Anlage 1 declarations need
  to actually be signed.

## The rephrase brief (2026-08-26, verbatim — what was asked for)

i want to rephrase my homepage to offer 3 clearly defined products.

1. usage of my germany hosted LLm as described in /eu-inference, no logging, no training, german company, all documents signed targeted for clinics, law, finance companies in germany with strict regulation
2. the router, in which you can set the required compliance layer (see text later, the 4 different grades), this can be done easy with a little questionnaire we provide (you have to program it) taking only 5 mins and we will guide you through the required documents to sign and you are ready to go. backend described at /home/jguese/code/openrouter-sidecar-compliance/README.md
3. the sidecar concept, use your AWS; Azure and whatever, and just run our easy to install sidecar next to (your endpoint? is it a proxy?), so basically easy plug and play of your public API where we add the required compliance, auditing, logging.

in general these three offers should be easily visible in header, and show some visual queue like a triangle (heavy regulations -> lightly regulated, cost/setup high -> cost/setup low) but in nice marketing speech

in general the "freebie" and first CTA should be the quiz in which you can find out which regulations apply to you, which recommend the matching product.

also mention that changing providers to us is suuuuuper easy as you only need to swap out the base_url.
in an examples/plugins section show in tabs how easy it is to swap different tools to us

- claude code -> base_url env param
- cursor, windsurf, copilot examples same way
- we provide a chatgpt like UI
- we can also connect to teams, whatsapp, slack, email, whatever (custom contact)

the offer should be very very clear. we will aim to be a simple plug an dplay auditing/compliacne solution with minimal, very very easy setup

also mention that this way you will prevent vendor lock in, or lets say anthropic suddenly gets banned by your company, then our endpoint will easily switch over to another provider without you having to roll out a new tool

## The selling points, in the order a visitor meets them (2026-08-26) *(superseded 2026-12-01 — kept as history)*

> **Superseded 2026-12-01** by „Repositionierung 2026-12-01 — erst konform, dann eigenes Modell" above.
> This was the historical checklist for the retired 2026-08-26 three-product design, not the current site spec.

1. **Three co-equal products, visible in the first viewport.** `Deutschland-Inferenz`
   (own German hardware, strictest grade) · `Router` (one endpoint, four selectable
   grades) · `Sidecar` (same layer in front of the customer's existing cloud). Rendered
   as a funnel — narrow/high-protection/high-effort at the top, wide/full-choice/low-effort
   at the bottom. They are alternatives, not tiers of one another; nothing on the page may
   re-rank them into a single "best" offer.
2. **The quiz is the freebie and the first CTA — not any product.** `/einstufung`,
   four questions, ~60 seconds, no signup, result rendered on the page. It outputs a
   product + a grade + the document list. It never states which law applies (RDG).
   **Never call it "5 Minuten"** — it is four radio buttons, and overstating the cost of a
   60-second form manufactures friction against your own funnel.
3. **Switching costs one line.** `base_url` and you are done — requests, responses and
   streaming are unchanged. This is the strongest adoption argument and belongs _in the
   hero_, shown as an actual diff, not described three sections down. Tabs prove it per
   tool: curl, Python, TypeScript, Cursor, Windsurf, Claude Code, Copilot, plus a
   ChatGPT-like web UI for non-developers and Teams/Slack/WhatsApp/E-Mail/Webhook channels.
4. **No vendor lock-in.** Your tools point at a `base_url`, not at a vendor. If a group
   policy bans a provider, a provider changes its terms out of your grade, or a provider
   goes down, we re-map behind the endpoint — no rollout, no new tool, no re-approval,
   because the proof trail is unchanged. This answers a distinct objection and earns its
   own section, not a trailing sentence.
5. **The product is the proof trail, not the tokens.** Per request: model, sub-processor,
   region, retention, tokens, timestamp, hash chained to the previous request. Exportable
   as an Art. 30 VVT entry, signed PDF, CSV. Everything above is delivery; this is the moat.
6. **Say the category out loud.** The hero must contain "OpenAI-kompatible KI-Schnittstelle".
   "Compliance-Schicht" alone also describes a consultancy — before 2026-08-26 the first
   viewport never contained the word API, and a cold visitor could not tell what was sold.
7. **One CTA string site-wide: „Passende Stufe finden."** Header, sticky bar, hero,
   `/router`, closing band. A different label per placement spends the impressions without
   compounding recognition.
8. **Prices are comparable but not falsified.** The three products genuinely bill in
   different units (`ab €0/Monat` · `ab €3,50/Mio. Token` · `ab €290/Monat`); each card
   carries a sub-line for the nuance. Every figure must have a counterpart in `preise.ts`
   — never invent one to make the units line up.
9. **Documents stay ungated, and so does the quiz result.** The DSB downloading the AVV is
   the qualification event. The email capture sits _below_ the finished recommendation as
   an offer, never as a toll.

## The niche

EU-hosted inference is already a commodity: Lyceum, IONOS, SimpleLLM, Berget, Cortecs, EUrouter, Infercom, Nebius, Scaleway, Mistral, regolo and others all sell tokens from EU datacenters with a PDF AVV. We don't compete on tokens, price, or "sovereign" — sovereignty is an objection-handler, not a buying trigger, and none of these fifteen-plus providers will ever build the thing that actually unblocks a Datenschutzbeauftragter: **a per-request, exportable proof trail.**

That's the product. Per request: model, sub-processor, datacenter region, retention flag, token count, timestamp, hash. Auto-generated Art. 30 VVT entry. AI Act Art. 12 logging shape. One-click signed export, PDF + CSV. Infra companies won't build this — it's compliance UX, not infra. That's the moat, and it's application-layer work.

Positioning: **„Der KI-Endpunkt, der Ihrem Datenschutzbeauftragten die Freigabe schreibt."**

## One vertical, not three — superseded 2026-08-24, kept for the reasoning

Automotive is a trap (TISAX, 12–24-month cycles, OEMs building in-house). Banking under DORA fails a one-person GmbH at vendor due diligence. **§ 203 StGB Berufsgeheimnisträger** — Ärzte, Kanzleien, Steuerberater, Notare, Psychotherapeuten, Pflegedienste — is the one open lane: a real, narrow, unserved, _legally forced_ buyer. They cannot legally use most AI tooling without a §203-compliant processor arrangement. That original reasoning still holds as a read of which verticals are reachable _right now_ (see the procurement critique's vertical-gate table below — healthcare is still the cheapest gate) — but "don't dilute it with broad copy" is superseded. Two decisions this session changed the actual homepage:

1. **Audience: broad, not narrow.** The homepage hero no longer opens on §203 alone — it leads with the blockers a _general_ EU company actually has (Art. 28 DSGVO, US CLOUD Act/GeschGehG, §87 Abs. 1 Nr. 6 BetrVG Betriebsrat-Mitbestimmung), with §203/Berufsgeheimnisträger kept as a named, still-served niche rather than the whole pitch. Broad top-of-funnel messaging and narrow near-term deal-closing focus aren't in tension — see the note in the procurement critique section.
2. **Primary offer: Sidecar, not hosted Compliance** — _itself superseded 2026-08-26, see below._ See "Infra & architecture critique" below in full — raw hosted EU inference is a commodity fight against better-capitalized GPU operators; Sidecar (governance/attestation layer over a customer's _existing_ Azure OpenAI/Bedrock/own cloud, zero migration, zero GPU capex) is what's actually differentiated and immediately sellable. The homepage then led with Sidecar; the hosted Compliance tier was the explicit escalation path for cases a customer's own cloud can't cover.

   **Superseded 2026-08-26: there is no single primary offer any more.** The homepage
   presents three co-equal products and lets the quiz do the routing — a visitor who
   already owns an Azure contract and a Kanzlei that may not let data leave Germany are
   not the same buyer, and ranking one offer above the other forced both down the same
   funnel. The economic reasoning above is unchanged and still correct: Sidecar is still
   the cheapest thing to sell and carries no GPU capex. What changed is that it is now
   _selected into_ by the questionnaire rather than pushed at everyone.

## Upstreams — and the mistake that would kill the AVV

> **Read this first — two upstream mechanisms coexist, and the paragraph below is only
> about one of them.** Everything in this section describes **Säule 1**, the fixed EU-only
> provider list behind the `/preise` usage tiers (pay-per-token, Chat, Pro). That claim
> stays absolute there: no OpenRouter, no fallback outside the four.
> **`Router` and `Sidecar` are the other mechanism** — they run on an OpenRouter-based
> gateway (`openrouter-sidecar-compliance`) and say so openly, because the honest version
> of that catalogue is the single strongest asset on `/router`: of 103 reachable providers,
> 54 are US-headquartered, 29 have unknown jurisdiction at the authoritative source, 12 are
> China/Singapore, 12 publish no privacy policy, 4 are EEA-resident, and 2 have genuinely
> clarified retention. That table is the argument _for_ a grade system, not something to
> hide. What made the original warning correct is unchanged: an unqualified "we use a
> gateway pool" is not a sub-processor register, which is exactly why each grade compiles
> to a hard pre-egress allowlist _and_ to the AVV annex text. Site-wide the promise is
> **"nie unterhalb Ihrer gewählten Schutzstufe"** (fail-closed per grade) — only
> `de-only`/Deutschland-Inferenz carries the absolute no-transfer claim, because it is the
> one grade with no gateway in the path at all.

OpenRouter cannot be the backend. It's US infrastructure with a two-hop path (client → OpenRouter → downstream provider); `eu.openrouter.ai` is enterprise-only, contract-gated, and a vendor self-assertion rather than an audited fact. Naming "OpenRouter Inc., US" in a sub-processor list to a bank or Klinik is disqualifying on the first read.

Fixed upstream list, all EU-jurisdictional with real AVVs, all self-serve: **Scaleway, IONOS AI Model Hub, Mistral AI, OVHcloud AI Endpoints.** Fail closed — no fallback outside this list. If none of them can serve a request, the request fails; it is never silently rerouted outside the EU list. This is demonstrated live in the playground (the "was passiert bei einem US-Modell?" prompt).

## MVP stack

| Piece     | Choice                                                                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Gateway   | LiteLLM proxy on k8s. OpenAI-compatible, key mgmt + budgets + logging built in.                                                                                                      |
| Upstreams | Scaleway + IONOS + Mistral + OVHcloud, fail closed                                                                                                                                   |
| Logging   | Postgres, append-only, hash-chained — this _is_ the product                                                                                                                          |
| Landing   | Astro/static, German only (this repo)                                                                                                                                                |
| Signup    | Formspree waitlist → manual key issuance, honest "binnen 24h" copy, not a fake `<60s` claim until the automation actually exists                                                     |
| Trial     | 5M free tokens, no card                                                                                                                                                              |
| Legal     | AVV + TOM + Subprozessorenliste + §203-Zusatzvereinbarung + VVT-Muster as downloadable Markdown, **ungated, before signup** — the DSB downloading the AVV is the qualification event |

## Business model

Don't sell tokens — price them at cost + 15 % and say so on the page ("Wir verdienen nicht an Ihren Token"). Revenue is the compliance layer:

- **Frei** — €0, 5M tokens, EU routing, browser log view, no card
- **Compliance — €290/Monat** — signed audit exports, Art. 30 VVT entry, sub-processor change notifications, countersigned AVV, §203-Zusatzvereinbarung
- **Onboarding — €1.900–9.000 einmalig** — §203-/DSGVO-Machbarkeits-Check + integration. Paid. This is the only real validation signal.

Margin doesn't depend on self-hosting — Hetzner/Contabo GPUs would cost more per token than Scaleway's serverless plus add ops burden. Only self-host once a signed customer requires dedicated hardware and pays for it.

## De-risking the biggest assumption

The biggest risk: building a gateway and discovering the buyer wanted a finished application, not an endpoint. That's why the **Sidecar** offer exists (see homepage, section 9) — the compliance-log product as a sidecar next to a customer's _existing_ Azure OpenAI usage, same value prop, zero inference cost. If that converts and the full gateway doesn't, the paperwork was the product all along, and that's a two-week finding instead of an eight-week one.

## Page structure (this repo)

| #    | Route/Section                                                                                                                    | Purpose                                                                                                                                                                                                                                                      |
| ---- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1–12 | `/` (hero → problem → werkzeuge → lock-in → playground → nachweis → unterlagen → checkliste → leiter → zugang → faq → abschluss) | Full argument, single scroll, one signature element (the hash-chain rail) threading every section. **The three products live inside `hero`** as the funnel graphic — there is no separate products section, and that is the point of the 2026-08-26 rephrase |
| —    | `/einstufung`                                                                                                                    | **The first CTA site-wide.** Four questions → product + grade + document list, client-side, ungated, with the email capture below the result                                                                                                                 |
| —    | `/deutschland-inferenz`, `/router`, `/sidecar`                                                                                   | One page per product, matching depth. `/router` carries the 103-provider jurisdiction table; `/sidecar` carries "what it is not"                                                                                                                             |
| —    | `/playground`                                                                                                                    | Scripted (no-backend) proof that the Nachweis-Panel is real, incl. the fail-closed US-model demo                                                                                                                                                             |
| —    | `/integrationen`                                                                                                                 | Channel status + the `base_url`-swap pitch to a CTO                                                                                                                                                                                                          |
| —    | `/eu-ki-recht`                                                                                                                   | AI Act / DSGVO / §203 explainer, the SEO/authority page                                                                                                                                                                                                      |
| —    | `/preise`                                                                                                                        | The billing models, spelled out                                                                                                                                                                                                                              |

`/eu-inferenz` was renamed to `/deutschland-inferenz` on 2026-08-26; the old path is a
static redirect stub (`redirects` in `astro.config.mjs`, since GitHub Pages has no server
to do it) and is excluded from the sitemap.
| — | `/unterlagen` | The lead magnet — ungated |
| — | `/kontakt` | Secondary, reached via `?interesse=` |

## Instrument these numbers

1. `file_download` events per document under `/unterlagen` — the primary top-of-funnel signal (a downloaded AVV means a DSB is evaluating you)
2. Zugang-form submissions (`generate_lead`, `form_name=zugang`)
3. Playground engagement — which of the four canned prompts get clicked, especially the fail-closed one
4. Onboarding-tier paid conversions — **the number that matters**

## Kill criteria

- **No downloaded AVV** → wrong audience, message is off
- **<10 API keys activated in 4 weeks** → landing page isn't converting
- **<3 paid Onboardings in 8 weeks** → stop, don't iterate on copy — re-test the sidecar-first framing instead

## Two technical notes carried over

Static Astro, not Flutter — Flutter Web bundle size would tank CPC on this kind of page. And leads post to Formspree, not a third-party lead-gen form product — the qualification signal (which document was downloaded, which interesse param) is the actual product of this phase and can't be captured by a generic form widget.

## Procurement critique (2026-08-24) — what's actually missing is the DSB folder, not more product

The hard part is already shipped: the attestation endpoint proves _where a call executed_.
What's missing is procurement surface, not inference capacity. Read this alongside "One
vertical, not three" above rather than as a replacement for it — the two operate at
different altitudes. The homepage-messaging decision this session (broadening the hero away
from a pure §203 hook) is about not needlessly excluding non-Berufsgeheimnisträger visitors
at the top of the funnel; the vertical-prioritization read below is about which deals are
actually closable _right now_ given real compliance gates, and it argues for leaning on
§203/healthcare first regardless of how broad the homepage headline reads. Those aren't in
tension — broad top-of-funnel messaging, narrow near-term deal focus.

**1. The blocker that voids the sale silently.** The attestation endpoint proves where a
call _executed_. It says nothing about where mandate/ledger/prompt-log _data rests_. If any
part of the stack still falls back to OpenRouter, that gap surfaces the moment a
Rechtsabteilung requests the Subunternehmerverzeichnis — which they always do, before
signing. State the distinction upfront on the page ("Inferenz in Deutschland, Metadaten in
X"). Discovered proactively it's a sale; discovered in audit it's a dead account and a
referral never earned.

**2. The DSB/procurement pack — the actually-missing asset.** Nobody buys an endpoint, they
buy a folder they can forward to Legal. Should be ungated, downloadable PDF, alongside the
existing AVV/TOM/Subprozessorenliste/§203-Zusatzvereinbarung/VVT-Muster in `/unterlagen`:

- **DSFA-Baustein nach Art. 35** — 80% pre-filled. Highest-leverage single asset to build;
  every regulated buyer must produce one, nobody wants to write it from scratch.
- **Löschkonzept** — log-TTL, kein Training auf Kundendaten, Prompt-Retention = 0, spelled
  out as its own document rather than scattered claims.
- **Rollenzuordnung AI Act** — who is Anbieter, who is Betreiber, what Art. 50/Art. 4 mean
  for each role.
- **Muster-Betriebsvereinbarung KI-Nutzung** — unblocks §87 Abs. 1 Nr. 6 BetrVG
  (Betriebsrat's co-determination right over AI systems used for behavior/performance
  monitoring — the actual reason a rollout stalls internally at a broad-market buyer).

**3. Each of the three verticals has a hard compliance gate — they are not equally reachable
today:**

| Vertical          | Gate                                                            | Reality                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Healthcare (§203) | Verpflichtungserklärung nach §203 Abs. 4 per mitwirkende Person | Cheap, doable now — do it first                                                                                                                                             |
| Banking           | DORA + §25b KWG / MaRisk AT 9                                   | Needs Ausstiegsplan, Prüfrechte, Informationsregister-Eintrag, Konzentrationsrisiko-Analyse before a bank can legally onboard us                                            |
| Automotive        | TISAX / VDA ISA                                                 | OEM supplier onboarding is hard-gated on a TISAX label we don't have and won't have this year — drop from the near-term ICP, ad spend against this vertical dies in Einkauf |

**4. Enterprise table stakes still missing:** public per-1M-token pricing (a "Preis auf
Anfrage" line loses by default against IONOS/StackIT/Telekom/Mistral, all of whom publish),
Frankfurt latency numbers + model list + context length + rate limits stated plainly, an SLA
with uptime + deutschsprachiger Support + Gerichtsstand Deutschland + deutscher Vertrag,
SSO/SAML + RBAC + IP-Allowlist. Audit-log export we already have — that's the
differentiator, lead with it, don't bury it next to the checkbox items.

**5. The strategic reframe.** Raw EU inference is a commodity fight against better-capitalized
GPU operators (Nebius, IONOS, Telekom, StackIT, Scaleway, OVH, Mistral) — not a fight to try
to win on tokens. The win is the Nachweis layer: the attestation endpoint plus the DSB
folder. Sell the dossier, deliver the tokens as the delivery mechanism underneath it. This
also means **Sidecar (governance over a customer's existing Azure OpenAI usage) should be
positioned as the lead product, not a side-channel offer** — it converts buyers who won't
migrate their existing stack, requires zero GPU capex, and is the one thing nobody else in
that competitor list offers. Currently Sidecar sits as section 9 of 16 on the homepage; this
reframe argues it deserves a much more prominent position, possibly co-equal with the main
gateway pitch rather than a "for the cautious" aside.

## Infra & architecture critique (2026-08-24) — no README.md exists in this repo; filed here as the canonical business-context doc per AGENTS.md

This addendum supersedes nothing above by itself, but it changes the "Sidecar deserves more
prominence" note in the procurement critique into something stronger: Sidecar-equivalent
delivery should likely become **the primary offer**, not just a promoted aside. That is a
bigger pivot than what's been implemented on the homepage so far this session — flagged
explicitly, not silently reconciled, see the note at the end of this section.

**Kill vast.ai / consumer-GPU marketplaces for anything Nachweis hosts and attests to.**
Not a cost optimization call, a compliance-disqualification call, for exactly the buyers
this project targets (banking, healthcare):

- **Art. 28(2)+(4) DSGVO** — every sub-processor must be named and disclosed, and the
  customer must be able to object. Marketplace hosts are pseudonymous individuals; none of
  that is possible.
- **Art. 32 DSGVO** (TOMs, physical access control) and **DORA Art. 30** (audit rights,
  on-site inspection) — structurally impossible on a stranger's hardware. A bank cannot
  sign off on this.
- **Löschnachweis** — weights and KV-cache sit on a stranger's SSD with no proof of
  deletion. **Data residency** — "EU" on a marketplace listing is a self-declared checkbox,
  not audit evidence.
- **Supply-chain problem a vendor review will find on its own**: NVIDIA's GeForce/Titan
  consumer-GPU EULA restricts datacenter deployment of that software; a marketplace's
  40-series supply commonly runs on top of that restriction. Building a regulated-industry
  backend on hardware whose own licensing terms forbid the deployment is a discoverable
  problem, not a hidden one.
- Practically: 24GB/no-NVLink 40-series caps model size (~14B at FP8 realistically),
  cold-start weight re-pulls (16–140GB) eat the price advantage, and preemptible capacity
  can't carry an SLA.
- **Not worthless overall** — see "Plane B" below. The disqualification is specifically for
  anything sensitive/attested, not for all possible use.

**Kill or reframe the "PII-swap proxy" idea (mask names before forwarding to a third-country
provider) — as originally framed, it's a company-ending liability, not a shortcut:**

- Pseudonymised ≠ anonymised (Recital 26 DSGVO) — the data is still personal data, the
  transfer to a third-country provider is still a Chapter V Drittlandtransfer needing
  SCCs + a TIA. Masking names doesn't exit GDPR scope at all.
- Re-identification from free text is trivial ("der Werksleiter unseres Standorts mit 340
  Mitarbeitern in Ingolstadt" survives any NER pass), §203 protects the _content_ not the
  _name_ (masking a patient's name and sending the diagnosis is still `Offenbaren`), and
  GeschGehG protects the substance of a secret, not its identifiers.
- NER recall is never 100% — one miss is a `meldepflichtige Datenpanne` at a bank.
- **Positioning suicide**: the entire site argues data must not leave the EU; this routes
  it out. A competitor or journalist finding the real sub-processor list ends the company
  in an afternoon.
- **The defensible version**: ship it as a DLP/Datenminimierungs-Layer _inside_ Sidecar, for
  customers already on Azure OpenAI/OpenAI who want a mask+audit layer over their existing
  stack — positioned explicitly as a supporting measure under Art. 5(1)(c), **explicitly
  not** a legal basis for third-country transfer, with mask/unmask events written into the
  Prüfspur. Real, defensible, and nobody else ships it with an attached audit trail.

**Two-plane architecture for whatever compute Nachweis itself hosts** (this only applies
within "Mode C" of the three deployment modes below — see how they compose):

- **Plane A — Vertrauensebene.** Dedicated EU hardware Nachweis controls (Hetzner dedicated
  GPU or German colo), named in the AVV, per-tenant cache isolation, attestation on every
  response, FP8/SGLang, right-sized models. Expensive per token — sold as a subscription,
  not metered, and that's fine.
- **Plane B — Volumenebene.** Spot/marketplace capacity, vast.ai included, but
  contractually restricted by an explicit `Zweckbeschränkung` baked into the API key: no
  personal data, no Geschäftsgeheimnisse. Batch classification, code, synthetic data,
  public-document processing only. Customer opts in per key, sees the price difference.
- **The router between them is the actual product** — classifies each request, picks a
  plane, enforces the tenant's policy, writes an immutable line saying which plane ran it
  and why. "Smartest EU AI provider" means provable routing, not cheaper GPUs — nobody else
  sells that. The existing k8s box is the control plane for this (router/policy/classifier/
  ledger), never the data plane.
- **The metric to watch is Plane A utilization, not €/token.** A dedicated GPU at 25% duty
  cycle costs ~4× per served token versus the same box at 90% — that swamps every
  quantization/caching gain. Don't buy a second GPU until the first is saturated; use Plane
  B as the burst valve instead of over-provisioning Plane A.

**Three deployment modes — a separate axis from the two planes above** (the planes describe
_where hosted inference compute comes from_; the modes describe _who runs the gateway and
whether Nachweis ever touches customer data at all_):

| Mode                | Gateway runs          | Inference runs                        | Nachweis's legal role                                                                                                                              |
| ------------------- | --------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A — Self-hosted** | In customer's VPC/k8s | Their own Bedrock/Azure OpenAI/Vertex | Not a processor at all — pure software licence, no AVV needed, no new sub-processor for their DSB, no DORA third-party registration, no TISAX gate |
| **B — Managed**     | Nachweis's k8s (DE)   | Customer's cloud                      | Auftragsverarbeiter for metadata + logs only                                                                                                       |
| **C — Hosted**      | Nachweis's k8s (DE)   | Nachweis's GPUs (Plane A/B above)     | Full Auftragsverarbeiter                                                                                                                           |

Mode A is currently missing from the product and is argued to be the strongest door:
because the gateway never touches customer data, procurement collapses from a six-month
vendor review to a software purchase order — the only door open this year for verticals
this project currently can't serve at all (automotive/TISAX, per the procurement critique
above).

**Messaging implication:** current framing is "your cloud is illegal, buy ours" (high
objection load, narrow TAM, asks a CTO to rip out a working stack day one). Proposed
reframe: **"Wir machen beweisbar, was Sie schon haben. Und hosten das, was sich nicht
beweisbar machen lässt."** Sidecar/Mode-A/Mode-B stop being a promoted-but-secondary section
and become the primary offer; the fully-hosted Mode C becomes the escalation path for
workloads a customer's own cloud genuinely can't cover (§203 cases, no-EU-region models,
air-gap requirements) — not the opening ask.

**Competitive honesty**: Mode A/B is a thin gateway, and gateways are commoditized (LiteLLM,
Portkey, Kong AI Gateway, Cloudflare AI Gateway, Azure APIM policies all do proxy/routing/
logging, several for free — don't try to out-feature them). What's actually sellable: German
GmbH / deutscher Vertrag / Gerichtsstand Deutschland, the DSB-Dossier mapped to the
customer's actual setup (AVV, TOMs, DSFA-Baustein, Löschkonzept), the §203/DORA/§87 BetrVG
mappings, and the attestation semantics already built. **The code is the delivery
mechanism, the artifacts are the product** — price per governed volume or per seat, not as
a cheap infra add-on (pricing it low would anchor below the €290/mo hosted tier and
cannibalize it).

**Precision requirement, must ship before launch of any self-/managed-hosted mode**: the
attestation claim differs by mode and must be stated explicitly wherever attestation is
described — Mode A/B can attest what was received, what policy fired, and what was
forwarded where, but **cannot** attest what the customer's own cloud did internally; only
Mode C can attest execution location end to end. Same failure class as the OpenRouter-
fallback risk already flagged above: an overclaim a competent DSB will find, on a product
whose only asset is being trustworthy.

**Build order**: Mode B first (fastest to demo, most of it already exists), then Mode A
(packaging + Helm chart — mostly docs/licensing work, not new engineering), then Mode C only
once Mode A/B customers start asking for workloads their own cloud can't serve — that
request is the actual demand signal for buying the first GPU, rather than guessing.
**Sequencing**: Phase 0 (now–8 weeks) — buy zero GPUs, sell Sidecar + the DSB dossier
against customers' existing Azure OpenAI, validates willingness-to-pay for the compliance
artifact (the entire thesis) with no capex/residency risk; if Sidecar doesn't sell, Mode C
won't either. Phase 1 — one dedicated EU GPU node (Plane A live). Phase 2 — Plane B on spot
capacity, non-sensitive workloads only. Phase 3 — ISO 27001 (ride the datacenter's cert,
build a thin ISMS on top), then TISAX only once automotive is actually converting.

**Open tension with the in-progress homepage rewrite (this session):** the homepage
implementation underway as this was written still centers the hosted Compliance tier
("Zugangsschlüssel sichern") as the primary CTA everywhere, with Sidecar as a promoted
section rather than the lead offer. This addendum argues Sidecar/Mode-A-B should become the
primary homepage offer instead. That's a further, larger pivot than what's currently being
implemented — not folded in automatically, flagged here for an explicit decision before
more homepage copy work is built around the wrong primary offer.
