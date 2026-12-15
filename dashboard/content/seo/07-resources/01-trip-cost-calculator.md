# `/resources/trip-cost-calculator` — Trip Cost Calculator

> **Tool template (P1).** Includes complete copy, developer-ready interactive field spec, exact JS/TS formulas, editable defaults with `[CONFIRM WITH PRODUCT TEAM: ...]` placeholders, assumptions, FAQ and CTA mapping the pain to `/features/fuel-running-costs`.

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/resources/trip-cost-calculator` |
| **Primary keyword** | trip cost calculator |
| **Secondary keywords** | tour trip cost calculator India · bus trip costing calculator · per km trip cost calculator |
| **Search intent** | Tool / informational (TOFU) — operator wants to calculate total, per-km and per-seat cost for a tour or charter trip |
| **Title tag** | `Trip Cost Calculator for Indian Fleets \| Travora` (**48 chars**) |
| **Meta description** | `Calculate tour and charter trip costs in ₹ and km: fuel, tolls, parking, driver batta, night halt, permits and per-seat cost. Free Indian fleet tool.` (**151 chars**) |
| **H1** | Trip cost calculator — estimate fuel, batta, tolls and per-seat cost in ₹ |
| **Primary CTA** | **Book a Demo** → `/book-demo` |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO

# H1 — Trip cost calculator — estimate fuel, batta, tolls and per-seat cost in ₹

**Answer block:**

Quoting a tempo traveller, coach or sedan trip from memory leaves out toll hikes, night halts and state border permits. Enter your route distance in km, vehicle mileage (km/L), diesel price (₹/L), tolls, parking, driver batta, night halt, permits and per-km vehicle running allowance to see total trip cost, cost per km and cost per seat instantly.

**Buttons:** `Book a Demo` · `Explore features`

---

### H2 — Interactive tool specification (for implementation)

> **Developer note:** Keep all inputs editable client-side with zero backend calls. Do not hardcode "recommended market prices" as facts; mark initial input values clearly in the UI as **Example / editable inputs — replace with your route's real figures**. Confirm initial placeholder values before launch: `[CONFIRM WITH PRODUCT TEAM: standard default values for diesel price, mileage, driver batta rate, maintenance/running cost per km, permit and state tax assumptions]`.

#### Input fields

| Field key | Label | Unit | Type | Validation | Initial editable placeholder |
|---|---|---|---|---|---|
| `distance` | Total trip distance (round trip) | km | `number` | `> 0` | `[CONFIRM: sample km, e.g. 500]` |
| `kmpl` | Fuel mileage / efficiency | km/L | `number` | `> 0` | `[CONFIRM: sample km/L]` |
| `pricePerLitre` | Fuel / diesel price | ₹/L | `number` | `>= 0` | `[CONFIRM: sample ₹/L]` |
| `tolls` | Highway & FASTag tolls | ₹ | `number` | `>= 0` | `0` (editable) |
| `parking` | Parking & entry fees | ₹ | `number` | `>= 0` | `0` (editable) |
| `batta` | Driver batta per day | ₹/day | `number` | `>= 0` | `[CONFIRM: sample daily batta]` |
| `driverDays` | Trip duration (driver days) | days | `number` | `>= 0` | `1` (editable) |
| `nightHalt` | Night halt allowance (total) | ₹ | `number` | `>= 0` | `0` (editable) |
| `permits` | State permits & border taxes | ₹ | `number` | `>= 0` | `0` (editable) |
| `perKmRate` | Vehicle running / wear rate (optional) | ₹/km | `number` | `>= 0` | `0` (editable) |
| `seats` | Passenger seats (for per-seat split) | seats | `number` | `>= 1` | `[CONFIRM: sample seats, e.g. 17]` |

#### Exact calculation formulas

```ts
// Guard against division by zero in UI
const fuelLitres = kmpl > 0 ? distance / kmpl : 0;
const fuelCost = fuelLitres * pricePerLitre;
const driverBattaTotal = driverDays * batta;
const vehicleRunningCost = distance * perKmRate;

const totalTripCost =
  fuelCost +
  tolls +
  parking +
  driverBattaTotal +
  nightHalt +
  permits +
  vehicleRunningCost;

