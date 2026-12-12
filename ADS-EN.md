# ADS-EN.md — Meta campaign for the AI front desk (`/en/`)

Written 2026-12-12. Markets: US, Canada, UK, Australia. Landing page: `https://konforme-ki.de/en/`.
Status (2026-12-12): staged as a **paused draft** in ad account `929229471945003`, nothing live. Campaign `120253298121290374` (Leads, €10/day, campaign-level budget), ad set `120253298121930374` (US/CA/GB/AU, Facebook feed/stories/reels only, optimised on pixel `Lead`), ads A1–A7 staged and validated (images are 1080×1350 "missed call" lock-screen cards). To go live: publish the campaign with `ads_activate_entity` (publishing spends money). Tracking fix and cal.com webhook are live (section 6).

German ads live in `ADS.md` and sell the old positioning. This file is the English front-desk campaign only.
Rule from `ADS.md` still applies: an ad may only claim what `/en/` claims. Sources are in section 2.

---

## 1. Ideal customer

**Owner-run home-service trades, 1 to 10 people, where the owner is also the dispatcher.**
The phone is the main source of jobs, the owner works with both hands, and the caller will not wait.

Why this segment and not another:

| Signal | Why it matters for an AI front desk |
|---|---|
| The owner answers the phone personally | The pain is felt by the person who pays, so there is no buying committee. |
| Work happens under a sink, on a roof, in a loft | They physically cannot answer during the job. |
| Calls are urgent (burst pipe, no heat, storm leak, power out) | The caller dials the next company instead of leaving a message. |
| Demand arrives outside office hours | A receptionist cannot staff 10 pm. The front desk can. |
| Job values are high compared with one phone call | One recovered call can pay for the service. (No figures quoted in ads: we do not have real ones.) |
| They are on Facebook in the evening, age roughly 35 to 60 | The right audience for Meta. |

**Ranked trades for the first test:** plumbers and drain, roofers, heating/cooling, electricians, garage door and locksmith.
Each gets its own ad, because "very specialized" means the viewer sees their own job in the first line.

**Added 2026-12-12 (your call):** medical and dental practices, and law firms. Same pain, different scene: the front desk is busy checking someone in, or the lawyer is in a meeting, and a new patient or a possible new client gets a ringing phone.
- **Practices** have a human front desk already. The pitch is lunch hour, after close and the moments it is busy, not "you have nobody".
- **Law firms**: the pain is intake calls arriving while the lawyer is in court or on another call. This is the front-desk pitch, not the `/en/client-files` AI-on-client-files pitch.
- **Both need their own landing page.** `/en/` says "For plumbers, roofers and other trades". A practice owner who lands there bounces, which costs money and lowers the ad's quality ranking. The pages `/en/practices/` and `/en/law-firms/` exist since 2026-12-12 (same `FrontDesk.astro`, `vertical` prop). They make no HIPAA, confidentiality or other compliance claim, in either direction. See section 6.

**Not yet:**
- Accountants: that is `/en/client-files`, a different pitch and a different campaign.
- Franchises and multi-location operators: need integrations we do not claim to have.
- Anyone with a call-centre team already.

**Seasonality (December):** US, Canada and the UK are in heating and storm season. Australia is in summer: air-con failures, heatwaves, storm season. The UK/AU ad set is worded so both work.

---

## 2. What we can honestly say

Every claim, with where it is true on the landing page.

| Claim in ads | Source on `/en/` |
|---|---|
| Picks up when you cannot (calls forward when you do not answer, or all the time) | Problems section, FAQ "Can I keep my number?" |
| Answers what callers ask (do you cover my area, can someone come this week) | Problem 3 |
| Books during the call | Problem 2, hero lead |
| Works day and night | Hero lead |
| You keep your number | FAQ |
| If it cannot answer, it takes name, callback number and need, and emails it to you | FAQ |
| It tells every caller it is an AI at the start | FAQ |
| A small German company, and you talk to the founder when you book | Who is behind it |
| Hear it pick up on a 30-minute call | "Hear it before you decide" |

**Never in an ad:** a price, a demo number, a testimonial, a compliance badge, a missed-call statistic, a dollar figure for a lost job, a customer name, any mention of HIPAA or other compliance, or any privacy/IP angle (that lives on `/en/client-files`).
**Unverified, on the user's word:** that booking works end to end today. The phone-automation code only takes messages. Confirm before spend.

