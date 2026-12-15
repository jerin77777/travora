# `/pricing` — Pricing

> **Money template. Request Pricing only — NEVER publish prices, tier figures, trial day counts, or `Offer` schema.** Explain what drives cost, what is not included, and route buyers to `/book-demo`.

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/pricing` |
| **Primary keyword** | fleet management software pricing |
| **Secondary keywords** | fleet software cost India · fleet management software price per vehicle · transport software pricing India |
| **Search intent** | Commercial (BOFU) — buyer wants to understand pricing structure and what drives total cost before requesting a quote |
| **Title tag** | `Fleet Management Software Pricing \| Request Quote \| Travora` (**57 chars**) |
| **Meta description** | `Travora is priced on a Request Pricing basis for Indian tour, charter and chauffeur fleets. See what drives cost, what is not charged, and book a demo.` (**152 chars**) |
| **H1** | Fleet management software pricing — how Travora quotes your fleet |
| **Primary CTA** | **Book a Demo** → `/book-demo` |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO

# H1 — Fleet management software pricing — how Travora quotes your fleet

**Answer block:**

Travora uses Request Pricing rather than fixed public slabs. Every quote is tailored to your active fleet size, the number of office users who need workspace access, and what onboarding support your team requires. There are no GPS hardware costs, no device installation charges, and no per-ping telemetry fees, because Travora runs as software alongside the driver mobile app.

**Buttons:** `Book a Demo` · `Explore features`

---

### H2 — What drives your Travora quote

Instead of guessing from generic per-seat grids, we size your quote around three operational inputs:

#### H3 — 1. Active vehicle count
Whether you run tempo travellers, mini buses, full-size coaches, sedans or corporate staff cabs, your quote reflects the size of the fleet you actively manage in your register.

#### H3 — 2. Workspace seats and dispatch users
Small operators often start with one owner and one dispatcher. Larger offices add operations coordinators, branch managers or accounts staff who review CSV reports.

#### H3 — 3. Onboarding and workspace setup
Setting up your vehicle register, driver roster and initial trip workflows takes less effort for an eight-vehicle operator than for a multi-team charter business. `[ADD PLAN NAMES & STRUCTURE]` `[ADD BILLING PERIOD OPTIONS]`

---

### H2 — What is included in every Travora workspace

Every operator evaluates the same core capabilities — see the full breakdown on our [fleet management software features](/features) page:

- Fleet overview and live map (positions reported from the driver mobile app during active trips)
- Vehicle management (plate, make, model, seating capacity, availability and status)
- Driver and chauffeur management plus driver mobile app companion
- Trip scheduling and dispatch
- Customer management with booking history
- Fuel and running cost records
- Vehicle maintenance records
- Operational reporting with CSV exports

---

### H2 — What your quote does NOT include (and will not surprise you with)

Being clear up front prevents surprises later:

- **No GPS hardware purchase or device rental.** Travora does not sell or install tracking devices.
- **No AIS-140 hardware compliance fees.** Hardware compliance stays with your GPS hardware vendor if required by contract.
- **No per-booking OTA commission.** Travora is internal operations software, not an online booking marketplace.
- **No accounting, GST filing or invoicing suite.** Travora logs operational costs and exports CSVs; your accounting software stays separate.

---

### H2 — How to get an exact quote

1. **Book a short product walkthrough** via [Book a Demo](/book-demo) and share your vehicle count and operation type.
2. **Confirm product fit first** — we verify that Travora covers your dispatch, driver, cost and maintenance needs before quoting.
3. **Receive a tailored quote** matching your fleet size and billing preference (`[ADD BILLING PERIOD OPTIONS]`).

If you have quick commercial questions before booking a walkthrough, browse our [fleet management software FAQ](/faq).

---

### H2 — Frequently asked questions

#### H3 — Why does Travora not publish fixed prices on this page?
Indian transport businesses differ sharply between an eight-vehicle tempo traveller operator and a mixed coach-and-corporate fleet. Request Pricing lets us confirm that Travora genuinely fits your dispatch workflow first, then quote based on your active vehicles and team setup rather than forcing mismatched tiers.

#### H3 — Are there any GPS hardware or installation fees?
No. Travora requires zero hardware purchases, zero vehicle wiring and zero monthly tracker rentals. Vehicle positions on the live map come from the driver mobile app during active trips. If you already pay a hardware GPS vendor, keep them separately if needed.

#### H3 — Is there a free trial before committing?
`[CONFIRM WITH PRODUCT TEAM: is there a free trial, and for how long?]` Speak directly with our team during your demo walkthrough to review evaluation options, workspace setup support and how quickly your active fleet data can be tested before rollout.

#### H3 — How does billing work and is GST applicable?
`[CONFIRM WITH PRODUCT TEAM: billing cycle options — monthly, quarterly or annual — and whether GST at 18% is charged on top under Anything Ventures / Travora.]` Exact invoicing terms and tax details are stated clearly on your formal quote.

#### H3 — How long does onboarding take after we approve a quote?
`[ADD REAL ONBOARDING TIMELINE]` Onboarding time depends on how many vehicles, drivers and active trips you want entered into the workspace. Most operators begin by adding their active fleet, drivers and this week's departures rather than migrating years of old spreadsheets.

#### H3 — Will we pay extra for fuel tracking or CSV exports?
No separate paid add-on is required for any of the core operational modules. Vehicle profiles, driver management, trip scheduling, customer booking history, fuel and running cost entries, maintenance records and CSV exports are all part of the core Travora operations workspace.

---

### H2 — FINAL CTA BLOCK

**Heading:** Want a quote sized to your fleet?
**Body:** Book a demo, tell us how many vehicles and dispatchers you run, and get a straight answer on fit and pricing.
**Button:** `Request Pricing` → `/book-demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header | `Book a Demo` | `/book-demo` |
| 2 | Hero primary | `Book a Demo` | `/book-demo` |
| 3 | Hero secondary | `Explore features` | `/features` |
| 4 | Final CTA block | `Request Pricing` | `/book-demo` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `fleet management software features` | `/features` |
| `Book a Demo` | `/book-demo` |
| `fleet management software FAQ` | `/faq` |
| `fleet management spreadsheet alternative` | `/compare/travora-vs-spreadsheets` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | Hero | Clean three-pillar visual showing the three quote drivers: Active Vehicles, Workspace Users, Onboarding Setup. | `Three factors shaping a Travora fleet software quote: active vehicle count, workspace users and onboarding setup` |

---

## JSON-LD

> **Critical rule:** `offers` is deliberately omitted from `SoftwareApplication` because Travora is Request Pricing only. Never emit a dummy or `PreOrder` `Offer`.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://travora.anythingventures.in/" },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://travora.anythingventures.in/pricing" }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "name": "Travora",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "provider": {
        "@type": "Organization",
        "name": "Anything Ventures"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY"
    }
  ]
}
```
