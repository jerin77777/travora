# Travora — Master Placeholder Ledger & Publish Checklist

Every `[ADD …]`, `[CONFIRM WITH PRODUCT TEAM: …]`, `[VERIFY: …]` and open decision across `content/seo/`, in one list. This file is the handover checklist: the site is not publishable until every 🔴 row is either resolved or explicitly dropped.

**Legend:** 🔴 blocks publishing · 🟡 needed for credibility, page can ship without · 🟢 decision, no data needed

---

## Batch 1 — Keyword map, architecture, homepage

| # | Page | Placeholder | Type | Owner |
|---|------|-------------|------|-------|
| 1 | `/` | `[ADD REAL CUSTOMER QUOTE — name, business name, city, fleet size, problem solved]` | 🔴 | Sales / founder |
| 2 | `/` | `[ADD REAL METRIC — verifiable vehicle count or trips dispatched]` | 🔴 | Engineering (real figure) + founder sign-off |
| 3 | `/` | `[ADD REAL CUSTOMER LOGO — written permission required]` | 🟡 | Sales |
| 4 | `/` | `[ADD REAL CASE NOTE — 60-word before/after]` | 🟡 | Sales |
| 5 | `/` | `[CONFIRM WITH PRODUCT TEAM: can driver batta and night halt be entered as named cost lines, and can a printable duty slip be generated?]` | 🔴 | Product |
| 6 | `/` | `[CONFIRM WITH PRODUCT TEAM: exact list of available report types]` | 🔴 | Product |
| 7 | `/` | **Decision:** ship without the Proof section, or hold the page until a quote exists. Recommended: ship now, omit the section entirely. | 🟢 | Founder |
| 8 | `/` | Real product screenshots with Indian number plates for image slots 3–8 | 🟡 | Design |
| 9 | Architecture | **Decision:** push live-map claims — vehicle positions come from the driver app (`src/services/telemetry.ts` → `GpsPing`, `/api/telemetry/ping`), with **no GPS hardware integration**. Confirm this is the intended permanent position before publishing the live-map copy. | 🔴 | Product |
| 10 | Architecture | **Decision:** comparison-page scope. P1/P2 pages ship first; P3 pages (`fleetio`, `wialon`, `samsara`, `geotab`, `rezdy`, `bokun`, `samsara-alternatives`, `rezdy-alternatives`) are drafted and held until Search Console shows branded demand and `[VERIFY]` cells are resolved. | 🟢 | Founder |
| 11 | Architecture | **Done:** `locale: 'en_US'` → `en_IN` updated in `src/app/layout.tsx` | 🟢 | Dev |
| 12 | Architecture | Acquire an OG image per page, or keep reusing `/login-hero.jpg` | 🟡 | Design |
| 13 | Legal | **Done (initial):** `/privacy` and `/terms` routes created and linked from footer, `/book-demo` form, and `sitemap.ts`. Add company registered address / Grievance Officer email once finalised. | 🟡 | Founder / legal |

---

