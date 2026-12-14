# marketing

Here's the performance picture for konforme-ki.de, pulled from the live Meta Ads account and the live harvey outreach cluster (not local test data).

Meta Ads
The pixel konforme-ki.de (1590666016030768) lives in ad account "John" (929229471945003), business R1 — a shared agency account with ~40 other campaigns for unrelated products, so I filtered to only the ones actually pointing at this site.

Old German positioning (Aug 2026, all PAUSED since the Dec 1 repositioning):

Campaign Spend Impr. Clicks CTR Leads CPL
DE https://konforme-ki.de/ €154.32 8,585 212 2.47% 8 €19.29
Kampagne 1 — Kanzlei & Steuerberatung (§203) €37.71 3,016 197 6.53% 0 logged —
Kampagne 2 — Arztpraxis €31.97 2,359 131 5.55% 2 €15.99
Kampagne 4 — CTO & Plattform-Team €27.28 3,623 88 2.43% 0 logged —
DE .../ Developer €29.02 5,045 99 1.96% 1 €29.02
Total €280.30 22,628 727 — 11 ~€25/lead
The § 203 StGB legal/tax-advisor campaign had by far the best CTR (6.53%) but zero attributed leads — worth a second look if you ever revive the German push.

Current live campaign (EN "AI Front Desk" vertical, started 2026-12-12):
"AI Front Desk | Trades + Practices + Law | US CA UK AU | Lead" — €18.75 spent, 670 impressions, 18 clicks (2.69% CTR), 0 leads yet (too early/low volume to attribute). One thing to watch: 16 link clicks but only 1 landing-page-view registered — could just be early-days attribution lag, could be a pixel/redirect issue on the /en/ front-desk pages. I'd keep an eye on it over the next few days before concluding it's broken.

(Excluded "DF-US-checklist/retargeting" and "DF Consulting C1/C2/C3" campaigns — confirmed via ad names/creatives these are a separate DataFortress consulting offer, not konforme-ki.)

Harvey outreach (checked the live k8s cluster, not the stale local DB)
German outreach (business.yaml — lawyers/tax advisors/doctors): not live in production. harvey-discover cronjob is suspended; only a 5-email local pilot (nuernberg-test) ever ran, 0 replies, sample too small to mean anything.
English "AI Front Desk" outreach (business.en.yaml) — this is the one actually running, matches your Meta EN campaign's target verticals:
Vertical Sent Pending
med spa 83 57
dentist 76 57
chiropractor 67 32
plumber 54 24
veterinarian 48 42
physiotherapist 43 39
hvac contractor 37 5
optometrist 26 19
accountant 26 0
real estate agent 18 0
Total sent 478 275
Replies logged: 2, both auto-out-of-office, zero interested/positive. I wouldn't read that as "no one cares" yet — another session just pushed commit f1b059e fixing harvey's reply classifier, which suggests replies may have been silently misclassified/dropped before now. Worth re-checking reply numbers in a few days once the fix has had time to reprocess the inbox.

One housekeeping note: another Claude session is already handling two checklist-lead follow-ups and the classifier fix in parallel — those aren't konforme-ki related (different "consulting" business line), so nothing further needed from me there.
