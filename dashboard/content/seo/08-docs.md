# `/docs` — Documentation Landing Copy

> **Docs template.** Keeps the existing `/docs` URL (`src/app/docs/page.tsx`) intact. Adds clear navigation/landing copy above the existing user-guide sections without rewriting the full docs body.

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/docs` |
| **Primary keyword** | Travora documentation |
| **Secondary keywords** | Travora help · how to use Travora · Travora user guide |
| **Search intent** | Navigational — existing user or evaluating buyer looking for how Travora works day to day |
| **Title tag** | `Travora Documentation & User Guide \| Help` (**42 chars**) |
| **Meta description** | `Customer docs and user guide for Travora: signing in, live fleet map, vehicles, drivers, trip dispatch, customers, fuel, maintenance and CSV exports.` (**149 chars**) |
| **H1** | Travora documentation — customer user guide and workspace reference |
| **Primary CTA** | **Book a Demo** → `/book-demo` (for new operators) · **Log in** → `/dashboard` (for existing users) |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO (landing header above existing `src/app/docs/page.tsx` sidebar & sections)

**Eyebrow:** Customer Documentation

# H1 — Travora documentation — customer user guide and workspace reference

**Answer block:**

This guide walks fleet administrators, dispatchers and operations teams through daily work inside Travora — from signing in and viewing the fleet overview map to managing vehicles, drivers, trip dispatch, customer records, fuel and maintenance entries, and CSV exports. `[CONFIRM WITH PRODUCT TEAM: actual docs section list and whether any screenshots or live-map wording in src/app/docs/page.tsx need updates before launch.]`

**Buttons:** `Book a Demo` · `Explore features` · `Log in to Dashboard` (`/dashboard`)

---

### H2 — Who this guide is for

- **Existing Travora operators and dispatchers** checking how to add a vehicle, assign a driver to a trip or export a Master Audit CSV.
- **Prospective fleet teams** reviewing how the product operates day to day before booking a walkthrough.

Not yet using Travora? Review [fleet management software features](/features) or read common pre-demo questions on our [fleet management software FAQ](/faq).

---

### H2 — Documentation sections (verified from current `src/app/docs/page.tsx`)

`[CONFIRM WITH PRODUCT TEAM: actual docs section list — the nine sections below reflect the current src/app/docs/page.tsx structure]`

1. **Getting Started & Signing In** (`#getting-started`) — work email login, staying signed in on personal devices, sidebar status counts, global search and date filters.
2. **Overview & Live Fleet Map** (`#overview`) — live operational status, date filtering and instant search. *(Truth check: update existing copy in `src/app/docs/page.tsx` line 220 to clarify vehicle positions come from the driver mobile app during active trips, not fitted GPS hardware.)*
3. **Managing Vehicles** (`#vehicles`) — adding and editing coaches, vans and sedans, viewing profiles and exporting the fleet CSV.
4. **Drivers & Chauffeur Mobile App** (`#drivers`) — driver roster details and previewing the companion driver mobile app experience.
5. **Trip Dispatch & Scheduling** (`#trips`) — assigning vehicle, chauffeur, pickup/drop-off and schedule times.
6. **Customers & Feedback** (`#customers`) — client profiles, booking history, feedback and `Export CSV`.
7. **Fuel, Running Costs & Maintenance** (`#fuel-costs`) — logging fuel fill-ups, per-vehicle spend and maintenance work.
8. **Reports & CSV Exports** (`#reports`) — `Export Tab CSV` per ledger (Trips, Drivers, Fuel, Maintenance, Feedback) and `Master Audit CSV`.
9. **Settings & Support** (`#settings`) — workspace preferences and contacting your organisation's fleet administrator for account or password resets.

---

### H2 — Need help with an account or evaluating Travora?

- **Account or permission changes:** Contact your organisation's fleet administrator first, or reach our support team via [contact Travora](/contact).
- **Evaluating Travora for your fleet:** Request a live walkthrough via [Book a Demo](/book-demo).

---

### H2 — Frequently asked questions

#### H3 — Who should read the Travora documentation?
Both current workspace users and buyers evaluating Travora can use this guide. Dispatchers use it as a reference for daily tabs such as Vehicles, Trips and Reports, while prospective operators read it to see exact workflow steps before booking a demo.

#### H3 — Do I need a login to read Travora documentation?
No. The documentation index and section guides on this public page are freely accessible without signing in or requesting a demo. You only need an organisation login issued by your fleet administrator when opening the live Travora dashboard workspace itself.

#### H3 — How do I export fleet data for accounting or audits?
Open the Reports tab inside your workspace, pick a ledger such as Trips, Drivers, Fuel, Maintenance or Feedback, and select Export Tab CSV, or choose Master Audit CSV for a combined operational summary file. Vehicles and Customers tabs also provide CSV exports.

#### H3 — Where do I get a new user account or password reset?
User accounts, workspace permission updates and password resets inside an active organisation workspace are handled directly by your company's fleet administrator. If your administrator needs vendor support, they can message our support desk anytime through the dedicated Travora contact page.

---

### H2 — FINAL CTA BLOCK

**Heading:** Want to see these workflows live with your fleet structure?
**Body:** Book a demo and we will walk through the dashboard, driver mobile app companion and CSV exports together.
**Button:** `Book a Demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header | `Log in` / `Book a Demo` | `/dashboard` · `/book-demo` |
| 2 | Hero primary | `Book a Demo` | `/book-demo` |
| 3 | Hero secondary | `Explore features` | `/features` |
| 4 | Final CTA block | `Book a Demo` | `/book-demo` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `fleet management software features` | `/features` |
| `fleet management software FAQ` | `/faq` |
| `contact Travora` | `/contact` |
| `Book a Demo` | `/book-demo` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | — | Existing `src/app/docs/page.tsx` uses crisp icon section headers; add sanitized product screenshots per section once captured. | — |

---

## JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://travora.anythingventures.in/" },
        { "@type": "ListItem", "position": 2, "name": "Documentation", "item": "https://travora.anythingventures.in/docs" }
      ]
    },
    {
      "@type": "TechArticle",
      "headline": "Travora Fleet Intelligence Customer User Guide",
      "publisher": { "@type": "Organization", "name": "Anything Ventures" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY"
    }
  ]
}
```