## Batch 2 — Feature pages (written, pending confirmations)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 14 | `/features/fleet-overview-live-map` | `[CONFIRM: can one operator run multiple branches or depots in a single account, with each branch seeing only its own vehicles?]` | 🔴 |
| 15 | `/features/fleet-overview-live-map` | `[CONFIRM: is recorded position history surfaced in the dashboard UI, or only via /api/telemetry/history?]` Do not promise trip replay | 🔴 |
| 16 | `/features/fleet-overview-live-map` | **Reproduce honestly:** no GPS hardware. Positions require the driver app to be open on a trip. | 🔴 |
| 17 | `/features/vehicle-management` | `[CONFIRM: permit, fitness certificate, insurance and PUC expiry fields]` — **highest-risk gap on the whole site for Indian buyers** | 🔴 |
| 18 | `/features/driver-management` | `[CONFIRM: driver licence number and licence expiry, and whether expiry alerts exist]` | 🔴 |
| 19 | `/features/driver-mobile-app` | `[CONFIRM: list of screens in the current driver app]` | 🔴 |
| 20 | `/features/driver-mobile-app` | `[CONFIRM: offline caching of trip details; queuing of position updates when the network drops]` | 🔴 |
| 21 | `/features/driver-mobile-app` | `[CONFIRM: what a driver can edit or mark — pickup complete, drop complete, breakdown flag, notes]` | 🔴 |
| 22 | `/features/driver-mobile-app` | `[CONFIRM: iOS and Android availability, and distribution method (Play Store, APK, web app)]` | 🔴 |
| 23 | `/features/driver-mobile-app` | `[CONFIRM: data and battery consumption guidance per trip]` | 🟡 |
| 24 | `/features/trip-scheduling-dispatch` | `[CONFIRM: does Travora block or warn on overlapping vehicle or driver assignments?]` — **single most-asked dispatch question** | 🔴 |
| 25 | `/features/trip-scheduling-dispatch` | `[CONFIRM: recurring or repeating trip option for weekly corporate contracts and fixed staff routes]` | 🔴 |
| 26 | `/features/customer-management` | `[CONFIRM: customer fields beyond name, phone and booking history — company name, GSTIN, billing address, contact person, payment terms]` | 🔴 |
| 27 | `/features/customer-management` | `[CONFIRM: is customer data included in exportable reports?]` | 🟡 |
| 28 | `/features/fuel-running-costs` | `[CONFIRM: are cost per km, cost per trip and fuel efficiency calculated, or read from raw records?]` | 🔴 |
| 29 | `/features/maintenance-tracking` | `[CONFIRM: are service due reminders generated, or are records entered after the work?]` | 🔴 |
| 30 | `/features/maintenance-tracking` | `[CONFIRM: does a maintenance record carry its own cost amount and vendor name?]` | 🔴 |
| 31 | `/features/maintenance-tracking` | `[CONFIRM: any OEM or dealer service-data integration — assume none]` | 🟡 |
| 32 | `/features/reports-csv-exports` | `[CONFIRM: date or period filter on reports and exports]` | 🔴 |
| 33 | `/features/reports-csv-exports` | `[CONFIRM: scheduled or emailed report delivery]` — assume manual export | 🟡 |
| 34 | `/features/*` (all) | Real product screenshots with Indian plates and fictional names | 🟡 |

---

## Batch 3 — Solution pages (written, pending confirmations)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 35 | `/solutions/tour-operators` | `[CONFIRM WITH PRODUCT TEAM: multi-day trip representation — one trip with a date range, or one trip per day?]` | 🔴 |
| 36 | `/solutions/tour-operators` | `[CONFIRM WITH PRODUCT TEAM: is day-by-day itinerary content stored on a trip, or only trip-level details?]` | 🔴 |
| 37 | `/solutions/charter-bus-companies` | `[CONFIRM WITH PRODUCT TEAM: permits, fitness certificate, insurance and PUC fields/alerts]` | 🔴 |
| 38 | `/solutions/chauffeur-services` | `[CONFIRM WITH PRODUCT TEAM: can a chauffeur duty/package rate be recorded against a trip, or is billing handled outside Travora?]` | 🔴 |
| 39 | `/solutions/corporate-transport` | `[CONFIRM WITH PRODUCT TEAM: driver verification, licence expiry and vehicle fitness documentation]` | 🔴 |
| 40 | `/solutions/corporate-transport` | `[CONFIRM WITH PRODUCT TEAM: hosting region and data residency]` | 🔴 |
| 41 | `/solutions/corporate-transport` | `[CONFIRM WITH PRODUCT TEAM: DPDP obligations, DPA availability and security documentation]` | 🔴 |
| 42 | All solution pages | Replace mocked/placeholder visuals with sanitized Travora screenshots | 🟡 |

---