**What we are against (categories only, no brands):** voicemail does not book anyone; a receptionist does not work at 10 pm; a missed call is a lost job.

---

## 3. Structure to stage

- 1 campaign, objective **Leads, optimised for the pixel event `Lead`** (pixel `1590666016030768`). Tracking is described in section 6.
- **1 ad set** (changed 2026-12-12 from two), US + Canada + UK + Australia, broad Advantage+ audience, age 30 to 65 as a suggestion only, no interest IDs. One ad set because conversion optimisation needs volume and a split would starve both halves. Set B copy (section 5) stays as the localised variant to split out once there is volume.
- 7 ads, one per vertical: five trades (section 4), practices and law firms (section 4b). Each has its own headline and primary text.
- Destination: `https://konforme-ki.de/en/` for the trades ads. Ads 6 and 7 get their own pages (section 6). Button: Learn More. UTM: `utm_source=meta&utm_medium=paid_social&utm_campaign=frontdesk-en&utm_content=<ad name>`. Keep `utm_source=meta`: the funnel API only turns the stored click id into Meta's `fbc` when it says so.
- No cost cap, no bid cap.
- Page: DataFortress.cloud GmbH - Data, Cloud, AI (`479927051871489`). It matches "small German company".

---

## 4. Copy: set A (US + Canada)

### Headlines

1. 9:41 PM. Burst Pipe. Voicemail. 😬
2. Saturday, On A Roof. The Call Rang Out.
3. No Heat. 11 PM. Phone Rang Out. 🥶
4. Power's Out. It's 7 PM. Who Picks Up?
5. 6:05 AM. Stuck Garage Door. No Answer. 🚪

### Ad A1: Plumbing

**The Call He Never Heard 🔧**

It's 9:41 PM. Dave is on his back under a customer's vanity when his phone buzzes on the van seat. Then it buzzes again.

By the time he crawls out, the caller has gone. No message. They rang the next plumber on the list. 😬

Nobody did anything wrong. Dave just can't be under a sink and on the phone at the same time.

Here's the part that surprised him: the fix isn't hiring anyone.
📞 An AI front desk picks up when you can't (or every time, your choice)
💬 It answers "do you cover my area?" and "can someone come this week?"
📅 It books the visit during the call
✉️ If it can't answer, it takes name, callback number and what's wrong, and emails you
🔢 You keep your own number
🤖 It tells every caller it's an AI, up front. No tricks.

Voicemail doesn't book anyone. A receptionist doesn't work at 10 PM.

⚡ You can't be under the sink and on the phone. Your front desk can.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad A2: Roofing

**The Week The Storm Hit 🌩️**

Hail on Tuesday. By Wednesday morning Marcus's phone is ringing between every nail, and his crew is already on a roof. 😵

Every call he can't take goes to whoever can.

Storms don't schedule around crews. The phone just doesn't know you're up a ladder.

Here's the part that surprised him:
📞 An AI front desk picks up while the crew keeps working
💬 It answers the first questions: "do you cover my area?", "can someone look at it this week?"
📅 It books the inspection during the call
✉️ Anything it can't answer comes to you by email: name, number, what's leaking
🔢 Your number stays your number
🤖 It tells callers it's an AI at the start of every call

The busiest week of the year is the worst week to let calls ring out.

⚡ Your crew stays on the roof. Your phone stays answered.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad A3: Heating and cooling

**The Coldest Night Of The Week 🥶**

A family's furnace quits at 11 PM. They search, they call, they get a ringing phone or a voicemail box. They don't wait for a call back. They try the next company. 📱

Sam finds the missed calls at 6 AM, over coffee.

Nobody decided to lose that job. The phone just rings out when the owner is asleep.

Here's the part that surprised him:
📞 An AI front desk picks up at 11 PM, not 8 AM
💬 It answers the usual first questions: area, availability, what you handle
📅 It books the visit while the caller is still on the line
✉️ If it can't answer, you get their name, number and problem by email
🔢 Keep your existing number, forward only after hours if you like
🤖 It says it's an AI at the start of every call

You can't hire a receptionist for 11 PM. You can answer it.

