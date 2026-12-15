# Travora — Site Architecture & URL Plan

**Site:** https://travora.anythingventures.in
**Market:** India first · **Pricing:** Request Pricing only · **Primary CTA:** Book a Demo (`/book-demo`)

---

## 1. Architecture in one picture

```
/                                     ← Homepage (master hub, narrative)
│
├── /fleet-management-software        ← Category head-term page
│
├── /features                         ← FEATURES HUB ───── links to all 9 children
│   ├── /features/fleet-overview-live-map
│   ├── /features/vehicle-management
│   ├── /features/driver-management
│   ├── /features/driver-mobile-app
│   ├── /features/trip-scheduling-dispatch
│   ├── /features/customer-management
│   ├── /features/fuel-running-costs
│   ├── /features/maintenance-tracking
│   └── /features/reports-csv-exports
│
├── /solutions                        ← SOLUTIONS HUB ──── links to all 4 children
│   ├── /solutions/tour-operators
│   ├── /solutions/charter-bus-companies
│   ├── /solutions/chauffeur-services
│   └── /solutions/corporate-transport
│
├── /compare                          ← COMPARISON HUB ─── links to all children
│   ├── /compare/travora-vs-spreadsheets        P1
│   ├── /compare/travora-vs-loconav             P2
│   ├── /compare/travora-vs-trackobit           P2
│   ├── /compare/travora-vs-fleetio             P3
│   ├── /compare/travora-vs-wialon              P3
│   ├── /compare/travora-vs-samsara             P3
│   ├── /compare/travora-vs-geotab              P3
│   ├── /compare/travora-vs-rezdy               P3
│   └── /compare/travora-vs-bokun               P3
│
├── /alternatives                     ← ALTERNATIVES HUB ─ links to all 3 children
│   ├── /alternatives/loconav-alternatives      P2
│   ├── /alternatives/samsara-alternatives      P3
│   └── /alternatives/rezdy-alternatives        P3
│
├── /pricing                          ← Request Pricing only
├── /book-demo                        ← Conversion page (primary CTA target)
├── /contact                          ← General enquiries, not a duplicate demo page
├── /about                            ← Anything Ventures
├── /faq                              ← FAQ hub (links to every page cluster)
├── /resources                        ← RESOURCES HUB ─── links to all 3 tools
│   ├── /resources/trip-cost-calculator
│   ├── /resources/vehicle-maintenance-checklist
│   └── /resources/driver-assignment-sheet
├── /docs                             ← Docs landing page
└── /blog                             ← Existing; keep, link out, do not target money terms
```

**Not in scope but required for a live site:** `/privacy`, `/terms`, `/security`, `/404`. No pricing, no geo pages, no language variants in this build.

---

## 2. Page templates

| Template | Pages | Required blocks |
|----------|-------|-----------------|
| **Hub** | `/features`, `/solutions`, `/compare`, `/alternatives`, `/resources` | H1 with hub term · 40-word answer · child cards (each with its own primary keyword in the anchor) · a "which one do I need" chooser · FAQ (4) · CTA |
| **Feature** | all `/features/*` | Operator problem → what it does → day-in-the-life → related features → FAQ (5) → CTA |
| **Solution** | all `/solutions/*` | Audience workflow → where it breaks today → how Travora maps to it → what to set up first → FAQ (5) → CTA |
| **Comparison** | all `/compare/*`, `/alternatives/*` | Fair summary of both → feature table → who each is best for → **where Travora is NOT the right fit** → disclaimer line → FAQ (5) → CTA |
| **Money** | `/pricing`, `/book-demo`, `/contact` | What drives cost / what happens on the call → form → FAQs → trust block |
| **Tool** | 3 `/resources/*` tools | Working tool or downloadable → how to use it → the logic explained → related feature page → CTA |
| **Docs** | `/docs` | What the docs cover → section list → who it is for → help CTA |

---

## 3. URL and slug rules