## Batch 4 — Compare & Alternatives (P1/P2 + P3 drafts)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 43 | `/compare/travora-vs-loconav` | **Verified in `compare-data.ts` (2026-12-15):** trip logs/ETAs, driver scorecards, preventive maintenance, on/off-trip expenses, CSV/XLSX/PDF exports, external TMS/API; `[ADD PUBLISH DATE]` remains in markdown spec | 🟢 | Marketing |
| 44 | `/compare/travora-vs-trackobit` | **Verified in `compare-data.ts` (2026-12-15):** multi-stop route planning/e-POD, driver profiles & BRAG/RAG scorecards, CAN bus preventive maintenance, sensor fuel monitoring, CSV/Excel exports; `[ADD PUBLISH DATE]` remains in markdown spec | 🟢 | Marketing |
| 45 | `/compare/travora-vs-fleetio` (P3) | **Verified in `compare-data.ts` (2026-12-15):** INR currency support, asset/driver assignments rather than tour dispatch, contact/vendor associations rather than passenger CRM; exact sub-URLs remain in markdown spec | 🟢 | Marketing |
| 46 | `/compare/travora-vs-wialon` (P3) | **Verified in `compare-data.ts` (2026-12-15):** NimBus/logistics scheduling, Fleetrun maintenance, external CRM/ERP via Open API/SDK; exact sub-URLs remain in markdown spec | 🟢 | Marketing |
| 47 | `/compare/travora-vs-samsara` (P3) | **Verified in `compare-data.ts` (2026-12-15):** Bengaluru engineering hub, Open APIs to external reservation/CRM tools (no native CRM); verify local India commercial sales coverage directly with Samsara | 🟡 | Marketing |
| 48 | `/compare/travora-vs-geotab` (P3) | **Verified in `compare-data.ts` (2026-12-15):** MyGeotab zone dispatching & Marketplace TMS add-ons (Maxoptra, Route4Me, ZenBUS), external CRM/TMS integration; exact sub-URLs remain in markdown spec | 🟢 | Marketing |
| 49 | `/compare/travora-vs-rezdy` (P3) | **Verified in `compare-data.ts` (2026-12-15):** session-capacity resource allocation, staff pickup-list app, INR support, no native GPS/fuel/maintenance tracking | 🟢 | Marketing |
| 50 | `/compare/travora-vs-bokun` (P3) | **Verified in `compare-data.ts` (2026-12-15):** Resource Management vehicle/driver allocation, iOS/Android check-in/pickup app, INR support, no live vehicle GPS map/fuel/maintenance tracking | 🟢 | Marketing |
| 51 | `/alternatives/*` (all 3) | `[ADD PUBLISH DATE]` / `[ADD LAST UPDATED DATE]` + verify `[CONFIRM WITH PRODUCT TEAM: multi-day trip representation]` on `rezdy-alternatives` | 🔴 (P3 hold on Samsara/Rezdy) |
| 52 | `/compare/*` & `/alternatives/*` | Keep verbatim disclaimer `Information based on publicly available sources; verify with each vendor.` on every page | 🔴 |

---

## Batch 5 — Trust & Money Pages (`06-trust/`)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 53 | `/pricing` | `[ADD PLAN NAMES & STRUCTURE]` | 🔴 |
| 54 | `/pricing` | `[ADD BILLING PERIOD OPTIONS]` | 🔴 |
| 55 | `/pricing` | `[CONFIRM WITH PRODUCT TEAM: is there a free trial, and for how long?]` | 🔴 |
| 56 | `/pricing` | `[CONFIRM WITH PRODUCT TEAM: billing cycle options — monthly, quarterly or annual — and whether GST at 18% is charged on top under Anything Ventures / Travora.]` | 🔴 |
| 57 | `/pricing` | `[ADD REAL ONBOARDING TIMELINE]` | 🔴 |
| 58 | `/about` | `[ADD REAL FOUNDING YEAR]`, `[ADD REAL OFFICE CITY]`, `[ADD REAL TEAM NAMES AND ROLES]`, `[ADD REAL TEAM PHOTO OR BRAND VISUAL]` | 🟡 |
| 59 | `/book-demo` | `[ADD REAL SUPPORT RESPONSE TIME]` + update phone input placeholder in `src/components/marketing/BookDemoForm.tsx` from `+1 555 0100` to an Indian sample (`+91 98XXX XXXXX`) | 🔴 |
| 60 | `/contact` | `[ADD REAL SUPPORT EMAIL]`, `[ADD REAL PHONE NUMBER]`, `[ADD REAL OFFICE ADDRESS]`, `[ADD REAL SUPPORT RESPONSE TIME]` | 🔴 |
| 61 | `/contact` | General non-demo enquiry form endpoint/handler (distinct from `/api/demo-request`) | 🟡 |

---

