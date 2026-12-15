# `/features/fleet-overview-live-map` — Fleet Overview and Live Map

## Page spec

| Field | Value |
|-------|-------|
| **URL slug** | `/features/fleet-overview-live-map` |
| **Primary keyword** | fleet tracking dashboard |
| **Secondary keywords** | live vehicle tracking India · fleet status dashboard · fleet visibility software |
| **Search intent** | Commercial — an operator wants to stop guessing where vehicles are |
| **Title tag** | `Fleet Tracking Dashboard & Live Map \| Travora` (**45 chars**) |
| **Meta description** | `See every vehicle, its status and where it is while a trip is running. Travora's fleet overview and live map answers the question without a phone call.` (**151 chars**) |
| **H1** | Fleet overview and live map — answer "where is it and is it free?" without a phone call |
| **Body length** | ~760 words |
| **Primary CTA** | **Book a Demo** → `/book-demo` |
| **Secondary CTA** | **Explore features** → `/features` |

---

## Copy

### HERO

# H1 — Fleet overview and live map — answer "where is it and is it free?" without a phone call

**Answer block:**

The Travora fleet overview puts every vehicle, its operational status and the trips running right now on one screen, with a map of the vehicles reporting during those trips. Instead of ringing the driver, the dispatcher looks at the screen. If you have ever told a customer "let me check and call you back", this is the page that stops that happening.

**Buttons:** `Book a Demo` · `Explore features`

---

### H2 — The problem: one question, asked forty times a day

Every dispatch desk in the country runs on the same question. *Where is that vehicle, and is it free?*

Answering it means the dispatcher rings the driver, the driver does not pick up because they are on the road, the dispatcher rings the driver's colleague, and the customer waits. Meanwhile nobody in the office can say with confidence which vehicles are busy this evening without opening a spreadsheet that may or may not have been updated.

That uncertainty has a cost you can feel but rarely write down: commitments made to customers you cannot keep, vehicles sitting idle while someone else's trip is given a hired coach, and a dispatcher who is the single point of failure for the entire day.

---

### H2 — What the fleet overview shows

#### H3 — Every vehicle and its status, on one screen
Your full fleet sits in one view with the status of each vehicle, so the answer to "what is free?" is a glance instead of an investigation. The same view covers tempo travellers, mini buses, coaches, sedans and SUVs, because they all live in the same register.

#### H3 — A live map of vehicles reporting in
While a trip is running, the vehicle's position appears on the map alongside the other vehicles currently reporting. Operators use this to see, at a glance, which part of the operation is moving and which part has gone quiet.

#### H3 — Active dispatches beside the map
The running trips sit next to the map, so a position is never just a dot. You can see the trip a vehicle belongs to, the vehicle plate against it, and the current state of that dispatch.

#### H3 — One picture for the whole office
Because it is a browser screen, not a phone in one person's pocket, the office manager, the dispatcher and the owner are all looking at the same fleet. Two people no longer work from two versions of the truth.

---

### H2 — How a vehicle ends up on the map

Read this before you buy anything that claims to track your fleet.

Travora is **not** a GPS device and nothing is fitted to your vehicles. A vehicle appears on the map when the driver's mobile app reports its position during a trip. No app reporting, no dot.

That is a deliberate design choice. It means no wiring, no hardware cost, no installation day, and no monthly device rental. It also means the map is only as current as your drivers' phones — so if continuous hardware tracking is essential to how you work, keep the tracker you already have and use Travora for the operations side: vehicles, drivers, trips, customers, costs, maintenance and reports.

**Dev-publish note:** this section must stay verbatim in spirit. Do not let anyone edit this page into a claim of "real-time GPS tracking", and do not use a screenshot of the current `OverviewView.tsx` map as evidence — those markers are demo offsets, not telemetry.

---

### H2 — A day in the life

It is 6:40 am on a Saturday in high season. A travel agent calls: she needs a 17-seater for a Munnar pickup at 9 am because her regular vehicle has a mechanical problem.

The dispatcher opens the fleet overview. The status list shows two tempo travellers not on any trip today. The map shows the vehicles that have already started moving. One of the free vehicles is due back from a night halt, the other was serviced yesterday.

She assigns the serviced vehicle to a new trip, picks the driver who is available, and confirms to the agent at 6:47 am. Seven minutes, no phone calls to three different drivers, and no reliance on her memory of where everyone was yesterday.

---

### H2 — Who gets the most out of this

- **Owners of 5–50 vehicle fleets** who currently answer this question by phone
- **Charter and tour dispatch desks** working from a whiteboard or a sheet
- **Chauffeur and corporate transport supervisors** coordinating the same morning peak every day