⚡ The night shift doesn't have to be you.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad A4: Electrical

**The Questions That Arrive At 10 PM 💡**

Priya's phone lights up at 10 PM. "Do you cover my area?" Then: "Can someone come this week?"

She's off the clock and finishing dinner. She'll answer in the morning. By then, they've asked somebody else. 😶

It isn't rudeness. It's 10 PM. Even good electricians sleep.

Here's the part that surprised her:
📞 An AI front desk answers those first questions the moment they're asked
📅 It books the visit during the call
✉️ If it can't answer, you get name, callback number and what's needed, by email
🔢 You keep your number. Forwarding is something we set up with you.
🤖 It tells every caller it's an AI at the start

Someone with a dead socket doesn't wait for office hours. They wait for whoever picks up.

⚡ Answer at 10 PM without being awake at 10 PM.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad A5: Garage doors

**The Spring Snapped At 6 AM 🚪**

A garage door spring goes. The car's trapped inside and the owner has to leave for work in 30 minutes. They call a garage door company at 6:05 AM.

Jim's phone is on the charger. His day starts at 7:30. 😴

Nobody was careless. The call just came before the workday did.

Here's the part that surprised him:
📞 An AI front desk picks up at 6 AM and 10 PM, not only 8 to 5
💬 It answers area and availability questions
📅 It books the repair during the call
✉️ If it can't answer, it takes name, number and what happened, and emails you
🔢 Your number stays yours
🤖 It says it's an AI up front, every call

Emergencies don't keep your office hours.

⚡ Be open before you're awake.

👉 Book a call or contact us: https://konforme-ki.de/en/

---

## 4b. Copy: practices and law firms (added 2026-12-12)

Landing pages `/en/practices/` and `/en/law-firms/` exist (built 2026-12-12). Neither ad mentions HIPAA, privilege, confidentiality or any compliance claim, because `/en/` makes none and we have no verified answer. They also avoid anything about a patient's or client's situation: the scene is the phone and the desk, not the person calling.

### Headlines

6. 12:15 PM. The Front Desk Is At Lunch. 📞
7. 6:12 PM. New Client Calls. Voicemail. ⚖️

### Ad A6: Medical and dental practices

**The Call That Came In At 12:15 PM 🦷**

It's lunch hour. The front desk is half a sandwich in, the hygienist has a patient in the chair, and the phone rings. And rings. 😬

A new patient trying to book gets voicemail. They don't leave a message. They ring the next practice on the list.

Nobody dropped the ball. It's one phone and a full day.

Here's the part that surprised the practice manager:
📞 An AI front desk picks up when the desk is busy, at lunch, or after close
💬 It answers the first questions callers ask
📅 It books the appointment during the call
✉️ If it can't answer, it takes name, callback number and what the caller needs, and emails the practice
🔢 The practice keeps its own number
🤖 It tells every caller it's an AI, up front

You don't replace your front desk. You stop the phone ringing out when they can't pick it up.

⚡ Your team stays with the patient in front of them. The phone still gets answered.

👉 Book a call or contact us: https://konforme-ki.de/en/practices/

### Ad A7: Law firms

**The Call While You Were In Court ⚖️**

It's 6:12 PM. The lawyer is still in a meeting, the receptionist left at 5, and the office line rings. A possible new client is calling around.

They don't leave a message. They try the next firm. 😶

Nobody was careless. New enquiries don't wait for a diary gap.

Here's the part that surprised the managing partner:
📞 An AI front desk picks up when the office is closed or everyone is busy
💬 It answers the first questions callers ask
📅 It books the consultation during the call
✉️ If it can't answer, it takes name, callback number and what the caller needs, and emails the firm
🔢 The firm keeps its own number
🤖 It tells every caller it's an AI, up front

A receptionist doesn't work at 6 PM. Voicemail doesn't book anyone.

⚡ The next enquiry reaches your firm instead of the one down the road.

👉 Book a call or contact us: https://konforme-ki.de/en/law-firms/

---

## 5. Copy: set B (UK + Australia)

Optional localised variants for a later split. Same five trades. Changes: `on the tools`, `tradesperson`, no `$`, heating or cooling for the climate in both. Booking and contact lines are identical.

### Headlines