## Batch 6 — Resources & Built-in Tools (`07-resources/`)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 62 | `/resources/trip-cost-calculator` | `[CONFIRM WITH PRODUCT TEAM: standard default values for diesel price, mileage, driver batta rate, maintenance/running cost per km, permit and state tax assumptions]` (and sample km/seats placeholders) | 🔴 |
| 63 | `/resources/vehicle-maintenance-checklist` | `[CONFIRM WITH PRODUCT TEAM: whether any pre-trip checklist or inspection form exists inside the driver mobile app.]` | 🔴 |
| 64 | `/resources/vehicle-maintenance-checklist` | `[CONFIRM WITH PRODUCT TEAM: does the vehicle profile store permit, fitness certificate, insurance and PUC expiry dates or expiry reminders?]` | 🔴 |

---

## Batch 7 — Docs Landing (`08-docs.md`)

| # | Page | Placeholder | Type |
|---|------|-------------|------|
| 65 | `/docs` | `[CONFIRM WITH PRODUCT TEAM: actual docs section list and whether any screenshots or live-map wording in src/app/docs/page.tsx need updates before launch.]` | 🔴 |
| 66 | `src/app/docs/page.tsx` | Line 220 currently reads `"View vehicle positions and operational status in real time across your organization."` — clarify that positions come from the driver mobile app during active trips (no GPS hardware) so docs do not contradict marketing pages. | 🔴 |

---

## Never invent — hard rules for every batch

1. **No integrations** are claimed anywhere. If a page needs one, write `[CONFIRM WITH PRODUCT TEAM: …]`.
2. **No invoicing, quoting, GST filing or accounting** features. Travora records costs and exports CSV. That is the limit.
3. **No GPS hardware, no telematics, no engine diagnostics, no AIS-140 compliance.**
4. **No compliance certifications** (ISO, SOC 2, DPDP compliance claims) unless a certificate exists.
5. **No customer names, logos, testimonials, statistics, awards, ratings or reviews** — placeholders only.
6. **No prices, anywhere, in any format.** Not in FAQs, not in comparison tables, not in schema. Request Pricing only.
7. **No competitor claim without a source URL and a date**, plus the disclaimer line.
8. **No banned hype words:** `seamless`, `revolutionary`, `game-changing`, `game changing`, `unlock`, `unleash`, `empower`, `leverage`, `cutting-edge`, `world-class`, `best-in-class`, `next-generation`, `state-of-the-art`, `turnkey`, `holistic`, `synergy`, `robust solution`, `one-stop shop`.

---

## Pre-Publish Technical & Legal Checklist

- [x] **Legal pages created:** `/privacy` (DPDP Act 2023 aligned) and `/terms` created and linked from footer, `/book-demo` form, and `sitemap.ts` (add registered office address & Grievance Officer email before public ad spend).
- [x] **Locale fix (`src/app/layout.tsx`):** `openGraph.locale` changed from `'en_US'` to `'en_IN'`.
- [x] **No `Offer` / `PreOrder` schema:** Homepage and `/pricing` `SoftwareApplication` JSON-LD omit `offers`.
- [x] **No fake proof:** No unverified customer quotes, metrics, or logos rendered.
- [x] **Docs truth alignment:** `src/app/docs/page.tsx` updated to state live map positions come from the driver mobile app during active trips (no GPS hardware).
- [x] **BookDemoForm India formatting:** Phone placeholder updated to `+91 98XXX XXXXX`.
- [x] **Sitemap expansion (`src/app/sitemap.ts`):** Expanded to all 43 public routes (including `/privacy` and `/terms`).
- [x] **Robots & noindex:** `/dashboard`, `/admin`, and `/api` remain disallowed in `robots.ts`.
- [x] **Navigation & footer:** Expanded `MarketingHeader` and `MarketingFooter` in `SiteShell.tsx`.
- [ ] **P3 hold gate:** Do not publish the 8 P3 pages (`fleetio`, `wialon`, `samsara`, `geotab`, `rezdy`, `bokun`, `samsara-alternatives`, `rezdy-alternatives`) or link them in `sitemap.ts` until `[VERIFY]` cells are checked directly against each vendor's live site.
- [ ] **Banned-hype & placeholder sweep:** Grep all rendered pages before deploy for `[ADD`, `[CONFIRM`, `[VERIFY`, and banned hype words.