If you run a single vehicle and drive it yourself, this screen will not change your day. Be honest with yourself about that before booking a demo.

---

### H2 — Related features

- [driver app for transport companies](#) — the app that reports positions is the same one your drivers use for trip details
- [trip scheduling software](#) — trips are what the overview is showing you
- [fleet reporting software](#) — turn a month of fleet activity into a file

---

### H2 — Frequently asked questions

#### H3 — What is a fleet tracking dashboard?
A fleet tracking dashboard is a single screen showing where your vehicles are and what state they are in, so the office does not have to phone drivers to find out. Travora combines the vehicle list, each vehicle's status, the live map and the currently running dispatches in one view.

#### H3 — Does Travora need a GPS device fitted to my vehicles?
No. Nothing is installed in your vehicles and there is no device rental. Positions are reported by the driver's mobile app during a trip. If you already own a GPS tracker, keep it — Travora handles the operations side around it rather than replacing your hardware.

#### H3 — Will a vehicle show on the map if the driver's app is closed?
No. A vehicle appears on the map only while the driver's app is reporting during a trip. If the app is closed, or the driver is not on a trip, the vehicle still appears in your fleet list with its status but not as a live position on the map.

#### H3 — Can I see more than one branch or depot in one account?
Travora is organised into organisation-level workspaces. `[CONFIRM WITH PRODUCT TEAM: can one operator run multiple branches or depots in a single account, and can each branch see only its own vehicles?]` Until that is confirmed, treat the overview as showing the fleet of one organisation.

#### H3 — Does the map keep a history of where a vehicle went?
Travora records vehicle positions during trips. `[CONFIRM WITH PRODUCT TEAM: is that position history shown inside the dashboard, or is it only available through the telemetry API used by the product?]` Do not promise customers a trip-replay view until this is confirmed from the product side.

---

### H2 — FINAL CTA BLOCK

**Heading:** Stop asking where the vehicles are
**Body:** Book a demo and we will open the fleet overview on a fleet that looks like yours — your vehicle types, your trip pattern.
**Button:** `Book a Demo`

---

## CTA plan

| # | Placement | Wording | Target |
|---|-----------|---------|--------|
| 1 | Header | `Book a Demo` | `/book-demo` |
| 2 | Hero primary | `Book a Demo` | `/book-demo` |
| 3 | Hero secondary | `Explore features` | `/features` |
| 4 | After "Who gets the most out of this" | `Book a Demo` | `/book-demo` |
| 5 | Final CTA block | `Book a Demo` | `/book-demo` |

---

## Internal links (exact anchor text)

| Anchor text | Destination |
|---|---|
| `driver app for transport companies` | `/features/driver-mobile-app` |
| `trip scheduling software` | `/features/trip-scheduling-dispatch` |
| `fleet reporting software` | `/features/reports-csv-exports` |
| `charter bus fleet software` | `/solutions/charter-bus-companies` |
| `fleet management software features` | `/features` |

---

## Images

| # | Where | Description | Alt text |
|---|-------|-------------|----------|
| 1 | Hero | Real screenshot of the overview screen: status list, map panel, active dispatch list. If the map shows demo offsets, replace the map area with a clean "positions reported by the driver app" panel rather than shipping a fake map. | `Travora fleet overview screen with vehicle status list and live map of vehicles reporting during trips` |
| 2 | How a vehicle ends up on the map | Simple three-step diagram: driver's phone → app reports position → position on the overview map. No satellite, no device, no antenna icon. | `Diagram showing a vehicle position travelling from the driver app to the Travora fleet map during a trip` |
| 3 | Day in the life | Real screenshot of the Add Trip flow with a vehicle and driver selected. | `Creating a trip in Travora with a tempo traveller and a driver assigned` |
| 4 | Related features | No image. | — |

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
        { "@type": "ListItem", "position": 2, "name": "Features", "item": "https://travora.anythingventures.in/features" },
        { "@type": "ListItem", "position": 3, "name": "Fleet Overview and Live Map", "item": "https://travora.anythingventures.in/features/fleet-overview-live-map" }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://travora.anythingventures.in/#software",
      "name": "Travora",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web browser, Android, iOS",
      "url": "https://travora.anythingventures.in/",
      "isPartOf": { "@id": "https://travora.anythingventures.in/#software" },
      "featureList": ["Fleet overview", "Live vehicle map", "Vehicle status", "Active dispatch list"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": "GENERATED FROM THE PAGE FAQ ARRAY — see the hub page note"
    }
  ]
}
```

`offers` omitted (Request Pricing only). `FAQPage` is array-generated, never hand-written.
