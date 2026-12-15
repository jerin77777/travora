import type { FaqItem } from '@/components/marketing/PageSections';

export interface FeaturePageData {
  slug: string;
  name: string;
  primaryKeyword: string;
  title: string;
  description: string;
  h1: string;
  answerBlock: string;
  symptom: string;
  problemTitle: string;
  problemParagraphs: string[];
  capabilitiesTitle: string;
  capabilities: { heading: string; body: string }[];
  honestyNote?: { heading: string; body: string };
  dayInLife: string;
  whoFor: string[];
  relatedLinks: { label: string; href: string }[];
  faqs: FaqItem[];
}

export const FEATURE_PAGES: FeaturePageData[] = [
  {
    slug: 'fleet-overview-live-map',
    name: 'Fleet overview and live map',
    primaryKeyword: 'fleet tracking dashboard',
    title: 'Fleet Tracking Dashboard & Live Map',
    description:
      'See every vehicle, its status and where it is while a trip is running. Travora’s fleet overview and live map answers the question without a phone call.',
    h1: 'Fleet overview and live map — answer "where is it and is it free?" without a phone call',
    answerBlock:
      'The Travora fleet overview puts every vehicle, its operational status and the trips running right now on one screen, with a map of vehicles reporting during active trips. Instead of ringing three drivers, the dispatcher checks one shared browser view.',
    symptom: 'Nobody can say where a vehicle is or whether it is free',
    problemTitle: 'The problem: one question asked forty times a day',
    problemParagraphs: [
      'Every dispatch desk runs on the same question: where is that vehicle, and is it free? Answering it by phone means calling drivers on the road, checking scattered sheets, and making customers wait.',
      'That uncertainty causes late commitments, idle vehicles sitting unused, and a dispatcher acting as the single point of failure for the entire day.',
    ],
    capabilitiesTitle: 'What the fleet overview shows',
    capabilities: [
      {
        heading: 'Every vehicle and its status on one screen',
        body: 'Tempo travellers, mini buses, coaches, sedans and SUVs sit in one view with their current operational status, so "what is free?" is a glance instead of an investigation.',
      },
      {
        heading: 'A live map of vehicles reporting in',
        body: 'While a trip is running, the vehicle’s position appears on the map alongside other vehicles currently reporting from the driver mobile app.',
      },
      {
        heading: 'Active dispatches beside the map',
        body: 'Running trips sit alongside the map so you can see the trip, plate number and dispatch status together rather than an isolated dot.',
      },
      {
        heading: 'One shared picture for the office',
        body: 'Because it is a browser workspace, the owner, office manager and dispatcher all see the same live state.',
      },
    ],
    honestyNote: {
      heading: 'How a vehicle ends up on the map (no GPS hardware)',
      body: 'Travora does not install GPS devices in vehicles. Positions are reported by the companion driver mobile app while a trip is running. If continuous hardware tracking when the app is closed is essential, keep your existing hardware tracker separately and run Travora for operations.',
    },
    dayInLife:
      'At 6:40 am on a Saturday, a travel agent calls needing a 17-seater for a 9 am pickup. The dispatcher opens the fleet overview, sees two tempo travellers free, checks which one cleared workshop maintenance yesterday, assigns the vehicle and driver, and confirms in seven minutes without ringing three drivers.',
    whoFor: [
      'Owners of 5–50+ vehicle fleets who currently check availability by phone',
      'Tour and charter dispatch desks moving off whiteboards or Excel',
      'Chauffeur and corporate transport supervisors managing morning peaks',
    ],
    relatedLinks: [
      { label: 'driver app for transport companies', href: '/features/driver-mobile-app' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
    ],
    faqs: [
      {
        question: 'What is a fleet tracking dashboard?',
        answer:
          'A fleet tracking dashboard is a single screen showing where your vehicles are and what state they are in, so the office does not have to phone drivers to find out. Travora combines the vehicle list, each vehicle’s status, the live map and running dispatches in one view.',
      },
      {
        question: 'Does Travora need a GPS device fitted to my vehicles?',
        answer:
          'No. Nothing is installed in your vehicles and there is no device rental. Positions are reported by the driver’s mobile app during a trip. If you already own a GPS tracker, keep it — Travora handles the operations side separately.',
      },
      {
        question: 'Will a vehicle show on the map if the driver’s app is closed?',
        answer:
          'No. A vehicle appears on the map only while the driver’s app is reporting during a trip. When the app is closed or off-trip, the vehicle still appears in your fleet register with its operational status.',
      },
    ],
  },
  {
    slug: 'vehicle-management',
    name: 'Vehicle management',
    primaryKeyword: 'vehicle management software',
    title: 'Vehicle Management Software for Fleets',
    description:
      'Keep number plate, make, model, seating capacity, availability and status for every tempo traveller, coach and cab in one fleet register. Book a demo.',
    h1: 'Vehicle management software — one register for every tempo traveller, coach and cab you run',
    answerBlock:
      'Travora keeps a clean profile for every vehicle you operate: number plate, make and model, seating capacity, availability and current status. When someone asks how many 17-seaters are free on the 14th, you answer in ten seconds instead of opening three spreadsheets.',
    symptom: 'The vehicle list exists in three places and none of them agree',
    problemTitle: 'The problem: your fleet list is a person, not a system',
    problemParagraphs: [
      'In many transport businesses, the real fleet register lives in one coordinator’s head and an old Excel tab. When they take leave or a second sheet is created for hired-in peak-season coaches, versions drift apart.',
      'One typo in a plate number or an outdated availability flag causes missed bookings or unsuitable vehicles sent to groups.',
    ],
    capabilitiesTitle: 'What a vehicle profile holds',
    capabilities: [
      {
        heading: 'Vehicle identity',
        body: 'Number plate, make and model in one structured register so each vehicle has a single clean record without duplicate formatting.',
      },
      {
        heading: 'Seating capacity',
        body: 'Filter your fleet by seat count when a group of 12, 17 or 40 requests a quote so you match capacity accurately.',
      },
      {
        heading: 'Availability and operational status',
        body: 'Separate long-term availability from day-to-day status — active, in service or assigned — so dispatchers never commit a vehicle sitting in the workshop.',
      },
      {
        heading: 'Mixed fleets in one place',
        body: 'Manage tempo travellers, mini buses, full coaches, sedans and SUVs together in a single searchable fleet register.',
      },
    ],
    honestyNote: {
      heading: 'Confirm statutory expiry fields in your demo',
      body: 'If your operation specifically requires automated expiry alerts for permits, fitness certificates, insurance and PUC dates, confirm exact field coverage during your live Travora demo.',
    },
    dayInLife:
      'A corporate client requests four days for thirty-two passengers across two pickups. The owner filters the register by capacity, sees six suitable vehicles, rules out two committed elsewhere and one in the workshop, and confirms availability the same afternoon.',
    whoFor: [
      'Tour operators running mixed tempo travellers, coaches and sedans',
      'Charter bus companies coordinating owned and attached vehicles',
      'Operators replacing multi-tab Excel fleet sheets',
    ],
    relatedLinks: [
      { label: 'vehicle maintenance tracking software', href: '/features/maintenance-tracking' },
      { label: 'fuel and running cost tracking', href: '/features/fuel-running-costs' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
    ],
    faqs: [
      {
        question: 'Can I track tempo travellers, coaches and sedans in the same register?',
        answer:
          'Yes. Vehicle type and seating capacity are fields on the vehicle profile, so your entire mixed fleet lives in one register without separate spreadsheets or plans.',
      },
      {
        question: 'Can I export my vehicle list to a spreadsheet?',
        answer:
          'Yes. Travora supports CSV exports so you can share your vehicle roster or review operational records offline whenever needed.',
      },
      {
        question: 'Does Travora track PUC, permit and fitness certificate expiries?',
        answer:
          'Confirm exact compliance date fields and alert behaviour during your live product demonstration so you know exactly what is stored inside the vehicle profile today.',
      },
    ],
  },
  {
    slug: 'driver-management',
    name: 'Driver and chauffeur management',
    primaryKeyword: 'driver management software',
    title: 'Driver & Chauffeur Management Software',
    description:
      'Keep chauffeur profiles, availability and trip assignment history in one roster. Built for Indian tour, charter and cab operators.',
    h1: 'Driver management software — know who is free, who is on trip, and who drove last week',
    answerBlock:
      'Travora keeps your driver and chauffeur profiles, availability and trip assignment history in one shared roster. Stop checking phone contacts and WhatsApp chats to remember who worked Sunday or who is clear for tomorrow’s early airport run.',
    symptom: 'You are not sure who is free, or who worked last Sunday',
    problemTitle: 'The problem: driver allocation lives in one person’s phone',
    problemParagraphs: [
      'When driver availability lives in phone calls and memory, two dispatchers accidentally promise the same driver to two trips, or nobody remembers which chauffeur completed a corporate client’s pickup last month.',
    ],
    capabilitiesTitle: 'How Travora organises drivers and chauffeurs',
    capabilities: [
      {
        heading: 'Central driver roster',
        body: 'Keep active chauffeur profiles, contact details and status in one shared workspace accessible to the whole dispatch desk.',
      },
      {
        heading: 'Availability visibility',
        body: 'See who is available versus assigned to an active trip before confirming early-morning pickups or multi-day outstation tours.',
      },
      {
        heading: 'Assignment history per driver',
        body: 'Every trip a driver handles stays linked to their record, making client follow-ups and audit checks straightforward.',
      },
      {
        heading: 'Connected to the driver mobile app',
        body: 'Drivers receive trip details on the companion app instead of calling the office repeatedly for pickup instructions.',
      },
    ],
    dayInLife:
      'A regular corporate account calls asking for the same chauffeur who drove their director last Tuesday. Instead of calling three supervisors, the coordinator checks the trip and driver record in seconds and assigns him directly.',
    whoFor: [
      'Chauffeur services running airport transfers and VIP bookings',
      'Tour and charter operators rotating drivers across long routes',
      'Corporate transport teams needing clear driver allocation logs',
    ],
    relatedLinks: [
      { label: 'driver app for transport companies', href: '/features/driver-mobile-app' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'driver assignment sheet', href: '/resources/driver-assignment-sheet' },
      { label: 'chauffeur management software', href: '/solutions/chauffeur-services' },
    ],
    faqs: [
      {
        question: 'Can we see which trips a specific driver completed last month?',
        answer:
          'Yes. Trip records remain linked to both the assigned vehicle and driver, and operational reporting with CSV exports makes monthly review simple.',
      },
      {
        question: 'Does Travora handle driver payroll or batta settlements?',
        answer:
          'Travora logs operational records and supports CSV exports, while payroll calculation and statutory accounting remain in your separate accounting tool. Confirm named expense line options during a demo.',
      },
      {
        question: 'Does Travora send licence expiry alerts?',
        answer:
          'Confirm licence field storage and whether automated expiry alerts are enabled in your workspace during a live product demonstration.',
      },
    ],
  },
  {
    slug: 'driver-mobile-app',
    name: 'Driver mobile app',
    primaryKeyword: 'driver app for transport companies',
    title: 'Driver App for Transport Companies',
    description:
      'Give chauffeurs a companion mobile experience connected to trip assignments and live position reporting during active trips. No GPS hardware needed.',
    h1: 'Driver app for transport companies — clear trip details and live positions without hardware',
    answerBlock:
      'The Travora driver mobile app gives chauffeurs a companion experience connected to their trip information while reporting vehicle position during active trips back to the fleet overview map. Fewer 6 am phone calls to the office, and no GPS device installation.',
    symptom: 'Drivers keep ringing the office for the pickup address',
    problemTitle: 'The problem: WhatsApp messages get buried by 6 am',
    problemParagraphs: [
      'Sending pickup addresses and times via chat means drivers scroll through group messages or call the dispatcher repeatedly on departure morning — while the office still has no visibility once the vehicle leaves the depot.',
    ],
    capabilitiesTitle: 'What the driver companion experience covers',
    capabilities: [
      {
        heading: 'Connected to assigned trips',
        body: 'Chauffeurs see the trip information assigned to them from the dispatch desk instead of relying on fragmented text messages.',
      },
      {
        heading: 'Live position pings during trips',
        body: 'While a trip is running, the driver app sends GPS pings to Travora so the office sees active vehicle positions on the fleet overview map.',
      },
      {
        heading: 'Zero vehicle wiring or device rental',
        body: 'Runs on the driver’s phone rather than requiring hardwired GPS boxes inside every coach or cab.',
      },
    ],
    honestyNote: {
      heading: 'Confirm exact app screens and platform availability in your demo',
      body: 'Exact screen flows, offline caching behaviour, driver edit permissions and Android/iOS distribution details are walked through live during a Travora demonstration.',
    },
    dayInLife:
      'Before a 5 am airport pickup, the chauffeur checks his assigned trip details on his phone without waking the dispatcher, and once the trip starts, the office sees the cab moving on the overview map.',
    whoFor: [
      'Operators tired of 6 am pickup-address phone calls',
      'Fleets wanting trip-time live map visibility without buying GPS hardware',
      'Chauffeur and corporate commute teams coordinating daily rosters',
    ],
    relatedLinks: [
      { label: 'fleet tracking dashboard', href: '/features/fleet-overview-live-map' },
      { label: 'driver management software', href: '/features/driver-management' },
      { label: 'corporate transport management software', href: '/solutions/corporate-transport' },
    ],
    faqs: [
      {
        question: 'Does the driver app track drivers when they are off duty?',
        answer:
          'No. Positions are reported for the live fleet overview while a trip is running in the driver app, rather than continuous 24/7 hardware tracking.',
      },
      {
        question: 'Can we preview the driver app before rolling it out?',
        answer:
          'Yes. During a Travora demo, we walk through the driver companion experience and confirm Android/iOS availability and distribution steps for your fleet.',
      },
      {
        question: 'Does it replace fitted AIS-140 GPS hardware?',
        answer:
          'No. Travora is not AIS-140 hardware or telematics. If a government or corporate contract requires certified fitted GPS devices, keep your hardware vendor separately.',
      },
    ],
  },
  {
    slug: 'trip-scheduling-dispatch',
    name: 'Trip scheduling and dispatch',
    primaryKeyword: 'trip scheduling software',
    title: 'Trip Scheduling & Dispatch Software',
    description:
      'Schedule trips, assign vehicles and chauffeurs, and track active operations in one shared dispatch board built for Indian tour and charter fleets.',
    h1: 'Trip scheduling software — coordinate vehicles, drivers and bookings without collisions',
    answerBlock:
      'Travora’s trip scheduling and dispatch brings trip details, customer records, assigned vehicles and chauffeurs into one operational view. Stop maintaining separate trip tabs and vehicle tabs that never check each other before peak-season Saturdays.',
    symptom: 'Two trips get the same vehicle on a peak weekend',
    problemTitle: 'The problem: the trip sheet and the vehicle sheet never meet',
    problemParagraphs: [
      'Most Saturday dispatch disasters happen because bookings live in one document, vehicle availability in another, and driver promises in someone’s phone.',
    ],
    capabilitiesTitle: 'How dispatch works in Travora',
    capabilities: [
      {
        heading: 'Structured trip records',
        body: 'Capture pickup, drop, schedule timing and customer details in one record visible across the whole operations team.',
      },
      {
        heading: 'Direct vehicle and chauffeur assignment',
        body: 'Attach both the vehicle and assigned driver directly to the trip so everyone sees who is taking which coach or cab.',
      },
      {
        heading: 'Live status visibility',
        body: 'Monitor scheduled, running and completed trips alongside vehicle status on your fleet overview.',
      },
    ],
    honestyNote: {
      heading: 'Note on conflict warnings and recurring schedules',
      body: 'Travora schedules trips and assignments manually rather than auto-optimising multi-stop routes. Confirm current overlap warning behaviour and recurring contract trip handling during your demo.',
    },
    dayInLife:
      'When a regular travel agent moves a Munnar group from Friday to Saturday, the dispatcher updates the trip record once, confirms vehicle and driver assignment in the same workspace, and avoids double-booking the weekend fleet.',
    whoFor: [
      'Tour operators managing peak-season weekend departures',
      'Charter bus companies coordinating overlapping group contracts',
      'Chauffeur desks dispatching daily airport and city runs',
    ],
    relatedLinks: [
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'customer management software for transport', href: '/features/customer-management' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
      { label: 'driver assignment sheet', href: '/resources/driver-assignment-sheet' },
    ],
    faqs: [
      {
        question: 'Does Travora automatically assign the nearest vehicle or optimise routes?',
        answer:
          'No. Travora is an operations and dispatch workspace where your team schedules trips and assigns vehicles and drivers directly rather than running automated routing algorithms.',
      },
      {
        question: 'Does Travora warn if the same vehicle is booked twice?',
        answer:
          'Confirm exact double-booking warning and overlap guard behaviour with our team during your live product walkthrough so you can verify how your dispatch workflow handles peak weekends.',
      },
      {
        question: 'Can we export trip history at month end?',
        answer:
          'Yes. Trip records can be exported via CSV from the Reports tab for client reviews, audits or billing handoffs.',
      },
    ],
  },
  {
    slug: 'customer-management',
    name: 'Customer management',
    primaryKeyword: 'customer management software for transport',
    title: 'Customer Management Software for Transport',
    description:
      'Keep customer profiles, repeat travel agent records and trip booking history in one place so every enquiry has full context.',
    h1: 'Customer management software for transport — never treat a repeat agent like a stranger',
    answerBlock:
      'Travora keeps customer profiles, booking history and feedback alongside your trips. When a travel agent, corporate admin lead or repeat family calls to book again, your dispatch desk sees their past trips without digging through old notebooks.',
    symptom: 'Repeat customers and travel agents are served from memory',
    problemTitle: 'The problem: booking context is trapped in personal chat histories',
    problemParagraphs: [
      'When a repeat corporate client or travel agent calls a new coordinator, nobody knows what vehicles they booked last season or what feedback they left.',
    ],
    capabilitiesTitle: 'What customer management holds',
    capabilities: [
      {
        heading: 'Centralised customer directory',
        body: 'Store client profiles and contact details in your organisation workspace instead of personal phones.',
      },
      {
        heading: 'Connected booking history',
        body: 'View past and scheduled trips tied to each customer before confirming new requests.',
      },
      {
        heading: 'Feedback and CSV export',
        body: 'Keep service feedback connected to customers and export your customer list cleanly to CSV.',
      },
    ],
    dayInLife:
      'A travel agent who books twelve times a year calls for an urgent airport coach. The coordinator pulls up his customer profile, confirms his typical vehicle class from past bookings, and creates the new trip cleanly.',
    whoFor: [
      'Tour operators working with repeat travel agents and families',
      'Corporate transport providers managing ongoing company accounts',
      'Chauffeur services serving regular executive clients',
    ],
    relatedLinks: [
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'corporate transport management software', href: '/solutions/corporate-transport' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
    ],
    faqs: [
      {
        question: 'Does Travora include GST invoicing or payment tracking for customers?',
        answer:
          'No. Travora stores customer profiles, booking history and service feedback, and exports CSVs. Tax invoicing, payment reconciliation and GST filing remain in your separate accounting tool.',
      },
      {
        question: 'Can we export our customer list?',
        answer:
          'Yes. The Customers module supports CSV export alongside searchable customer records inside the dashboard.',
      },
      {
        question: 'Can we store GSTIN or billing terms on customer profiles?',
        answer:
          'Confirm the full list of customer profile fields available in your workspace during a live Travora product demonstration.',
      },
    ],
  },
  {
    slug: 'fuel-running-costs',
    name: 'Fuel and running costs',
    primaryKeyword: 'fuel and running cost tracking',
    title: 'Fuel & Running Cost Tracking Software',
    description:
      'Log diesel fill-ups and running expenses per vehicle in ₹ and km so you stop guessing which routes and vehicles cost more.',
    h1: 'Fuel and running cost tracking — know what every vehicle and route actually costs',
    answerBlock:
      'Travora lets your operations team log diesel fill-ups and running expenses directly against your fleet workspace. Instead of finding loose fuel slips in a glovebox at month end, keep vehicle spend organised and ready to export to CSV.',
    symptom: 'Diesel goes out but nobody can say what a route costs',
    problemTitle: 'The problem: expenses live in gloveboxes until month end',
    problemParagraphs: [
      'Without structured cost logging per vehicle, operators price next season’s packages from guesswork and only realise a route or older coach lost money months later.',
    ],
    capabilitiesTitle: 'How running costs stay organised',
    capabilities: [
      {
        heading: 'Fuel fill-ups logged against vehicles',
        body: 'Record fuel entries in one shared workspace rather than loose paper slips or unlinked notebooks.',
      },
      {
        heading: 'Per-vehicle spend visibility',
        body: 'Compare operating expenses across your fleet to spot unusually expensive vehicles early.',
      },
      {
        heading: 'Export-ready ledgers',
        body: 'Download fuel and running cost CSVs directly from Reports for your accountant or monthly profit review.',
      },
    ],
    honestyNote: {
      heading: 'Manual operational logging, not fuel-card or sensor telemetry',
      body: 'Travora records fuel and running cost entries entered by your team rather than reading tank sensors or syncing fuel cards. Try our free Trip Cost Calculator to estimate trip floors upfront.',
    },
    dayInLife:
      'After a four-day Coorg tour, diesel bills are logged into Travora the same afternoon the vehicle returns, giving the owner accurate per-vehicle expense records when pricing the next month’s bookings.',
    whoFor: [
      'Tour operators wanting real route cost evidence before quoting',
      'Charter bus companies tracking diesel spend across coaches',
      'Fleets reconciling monthly operating costs for accountants',
    ],
    relatedLinks: [
      { label: 'trip cost calculator', href: '/resources/trip-cost-calculator' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
    ],
    faqs: [
      {
        question: 'Does Travora read fuel levels from vehicle tank sensors?',
        answer:
          'No. Travora has no GPS hardware or fuel-sensor integration. Fuel fill-ups and running costs are recorded inside your workspace by your operations team.',
      },
      {
        question: 'Can we export monthly fuel logs to Excel?',
        answer:
          'Yes. From the Reports tab, you can export the Fuel ledger as a CSV file or download the combined Master Audit CSV.',
      },
      {
        question: 'Does Travora calculate cost per km or fuel efficiency automatically?',
        answer:
          'Confirm exact derived cost metrics and date-filter options shown in your workspace during a live Travora demonstration, or use our free Trip Cost Calculator for pre-trip estimates.',
      },
    ],
  },
  {
    slug: 'maintenance-tracking',
    name: 'Maintenance tracking',
    primaryKeyword: 'vehicle maintenance tracking software',
    title: 'Vehicle Maintenance Tracking Software',
    description:
      'Keep vehicle service records and maintenance status visible to dispatchers so an overdue tempo traveller or coach is never sent on a long route.',
    h1: 'Vehicle maintenance tracking software — keep service history next to dispatch',
    answerBlock:
      'Travora tracks vehicle maintenance records and service status inside the same fleet register your dispatchers use every day. When a vehicle goes to the workshop, everyone sees its status immediately instead of finding out after confirming a trip.',
    symptom: 'Service due dates live in the workshop’s register, not yours',
    problemTitle: 'The problem: dispatch confirms trips on vehicles sitting in the garage',
    problemParagraphs: [
      'When service records live in a mechanic’s folder, the dispatch desk only learns a vehicle is overdue or under repair when the driver calls on departure morning.',
    ],
    capabilitiesTitle: 'How Travora keeps maintenance visible',
    capabilities: [
      {
        heading: 'Service history per vehicle',
        body: 'Log maintenance activity against the vehicle profile so past repairs and servicing are easy to verify.',
      },
      {
        heading: 'Status aligned with dispatch',
        body: 'Vehicles marked in service are clearly visible across the fleet overview so dispatchers do not allocate them by mistake.',
      },
      {
        heading: 'Maintenance CSV exports',
        body: 'Export the Maintenance ledger from Reports for fleet upkeep audits and annual budgeting.',
      },
    ],
    honestyNote: {
      heading: 'Operational service tracking, not a workshop parts CMMS',
      body: 'Travora records maintenance history and vehicle service status; it does not manage spare-parts inventory or mechanic work-order routing. Use our free printable Vehicle Maintenance Checklist for depot pre-trip checks.',
    },
    dayInLife:
      'Before assigning a tempo traveller to a 300 km hill tour, the dispatcher checks its vehicle status and recent service record in Travora and selects a freshly serviced coach instead.',
    whoFor: [
      'Charter and tour fleets avoiding mid-trip highway breakdowns',
      'Supervisors tracking when vehicles entered and left the workshop',
      'Operators combining daily dispatch with basic service history',
    ],
    relatedLinks: [
      { label: 'vehicle maintenance checklist', href: '/resources/vehicle-maintenance-checklist' },
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'fuel and running cost tracking', href: '/features/fuel-running-costs' },
    ],
    faqs: [
      {
        question: 'Does Travora manage spare parts inventory or workshop job cards?',
        answer:
          'No. Travora keeps service history and operational availability status visible per vehicle for dispatchers and managers, rather than running mechanic work orders or spare-parts stockrooms.',
      },
      {
        question: 'Does Travora generate automatic service due reminders?',
        answer:
          'Confirm whether automated due-date reminders or manual post-service logging apply to your workflow during a live product walkthrough.',
      },
      {
        question: 'Can we export maintenance records?',
        answer:
          'Yes. You can export the Maintenance ledger or Master Audit CSV directly from the Reports tab.',
      },
    ],
  },
  {
    slug: 'reports-csv-exports',
    name: 'Operational reporting and CSV exports',
    primaryKeyword: 'fleet reporting software',
    title: 'Fleet Reporting Software & CSV Exports',
    description:
      'Export Trips, Drivers, Fuel, Maintenance, Feedback and Master Audit CSV reports without spending two days copy-pasting spreadsheets at month end.',
    h1: 'Fleet reporting software — month-end operational reports and CSV exports in seconds',
    answerBlock:
      'Travora turns your daily fleet records into structured operational views with one-click CSV exports. Switch between Trips, Drivers, Fuel, Maintenance and Feedback tabs to export individual ledgers, or download a combined Master Audit CSV for accounting and management reviews.',
    symptom: 'Month-end means two days of copy-paste into Excel',
    problemTitle: 'The problem: rebuilding the month from WhatsApp and paper slips',
    problemParagraphs: [
      'When trip sheets, fuel bills and workshop notes sit in different places, preparing a monthly summary for an owner, accountant or corporate client takes days and is rarely trusted.',
    ],
    capabilitiesTitle: 'Built-in reporting and exports',
    capabilities: [
      {
        heading: 'Export Tab CSV per ledger',
        body: 'Download dedicated CSV files for Trips, Drivers, Fuel, Maintenance or Feedback straight from the Reports tab.',
      },
      {
        heading: 'Master Audit CSV',
        body: 'Generate a combined operational summary across your fleet workspace in a single spreadsheet-ready file.',
      },
      {
        heading: 'Roster and customer exports',
        body: 'Vehicles and Customers tabs also support direct CSV exports for offline review or sharing with your billing team.',
      },
    ],
    dayInLife:
      'On the 1st of the month, instead of chasing three dispatchers for Excel tabs, the manager exports the Master Audit CSV and Fuel ledger in two minutes and hands clean numbers to the accountant.',
    whoFor: [
      'Fleet owners reviewing monthly utilisation and fuel spend',
      'Corporate transport teams sharing activity logs with client admin teams',
      'Operations managers handing clean records to external accountants',
    ],
    relatedLinks: [
      { label: 'fuel and running cost tracking', href: '/features/fuel-running-costs' },
      { label: 'vehicle maintenance tracking software', href: '/features/maintenance-tracking' },
      { label: 'fleet management software pricing', href: '/pricing' },
    ],
    faqs: [
      {
        question: 'What reports can I export from Travora?',
        answer:
          'From the Reports tab, you can export individual ledgers (Trips, Drivers, Fuel, Maintenance, Feedback) via Export Tab CSV, or download a combined Master Audit CSV. Vehicles and Customers lists can also be exported to CSV.',
      },
      {
        question: 'Does Travora push reports directly into Tally or Zoho Books?',
        answer:
          'No. Travora has no direct accounting software integrations. Export your clean CSV files and import or review them inside your accounting tool.',
      },
      {
        question: 'Can reports be filtered by date range?',
        answer:
          'The dashboard includes date selectors (such as Today, This week, This month and This quarter); confirm exact CSV export date-filter options during your demo.',
      },
    ],
  },
];

export function getFeatureBySlug(slug: string) {
  return FEATURE_PAGES.find((f) => f.slug === slug);
}
