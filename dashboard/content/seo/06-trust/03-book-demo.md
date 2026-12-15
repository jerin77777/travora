# `/book-demo` — Book a Demo

> **Conversion page (BOFU).** Copy aligned directly to existing `src/app/book-demo/page.tsx` and `src/components/marketing/BookDemoForm.tsx`. Keep the existing URL `/book-demo`. Do not invent response-time SLAs; keep `[ADD REAL SUPPORT RESPONSE TIME]` where needed.

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/book-demo` |
| **Primary keyword** | book fleet software demo |
| **Secondary keywords** | fleet management software demo India · request fleet software demo · fleet software walkthrough |
| **Search intent** | Transactional — buyer is ready to request a product demonstration and quote |
| **Title tag** | `Book a Fleet Software Demo \| Travora` (**37 chars**) |
| **Meta description** | `Book a Travora demo for your tour, charter, chauffeur or corporate transport fleet. See vehicles, drivers, trip dispatch, fuel costs and CSV reports.` (**152 chars**) |
| **H1** | Book a Travora demo — see your fleet workflow in one workspace |
| **Primary CTA** | **Request a Demo** (form submit on `/book-demo`) |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO (aligned to `src/app/book-demo/page.tsx`)

**Eyebrow:** See Travora in action

# H1 — Book a Travora demo — see your fleet workflow in one workspace

**Answer block:**

Tell us how to reach you and our team will follow up to understand your fleet workflow and arrange a live product demonstration. On the call, we focus on how you actually run trips today — tempo travellers, charter coaches, chauffeur cabs or corporate shuttles — and show you honestly where Travora fits and where it does not.

**Existing form card (`BookDemoForm.tsx`):**
- **Heading:** Your contact details
- **Fields:**
  - `Name` (required)
  - `Work email` (required)
  - `Phone number (optional)` *(note: update placeholder in `BookDemoForm.tsx` from `+1 555 0100` to an Indian sample format like `+91 98XXX XXXXX` during implementation)*
- **Submit button:** `Request a Demo`
- **Form privacy note:** We'll use these details only to follow up about your Travora demo request.

**Checklist beside the form:**
- See fleet, driver and trip workflows live
- Discuss your tour, charter, chauffeur or corporate operation
- Get clear answers on setup, Request Pricing and product fit

---

### H2 — What happens on a Travora demo

1. **We map your current workflow first.** Tell us how many vehicles you run, how trips are scheduled today, and where spreadsheets or phone calls break down.
2. **We walk through the relevant screens.** Vehicle register, driver roster and mobile app companion, trip dispatch, customer history, fuel and maintenance logs, and CSV exports.
3. **We check honesty and gaps.** If you contractually need fitted GPS hardware, automated route optimisation or GST invoicing, we say so clearly before you waste time evaluating.
4. **You get a quote sized to your fleet.** Learn more on our [fleet management software pricing](/pricing) page.

---

### H2 — Helpful links while you wait

- Review all nine modules on [fleet management software features](/features)
- Existing operator team member? [Sign in to Travora](/dashboard)
- General enquiry rather than a demo? Visit [contact Travora](/contact)

---

### H2 — Frequently asked questions

#### H3 — Who should join the Travora demo call?
Ideally the fleet owner, operations manager or head dispatcher who coordinates daily vehicles and drivers. Having the person who actually updates your current Excel sheet or WhatsApp dispatch group ensures the walkthrough covers real weekend scheduling bottlenecks rather than abstract features.

#### H3 — How soon will someone follow up after I submit the form?
`[ADD REAL SUPPORT RESPONSE TIME]` Once you submit your name, work email and optional phone number through the demo form, our team reviews your enquiry and contacts you directly to confirm a convenient time for a live screen-share product walkthrough.

#### H3 — Do I need GPS hardware installed before taking a demo?
No. Travora requires zero hardware devices, dashcams or vehicle wiring before or after onboarding. During the demo, we show how the fleet overview map works using positions reported by the driver mobile app during active trips, alongside vehicle, driver and trip records.

#### H3 — Will I get pricing during or after the demo?
Yes. Because Travora uses Request Pricing rather than fixed public slabs, the walkthrough lets us verify your fleet size, user count and onboarding needs so we can give you an accurate quote. You can read how quotes are structured on our pricing page.

#### H3 — Where do I go if I already have an account?
If your transport organisation already uses Travora, you do not need to submit a demo form. Use the Sign in to Travora link to access your dashboard login directly, or consult the Travora user guide in documentation for workspace help.

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Hero form submit | `Request a Demo` | `/api/demo-request` (on `/book-demo`) |
| 2 | Secondary link | `fleet management software features` | `/features` |
| 3 | Pricing link | `fleet management software pricing` | `/pricing` |
| 4 | Existing customer link | `Sign in to Travora` | `/dashboard` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `fleet management software features` | `/features` |
| `fleet management software pricing` | `/pricing` |
| `Sign in to Travora` | `/dashboard` |
| `contact Travora` | `/contact` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | Optional visual | Clean preview of the Travora dispatch workspace (use sanitized Indian-plate screenshot once available). | `Travora fleet dispatch and vehicle register workspace shown during product demos` |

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
        { "@type": "ListItem", "position": 2, "name": "Book a Demo", "item": "https://travora.anythingventures.in/book-demo" }
      ]
    },
    {
      "@type": "WebPage",
      "name": "Book a Travora Demo",
      "url": "https://travora.anythingventures.in/book-demo"
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY"
    }
  ]
}
```