1. 9:41 PM. Burst Pipe. Voicemail. 😬
2. Saturday, On The Roof. Call Rang Out.
3. Boiler Or Air Con Dies. 11 PM. No Answer.
4. Power's Out. It's 7 PM. Who Picks Up?
5. 6:05 AM. Stuck Garage Door. No Answer. 🚪

### Ad B1: Plumbing

**The Call He Never Heard 🔧**

It's 9:41 PM. Dave is on his back under a customer's vanity when his phone buzzes on the van seat. Then it buzzes again.

By the time he gets out, the caller has gone. No message. They rang the next plumber they found. 😬

Nobody did anything wrong. Dave just can't be on the tools and on the phone at the same time.

Here's the part that surprised him: the fix isn't hiring anyone.
📞 An AI front desk picks up when you can't (or every time, your choice)
💬 It answers "do you cover my area?" and "can someone come this week?"
📅 It books the visit during the call
✉️ If it can't answer, it takes name, callback number and what's wrong, and emails you
🔢 You keep your own number
🤖 It tells every caller it's an AI, up front. No tricks.

Voicemail doesn't book anyone. A receptionist doesn't work at 10 PM.

⚡ You can't be under the sink and on the phone. Your front desk can.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad B2: Roofing

**The Week The Storm Hit 🌩️**

A storm goes through on Tuesday. By Wednesday morning Marcus's phone is ringing between every tile, and his lads are already up on a roof. 😵

Every call he can't take goes to whoever can.

Storms don't schedule around crews. The phone just doesn't know you're up a ladder.

Here's the part that surprised him:
📞 An AI front desk picks up while the team keeps working
💬 It answers the first questions: "do you cover my area?", "can someone look at it this week?"
📅 It books the inspection during the call
✉️ Anything it can't answer comes to you by email: name, number, what's leaking
🔢 Your number stays your number
🤖 It tells callers it's an AI at the start of every call

The busiest week of the year is the worst week to let calls ring out.

⚡ Your crew stays on the roof. Your phone stays answered.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad B3: Heating or cooling

**The Worst Night Of The Year 🌡️**

A family's heating dies on the coldest night. Or the air con on the hottest. They call. They get a ringing phone or a voicemail box. They don't wait for a call back. They try the next company. 📱

Sam finds the missed calls at 6 AM, over a brew.

Nobody decided to lose that job. The phone just rings out when the owner is asleep.

Here's the part that surprised him:
📞 An AI front desk picks up at 11 PM, not 8 AM
💬 It answers the usual first questions: area, availability, what you handle
📅 It books the visit while the caller is still on the line
✉️ If it can't answer, you get their name, number and problem by email
🔢 Keep your existing number, forward only after hours if you like
🤖 It says it's an AI at the start of every call

You can't hire a receptionist for 11 PM. You can answer it.

⚡ The night shift doesn't have to be you.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad B4: Electrical

**The Questions That Arrive At 10 PM 💡**

Priya's phone lights up at 10 PM. "Do you cover my area?" Then: "Can someone come this week?"

She's off for the day and finishing dinner. She'll answer in the morning. By then, they've asked somebody else. 😶

It isn't rudeness. It's 10 PM. Even good sparkies sleep.

Here's the part that surprised her:
📞 An AI front desk answers those first questions the moment they're asked
📅 It books the visit during the call
✉️ If it can't answer, you get name, callback number and what's needed, by email
🔢 You keep your number. Forwarding is something we set up with you.
🤖 It tells every caller it's an AI at the start

Someone with a dead socket doesn't wait for office hours. They wait for whoever picks up.

⚡ Answer at 10 PM without being awake at 10 PM.

👉 Book a call or contact us: https://konforme-ki.de/en/

### Ad B5: Garage doors

**The Spring Snapped At 6 AM 🚪**

A garage door spring goes. The car's trapped inside and the owner has to leave for work in 30 minutes. They call a garage door company at 6:05 AM.

Jim's phone is on the charger. His day starts at 7:30. 😴

Nobody was careless. The call just came before the workday did.

Here's the part that surprised him:
📞 An AI front desk picks up at 6 AM and 10 PM, not only 9 to 5
💬 It answers area and availability questions
📅 It books the repair during the call
✉️ If it can't answer, it takes name, number and what happened, and emails you
🔢 Your number stays yours
🤖 It says it's an AI up front, every call

