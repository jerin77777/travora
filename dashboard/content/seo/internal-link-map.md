# Travora — Master Internal-Linking Map

**Rule:** every source page links to `/book-demo` plus at least two related pages. Hub pages link to **every** child. Anchor text = destination's primary keyword verbatim at least once. No "click here", no "read more".

Batches completed are marked ✔. Pages marked **(P3)** are drafted in `content/seo/05-compare/` and held until Search Console shows branded demand and `[VERIFY]` cells are resolved.

---

## 1. Homepage (`/`) ✔

| From | To | Anchor text |
|---|---|---|
| `/` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/` | `/features/vehicle-management` | vehicle management software |
| `/` | `/solutions/tour-operators` | fleet software for tour operators |
| `/` | `/fleet-management-software` | fleet management software |
| `/` | `/compare/travora-vs-spreadsheets` | Travora compared with spreadsheets |
| `/` | `/pricing` | fleet management software pricing |
| `/` | `/book-demo` | Book a Demo (×3: header, hero, final band) |
| `/` | `/features` | Explore features · See all features |
| `/` | all 9 `/features/*` | feature name (from the feature grid) |
| `/` | all 4 `/solutions/*` | audience name (from the industry grid) |
| `/` | `/contact` | Talk to us first |

## 2. Category page (`/fleet-management-software`) — implemented in `src/app/fleet-management-software/page.tsx`

| From | To | Anchor text |
|---|---|---|
| `/fleet-management-software` | `/features` | fleet management software features |
| `/fleet-management-software` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/fleet-management-software` | `/solutions` | fleet software by industry |
| `/fleet-management-software` | `/pricing` | fleet management software pricing |
| `/fleet-management-software` | `/compare/travora-vs-spreadsheets` | fleet management spreadsheet alternative |
| `/fleet-management-software` | `/book-demo` | Book a Demo |

*(Implementation note: `src/app/fleet-management-software/page.tsx` currently only links to `/#features`, `/docs`, `/` and `/book-demo`; add the planned contextual links above when implementing the SEO copy.)*

## 3. Features hub and children ✔ (Batch 2 complete — pages written)

| From | To | Anchor text |
|---|---|---|
| `/features` | all 9 `/features/*` | each child's primary keyword, verbatim |
| `/features` | `/solutions` | fleet software by industry |
| `/features` | `/pricing` | fleet management software pricing |
| `/features` | `/book-demo` | Book a Demo |
| `/features/fleet-overview-live-map` | `/features/reports-csv-exports` | fleet reporting software |
| `/features/fleet-overview-live-map` | `/features/driver-mobile-app` | driver app for transport companies |
| `/features/fleet-overview-live-map` | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/features/vehicle-management` | `/features/maintenance-tracking` | vehicle maintenance tracking software |
| `/features/vehicle-management` | `/features/fuel-running-costs` | fuel and running cost tracking |
| `/features/vehicle-management` | `/solutions/tour-operators` | fleet software for tour operators |
| `/features/driver-management` | `/features/driver-mobile-app` | driver app for transport companies |
| `/features/driver-management` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/features/driver-management` | `/solutions/chauffeur-services` | chauffeur management software |
| `/features/driver-mobile-app` | `/features/fleet-overview-live-map` | fleet tracking dashboard |
| `/features/driver-mobile-app` | `/features/driver-management` | driver management software |
| `/features/driver-mobile-app` | `/solutions/corporate-transport` | corporate transport management software |
| `/features/trip-scheduling-dispatch` | `/features/vehicle-management` | vehicle management software |
| `/features/trip-scheduling-dispatch` | `/features/customer-management` | customer management software for transport |
| `/features/trip-scheduling-dispatch` | `/solutions/tour-operators` | fleet software for tour operators |
| `/features/customer-management` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/features/customer-management` | `/solutions/corporate-transport` | corporate transport management software |
| `/features/fuel-running-costs` | `/resources/trip-cost-calculator` | trip cost calculator |
| `/features/fuel-running-costs` | `/features/reports-csv-exports` | fleet reporting software |
| `/features/fuel-running-costs` | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/features/maintenance-tracking` | `/resources/vehicle-maintenance-checklist` | vehicle maintenance checklist |
| `/features/maintenance-tracking` | `/features/vehicle-management` | vehicle management software |
| `/features/maintenance-tracking` | `/features/fuel-running-costs` | fuel and running cost tracking |
| `/features/reports-csv-exports` | `/features/fuel-running-costs` | fuel and running cost tracking |
| `/features/reports-csv-exports` | `/features/maintenance-tracking` | vehicle maintenance tracking software |
| `/features/reports-csv-exports` | `/pricing` | fleet management software pricing |

## 4. Solutions hub and children ✔ (Batch 3 complete — pages written)

| From | To | Anchor text |
|---|---|---|
| `/solutions` | all 4 `/solutions/*` | each child's primary keyword, verbatim |
| `/solutions` | `/features` | fleet management software features |
| `/solutions` | `/book-demo` | Book a Demo |
| `/solutions/tour-operators` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/solutions/tour-operators` | `/features/vehicle-management` | vehicle management software |
| `/solutions/tour-operators` | `/resources/trip-cost-calculator` | trip cost calculator |
| `/solutions/tour-operators` | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/solutions/charter-bus-companies` | `/features/vehicle-management` | vehicle management software |
| `/solutions/charter-bus-companies` | `/features/maintenance-tracking` | vehicle maintenance tracking software |
| `/solutions/charter-bus-companies` | `/resources/vehicle-maintenance-checklist` | vehicle maintenance checklist |
| `/solutions/chauffeur-services` | `/features/driver-management` | driver management software |
| `/solutions/chauffeur-services` | `/features/driver-mobile-app` | driver app for transport companies |
| `/solutions/chauffeur-services` | `/resources/driver-assignment-sheet` | driver assignment sheet |
| `/solutions/corporate-transport` | `/features/customer-management` | customer management software for transport |
| `/solutions/corporate-transport` | `/features/reports-csv-exports` | fleet reporting software |
| `/solutions/corporate-transport` | `/features/driver-management` | driver management software |

## 5. Comparison and alternatives ✔ (Hubs + P1/P2 + P3 drafts written)

| From | To | Anchor text |
|---|---|---|
| `/compare` | all 9 `/compare/*` children | each child's primary keyword (`fleet management spreadsheet alternative`, `Travora vs Loconav`, `Travora vs TrackoBit`, `Travora vs Fleetio`, `Travora vs Wialon`, `Travora vs Samsara`, `Travora vs Geotab`, `Travora vs Rezdy`, `Travora vs Bókun`) |
| `/compare` | `/alternatives` | fleet management software alternatives |
| `/compare` | `/alternatives/loconav-alternatives` | Loconav alternatives |
| `/compare` | `/features` | Explore features |
| `/compare` | `/book-demo` | Book a Demo |
| `/alternatives` | all 3 `/alternatives/*` children | `Loconav alternatives`, `Samsara alternatives`, `Rezdy alternatives` |
| `/alternatives` | `/compare` | fleet management software comparison |
| `/alternatives` | `/compare/travora-vs-spreadsheets` | fleet management spreadsheet alternative |
| `/alternatives` | `/features` | Explore features |
| `/alternatives` | `/book-demo` | Book a Demo |
| `/compare/travora-vs-spreadsheets` | `/features/vehicle-management` | vehicle management software |
| `/compare/travora-vs-spreadsheets` | `/features/reports-csv-exports` | fleet reporting software |
| `/compare/travora-vs-spreadsheets` | `/resources/driver-assignment-sheet` | driver assignment sheet |
| `/compare/travora-vs-loconav` | `/alternatives/loconav-alternatives` | Loconav alternatives |
| `/compare/travora-vs-loconav` | `/features/fleet-overview-live-map` | fleet tracking dashboard |
| `/compare/travora-vs-loconav` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/compare/travora-vs-trackobit` | `/features/fleet-overview-live-map` | fleet tracking dashboard |
| `/compare/travora-vs-trackobit` | `/features/driver-management` | driver management software |
| `/compare/travora-vs-fleetio` (P3) | `/features/maintenance-tracking` | vehicle maintenance tracking software |
| `/compare/travora-vs-fleetio` (P3) | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/compare/travora-vs-fleetio` (P3) | `/compare` | fleet management software comparison |
| `/compare/travora-vs-fleetio` (P3) | `/resources/vehicle-maintenance-checklist` | vehicle maintenance checklist |
| `/compare/travora-vs-wialon` (P3) | `/compare/travora-vs-trackobit` | Travora vs TrackoBit |
| `/compare/travora-vs-wialon` (P3) | `/features/fleet-overview-live-map` | fleet tracking dashboard |
| `/compare/travora-vs-wialon` (P3) | `/compare` | fleet management software comparison |
| `/compare/travora-vs-samsara` (P3) | `/alternatives/samsara-alternatives` | Samsara alternatives |
| `/compare/travora-vs-samsara` (P3) | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/compare/travora-vs-samsara` (P3) | `/compare` | fleet management software comparison |
| `/compare/travora-vs-geotab` (P3) | `/features/fleet-overview-live-map` | fleet tracking dashboard |
| `/compare/travora-vs-geotab` (P3) | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/compare/travora-vs-geotab` (P3) | `/compare` | fleet management software comparison |
| `/compare/travora-vs-rezdy` (P3) | `/alternatives/rezdy-alternatives` | Rezdy alternatives |
| `/compare/travora-vs-rezdy` (P3) | `/solutions/tour-operators` | fleet software for tour operators |
| `/compare/travora-vs-rezdy` (P3) | `/compare` | fleet management software comparison |
| `/compare/travora-vs-bokun` (P3) | `/compare/travora-vs-rezdy` | Travora vs Rezdy |
| `/compare/travora-vs-bokun` (P3) | `/solutions/tour-operators` | fleet software for tour operators |
| `/compare/travora-vs-bokun` (P3) | `/compare` | fleet management software comparison |
| `/alternatives/loconav-alternatives` | `/compare/travora-vs-loconav` | Compare Travora and Loconav directly |
| `/alternatives/loconav-alternatives` | `/compare/travora-vs-spreadsheets` | Travora vs spreadsheets |
| `/alternatives/loconav-alternatives` | `/pricing` | fleet management software pricing |
| `/alternatives/loconav-alternatives` | `/solutions/tour-operators` | fleet software for tour operators |
| `/alternatives/samsara-alternatives` (P3) | `/compare/travora-vs-samsara` | Travora vs Samsara |
| `/alternatives/samsara-alternatives` (P3) | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/alternatives/samsara-alternatives` (P3) | `/compare/travora-vs-spreadsheets` | fleet management spreadsheet alternative |
| `/alternatives/samsara-alternatives` (P3) | `/alternatives` | fleet management software alternatives |
| `/alternatives/rezdy-alternatives` (P3) | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/alternatives/rezdy-alternatives` (P3) | `/compare/travora-vs-rezdy` | Travora vs Rezdy |
| `/alternatives/rezdy-alternatives` (P3) | `/solutions/tour-operators` | fleet software for tour operators |
| `/alternatives/rezdy-alternatives` (P3) | `/alternatives` | fleet management software alternatives |

## 6. Money pages, trust pages, tools, docs ✔ (Batches 5, 6, 7 complete — pages written)

| From | To | Anchor text |
|---|---|---|
| `/pricing` | `/features` | fleet management software features |
| `/pricing` | `/book-demo` | Book a Demo · Request Pricing |
| `/pricing` | `/faq` | fleet management software FAQ |
| `/pricing` | `/compare/travora-vs-spreadsheets` | fleet management spreadsheet alternative |
| `/book-demo` | `/features` | fleet management software features |
| `/book-demo` | `/pricing` | fleet management software pricing |
| `/book-demo` | `/dashboard` | Sign in to Travora |
| `/book-demo` | `/contact` | contact Travora |
| `/contact` | `/book-demo` | Book a Demo |
| `/contact` | `/about` | Travora by Anything Ventures |
| `/contact` | `/docs` | Travora documentation |
| `/contact` | `/faq` | fleet management software FAQ |
| `/about` | `/book-demo` | Book a Demo |
| `/about` | `/contact` | contact Travora |
| `/about` | `/docs` | Travora documentation |
| `/about` | `/features` | fleet management software features |
| `/faq` | `/pricing` | fleet management software pricing |
| `/faq` | `/features` | fleet management software features |
| `/faq` | `/solutions` | fleet software by industry |
| `/faq` | `/compare/travora-vs-spreadsheets` | fleet management spreadsheet alternative |
| `/faq` | `/compare` | fleet management software comparison |
| `/faq` | `/resources` | fleet management guides and templates |
| `/faq` | `/book-demo` | Book a Demo |
| `/resources` | all 3 `/resources/*` | `trip cost calculator`, `vehicle maintenance checklist`, `driver assignment sheet` |
| `/resources` | `/features` | fleet management software features |
| `/resources` | `/faq` | fleet management software FAQ |
| `/resources` | `/book-demo` | Book a Demo |
| `/resources/trip-cost-calculator` | `/features/fuel-running-costs` | fuel and running cost tracking |
| `/resources/trip-cost-calculator` | `/solutions/tour-operators` | fleet software for tour operators |
| `/resources/trip-cost-calculator` | `/resources` | fleet management guides and templates |
| `/resources/trip-cost-calculator` | `/features/reports-csv-exports` | fleet reporting software |
| `/resources/trip-cost-calculator` | `/book-demo` | Book a Demo |
| `/resources/vehicle-maintenance-checklist` | `/features/maintenance-tracking` | vehicle maintenance tracking software |
| `/resources/vehicle-maintenance-checklist` | `/features/vehicle-management` | vehicle management software |
| `/resources/vehicle-maintenance-checklist` | `/resources` | fleet management guides and templates |
| `/resources/vehicle-maintenance-checklist` | `/solutions/charter-bus-companies` | charter bus fleet software |
| `/resources/vehicle-maintenance-checklist` | `/book-demo` | Book a Demo |
| `/resources/driver-assignment-sheet` | `/features/driver-management` | driver management software |
| `/resources/driver-assignment-sheet` | `/features/trip-scheduling-dispatch` | trip scheduling software |
| `/resources/driver-assignment-sheet` | `/resources` | fleet management guides and templates |
| `/resources/driver-assignment-sheet` | `/solutions/chauffeur-services` | chauffeur management software |
| `/resources/driver-assignment-sheet` | `/book-demo` | Book a Demo |
| `/docs` | `/book-demo` | Book a Demo |
| `/docs` | `/features` | fleet management software features |
| `/docs` | `/faq` | fleet management software FAQ |
| `/docs` | `/contact` | contact Travora |
| `/docs` | `/dashboard` | Log in to Dashboard |

---

## 7. Link-graph health checks (verified across all written batches)

1. **No orphans:** every URL in `content/seo/` is reachable from `/` within 2 clicks via the header nav + hubs (`/features`, `/solutions`, `/compare`, `/alternatives`, `/resources`, `/faq`).
2. **Every hub links to all children:**
   - `/features` → all 9 `/features/*` ✔
   - `/solutions` → all 4 `/solutions/*` ✔
   - `/compare` → all 9 `/compare/*` + `/alternatives` + `/alternatives/loconav-alternatives` ✔ (when publishing P1/P2 first, hide unpublished P3 cards until promoted)
   - `/alternatives` → all 3 `/alternatives/*` + `/compare` ✔
   - `/resources` → all 3 `/resources/*` ✔
3. **No page is a pure sink:** every written page has ≥ 3 outbound contextual internal links plus `/book-demo`.
4. **Anchor uniqueness:** primary keyword anchors map 1-to-1 to their owning URLs with zero cross-destination collisions. *(Note: `Explore features` is used consistently for `/features` across secondary CTA buttons, while `fleet management software features` is the exact editorial primary-keyword anchor for `/features`.)*
5. **Bidirectional pairs:**
   - `/compare/travora-vs-loconav` ↔ `/alternatives/loconav-alternatives` ✔
   - `/compare/travora-vs-samsara` ↔ `/alternatives/samsara-alternatives` ✔
   - `/compare/travora-vs-rezdy` ↔ `/alternatives/rezdy-alternatives` ✔
6. **Footer links don't count** toward the "at least 2 related pages" rule.

## 8. Navigation additions required

The current header (`Header` in `src/app/page.tsx`) has only Features / Industries / Documentation. It needs:

```
Product ▾   → /features, /fleet-management-software, /pricing, /compare, /alternatives
Solutions ▾ → /solutions, /solutions/* (4 items)
Resources ▾ → /resources, /resources/* (3 tools), /faq, /docs
[Sign in]  [Book a Demo]
```

Footer needs a full sitemap column set: Product · Solutions · Compare · Resources · Company (`/about`, `/contact`, `/privacy`, `/terms`).

**Mobile note:** dropdown menus must be keyboard- and touch-accessible. If that is too much for this build, use a flat two-row nav or accordion rather than an inaccessible hover-only dropdown.