1. **Lowercase, hyphenated, no dates, no numbers, no stop words.** `/features/trip-scheduling-dispatch` not `/features/trip-scheduling-and-dispatch-2026`.
2. **Slug states the topic, not the keyword stuffing.** One concept per slug.
3. **Comparison pages are `/compare/travora-vs-[vendor]`.** "vs" beats "versus" in slugs; Google treats them the same, "vs" is shorter.
4. **Alternatives pages live under `/alternatives/`, not `/compare/`.** Different intent (list format, the other vendor's brand + "alternatives") and different template body.
5. **Never rename a published slug.** To retarget, add a page and 301 the old one.
6. **Trailing slash:** pick one and stay consistent. Recommendation: no trailing slash, matching the current `sitemap.ts` (`https://travora.anythingventures.in/fleet-management-software`). Add a single redirect rule so both forms resolve.
7. **Existing URLs are frozen.** `/`, `/fleet-management-software`, `/docs`, `/book-demo` already exist and are in `src/app/sitemap.ts`. Rewrite their content; do not move them. Moving them means 301s and a temporary ranking dip for zero benefit.

---

## 4. What changes on the existing site

| Existing | Action | Reason |
|----------|--------|--------|
| `/` (`src/app/page.tsx`) | **Rewrite in place.** Keep the URL, keep the header/footer components, replace the copy. | URL is already indexed. A new URL throws away whatever equity it has. |
| `/fleet-management-software` | **Keep the URL, reposition.** It owns the head term `fleet management software`; the homepage stops competing for it. | Removes the current cannibalization between the two pages. |
| `/docs` | Keep URL, add marketing-style landing copy above the docs index. | Currently a 431-line docs page with no commercial entry copy. |
| `/book-demo` | Keep URL. It is the sitewide CTA target. Do not create a second demo page. | `/contact` will be enquiries-only to avoid two pages competing for "book a demo". |
| `src/app/sitemap.ts` | Expand from 4 URLs to the full published set, added per batch. | Currently only lists 4 pages, so nothing else is discoverable via the sitemap. |
| `src/app/layout.tsx` | Change `locale: 'en_US'` → `en_IN`; add `Organization` with India location and `softwareVersion`-free `SoftwareApplication` in `@graph`. | Signals market to crawlers and keeps schema in one place. |
| `/blog`, `/dashboard`, `/admin` | `noindex` stays on `/dashboard` and `/admin`. Blog stays indexable but targets informational terms only. | Private routes must never be indexed; blog must not cannibalize feature pages. |

---

## 5. Internal linking model

Three link layers, in this order of importance:

1. **Hub → every child.** `/features` links to all 9 feature pages, `/solutions` to all 4, `/compare` to every comparison page, `/resources` to all 3 tools. No orphans, ever.
2. **Homepage → every hub + top P1 pages.** The homepage is the master hub, so its feature grid and solutions grid link out to all children. Its *editorial* links (4–6 per page requirement) are the ones listed under "Internal links" on each page spec.
3. **Child → sibling + parent + one cross-cluster jump.** Every feature page links up to `/features`, sideways to 2 related feature pages, and cross-cluster to the single most relevant solution page. This is what builds topical authority instead of isolated pages.

**Anchor text rules:**
- Anchor text = the destination page's primary keyword, verbatim, in at least one link per source page. Vary the remaining anchors naturally.
- Never link with "click here", "learn more" or "read more" alone.
- Every page links to `/book-demo` at least twice (once in the body CTA block, once in the closing CTA) and to at least two related pages.
- Cap body links at ~8 per page. More than that dilutes and looks spammy.

---

## 6. Metadata and schema conventions

**Title tag formula:** `[Primary keyword] | [proof or differentiator]` — under 60 chars including the `| Travora` template suffix from `layout.tsx`. Note: the existing template is `%s | Travora`, so the page-level title should be written to fit *with* that suffix. Where a title needs the full 60 chars, use `title: { absolute: '…' }` to bypass the template.

**Meta description formula:** benefit + audience + soft CTA, under 155 chars. No prices, no invented numbers.

**Schema per template:**

| Template | JSON-LD types |
|----------|---------------|
| Homepage | `SoftwareApplication` + `Organization` + `FAQPage` (no `BreadcrumbList` — root has no trail) |
| Feature, Solution | `SoftwareApplication` (referencing `isPartOf` the main app) + `BreadcrumbList` + `FAQPage` |
| Comparison / Alternatives | `BreadcrumbList` + `FAQPage` + `Article` (these are editorial, not product pages) |
| Pricing | `BreadcrumbList` + `FAQPage` + `SoftwareApplication` with `offers` **omitted** (Request Pricing only — never emit a fake `Offer`) |
| Tool pages | `BreadcrumbList` + `FAQPage` + `HowTo` (trip cost calculator, maintenance checklist, assignment sheet) |
| Docs | `BreadcrumbList` + `TechArticle` |

**Critical schema rule:** the current homepage emits `offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder' }`. With Request Pricing only, drop `offers` entirely. A `PreOrder` offer on a live product tells Google and AI answer engines something untrue about the product's commercial state.

---

## 7. Conversion path

```
TOFU page (resources, FAQ) ──► feature page ──► solution page ──► /pricing ──► /book-demo
                                    │                  │                          ▲
                                    └──────────────────┴──────────────────────────┘
                                          every page carries a demo CTA
```

- `/book-demo` is the only page with a form that books a call. `/contact` takes general messages.
- `/pricing` has no numbers. Its job is to answer "how does this scale and what drives cost", then push to `/book-demo` to get a real number.
- Every resource/tool page ends with a CTA that maps the tool's output to a feature page ("you just built a trip cost sheet by hand — see how Travora stores running costs automatically").

---

## 8. Technical SEO checklist for the build

- [ ] One `<h1>` per page. All other headings are H2/H3 in order, no level skipping.
- [ ] Every page has a self-referencing canonical.
- [ ] `sitemap.ts` updated per batch; `robots.ts` keeps `/dashboard` and `/admin` disallowed and noindexed.
- [ ] `noindex` on `/dashboard`, `/admin`, and any authenticated route.
- [ ] OG/Twitter image per page (reuse `/login-hero.jpg` until real screenshots exist).
- [ ] Breadcrumbs are real links, not just schema.
- [ ] No prices, no competitor claims without the disclaimer, no invented stats — anywhere.
- [ ] Mobile check: the grids in the current homepage use `md:` breakpoints; verify at 360px width.