Emergencies don't keep your office hours.

⚡ Be open before you're awake.

👉 Book a call or contact us: https://konforme-ki.de/en/

---

## 6. Setup notes and risks

**Tracking, fixed 2026-12-12: one conversion event, `Lead`, from two places.**

State before: pixel `1590666016030768` had 10 PageViews and 1 `Contact` in 28 days. The contact form reported `Contact`, which the kit also fires on every `data-contact-cta` link click, so clicks and submissions shared one event. A booked call on cal.com reported nothing at all. (The `test_event_code` secret is empty in production, so server events do count.)

| Conversion | Event | Path | What Meta can match on |
|---|---|---|---|
| Contact form sent (`/en/contact`, `/kontakt`) | `Lead` | Browser pixel (only after cookie accept) **and** the funnel API's server event, deduplicated by a shared event id | Hashed email, IP, user agent, and (new) `fbc` rebuilt from the stored ad click id |
| Call booked on cal.com | `Lead`, `content_name=cal_booking` | cal.com webhook `BOOKING_CREATED` → `POST /v1/calcom/konforme-ki` → Meta | Hashed email only |
| Click on a Book/Contact button | `CtaClick` (custom), `Contact` for `data-contact-cta` links | Browser pixel, after cookie accept | Browser identity |
| Page views | `PageView` | Browser pixel, after cookie accept | Browser identity |

Code changes, all passing tests (462 funnel tests, ruff, `astro check`), **committed and deployed 2026-12-12**:
- funnel API: new `routes_calcom.py` (verifies cal.com's HMAC signature, reports the booking), `fbc` rebuilt from `ad_click_id` in `attribution.py`, `sites.yaml` (`kontakt` → `Lead`, new `calcom:` block), docs.
- site: `Kontakt.astro` browser event `Contact` → `Lead`, `AGENTS.md`.

**Done 2026-12-12:** `KONFORME_CALCOM_WEBHOOK_SECRET` is in the cluster's `funnel-secrets`; the route answers 401 to an unsigned request and 200 `{"status":"ignored"}` to a signed ping; the cal.com webhook (trigger `Booking created`, ping test 200) is created in the account. **Still to do:** one real test booking and one real test form, then check Test Events / Events Manager.

**Honest limits:**
- **A booking matches on email only.** Cal.com's servers make the call, so there is no click id or browser identity to send. People who book with a work address that is not their Facebook email will not be matched, so Meta will see fewer bookings than happen. Form conversions are better matched.
- **Consent is unchanged.** The browser pixel still waits for the cookie banner (Consent Mode v2 is load-bearing on this site). Server events do not wait. I did not make the banner region-aware: that is a legal call about your own visitors in the UK, and the site sells compliance. Say so if you want it.
- **Learning needs volume.** Meta wants about 50 conversions per ad set per week to leave the learning phase. At €10 a day this campaign will not get there, and the data will be noisy. One ad set helps. A higher budget helps more.
- **No optimisation history exists.** The first days run on Meta's guess. Expect weak delivery until `Lead` events accumulate.

**Landing pages.** `/en/` is clean (no restricted content) and the right page for the five trades. The cookie banner is the EU style and shows to US, UK and AU visitors too.
- `/en/practices/` and `/en/law-firms/` are built from `FrontDesk.astro` with a `vertical` prop: the vertical's own scenes, shared FAQ. They say nothing about HIPAA, privilege or confidentiality. A practice or law-firm owner may still ask; the answer is a call with you, not a claim on the page.

**Advertiser verification:** the US and Australia usually need a verified advertiser and payer on the ad set (error 3858634). If staging fails with that, retry with the candidate IDs from the error.

**AI disclosure:** `self_ai_disclosure` is left unset. It only applies to media made with a generative AI tool. If the image cards use one, that declaration is your call.

**Safest cut if Meta flags an ad:** drop the 🤖 and 🔢 bullets first (they read as product spec), then the garage-door ad, which has the most invented scene detail.

**Before spending:** confirm booking works end to end. The landing page says it books, but the phone-automation code at `~/code/phone-automation` only takes messages today.

**Read-back note:** build ads from inline creatives, not page posts, so the copy can be read back through the MCP later.