const costPerKm = distance > 0 ? totalTripCost / distance : 0;
const costPerSeat = seats > 0 ? totalTripCost / seats : 0;
```

#### Outputs displayed

1. **Estimated fuel required** (`fuelLitres.toFixed(1)` L)
2. **Fuel cost** (`₹` formatted in `en-IN`)
3. **Driver batta total** (`driverDays × batta` in `₹`)
4. **Vehicle running allowance** (`distance × perKmRate` in `₹`)
5. **Fixed trip extras** (`tolls + parking + nightHalt + permits` in `₹`)
6. **Total trip cost** (`₹`)
7. **Cost per km** (`₹/km`)
8. **Cost per seat** (`₹/seat`)
9. **Copy summary / Print quote sheet** button (copies plain-text cost breakdown without margins or GST)

---

### H2 — How the calculator works (formula breakdown)

- **Fuel cost:** Divides total round-trip kilometres (including empty dead-head return km) by your vehicle's real-world mileage (`km/L`), then multiplies by the fuel price (`₹/L`).
- **Driver allowances:** Multiplies daily driver batta by total duty days, then adds any night halt allowance.
- **Route & statutory extras:** Adds FASTag tolls, city or attraction parking, and inter-state entry permits or border taxes.
- **Vehicle running allowance:** Multiplies total distance by your per-km tyre, oil and maintenance reserve (`₹/km`) so wear and tear is not treated as free.
- **Unit economics:** Divides the total trip cost by distance for `₹/km` and by seat count for `₹/seat` — giving you a clear cost floor before you add your operator margin and applicable taxes.

---

### H2 — Assumptions and what this calculator excludes

- **Cost floor only:** Output shows estimated operating cost, not your selling price. Add your profit margin and applicable GST separately in your billing tool.
- **Hill and AC load:** Mileage drops on ghat roads, heavy traffic and full AC operation; use realistic route km/L rather than brochure figures.
- **Dead-head kilometres:** Always enter garage-to-garage distance, not just passenger pickup-to-drop distance.
- **No saved history here:** Calculations run locally in your browser and reset on refresh unless you record actual expenses inside an operations system.

---

### H2 — Stop calculating trips one by one after the trip ends

You just built a trip cost estimate by hand. Once vehicles actually go on the road, keeping track of what diesel and running costs each tempo traveller or coach actually incurred across the month is where notebooks fall behind. See how Travora records [fuel and running cost tracking](/features/fuel-running-costs) per vehicle alongside [fleet software for tour operators](/solutions/tour-operators).

---

### H2 — Frequently asked questions

#### H3 — How do I calculate per-km trip cost for a tempo traveller or bus?
Add total fuel cost, tolls, parking, total driver batta, night halt, state permits and any per-km maintenance reserve, then divide the total by total garage-to-garage kilometres. Include empty return legs so your per-km cost reflects the full operational run rather than passenger distance alone.

#### H3 — Should I include dead-head or empty return kilometres?
Yes. Fuel, driver time and tyre wear still happen when a vehicle drives empty to a pickup point or returns empty to the depot after dropping a group. Entering full garage-to-garage distance keeps your trip cost floor accurate and prevents under-quoting one-way charters.

#### H3 — Does this calculator add operator margin or GST automatically?
No. The tool calculates estimated operating cost (`₹` total, `₹/km` and `₹/seat`) so you know your break-even floor. Your profit margin, agent commission and GST treatment belong in your commercial quote and accounting software, as tax applicability varies by service structure.

#### H3 — What should I enter in the vehicle running cost per km field?
Enter your internal per-km reserve covering routine servicing, oil, tyres and wear-and-tear, or leave it at zero if you only want direct out-of-pocket trip cash flow. Including a realistic per-km reserve helps avoid mistaking gross cash left after diesel for true trip profit.

#### H3 — Does Travora store trip fuel and running costs automatically?
Travora logs fuel and running costs against vehicles inside your operations workspace so you can review spend across trips and export CSV reports at month end. Note that Travora does not generate customer invoices or calculate automatic package selling prices for you.

---

### H2 — FINAL CTA BLOCK

**Heading:** Want running costs logged against every vehicle, not lost in slips?
**Body:** Book a demo to see how Travora tracks fuel entries, running costs, trips and CSV exports in one place.
**Button:** `Book a Demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header | `Book a Demo` | `/book-demo` |
| 2 | Hero primary | `Book a Demo` | `/book-demo` |
| 3 | Hero secondary | `Explore features` | `/features` |
| 4 | Post-tool feature bridge | `fuel and running cost tracking` | `/features/fuel-running-costs` |
| 5 | Final CTA block | `Book a Demo` | `/book-demo` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `fuel and running cost tracking` | `/features/fuel-running-costs` |
| `fleet software for tour operators` | `/solutions/tour-operators` |
| `fleet management guides and templates` | `/resources` |
| `fleet reporting software` | `/features/reports-csv-exports` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | Tool preview | Clean UI diagram showing inputs (km, km/L, ₹/L, tolls, batta, permits) flowing into Total Trip Cost, ₹/km and ₹/seat cards. | `Trip cost calculator inputs and outputs in rupees and kilometres for Indian fleet operators` |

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
        { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://travora.anythingventures.in/resources" },
        { "@type": "ListItem", "position": 3, "name": "Trip Cost Calculator", "item": "https://travora.anythingventures.in/resources/trip-cost-calculator" }
      ]
    },
    {
      "@type": "HowTo",
      "name": "How to calculate tour or charter trip cost in India",
      "step": [
        { "@type": "HowToStep", "name": "Enter garage-to-garage distance and mileage", "text": "Divide total round-trip km by real-world km/L to get estimated fuel litres." },
        { "@type": "HowToStep", "name": "Multiply by local diesel price", "text": "Multiply estimated litres by ₹/L fuel price to get fuel cost." },
        { "@type": "HowToStep", "name": "Add route, driver and vehicle costs", "text": "Add tolls, parking, driver batta per day, night halt, state permits and per-km running allowance." },
        { "@type": "HowToStep", "name": "Review per-km and per-seat cost", "text": "Divide total trip cost by distance and seat count before adding margin." }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY"
    }
  ]
}
```
