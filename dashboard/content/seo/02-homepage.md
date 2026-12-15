# Travora — Homepage (`/`)

> **Positioning note for the writer/developer:** the current `src/app/page.tsx` is written in neutral global English and uses US-flavoured phrasing. This is a **rewrite in place** — same URL, same header/footer components, new copy. Keep `/book-demo` and `/dashboard` link targets exactly as they are.

---

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/` |
| **Primary keyword** | fleet operations management software |
| **Secondary keywords** | fleet management software for tour operators · transport fleet management system India · tour operator fleet software |
| **Search intent** | Commercial investigation — someone comparing how to run fleet operations, not yet committed to a vendor |
| **Title tag** | `Fleet Operations Management Software India \| Travora` (**52 chars**, fits within 60 with no truncation) |
| **Meta description** | `Fleet operations management software for Indian tour operators, charter buses and chauffeur services. Replace spreadsheets. Book a demo.` (**136 chars**) |
| **H1** | Run every tempo traveller, coach and cab from one screen — fleet operations management software for tour and charter businesses in India |
| **Word count** | ~1,550 words of body copy |
| **Primary CTA** | **Book a Demo** → `/book-demo` |
| **Secondary CTA** | **Explore features** → `/features` |
| **Title implementation** | Use `title: { absolute: 'Fleet Operations Management Software India | Travora' }` to bypass the `%s | Travora` template in `layout.tsx`, otherwise the suffix doubles up. |

**Answer-first rule:** the primary keyword and a plain definition of the product appear inside the first 100 words. The definition is the H1, the hero subhead and the trust strip — a reader gets their answer before scrolling.

---

## Copy

### HERO

**Eyebrow:** `For tour operators, charter bus companies, chauffeur services and corporate transport`

# H1 — Run every tempo traveller, coach and cab from one screen — fleet operations management software for tour and charter businesses in India

*(Renders as one H1 with a visual line break after "one screen". Audience and outcome are both in the headline, as required.)*

**Hero subhead:**
Travora puts your vehicles, drivers, trips, customers, diesel and running costs, maintenance and reports in one place. Built by Anything Ventures for small and mid-size operators — not for enterprises, and not a GPS box you bolt to a dashboard.

**CTAs:**
- **Primary button:** `Book a Demo`
- **Secondary button:** `Explore features`

**Under-CTA support line:**
`No hardware to buy. Runs in your browser. Works on the dispatcher's laptop and the driver's phone.`

**Hero visual:** existing `/travora-hero-dashboard.svg` inside the current framed `DashboardPreview` block. Keep the frame, it looks credible.

---

### TRUST STRIP (three plain promises)

| Heading | Support line |
|---------|--------------|
| **One fleet register** | Every vehicle, its seats, its status and who is driving it |
| **One dispatch view** | Trips, vehicles and drivers connected instead of argued over on WhatsApp |
| **One set of records** | Diesel, running costs, service history and CSV exports your accountant can open |

---

### H2 — The problem is almost never your vehicles

You know how to run transport. What slows you down is where the information lives.

**Body copy:**
Ask five people in your office where the vehicle list is and you will get five answers. The confirmed trip is somewhere in a WhatsApp thread. The driver's batta and the diesel slip are in a notebook. The permit and fitness papers are in a folder in the drawer. The customer's last three bookings are in one person's phone. At month-end, someone spends two days copying numbers into Excel so you can look at them once.

Shop managers, dispatch clerks and owners all end up doing the same thing: they keep the business running from memory. That works until three trips overlap on a Saturday, a driver calls in sick, or an accounts query needs last quarter's running cost for one vehicle.

**Seven friction points (icon cards, from the current site, kept and reworded):**

1. The vehicle list exists in more than one spreadsheet
2. Driver assignments change on WhatsApp and nobody updates the sheet
3. Two trips get the same vehicle on a peak weekend
4. Customer booking history is split between a notebook and a phone
5. Diesel and running costs are recorded only when someone remembers
6. Service due dates live in the service centre's records, not yours
7. Month-end reporting means two days of copy-paste

---

### H2 — How Travora works

*Five steps. Nothing here needs a technician.*

#### H3 — 1. Add your fleet
Register each vehicle once: number plate, make and model, seating capacity, availability and current status. Tempo travellers, mini buses, large coaches, sedans and SUVs all sit in the same register.

#### H3 — 2. Add your drivers and chauffeurs
Keep driver profiles and their assignment history in the system instead of in a personal contact list. You can see who is free before you promise a vehicle.

#### H3 — 3. Add customers and their bookings
Customer profiles stay attached to the trips they took. When the same corporate or travel agent calls again, their history is one search away.

#### H3 — 4. Schedule the trip and assign the vehicle and driver
Create the trip, then assign the vehicle and the chauffeur to it. The dispatch view shows what is running, what is free and what is already committed.

#### H3 — 5. Record costs and maintenance as they happen
Log diesel and running costs against the vehicle. Record service events so the next due date is on your calendar, not the workshop's.

#### H3 — 6. Close the month with reports
Review fleet activity and export CSV files for your accountant, an audit or your own review.

---

### H2 — What you get

*Nine capabilities. Every one of them is in the product today — nothing here is a roadmap item.*

#### H3 — Fleet overview and live map
**What it does:** Shows your vehicles and their operational status together on one screen, with a map of vehicles reporting during trips.
**Why operators use it:** You can answer "where is 4077 and is it free?" without calling three people.
→ Links to *fleet tracking dashboard*

#### H3 — Vehicle management
**What it does:** Holds a profile for every vehicle — number plate, make and model, seating capacity, availability and status.
**Why operators use it:** One fleet register replaces the three spreadsheets nobody trusts.
→ Links to *vehicle management software*

#### H3 — Driver and chauffeur management
**What it does:** Keeps driver and chauffeur profiles, availability and the trips they were assigned to.
**Why operators use it:** You stop guessing who is free and who worked last Sunday.
→ Links to *driver management software*

#### H3 — Driver mobile app
**What it does:** Gives the driver a companion experience on their phone, connected to their trip information.
**Why operators use it:** The driver sees the trip on their own screen instead of ringing the office for the address.
→ Links to *driver app for transport companies*
→ **Truth note:** the companion app's exact scope must be confirmed in the demo. Do not describe specific screens.

#### H3 — Trip scheduling and dispatch
**What it does:** Organises trip details and the vehicle and chauffeur assignment for each one.
**Why operators use it:** Peak weekends stop turning into double-bookings and phone arguments.
→ Links to *trip scheduling software*

#### H3 — Customer management
**What it does:** Stores customer profiles with the booking history attached to them.
**Why operators use it:** Repeat customers and corporate accounts get served from records, not memory.
→ Links to *customer management software for transport*

#### H3 — Fuel and running costs
**What it does:** Records fuel and other running costs against the fleet.
**Why operators use it:** You can finally see what a route or a vehicle actually costs to run.
→ Links to *fuel and running cost tracking*

#### H3 — Maintenance tracking
**What it does:** Keeps maintenance records and service tracking for each vehicle.
**Why operators use it:** Vehicles get serviced on schedule, not after a breakdown on the highway.
→ Links to *vehicle maintenance tracking software*

#### H3 — Reports and CSV exports
**What it does:** Provides operational reporting with CSV exports.
**Why operators use it:** Your accountant gets a file they can open, and you stop doing month-end by hand.
→ Links to *fleet reporting software*

---

### H2 — Built for your kind of operation

#### H3 — Tour operators
Multi-day itineraries, groups, peak season and vehicles spread across routes. Keep each trip's vehicle and driver assignment attached to the customer it belongs to.
→ *fleet software for tour operators*

#### H3 — Charter bus companies
Coach inventory, driver rosters and long-haul trips. Keep coach records and assignments in one register instead of a rotation sheet.
→ *charter bus fleet software*

#### H3 — Chauffeur services
Private trips, airport transfers and corporate bookings. Match the right vehicle and chauffeur to each booking and keep the customer's history.
→ *chauffeur management software*

#### H3 — Corporate transport
Staff transport, shift rosters and reporting your admin team has to produce. Keep vehicle, driver and cost records that an audit can follow.
→ *corporate transport management software*

---

### H2 — What Travora is not

*We would rather you self-select out early than be disappointed.*

| Travora is not | Because |
|---|---|
| A GPS hardware company | We do not sell or fit tracking devices. Vehicle positions come from the driver's phone during a trip. Keep your existing tracker if you have one. |
| An enterprise telematics platform | There is no telematics hardware, no engine diagnostics and no enterprise procurement process. This is operations software for small and mid-size operators. |
| Accounting or invoicing software | Travora records running costs and exports CSV. It does not raise customer invoices, file GST returns or do your books. |
| A tourist booking website | Your customers do not book through Travora. It runs the operations behind bookings you already have. |

---

### H2 — Proof

> **DO NOT PUBLISH THIS SECTION** until at least one real customer has agreed in writing. Ship the page without it and add it later. Never fill these with invented content.

- `[ADD REAL CUSTOMER QUOTE — name, business name, city, fleet size, and the specific problem Travora solved]`
- `[ADD REAL METRIC — e.g. number of vehicles managed on Travora, number of trips dispatched. Only publish a number you can verify from your own database.]`
- `[ADD REAL CUSTOMER LOGO — with written permission]`
- `[ADD REAL CASE NOTE — one operator's before/after in 60 words]`

**Placeholder for the section heading if shipping empty:** omit the entire `<section>`, do not ship an empty heading.

---

### H2 — Frequently asked questions

#### H3 — What is fleet operations management software?
Fleet operations management software keeps the daily work of a transport business in one place: vehicles, drivers, trips, customers, running costs and maintenance. Travora is built for tour operators, charter bus companies, chauffeur services and corporate transport teams in India, and it runs in a browser on your office computer or laptop.

#### H3 — Is Travora a GPS tracking device?
No. Travora is not a GPS tracker and does not need hardware fitted to your vehicles. Vehicle positions on the live map are reported by the driver's mobile app while a trip is running. If you already use a tracking device, keep it — Travora handles the operations around it.

#### H3 — Does Travora suit a small fleet?
Yes. Travora is made for small and mid-size operators, not large enterprises. If you run a handful of vehicles or a few dozen tempo travellers, coaches and cabs, you get the same fleet register, dispatch view and cost records that larger companies pay much more for.

#### H3 — How much does Travora cost?
Travora is priced per operator based on how many vehicles and users you need, so we quote during the demo rather than publishing a number. Tell us your fleet size and what you want to fix first. → `/pricing` explains what drives the cost, and `/book-demo` gets you an actual figure.

#### H3 — Can Travora record driver batta and duty slips?
Travora keeps driver profiles, driver assignments, fuel and running cost records. `[CONFIRM WITH PRODUCT TEAM: can driver batta and night halt be entered as named cost lines, and can a printable duty slip be generated?]` Until that is confirmed, use Travora for the assignment record and keep your existing slip format.

#### H3 — What reports can I export?
Travora includes operational reporting with CSV exports. You can review fleet activity and download records for your accountant, an internal audit or your own month-end review. `[CONFIRM WITH PRODUCT TEAM: the exact list of available report types.]` CSV files open directly in Excel, so your accounts team keeps working the way they already do.

---

### H2 — FINAL CTA BLOCK

**Heading:** Put your fleet operations in one place

**Body:** Book a demo and we will walk through Travora using a fleet that looks like yours. Tell us how many vehicles you run and what is causing the most friction today.

**Primary button:** `Book a Demo`
**Secondary link:** `Talk to us first` → `/contact`

**Closing CTA band (dark section, existing design):**
- Heading: `See it with your own fleet`
- Body: `Thirty minutes, screen shared, your questions first. No hardware, no long setup.`
- Button: `Book a Demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header (sticky, every page) | `Book a Demo` | `/book-demo` |
| 2 | Hero, primary button | `Book a Demo` | `/book-demo` |
| 3 | Hero, secondary button | `Explore features` | `/features` |
| 4 | End of "What you get" feature grid | `See all features` | `/features` |
| 5 | After "What Travora is not" | `Book a Demo` | `/book-demo` |
| 6 | Final CTA band | `Book a Demo` | `/book-demo` |

**CTA rules:** never write "Learn more", "Get started" or "Sign up" as the primary action — this product's conversion event is a demo, not a self-serve signup. Secondary CTA is always `Explore features`. Do not use "Request a quote" in place of "Book a Demo" on this page; that wording lives on `/pricing`.

---

## Internal links (editorial, exact anchor text)

| Anchor text | Destination | Placement |
|---|---|---|
| `trip scheduling software` | `/features/trip-scheduling-dispatch` | "What you get" → Trip scheduling and dispatch |
| `fleet software for tour operators` | `/solutions/tour-operators` | "Built for your kind of operation" → Tour operators |
| `vehicle management software` | `/features/vehicle-management` | "What you get" → Vehicle management |
| `fleet management software` | `/fleet-management-software` | First body paragraph after the trust strip ("Travora is `fleet management software` built around operations, not just tracking") |
| `Travora compared with spreadsheets` | `/compare/travora-vs-spreadsheets` | End of the problem section |
| `fleet management software pricing` | `/pricing` | FAQ answer on cost |

**Hub link obligation:** as the master hub, this page must also link to every child page. That is satisfied by the nine feature cards (each linking to its `/features/*` page), the four industry cards (each linking to its `/solutions/*` page) plus `See all features` → `/features`. The six links above are the *editorial* anchors and must use exactly that wording.

---

## Images and screenshots

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | Hero | Existing framed dashboard mock — vehicles, status chips, map panel, active trips list. Reuse `/travora-hero-dashboard.svg`. | `Travora fleet operations dashboard showing vehicles, vehicle status and active trips for a tour fleet` |
| 2 | Problem section | Illustration of scattered records: three overlapping spreadsheet windows, a WhatsApp-style thread, a paper notebook. Muted, no brand logos, no fake app names. | `Illustration of vehicle lists, driver assignments and cost records split across spreadsheets, chat messages and a notebook` |
| 3 | How it works step 1 | Real screenshot: Add Vehicle form with Plate No., Make, Model, Seating Capacity, Status. Use actual field labels from `AddVehicleModal.tsx`. | `Add vehicle form in Travora with number plate, make, model, seating capacity and availability fields` |
| 4 | How it works step 4 | Real screenshot: Trips list with trip name, customer, vehicle plate, driver and status. | `Travora trip list showing scheduled trips with assigned vehicles and drivers` |
| 5 | What you get → Fleet overview | Real screenshot: overview screen with the map panel and the active dispatches list. | `Travora live fleet map showing a vehicle position on OpenStreetMap alongside active trip assignments` |
| 6 | What you get → Reports | Real screenshot: reports screen with an export control visible. | `Travora operational reports screen with a CSV export option for fleet activity records` |
| 7 | What you get → Maintenance | Real screenshot: maintenance records for one vehicle. | `Vehicle maintenance record in Travora showing service entries for one vehicle` |
| 8 | What you get → Fuel and costs | Real screenshot: fuel and running cost log. | `Fuel and running cost records for a fleet vehicle in Travora` |

**Image rules:** screenshots must be of the real product with realistic Indian plates (e.g. `KL-07-AB-1234`) and realistic vehicle names (Tempo Traveller 17-seater, Volvo B11R). Do not ship illustrations of features that do not exist. Every image needs a width/height and a descriptive alt; decorative shapes get `alt=""`.

---

## JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://travora.anythingventures.in/#organization",
      "name": "Anything Ventures",
      "url": "https://www.anythingventures.in",
      "brand": { "@type": "Brand", "name": "Travora" },
      "areaServed": { "@type": "Country", "name": "India" },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "url": "https://travora.anythingventures.in/book-demo",
        "availableLanguage": ["en", "hi", "ml"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://travora.anythingventures.in/#website",
      "url": "https://travora.anythingventures.in/",
      "name": "Travora",
      "inLanguage": "en-IN",
      "publisher": { "@id": "https://travora.anythingventures.in/#organization" }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://travora.anythingventures.in/#software",
      "name": "Travora",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Fleet operations management software",
      "operatingSystem": "Web browser, Android, iOS",
      "inLanguage": "en-IN",
      "url": "https://travora.anythingventures.in/",
      "description": "Fleet operations management software for Indian tour operators, charter bus companies, chauffeur services and corporate transport providers. Manage vehicles, drivers, trips, customers, fuel and running costs, maintenance and reports in one place.",
      "publisher": { "@id": "https://travora.anythingventures.in/#organization" },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Tour operators, charter bus companies, chauffeur services, corporate transport providers"
      },
      "featureList": [
        "Fleet overview and live map",
        "Vehicle management",
        "Driver and chauffeur management",
        "Driver mobile app",
        "Trip scheduling and dispatch",
        "Customer management",
        "Fuel and running cost records",
        "Maintenance tracking",
        "Operational reporting with CSV exports"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://travora.anythingventures.in/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is fleet operations management software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fleet operations management software keeps the daily work of a transport business in one place: vehicles, drivers, trips, customers, running costs and maintenance. Travora is built for tour operators, charter bus companies, chauffeur services and corporate transport teams in India, and it runs in a browser on your office computer or laptop."
          }
        },
        {
          "@type": "Question",
          "name": "Is Travora a GPS tracking device?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Travora is not a GPS tracker and does not need hardware fitted to your vehicles. Vehicle positions on the live map are reported by the driver's mobile app while a trip is running. If you already use a tracking device, keep it — Travora handles the operations around it."
          }
        },
        {
          "@type": "Question",
          "name": "Does Travora suit a small fleet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Travora is made for small and mid-size operators, not large enterprises. If you run a handful of vehicles or a few dozen tempo travellers, coaches and cabs, you get the same fleet register, dispatch view and cost records that larger companies pay much more for."
          }
        },
        {
          "@type": "Question",
          "name": "How much does Travora cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Travora is priced per operator based on how many vehicles and users you need, so we quote during the demo rather than publishing a number. Tell us your fleet size and what you want to fix first. The pricing page explains what drives the cost, and booking a demo gets you an actual figure."
          }
        },
        {
          "@type": "Question",
          "name": "Can Travora record driver batta and duty slips?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Travora keeps driver profiles, driver assignments, fuel records and running cost records. Confirmation of named batta and night halt cost lines, and of printable duty slips, is pending with the product team. Until that is confirmed, use Travora for the assignment record and keep your existing slip format."
          }
        },
        {
          "@type": "Question",
          "name": "What reports can I export?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Travora includes operational reporting with CSV exports. You can review fleet activity and download records for your accountant, an internal audit or your own month-end review. CSV files open directly in Excel, so your accounts team keeps working the way they already do."
          }
        }
      ]
    }
  ]
}
```

**Schema notes:**
- `offers` is deliberately **omitted**. The current live page emits `offers: { "@type": "Offer", availability: "PreOrder" }` — remove it. With Request Pricing only, there is no price to declare and a `PreOrder` offer misrepresents the product to Google and to AI answer engines.
- `aggregateRating` and `review` are deliberately **omitted** until `[ADD REAL CUSTOMER QUOTE]` is real and written permission exists. Emitting fake review markup is a manual-action risk.
- No `BreadcrumbList` on the homepage — there is no trail above the root.
- `FAQPage` question names must match the visible H3 text word for word.

---

## Placeholders to fill before publishing this page

| # | Placeholder | Where | Owner |
|---|---|---|---|
| 1 | `[ADD REAL CUSTOMER QUOTE — name, business, city, fleet size]` | Proof section | Sales / founder |
| 2 | `[ADD REAL METRIC — verifiable number of vehicles or trips]` | Proof section | Enquiries → engineering for the real figure |
| 3 | `[ADD REAL CUSTOMER LOGO]` | Proof section | Sales (written permission required) |
| 4 | `[ADD REAL CASE NOTE]` | Proof section | Sales |
| 5 | `[CONFIRM WITH PRODUCT TEAM: driver batta and night halt as named cost lines + printable duty slip]` | FAQ 5 | Product |
| 6 | `[CONFIRM WITH PRODUCT TEAM: exact list of available report types]` | FAQ 6 | Product |
| 7 | Real screenshots of Add Vehicle, Trips, Overview, Reports, Maintenance, Fuel screens with Indian plates | Image slots 3–8 | Design |
| 8 | Decision: publish without the Proof section, or hold the page | Proof section | Founder |
