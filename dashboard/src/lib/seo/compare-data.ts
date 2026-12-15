import type { FaqItem } from '@/components/marketing/PageSections';

export interface CompareRow {
  label: string;
  competitor: string;
  travora: string;
}

export interface ComparePageData {
  slug: string;
  name: string;
  categoryLabel: string;
  title: string;
  description: string;
  h1: string;
  answerBlock: string;
  competitorHeading: string;
  competitorIntro: string;
  competitorBullets: string[];
  sources: { label: string; url: string }[];
  retrievedNote: string;
  travoraBullets: string[];
  tableHeaders: [string, string, string];
  rows: CompareRow[];
  competitorBestFor: string[];
  travoraBestFor: string[];
  notRightFit: string[];
  extraSection?: {
    heading: string;
    paragraphs: string[];
    callout?: string;
  };
  relatedLinks: { label: string; href: string }[];
  faqs: FaqItem[];
  finalCta: { heading: string; body: string };
}

export interface AlternativeRouteItem {
  heading: string;
  bestIf: string;
  paragraphs: string[];
  links?: { label: string; href: string }[];
}

export interface AlternativesPageData {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  answerBlock: string;
  questionsHeading: string;
  questions: string[];
  routes: AlternativeRouteItem[];
  loseTableTitle: string;
  loseRows: { situation: string; recommendation: string }[];
  disclaimer: string;
  sources: { label: string; url: string }[];
  relatedLinks: { label: string; href: string }[];
  faqs: FaqItem[];
  finalCta: { heading: string; body: string };
}

const TRAVORA_CORE_BULLETS = [
  'Fleet overview and live map — vehicle positions reported by the driver mobile app during active trips',
  'Vehicle management — number plate, make and model, seating capacity, availability and status',
  'Driver and chauffeur management — profiles, availability and assignment history',
  'Driver mobile app — companion trip experience for chauffeurs',
  'Trip scheduling and dispatch — trip records with vehicle and chauffeur assignment',
  'Customer management — client profiles with booking history',
  'Fuel and running cost records — diesel and trip expenses logged per vehicle',
  'Maintenance records — vehicle service history',
  'Operational reporting with CSV exports',
];

export const COMPARE_PAGES: ComparePageData[] = [
  {
    slug: 'travora-vs-spreadsheets',
    name: 'Travora vs Spreadsheets',
    categoryLabel: 'Manual Dispatch vs Operations Software',
    title: 'Fleet Management Spreadsheet Alternative',
    description:
      'Spreadsheets are free and always will be. Compare them honestly with fleet software: what each does well, where each fails, and who should stay on Excel.',
    h1: 'Travora vs spreadsheets — when Excel stops being enough, and when it still is',
    answerBlock:
      'A spreadsheet is free, flexible and already on every computer in your office. For a small operator it is genuinely the right tool. It stops being the right tool at a specific point: when more than one person needs to see the same fleet at the same time, and when the answer has to be trusted without checking whose copy you are looking at.',
    competitorHeading: 'What spreadsheets are actually good at',
    competitorIntro:
      'If you run five vehicles, work from one office and are the only person who updates the sheet, a spreadsheet is a sound choice:',
    competitorBullets: [
      'Zero cost — no subscription, no per-vehicle pricing, no procurement conversation',
      'Total flexibility — add any column whenever you want without configuration',
      'Familiarity — everyone in your office already knows how to open and edit it',
      'One file anywhere — email it, print it, or open it on any laptop in five minutes',
    ],
    sources: [],
    retrievedNote: 'Direct workflow comparison — no third-party vendor claims.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Capability', 'Spreadsheets', 'Travora'],
    rows: [
      { label: 'Cost', competitor: 'Free', travora: 'Request Pricing' },
      { label: 'Setup time', competitor: 'Minutes', travora: 'Demo and workspace setup' },
      { label: 'Vehicle register', competitor: 'Manual tab, maintained by hand', travora: 'One structured record per vehicle' },
      { label: 'Simultaneous multi-user access', competitor: 'Version conflicts likely', travora: 'Shared live browser workspace' },
      { label: 'Trip scheduling and dispatch', competitor: 'Manual tab, unlinked from vehicle status', travora: 'Trip records with vehicle and driver assignment' },
      { label: 'Driver assignment history', competitor: 'Manual, often missing', travora: 'Recorded against each driver' },
      { label: 'Customer booking history', competitor: 'Separate tab or notebook', travora: 'Attached to the customer record' },
      { label: 'Live vehicle positions', competitor: 'Not possible', travora: 'Driver app map pings during active trips' },
      { label: 'Fuel and maintenance history', competitor: 'Possible with strict manual discipline', travora: 'Logged directly per vehicle' },
      { label: 'Reporting and CSV export', competitor: 'Built manually each month', travora: 'Operational reports with CSV exports' },
    ],
    competitorBestFor: [
      'You run five or fewer vehicles with low trip overlap',
      'One person handles both bookings and vehicle allocation from one desk',
      'You rarely need to look up past driver assignments or route costs',
    ],
    travoraBestFor: [
      'More than one person checks availability or confirms bookings',
      'Weekend departures or contracts overlap across tempo travellers, coaches or cabs',
      'You want fuel costs, maintenance history and customer records in one shared place',
    ],
    notRightFit: [
      'You want a free tool forever — Excel is free and Travora is paid software.',
      'You need GST invoicing, tax filing or bookkeeping — Travora exports CSVs rather than replacing accounting software.',
      'You run a single vehicle and drive it yourself — a notebook or sheet is simpler.',
    ],
    relatedLinks: [
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
      { label: 'driver assignment sheet', href: '/resources/driver-assignment-sheet' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'When should a fleet operator actually switch from Excel to software?',
        answer:
          'Switch when two or more people need the same fleet view at once, when double-bookings or missed workshop holds happen on busy weekends, or when month-end reporting takes days of manual copy-paste. Under five vehicles with one coordinator, a spreadsheet remains fine.',
      },
      {
        question: 'Do we have to migrate years of old spreadsheets on day one?',
        answer:
          'No. Most operators start by adding active vehicles, active drivers and this week’s departures. Keep your historical Excel archive for reference while running current operations in Travora for a fortnight to compare clarity.',
      },
      {
        question: 'Can we still export spreadsheets from Travora?',
        answer:
          'Yes. Travora includes operational reporting and CSV exports for vehicles, customers, trips, drivers, fuel, maintenance and master audit views so your accountant or management team can open clean files in Excel anytime.',
      },
      {
        question: 'Does Travora require GPS hardware when moving off Excel?',
        answer:
          'No. There is no hardware to install or rent. Vehicle positions appear on the live map from the companion driver mobile app while a trip is running.',
      },
      {
        question: 'Can Travora replace our billing or GST spreadsheet?',
        answer:
          'No. Travora tracks operational costs such as fuel and maintenance alongside trips and exports CSV summaries, but it does not raise tax invoices or file GST returns.',
      },
    ],
    finalCta: {
      heading: 'Outgrowing your dispatch spreadsheet?',
      body: 'Book a demo to walk through how vehicles, drivers, trips and CSV reports replace fragmented Excel tabs.',
    },
  },
  {
    slug: 'travora-vs-loconav',
    name: 'Travora vs Loconav',
    categoryLabel: 'Operations Software vs Telematics',
    title: 'Travora vs Loconav: Operations vs Telematics',
    description:
      'Loconav is a telematics platform with GPS hardware. Travora is operations software for tour and charter fleets. Here is a fair comparison.',
    h1: 'Travora vs Loconav — two different jobs, and which one you actually need',
    answerBlock:
      'Loconav is a telematics and GPS tracking platform: it tells you where vehicles are, how they are being driven and what sensors report. Travora is operations software: it coordinates which vehicle and driver are on which trip, and keeps customers, costs and service records. If you need hardware tracking, Loconav is the right category; if the office cannot coordinate trips, buy operations software.',
    competitorHeading: 'What Loconav publishes on its site',
    competitorIntro: 'Based on publicly available material from loconav.com (retrieved 2026-12-15):',
    competitorBullets: [
      'Real-time GPS fleet tracking with trip logs, live ETAs and route deviation alerts',
      'Fleet Lock positioned for asset security and geofencing with entry/exit alerts',
      'Driver behaviour monitoring and safety scorecards — harsh braking, rapid acceleration and speed',
      'Video telematics with AI-driven hazard detection including forward collision warning',
      'Preventive maintenance scheduling by mileage/engine hours and on-/off-trip expense tracking',
      'Reports Dashboard supporting CSV, XLSX and PDF exports across vehicle groups',
    ],
    sources: [
      { label: 'loconav.com', url: 'https://loconav.com/' },
      { label: 'loconav.com/gps-fleet-tracking', url: 'https://loconav.com/gps-fleet-tracking' },
      { label: 'loconav.com/fleet-management-solutions', url: 'https://loconav.com/fleet-management-solutions' },
    ],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: [...TRAVORA_CORE_BULLETS, 'No hardware. No installation. No device rental.'],
    tableHeaders: ['Area', 'Loconav', 'Travora'],
    rows: [
      { label: 'Category', competitor: 'Telematics / GPS tracking platform', travora: 'Fleet operations software' },
      { label: 'Hardware', competitor: 'GPS devices, video telematics, sensors', travora: 'None' },
      { label: 'Live positions', competitor: 'From fitted hardware, continuous', travora: 'From the driver app during a trip' },
      { label: 'Driver behaviour scoring & scorecards', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Video telematics / ADAS', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Geofencing alerts', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Trips & route monitoring', competitor: 'Trip logs, live ETAs and deviation alerts (not passenger booking CRM)', travora: 'Trip scheduling with vehicle and chauffeur assignment' },
      { label: 'Customer booking history & seat capacity', competitor: 'Not standard GPS telematics modules; handled via external TMS/API', travora: 'Yes — built into vehicle and customer records' },
      { label: 'Fuel, expense & maintenance tracking', competitor: 'On-/off-trip expenses and mileage/engine-hour maintenance (published)', travora: 'Manual fuel, cost and maintenance logs per vehicle' },
      { label: 'Data exports', competitor: 'CSV, XLSX and PDF exports (published)', travora: 'Operational and Master Audit CSV exports' },
    ],
    competitorBestFor: [
      'You need fitted GPS hardware in vehicles, not app-based reporting',
      'Driver behaviour scoring or video telematics matters to your clients or insurer',
      'You need geofence alerts or hardware-agnostic tracker support across trucks and mixed assets',
    ],
    travoraBestFor: [
      'Your daily bottleneck is trip dispatch: which vehicle, which driver, which booking',
      'You run tempo travellers, coaches, cabs or corporate staff shuttles',
      'You want customer booking history, costs and service records without hardware contracts',
    ],
    notRightFit: [
      'You need fitted GPS hardware or continuous tracking when the driver app is closed.',
      'You need video telematics, ADAS cameras or driver behaviour scoring.',
      'You need engine or fuel-sensor telemetry or a large enterprise hardware rollout.',
    ],
    extraSection: {
      heading: 'Can you use both?',
      paragraphs: [
        'Yes, as two separate systems. Many operators keep a fitted GPS tracker because a corporate client or insurer requires it, and run Travora on the dispatch desk to coordinate trips, drivers, customer history and vehicle costs.',
      ],
      callout: 'Travora does not integrate with Loconav or any telematics provider. They run side by side with no data exchange between them.',
    },
    relatedLinks: [
      { label: 'Loconav alternatives', href: '/alternatives/loconav-alternatives' },
      { label: 'fleet tracking dashboard', href: '/features/fleet-overview-live-map' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Is Travora a Loconav alternative?',
        answer:
          'Only partly. Loconav is a telematics platform built around fitted GPS hardware, driver behaviour and video telematics, whereas Travora is operations software for dispatch, drivers, customers and costs. If you need fitted tracking, Loconav is the right category.',
      },
      {
        question: 'Does Travora work with Loconav GPS devices?',
        answer:
          'No. Travora has no integration with Loconav or any other tracking provider, and there is no data exchange between the two systems. You can run both independently — one for hardware tracking and one for office operations.',
      },
      {
        question: 'Which is cheaper, Travora or Loconav?',
        answer:
          'That depends on your fleet size and what you are buying, and this page does not quote competitor pricing. Loconav typically involves hardware and device charges alongside software, while Travora has no hardware at all. Request quotes from both.',
      },
      {
        question: 'Can I see where my vehicles are in Travora without GPS hardware?',
        answer:
          'Yes, while a trip is running. Vehicle positions come from the driver mobile app reporting during an active trip and appear on the fleet overview map. When the app is not reporting, the vehicle stays listed in your register with its status.',
      },
      {
        question: 'Should a tour operator choose Loconav or Travora?',
        answer:
          'Ask what problem costs you more today. If it is coordinating trips, drivers and customer history, choose operations software. If it is continuous location monitoring and driving-behaviour cameras, choose hardware telematics.',
      },
    ],
    finalCta: {
      heading: 'Not sure which category you need?',
      body: 'Book a demo and describe your weekly bottleneck — we will tell you honestly whether it is an operations problem, a tracking problem, or both.',
    },
  },
  {
    slug: 'travora-vs-trackobit',
    name: 'Travora vs TrackoBit',
    categoryLabel: 'Operations Software vs White-Label Telematics',
    title: 'Travora vs TrackoBit: Operations vs Telematics',
    description:
      'TrackoBit is white-label GPS and video telematics. Travora handles vehicles, trips, drivers and costs without hardware. Compare honestly before you choose.',
    h1: 'Travora vs TrackoBit — tracking platform or operations desk?',
    answerBlock:
      'TrackoBit is a telematics platform with a strong white-label offering: GPS tracking, video telematics (DMS/ADAS), driver monitoring and a platform for GPS businesses and integrators to rebrand. Travora is direct operations software for passenger transport operators to manage vehicles, drivers, trips, customers, running costs and maintenance without hardware.',
    competitorHeading: 'What TrackoBit publishes on its site',
    competitorIntro: 'Based on publicly available material from trackobit.com (retrieved 2026-12-15):',
    competitorBullets: [
      'White-label fleet management software positioned for GPS businesses and system integrators',
      'Multi-stop trip planning, automated route assignment, planned vs actual tracking and e-POD',
      'Video telematics (DMS & ADAS), driver scorecards (BRAG/RAG) and compliance tracking',
      'CAN bus preventive maintenance scheduling and sensor-based fuel theft/efficiency monitoring',
      'Trip history playback published up to 180 days plus CSV/Excel analytics exports',
    ],
    sources: [
      { label: 'trackobit.com', url: 'https://trackobit.com/' },
      { label: 'trackobit.com/fleet-management-software', url: 'https://trackobit.com/fleet-management-software' },
      { label: 'trackobit.com/video-telematics-software', url: 'https://trackobit.com/video-telematics-software' },
    ],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: [...TRAVORA_CORE_BULLETS, 'No hardware. No white-label. No reseller programme.'],
    tableHeaders: ['Area', 'TrackoBit', 'Travora'],
    rows: [
      { label: 'Primary buyer', competitor: 'GPS resellers, integrators, enterprises', travora: 'Tour, charter, chauffeur and corporate transport operators' },
      { label: 'White-label / rebranding', competitor: 'Yes (published)', travora: 'No' },
      { label: 'GPS hardware & fuel sensors', competitor: 'Yes — sensor fuel/theft alerts (published)', travora: 'None — manual cost entry only' },
      { label: 'Video telematics (DMS / ADAS)', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Driver profiles & scorecards', competitor: 'Profiles, compliance and BRAG/RAG scorecards (published)', travora: 'Driver roster and trip history (no behaviour scoring)' },
      { label: 'Trip playback history', competitor: 'Published up to 180 days', travora: 'Driver app pings during active trips' },
      { label: 'Route & trip management', competitor: 'Multi-stop route optimisation, lane config & e-POD (published)', travora: 'Passenger trip scheduling and vehicle/driver assignment' },
      { label: 'Maintenance management', competitor: 'Automated CAN bus/telematics preventive schedules (published)', travora: 'Manual service history per vehicle' },
      { label: 'Passenger CRM & CSV exports', competitor: 'CSV/Excel exports; focused on telematics/logistics rather than tour booking CRM', travora: 'Customer booking history + CSV / Master Audit exports' },
      { label: 'Setup for a fleet operator', competitor: 'Hardware fitting and platform setup', travora: 'Browser login, add fleet and drivers' },
    ],
    competitorBestFor: [
      'You are a GPS reseller or system integrator needing white-label tracking software',
      'You need video telematics, DMS, ADAS or driver behaviour event clips',
      'You require 180-day hardware GPS playback and sensor telemetry',
    ],
    travoraBestFor: [
      'You operate passenger vehicles directly and do not sell GPS hardware',
      'Your dispatch desk struggles with vehicle availability, driver rosters and trip overlap',
      'You want customer booking history, fuel logs and service records without hardware installation',
    ],
    notRightFit: [
      'You want a white-label platform to brand and resell to other fleets.',
      'You need DMS/ADAS dashcams or hardware GPS sensor monitoring.',
      'You need route optimisation algorithms across high-volume deliveries.',
    ],
    relatedLinks: [
      { label: 'fleet tracking dashboard', href: '/features/fleet-overview-live-map' },
      { label: 'driver management software', href: '/features/driver-management' },
      { label: 'Travora vs Loconav', href: '/compare/travora-vs-loconav' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Does Travora offer white-label fleet software like TrackoBit?',
        answer:
          'No. TrackoBit is positioned for GPS resellers and integrators who want to rebrand tracking software under their own company identity. Travora is direct operations software for passenger transport businesses running their own or hired fleet, with no white-label or reseller programme.',
      },
      {
        question: 'Can Travora run DMS or ADAS dashcam monitoring?',
        answer:
          'No. Travora has no dashcams, no hardware telemetry, no DMS cabin monitoring and no ADAS event feeds. It focuses on dispatch, vehicles, drivers, customers, fuel costs, maintenance logs and CSV exports.',
      },
      {
        question: 'Why do tour operators compare TrackoBit and Travora?',
        answer:
          'Many tour and charter operators search for fleet software and encounter telematics platforms offered through GPS vendors. Comparing both helps separate hardware tracking needs from daily trip, driver and customer coordination.',
      },
      {
        question: 'Does Travora integrate with TrackoBit trackers?',
        answer:
          'No. There is no API or hardware integration between TrackoBit and Travora. Operators who need hardware tracking keep their tracker independently while running office dispatch inside Travora.',
      },
    ],
    finalCta: {
      heading: 'Looking for an operations desk rather than a white-label tracker?',
      body: 'Book a demo to walk through vehicles, drivers, trips, fuel logs and CSV reports in Travora.',
    },
  },
  {
    slug: 'travora-vs-fleetio',
    name: 'Travora vs Fleetio',
    categoryLabel: 'Passenger Dispatch vs Maintenance CMMS',
    title: 'Travora vs Fleetio: Dispatch vs Maintenance CMMS',
    description:
      'Fleetio focuses on maintenance, work orders and parts stock. Travora focuses on tour and charter dispatch, drivers and trips. Compare both fairly.',
    h1: 'Travora vs Fleetio — workshop maintenance CMMS or daily passenger dispatch?',
    answerBlock:
      'Fleetio and Travora both appear in fleet software shortlists, yet they solve different problems. Fleetio is a cloud fleet maintenance and management system (CMMS) built around preventive maintenance schedules, digital work orders, parts inventory and inspections. Travora is passenger fleet operations software built around vehicles, drivers, trip dispatch, customers and basic running costs for Indian tour and charter operators.',
    competitorHeading: 'What Fleetio does (from its own published material)',
    competitorIntro: 'Based on Fleetio’s published site (fleetio.com), retrieved 2026-12-15:',
    competitorBullets: [
      'Preventive maintenance (PM) management — automated schedules by OEM intervals, mileage, engine hours or time',
      'Digital maintenance work orders — inspection-to-work-order conversion and automated status updates',
      'Outsourced maintenance shop network — repair routing, line-item approvals and vendor billing control',
      'Parts and inventory tracking — stock levels, low-stock alerts and parts cost per repair',
      'Digital inspections (DVIR) and issue reporting — mobile inspection forms for drivers and technicians',
      'Global currency support including INR, plus telematics/fuel-card integrations and developer API',
    ],
    sources: [{ label: 'fleetio.com', url: 'https://www.fleetio.com/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Fleetio', 'Travora'],
    rows: [
      { label: 'Primary focus', competitor: 'Maintenance CMMS, work orders and asset cost', travora: 'Trip dispatch, vehicles, drivers and customer records' },
      { label: 'Digital work orders & parts inventory', competitor: 'Yes, core product (published)', travora: 'No' },
      { label: 'Preventive maintenance reminders', competitor: 'Automated by mileage, engine hours or time (published)', travora: 'Manual service history per vehicle' },
      { label: 'Digital vehicle inspection forms (DVIR)', competitor: 'Yes, mobile DVIRs (published)', travora: 'No' },
      { label: 'Outsourced shop network & INR support', competitor: 'Supports INR currency; shop network is primarily US-focused', travora: 'Built India-first (₹, km); no external shop network' },
      { label: 'Trip scheduling & chauffeur dispatch', competitor: 'Asset & driver assignments, not tour/charter trip dispatch', travora: 'Yes, core product' },
      { label: 'Customer booking history', competitor: 'Contact/vendor associations, not a passenger booking CRM', travora: 'Yes' },
      { label: 'Telematics / fuel card / ERP integrations', competitor: 'Open API and marketplace (published)', travora: 'None — CSV exports only' },
    ],
    competitorBestFor: [
      'You run an in-house workshop and need digital work orders, mechanic tracking and parts stock',
      'You want automated preventive maintenance alerts fed by telematics odometers',
      'You need mobile driver inspection forms (DVIR) converting defects into repair tickets',
    ],
    travoraBestFor: [
      'Your daily bottleneck is assigning tempo travellers, coaches or cabs to upcoming trips',
      'You need customer booking history alongside vehicles and drivers',
      'You run passenger transport in India and want fuel and service records without CMMS complexity',
    ],
    notRightFit: [
      'You need a workshop CMMS with parts stock, mechanic labour tracking or repair approvals.',
      'You need automated telematics-driven maintenance alerts or mobile DVIR compliance.',
      'You need ERP, fuel-card or accounting API integrations.',
    ],
    relatedLinks: [
      { label: 'vehicle maintenance tracking software', href: '/features/maintenance-tracking' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'vehicle maintenance checklist', href: '/resources/vehicle-maintenance-checklist' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Is Travora a replacement for Fleetio?',
        answer:
          'Only if your real problem is passenger dispatch rather than workshop management. Fleetio is built for preventive maintenance schedules, work orders, parts stock and inspections. Travora is built for assigning vehicles and drivers to trips while keeping service and fuel records alongside customer history.',
      },
      {
        question: 'Does Travora track parts inventory and workshop work orders?',
        answer:
          'No. Travora records maintenance history per vehicle so dispatchers know when a vehicle is in service, but it does not track spare parts stock, mechanic hours, supplier approvals or multi-step repair work orders.',
      },
      {
        question: 'Which is better for an Indian tour or charter operator?',
        answer:
          'If your office struggles with double-booked coaches, driver allocations and keeping customer history organised, Travora fits that daily dispatch desk better. If you already have dispatch under control and run a large garage with parts inventory, Fleetio targets that workshop problem directly.',
      },
      {
        question: 'Can Travora integrate with Fleetio?',
        answer:
          'No. Travora has no third-party software, accounting or telematics integrations of any kind. Teams needing both deep workshop CMMS features and Travora passenger dispatch would run the two systems separately and use CSV exports when sharing operational data.',
      },
    ],
    finalCta: {
      heading: 'Not sure whether you need dispatch software or a workshop CMMS?',
      body: 'Book a demo and walk us through your week — trip scheduling, driver rosters and service tracking — so you can confirm whether Travora fits.',
    },
  },
  {
    slug: 'travora-vs-wialon',
    name: 'Travora vs Wialon',
    categoryLabel: 'Direct Operations vs White-Label Telematics',
    title: 'Travora vs Wialon: Telematics vs Operations',
    description:
      'Wialon is a device-agnostic, white-label GPS telematics platform. Travora is direct fleet operations software with no hardware. Compare both before buying.',
    h1: 'Travora vs Wialon — white-label GPS platform or ready-to-use fleet operations?',
    answerBlock:
      'Wialon (developed by Gurtam) is a hardware-agnostic GPS tracking and telematics platform designed largely for telematics service providers, resellers and integrators who brand and deploy tracking solutions. Travora is direct fleet operations software for tour, charter and chauffeur operators who want vehicles, drivers, trips, customers and costs in one place without hardware or reseller setup.',
    competitorHeading: 'What Wialon does (from its own published material)',
    competitorIntro: 'Based on Wialon’s published site (wialon.com), retrieved 2026-12-15:',
    competitorBullets: [
      'White-label telematics ecosystem — custom logos, domains and branded iOS/Android apps for service providers',
      'Device-agnostic GPS tracking compatible with thousands of tracker models, sensors and dashcams',
      'Logistics dispatching and public-transit solutions (NimBus) with scheduled rides and mobile task apps',
      'Fuel and CAN bus monitoring plus AI dashcam integrations and eco-driving driver scoring',
      'Preventive maintenance apps (Fleetrun), tachograph compliance, and open REST API / SDK for CRM/ERP sync',
    ],
    sources: [{ label: 'wialon.com', url: 'https://wialon.com/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Wialon', 'Travora'],
    rows: [
      { label: 'Primary buyer', competitor: 'Telematics service providers, resellers and enterprise IT', travora: 'Tour, charter, chauffeur and corporate transport operators' },
      { label: 'White-label / custom domain & branded apps', competitor: 'Yes, core feature (published)', travora: 'No' },
      { label: 'Hardware GPS & CAN bus compatibility', competitor: 'Device-agnostic across thousands of models (published)', travora: 'None — no GPS hardware' },
      { label: 'Video telematics & driver scoring', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Geofencing & fuel-sensor alerts', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Trip & route scheduling', competitor: 'Logistics & transit scheduling via ecosystem apps (NimBus)', travora: 'Direct passenger trip scheduling and driver assignment' },
      { label: 'Customer CRM & booking history', competitor: 'Connects to external CRMs via open API/SDK', travora: 'Built-in customer directory and booking history' },
      { label: 'Open REST API / SDK', competitor: 'Yes (published)', travora: 'CSV exports only' },
    ],
    competitorBestFor: [
      'You are a GPS tracking business or integrator building a white-label offering',
      'You need CAN bus telemetry, fuel-level sensors, dashcam feeds or geofence rules',
      'You want one platform across mixed third-party GPS hardware brands',
    ],
    travoraBestFor: [
      'You operate passenger vehicles directly and do not want to buy or configure GPS hardware',
      'Your bottleneck is assigning vehicles and drivers to trips without double-bookings',
      'You want customer records, fuel expenses and service history in one simple workspace',
    ],
    notRightFit: [
      'You are a telematics reseller needing custom branding or a partner portal.',
      'You need fitted GPS hardware, CAN bus telemetry, fuel-level sensors or video telematics.',
      'You need an open REST API to integrate custom ERP workflows.',
    ],
    relatedLinks: [
      { label: 'Travora vs TrackoBit', href: '/compare/travora-vs-trackobit' },
      { label: 'fleet tracking dashboard', href: '/features/fleet-overview-live-map' },
      { label: 'driver management software', href: '/features/driver-management' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Is Travora a white-label platform like Wialon?',
        answer:
          'No. Wialon is built so telematics service providers can rebrand the web interface and mobile apps under their own company name and domain. Travora is a direct operations product sold to transport operators as-is, with no white-label mode or reseller programme.',
      },
      {
        question: 'Can I connect existing Teltonika or Queclink GPS trackers to Travora?',
        answer:
          'No. Travora is not hardware-agnostic telematics software and does not accept data feeds from fitted GPS trackers, dashcams or CAN bus sensors. Vehicle positions on Travora’s live map come solely from the Travora driver mobile app while a trip is running.',
      },
      {
        question: 'Can I run a Wialon-powered GPS tracker alongside Travora?',
        answer:
          'Yes, as two separate tools. If a corporate tender or insurer requires fitted GPS hardware, keep your Wialon-based tracking vendor for location and security, and use Travora for trip scheduling, driver assignments, customer history and CSV reporting with no integration between them.',
      },
    ],
    finalCta: {
      heading: 'Need passenger dispatch rather than a telematics platform?',
      body: 'Book a demo to see how Travora organises vehicles, drivers, trips, customers and costs in one browser workspace.',
    },
  },
  {
    slug: 'travora-vs-samsara',
    name: 'Travora vs Samsara',
    categoryLabel: 'Lightweight Operations vs Enterprise Connected Cloud',
    title: 'Travora vs Samsara: Operations vs Connected Cloud',
    description:
      'Samsara is an enterprise hardware telematics and AI dashcam cloud. Travora is lightweight dispatch and fleet operations software for India. Compare fairly.',
    h1: 'Travora vs Samsara — enterprise hardware telematics or lightweight passenger dispatch?',
    answerBlock:
      'Samsara is a broad enterprise Connected Operations Cloud centred on fitted GPS gateways, AI dash cameras, engine diagnostics, ELD/HOS compliance and asset sensors. Travora is lightweight fleet operations software without hardware, built for Indian tour operators, charter bus companies, chauffeur services and corporate transport desks.',
    competitorHeading: 'What Samsara does (from its own published material)',
    competitorIntro: 'Based on Samsara’s published site (samsara.com), retrieved 2026-12-15:',
    competitorBullets: [
      'To-the-second GPS tracking, smart geofencing, live passenger ETAs and multi-stop route optimisation',
      'AI-powered dash cams and real-time in-cab driver coaching workflows',
      'Engine diagnostics (OBDII / heavy-duty fault codes) and automated preventive maintenance',
      'Compliance management including ELD / Hours of Service (HOS), digital DVIR and IFTA reporting',
      'Open API / marketplace connecting external reservation and CRM systems (engineering hub in Bengaluru)',
    ],
    sources: [{ label: 'samsara.com', url: 'https://www.samsara.com/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Samsara', 'Travora'],
    rows: [
      { label: 'Category', competitor: 'Enterprise hardware telematics & safety cloud', travora: 'Lightweight fleet operations software' },
      { label: 'Hardware required', competitor: 'GPS gateways, dash cams, asset tags (published)', travora: 'None — software and driver phone app only' },
      { label: 'AI dash cams & driver coaching', competitor: 'Yes, core feature (published)', travora: 'No' },
      { label: 'Engine fault codes & OBD diagnostics', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Route optimisation', competitor: 'Yes (published)', travora: 'No — manual trip dispatch' },
      { label: 'ELD / HOS / IFTA / DVIR compliance', competitor: 'Yes (published for regulated US/global fleets)', travora: 'No' },
      { label: 'Charter & tour customer CRM', competitor: 'Connects to external booking/CRM tools via Open API (no native CRM)', travora: 'Built-in customer directory and booking history' },
      { label: 'Setup without vehicle wiring', competitor: 'No (hardware gateways required)', travora: 'Yes' },
    ],
    competitorBestFor: [
      'You operate a large commercial fleet requiring AI dash cameras and in-cab safety coaching',
      'You need engine computer diagnostics, trailer sensors and automated geofencing',
      'You operate in jurisdictions requiring ELD, HOS or IFTA compliance',
    ],
    travoraBestFor: [
      'You run 5–50+ tempo travellers, coaches, cabs or staff shuttles in India',
      'You want trip scheduling, driver rosters, customer history and cost tracking without hardware',
      'You want browser-based operations without enterprise hardware rollouts',
    ],
    notRightFit: [
      'You need AI dash cameras, video telematics or harsh-braking safety scoring.',
      'You need OBD engine diagnostics, trailer gateways or automated route optimisation.',
      'You need ELD, HOS, IFTA or DVIR compliance suites.',
    ],
    relatedLinks: [
      { label: 'Samsara alternatives', href: '/alternatives/samsara-alternatives' },
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Does Travora offer AI dash cameras or driver coaching like Samsara?',
        answer:
          'No. Travora has no cameras, no in-cab audio coaching, no harsh-braking scores and no vehicle hardware of any kind. It focuses strictly on operational records: vehicles, drivers, trips, customers, running costs, maintenance logs and CSV exports.',
      },
      {
        question: 'Can Travora pull odometer or fault codes from the engine?',
        answer:
          'No. Travora does not connect to OBDII ports, heavy-duty vehicle buses or engine computers. Odometers, diesel fuel fills and completed maintenance work are recorded inside your workspace rather than streamed from fitted engine hardware.',
      },
      {
        question: 'What if I need both hardware safety cameras and passenger dispatch?',
        answer:
          'Travora does not integrate with Samsara or any external telematics vendor. If a contract or insurer demands fitted hardware telematics, you would run your telematics system independently while using Travora for trip coordination, driver assignment and customer records.',
      },
    ],
    finalCta: {
      heading: 'Want software built for dispatch rather than hardware rollouts?',
      body: 'Book a demo to see how Travora handles vehicles, drivers, trips and costs in one browser workspace — with zero hardware installation.',
    },
  },
  {
    slug: 'travora-vs-geotab',
    name: 'Travora vs Geotab',
    categoryLabel: 'Operations Dispatch vs GO Hardware Telematics',
    title: 'Travora vs Geotab: Operations vs GO Telematics',
    description:
      'Geotab is a hardware-first telematics platform powered by the GO device. Travora runs passenger fleet dispatch without hardware. Compare both fairly.',
    h1: 'Travora vs Geotab — hardware telematics diagnostics or passenger trip dispatch?',
    answerBlock:
      'Geotab is an enterprise telematics platform powered by its Geotab GO hardware device and MyGeotab software, centred on engine diagnostics, EV suitability and monitoring, driver coaching, compliance and marketplace add-ons. Travora is software-only fleet operations for Indian tour, charter and chauffeur operators.',
    competitorHeading: 'What Geotab does (from its own published material)',
    competitorIntro: 'Based on Geotab’s published site (geotab.com), retrieved 2026-12-15:',
    competitorBullets: [
      'GPS vehicle tracking, breadcrumb trails and asset tracking via the Geotab GO device',
      'Driver safety coaching, harsh-event reporting and AI dash cam marketplace add-ons',
      'Remote engine fault alerts, odometer/hour maintenance reminders and digital DVIR',
      'MyGeotab zone dispatching plus Marketplace routing & shuttle add-ons (Maxoptra, Route4Me, ZenBUS)',
      'EV Suitability Assessment (EVSA), Power BI Data Connector and CRM/TMS/ERP integrations',
    ],
    sources: [{ label: 'geotab.com', url: 'https://www.geotab.com/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Geotab', 'Travora'],
    rows: [
      { label: 'Core platform', competitor: 'Geotab GO hardware + MyGeotab cloud (published)', travora: 'Browser operations workspace + driver mobile app' },
      { label: 'Remote engine diagnostics & fault codes', competitor: 'Yes (published)', travora: 'No' },
      { label: 'EV battery & EVSA analytics', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Route optimisation & Power BI connector', competitor: 'Yes — native & Marketplace add-ons (published)', travora: 'CSV exports only' },
      { label: 'Trip & chauffeur dispatch for tours', competitor: 'Geofenced zone dispatch + Marketplace TMS add-ons', travora: 'Built-in trip scheduling and driver assignment' },
      { label: 'Customer booking history', competitor: 'Integrates with external CRM/TMS platforms (no native tour CRM)', travora: 'Built-in customer directory and booking history' },
      { label: 'Setup without hardware installation', competitor: 'No (GO device required)', travora: 'Yes' },
    ],
    competitorBestFor: [
      'You need engine diagnostics, fault codes and EV battery monitoring across a large fleet',
      'You want marketplace hardware add-ons or direct Power BI / Tableau connectors',
      'You run regulated commercial fleets requiring ELD, HOS or IFTA reporting',
    ],
    travoraBestFor: [
      'You run tour coaches, tempo travellers, cabs or staff shuttles and need dispatch control',
      'You want vehicle availability, driver rosters, customer history and running costs in one place',
      'You want software that works in a browser without installing hardware in every vehicle',
    ],
    notRightFit: [
      'You need OBD/CAN diagnostics or EV battery state-of-charge telemetry.',
      'You need route optimisation algorithms or automated Power BI pipelines.',
      'You need hardware-enforced compliance logs.',
    ],
    relatedLinks: [
      { label: 'fleet tracking dashboard', href: '/features/fleet-overview-live-map' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Does Travora monitor EV battery charge or engine fault codes like Geotab?',
        answer:
          'No. Because Travora connects no physical hardware to the vehicle’s diagnostic port, it cannot read engine trouble codes, coolant levels, idling sensors, fuel tanks or EV battery state-of-charge. Map positions come strictly from the driver mobile app during active trips.',
      },
      {
        question: 'Does Travora integrate with Geotab GO devices?',
        answer:
          'No. Travora has no integration with Geotab or any other telematics hardware provider. If an operator already runs Geotab for diagnostics and compliance, Travora can run alongside it independently for office dispatch and customer records.',
      },
      {
        question: 'Who should pick Travora over Geotab?',
        answer:
          'Small and mid-size passenger transport businesses in India whose real daily problem is spreadsheet dispatch, driver scheduling, customer history and disconnected cost sheets — and who do not want to procure, install and maintain telematics hardware in every single vehicle.',
      },
    ],
    finalCta: {
      heading: 'Need clean trip dispatch without telematics hardware?',
      body: 'Book a demo to walk through vehicles, driver rosters, trip scheduling and CSV reporting in Travora.',
    },
  },
  {
    slug: 'travora-vs-rezdy',
    name: 'Travora vs Rezdy',
    categoryLabel: 'Fleet Operations vs Online Booking Engine',
    title: 'Travora vs Rezdy: Fleet Operations vs Booking',
    description:
      'Rezdy is online booking and OTA channel software. Travora is back-office fleet operations for vehicles, drivers, trips and costs. Compare fairly.',
    h1: 'Travora vs Rezdy — online booking checkout or back-office fleet operations?',
    answerBlock:
      'Rezdy and Travora both serve tour operators, but they sit on opposite sides of the counter. Rezdy is online booking and distribution software: embeddable checkout widgets, payment gateways, digital waivers and OTA connectivity such as Viator and Google "Things to do". Travora is back-office fleet operations software for vehicle registers, driver rosters, trip dispatch, fuel costs, maintenance and CSV exports.',
    competitorHeading: 'What Rezdy does (from its own published material)',
    competitorIntro: 'Based on Rezdy’s published site (rezdy.com), retrieved 2026-12-15:',
    competitorBullets: [
      'Embeddable "Book Now" website widgets and real-time tour availability calendars (supports INR)',
      'Rezdy Channel Manager & B2B Marketplace connecting to OTAs like Viator and Google "Things to do"',
      'RezdyPay payment gateway support (published as 30+ gateways), upsells and cross-selling',
      'Resource allocation (vehicles, guides, equipment) by session capacity + staff pickup-list app',
      'No native GPS vehicle tracking, fuel consumption logging or vehicle maintenance tracking',
    ],
    sources: [{ label: 'rezdy.com', url: 'https://www.rezdy.com/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Rezdy', 'Travora'],
    rows: [
      { label: 'Primary job', competitor: 'Online booking checkout & OTA distribution', travora: 'Fleet, driver, trip and cost operations' },
      { label: 'Website "Book Now" widget & payment', competitor: 'Yes, core product (published; supports INR)', travora: 'No' },
      { label: 'OTA channel manager (Viator, etc.)', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Digital waivers & automated guest emails', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Vehicle register & session capacity', competitor: 'Resource allocation by tour session capacity (published)', travora: 'Full vehicle register (plate, make/model, capacity, status)' },
      { label: 'Driver mobile app & live map', competitor: 'Staff pickup/manifest app; no live vehicle GPS map', travora: 'Driver app with trip-time live map positions' },
      { label: 'Fuel & vehicle maintenance history', competitor: 'No — not a fleet maintenance or fuel tracker', travora: 'Yes — logged per vehicle with CSV export' },
      { label: 'India operations focus (₹, km)', competitor: 'Multi-currency booking checkout including INR', travora: 'Built India-first (₹, km); no invoicing or GST filing' },
    ],
    competitorBestFor: [
      'You sell fixed-departure day tours online and need a website checkout widget',
      'You distribute seat inventory across OTAs like Viator or GetYourGuide',
      'You need online card payments, digital waivers and automated guest reminders',
    ],
    travoraBestFor: [
      'Most bookings arrive via phone, WhatsApp, email or local travel agents',
      'You operate tempo travellers, coaches or cabs and need clean vehicle-and-driver dispatch',
      'You need diesel expenses, maintenance history and CSV exports rather than OTA sync',
    ],
    notRightFit: [
      'You need an online booking engine, shopping cart or payment gateway on your website.',
      'You need OTA channel management for Viator, GetYourGuide or Klook.',
      'You need digital waivers, guest review emails or GST tax invoicing.',
    ],
    relatedLinks: [
      { label: 'Rezdy alternatives', href: '/alternatives/rezdy-alternatives' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
      { label: 'trip cost calculator', href: '/resources/trip-cost-calculator' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'Is Travora a booking engine like Rezdy?',
        answer:
          'No. Rezdy is built to take online bookings on your website, process card payments and distribute tour inventory across OTAs. Travora is back-office fleet operations software that tracks your vehicles, drivers, scheduled trips, customer booking history, fuel expenses and service records after a trip is booked.',
      },
      {
        question: 'Can Indian tour operators use both Rezdy and Travora?',
        answer:
          'Yes, as separate tools, because they handle different stages of the work. Rezdy handles online sales and OTA channels, while Travora runs the vehicle register, chauffeur allocation, running costs and maintenance desk with no integration between them.',
      },
      {
        question: 'Does Travora handle travel agent commissions or online payments?',
        answer:
          'No. Travora records customer profiles and their booking history so your dispatch team remembers repeat travel agents and corporate clients, but it does not calculate agent commissions, accept online credit card or UPI payments, or issue official customer tax invoices.',
      },
    ],
    finalCta: {
      heading: 'Already have bookings, and now need fleet control?',
      body: 'Book a demo to see how Travora keeps your vehicles, drivers, trips, fuel costs and service records in one place.',
    },
  },
  {
    slug: 'travora-vs-bokun',
    name: 'Travora vs Bókun',
    categoryLabel: 'Fleet Operations vs OTA Booking Platform',
    title: 'Travora vs Bókun: Fleet Operations vs Booking',
    description:
      'Bókun is a TripAdvisor-owned booking engine and OTA channel manager. Travora runs back-office vehicles, drivers, trips and costs. Compare both honestly.',
    h1: 'Travora vs Bókun — selling tours on OTAs or running your vehicles and drivers?',
    answerBlock:
      'Bókun (a TripAdvisor company) is booking management and online distribution software: website builders, checkout widgets, abandoned cart emails and two-way OTA connections to TripAdvisor, Viator, Expedia, GetYourGuide and Klook. Travora is back-office fleet operations software for Indian tour, charter and chauffeur operators managing vehicles, drivers, trips, running costs and maintenance.',
    competitorHeading: 'What Bókun does (from its own published material)',
    competitorIntro: 'Based on Bókun’s published site (bokun.io), retrieved 2026-12-15:',
    competitorBullets: [
      'Embeddable booking widgets, built-in website builder and multi-currency checkout (including INR)',
      'Two-way OTA API sync with TripAdvisor, Viator, Expedia, GetYourGuide, Klook and Google "Things to Do"',
      'Resource Management assigning vehicles and drivers/guides to departures to prevent overbooking',
      'iOS/Android staff app for pickup lists, ticket scanning and guest check-ins (no live vehicle GPS map)',
      'No built-in fuel consumption monitoring or vehicle maintenance/service tracking',
    ],
    sources: [{ label: 'bokun.io', url: 'https://www.bokun.io/' }],
    retrievedNote: 'Information based on publicly available sources; verify with each vendor. Retrieved 2026-12-15.',
    travoraBullets: TRAVORA_CORE_BULLETS,
    tableHeaders: ['Area', 'Bókun', 'Travora'],
    rows: [
      { label: 'Category', competitor: 'Tour booking engine & OTA channel manager', travora: 'Back-office fleet operations software' },
      { label: 'Website booking widgets & site builder', competitor: 'Yes (published; supports INR)', travora: 'No' },
      { label: 'Two-way OTA sync (Viator, GetYourGuide, Klook)', competitor: 'Yes, core product (published)', travora: 'No' },
      { label: 'Abandoned cart & promo code marketing', competitor: 'Yes (published)', travora: 'No' },
      { label: 'Vehicle allocation & capacity', competitor: 'Resource Management assigns vehicles/drivers to experiences (published)', travora: 'Full vehicle register (plate, model, seats, status)' },
      { label: 'Driver mobile app with live map', competitor: 'iOS/Android app for pickup lists & check-in; no live vehicle GPS map', travora: 'Driver app with trip-time live map positions' },
      { label: 'Fuel & vehicle maintenance history', competitor: 'No — not built for fuel logs or maintenance records', travora: 'Yes — logged per vehicle with CSV export' },
      { label: 'Developer API & CRM webhooks', competitor: 'Yes (published)', travora: 'CSV exports only' },
    ],
    competitorBestFor: [
      'You sell fixed-schedule tours or tickets online and across global OTAs',
      'You need a bookable website, checkout deposits, promo codes and guest manifests',
      'Your main challenge is distribution and preventing OTA overbooking',
    ],
    travoraBestFor: [
      'Your fleet runs multi-day tours, corporate shuttles, charters and cabs booked offline or via agents',
      'You need one fleet register showing vehicle capacity, availability, drivers and trip status',
      'You want diesel expenses, vehicle service records and CSV exports alongside dispatch',
    ],
    notRightFit: [
      'You need an online booking website, checkout cart or TripAdvisor/Viator sync.',
      'You need abandoned cart emails, promo codes or digital liability waivers.',
      'You need developer webhooks or HubSpot/Salesforce CRM sync.',
    ],
    relatedLinks: [
      { label: 'Travora vs Rezdy', href: '/compare/travora-vs-rezdy' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'fleet management software comparison', href: '/compare' },
    ],
    faqs: [
      {
        question: 'How is Travora different from Bókun?',
        answer:
          'Bókun is a customer-facing tour booking and OTA distribution platform owned by TripAdvisor, designed to sell tours on your website and across marketplaces like Viator and GetYourGuide. Travora is internal fleet operations software designed to manage your vehicles, drivers, trips, running costs and maintenance.',
      },
      {
        question: 'Can I use Bókun for online bookings and Travora for fleet dispatch?',
        answer:
          'Yes, as two independent tools. Some operators use a booking engine for direct web reservations and OTAs, while using Travora in the operations office for vehicle allocation, driver rosters, diesel logging and maintenance history with no data sync between them.',
      },
      {
        question: 'Does Travora build a booking website for my tour company?',
        answer:
          'No. Travora has no public website builder, embeddable booking widget or online payment checkout. It is strictly an internal operations workspace for the transport team running vehicles and drivers behind bookings you take by phone, WhatsApp, email or partner agents.',
      },
    ],
    finalCta: {
      heading: 'Need better control over your vehicles, drivers and trip costs?',
      body: 'Book a demo to see Travora’s fleet register, dispatch workflow, fuel logs and maintenance records in action.',
    },
  },
];

export const ALTERNATIVES_PAGES: AlternativesPageData[] = [
  {
    slug: 'loconav-alternatives',
    name: 'Loconav Alternatives',
    title: 'Loconav Alternatives for Fleet Operations',
    description:
      'Looking for a Loconav alternative? Compare Travora with Loconav and see which suits tour, charter and chauffeur fleets, and which genuinely does not.',
    h1: 'Loconav alternatives — five routes, depending on what you actually need',
    answerBlock:
      'People search for a Loconav alternative for two different reasons. Some want hardware tracking with a better fit for their vehicle mix. Others have realised tracking is not their bottleneck — trip coordination is. This page covers both honestly so nobody buys operations software for a hardware problem.',
    questionsHeading: 'Start with the question, not the product',
    questions: [
      'Do you need a fitted GPS device? If a client, insurer or tender requires hardware, you need telematics — operations software does not replace that.',
      'What keeps going wrong? If it is "where is the vehicle?", that is tracking. If it is "two trips got the same vehicle", that is operations.',
      'Who is asking? If a corporate client mandates hardware tracking feeds, keep that system regardless of what dispatch software you add.',
    ],
    routes: [
      {
        heading: 'Route 1: Stay in telematics, pick a different vendor',
        bestIf: 'You need fitted GPS hardware, driver behaviour data and continuous tracking.',
        paragraphs: [
          'Loconav operates alongside several credible Indian telematics providers. Compare device costs, installation networks, alert quality and client reporting directly within that category.',
          'Do not switch to Travora for this. Travora does not sell hardware and does not track vehicles when the driver app is closed.',
        ],
      },
      {
        heading: 'Route 2: Keep your tracker, add operations software (Travora fits here)',
        bestIf: 'You already have working GPS hardware and the office still cannot coordinate trips.',
        paragraphs: [
          'A tracker tells you where a coach is, not that the same coach was promised to two groups at 7 am on Saturday. Keep your hardware for security and client mandates, and move dispatch, driver rosters, customer history, running costs and maintenance into Travora.',
          'Note: Travora does not integrate with GPS trackers — they run side by side with no data link.',
        ],
        links: [{ label: 'Compare Travora and Loconav directly', href: '/compare/travora-vs-loconav' }],
      },
      {
        heading: 'Route 3: Replace spreadsheets + WhatsApp with operations software (Travora fits here)',
        bestIf: 'You have no hardware tracking and run the day on Excel and group chats.',
        paragraphs: [
          'For most small and mid-size Indian tour and charter operators, moving off spreadsheets solves the real cost: double-bookings, missed service checks and missing driver assignment records — while driver app pings cover trip-time map visibility without buying devices.',
        ],
        links: [{ label: 'Travora vs spreadsheets', href: '/compare/travora-vs-spreadsheets' }],
      },
      {
        heading: 'Route 4: Specialist route optimisation software',
        bestIf: 'You need automated multi-stop route optimisation across high-volume deliveries.',
        paragraphs: [
          'Travora schedules trips and assigns vehicles and chauffeurs, but it does not run automated routing algorithms.',
        ],
      },
      {
        heading: 'Route 5: Bookkeeping or GST accounting software',
        bestIf: 'Your primary need is invoicing, GST filing or payroll.',
        paragraphs: [
          'Travora logs running costs and exports CSV reports, but invoicing and GST compliance stay in dedicated accounting software.',
        ],
      },
    ],
    loseTableTitle: 'Where Travora genuinely loses',
    loseRows: [
      { situation: 'Fitted GPS hardware required by contract', recommendation: 'A telematics vendor, not Travora' },
      { situation: 'Video telematics, ADAS or driver monitoring', recommendation: 'A telematics vendor, not Travora' },
      { situation: 'Driver behaviour scoring for insurance', recommendation: 'A telematics vendor, not Travora' },
      { situation: 'Automated route optimisation at scale', recommendation: 'A dispatch optimisation product' },
      { situation: 'GST filing, invoicing, payroll', recommendation: 'Accounting software' },
      { situation: 'Under 5 vehicles, one dispatcher, no overlap', recommendation: 'A spreadsheet, honestly' },
    ],
    disclaimer:
      'Information based on publicly available sources; verify with each vendor. Category descriptions reflect general market positioning; confirm current details directly with each provider before deciding.',
    sources: [{ label: 'loconav.com', url: 'https://loconav.com/' }],
    relatedLinks: [
      { label: 'Travora vs Loconav', href: '/compare/travora-vs-loconav' },
      { label: 'fleet management software pricing', href: '/pricing' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
      { label: 'fleet management software alternatives', href: '/alternatives' },
    ],
    faqs: [
      {
        question: 'What is the best alternative to Loconav?',
        answer:
          'It depends on what you are replacing. If you need fitted GPS hardware, choose another telematics vendor. If your real problem is coordinating vehicles, drivers and trips, operations software such as Travora is the alternative — and you can keep your existing tracker separately.',
      },
      {
        question: 'Can I use both Loconav and Travora?',
        answer:
          'Yes, as two independent tools. Travora does not integrate with Loconav, so there is no migration or data feed between them. Keep Loconav for hardware tracking if required, and use Travora for dispatch, drivers, customers, costs and service records.',
      },
      {
        question: 'Does Travora track vehicles in real time without hardware?',
        answer:
          'Positions appear on the live map while a trip is running, reported by the companion driver mobile app. It is not continuous hardware tracking and does not report when the app is closed or off-trip.',
      },
    ],
    finalCta: {
      heading: 'Work out which route you are on',
      body: 'Book a demo and describe what goes wrong in a normal week — tracking or trip dispatch — and we will give you an honest answer.',
    },
  },
  {
    slug: 'samsara-alternatives',
    name: 'Samsara Alternatives',
    title: 'Samsara Alternatives for Fleet Operations',
    description:
      'Comparing Samsara alternatives for a small or mid-size fleet? See five realistic routes across hardware telematics, maintenance CMMS and fleet dispatch.',
    h1: 'Samsara alternatives — five routes depending on what your fleet actually needs',
    answerBlock:
      'Samsara is an enterprise Connected Operations Cloud centred on fitted GPS gateways, AI dash cameras, engine diagnostics and compliance suites. Small and mid-size operators in India look for alternatives either for local hardware telematics support or because they really need passenger dispatch, driver rosters and cost tracking without hardware rollouts.',
    questionsHeading: 'Three questions before picking an alternative',
    questions: [
      'Do you actually need AI dash cams and engine port hardware? If safety audits require fitted cameras, stay in video telematics.',
      'Are you solving safety telemetry or passenger dispatch? Assigning coaches and chauffeurs to trips is operations, not telematics.',
      'Where does your fleet operate? North American ELD/IFTA compliance adds overhead if you operate strictly inside India.',
    ],
    routes: [
      {
        heading: 'Route 1: Indian GPS and video telematics platforms',
        bestIf: 'You need fitted GPS trackers, geofencing, driver behaviour scoring or dashcams with India-based installation.',
        paragraphs: [
          'Platforms such as Loconav or TrackoBit focus on hardware tracking and video telematics for Indian fleets. Travora does not supply dashcams, GPS devices or driver behaviour scores.',
        ],
      },
      {
        heading: 'Route 2: Global hardware-agnostic telematics',
        bestIf: 'You need engine diagnostics, fuel sensors or custom marketplace integrations across mixed GPS devices.',
        paragraphs: [
          'Platforms such as Geotab or Wialon focus on device ecosystems, engine data and open APIs. Travora does not read OBD ports or connect to external hardware.',
        ],
      },
      {
        heading: 'Route 3: Dedicated workshop maintenance CMMS',
        bestIf: 'Your main interest was preventive maintenance schedules, digital inspections (DVIR) and work orders.',
        paragraphs: [
          'Maintenance-first systems such as Fleetio focus on repair workflows and parts inventory. Travora keeps lightweight maintenance history per vehicle alongside dispatch.',
        ],
      },
      {
        heading: 'Route 4: Hardware-free fleet operations software (where Travora fits)',
        bestIf: 'You run tour vehicles, charter coaches, chauffeur cars or staff shuttles in India and need clean dispatch and cost records.',
        paragraphs: [
          'Travora gives you a vehicle register, driver roster, trip scheduling, companion driver mobile app for trip-time map pings, customer booking history, fuel logs, maintenance logs and CSV exports — with zero hardware.',
        ],
        links: [
          { label: 'Travora vs Samsara', href: '/compare/travora-vs-samsara' },
          { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
        ],
      },
      {
        heading: 'Route 5: Spreadsheets for very small fleets',
        bestIf: 'You run under five vehicles with one coordinator and minimal schedule overlap.',
        paragraphs: [
          'A clean spreadsheet costs nothing until overlapping departures or multiple office coordinators create version conflicts.',
        ],
        links: [{ label: 'fleet management spreadsheet alternative', href: '/compare/travora-vs-spreadsheets' }],
      },
    ],
    loseTableTitle: 'Where Travora is not the right fit',
    loseRows: [
      { situation: 'AI dash cams & in-cab safety coaching', recommendation: 'Hardware video telematics' },
      { situation: 'Engine fault codes & OBD diagnostics', recommendation: 'Hardware telematics' },
      { situation: 'Automated multi-stop route optimisation', recommendation: 'Dispatch optimisation software' },
      { situation: 'Parts inventory & workshop work orders', recommendation: 'Fleet maintenance CMMS' },
      { situation: 'ELD / HOS / IFTA regulatory logs', recommendation: 'Regulated commercial telematics' },
    ],
    disclaimer:
      'Information based on publicly available sources; verify with each vendor. Samsara overview retrieved from samsara.com on 2026-12-15.',
    sources: [{ label: 'samsara.com', url: 'https://www.samsara.com/' }],
    relatedLinks: [
      { label: 'Travora vs Samsara', href: '/compare/travora-vs-samsara' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
      { label: 'fleet management spreadsheet alternative', href: '/compare/travora-vs-spreadsheets' },
      { label: 'fleet management software alternatives', href: '/alternatives' },
    ],
    faqs: [
      {
        question: 'What is the simplest Samsara alternative for a small Indian fleet?',
        answer:
          'If you do not need fitted dash cameras or engine diagnostics, hardware-free operations software like Travora is far simpler to deploy. Your team logs into a browser workspace to manage vehicles, drivers, trips, customers and costs, while drivers use the mobile app during trips.',
      },
      {
        question: 'Does Travora include dashcams or harsh-braking alerts?',
        answer:
          'No. Travora does not supply dash cameras, fitted GPS hardware, OBD sensors or driver behaviour scoring of any kind. Vehicle locations appear on the live overview map only when the companion driver mobile app reports positions during an active trip.',
      },
      {
        question: 'Does Travora integrate with Samsara or other GPS providers?',
        answer:
          'No. Travora has no third-party telematics, fitted hardware or external API integrations of any kind. It operates as a standalone passenger fleet operations workspace with CSV exports.',
      },
    ],
    finalCta: {
      heading: 'Want fleet control without a hardware rollout?',
      body: 'Book a demo to see if Travora’s dispatch, driver, cost and maintenance workspace fits your passenger fleet.',
    },
  },
  {
    slug: 'rezdy-alternatives',
    name: 'Rezdy Alternatives',
    title: 'Rezdy Alternatives for Tour Operations',
    description:
      'Looking for Rezdy alternatives? Compare OTA booking tools, custom itinerary builders and back-office fleet operations software for Indian tour operators.',
    h1: 'Rezdy alternatives — four paths depending on whether you need bookings or fleet dispatch',
    answerBlock:
      'Rezdy is built for selling tours online and syncing availability across OTAs such as Viator and Google "Things to do". Tour operators look for alternatives either for another OTA channel manager, or because their bookings already arrive by phone, WhatsApp and travel agents and their actual headache is dispatching vehicles, drivers and running costs.',
    questionsHeading: 'Start with what is actually broken',
    questions: [
      'If your website cannot take online bookings or sync OTAs, you need another booking engine, not fleet software.',
      'If you build custom multi-day quotes with hotel and sightseeing markups, you need a travel agency CRM or itinerary builder.',
      'If bookings are confirmed and your tempo travellers, coaches or drivers keep colliding, you need fleet operations software.',
    ],
    routes: [
      {
        heading: 'Path 1: Other online booking engines and OTA channel managers',
        bestIf: 'You sell fixed-departure day tours online and rely on Viator, GetYourGuide, Klook or TripAdvisor.',
        paragraphs: [
          'Platforms such as Bókun offer embeddable website checkout widgets, B2B marketplaces and two-way OTA sync. Travora has no website checkout, payment gateway or OTA connections.',
        ],
      },
      {
        heading: 'Path 2: Custom itinerary and quotation CRMs',
        bestIf: 'You sell multi-day holiday packages combining hotels, flights and sightseeing markups.',
        paragraphs: [
          'Travel-agency quotation CRMs specialise in PDF itineraries and supplier vouchers. Travora tracks transport customers and booking history rather than hotel packages or GST invoices.',
        ],
      },
      {
        heading: 'Path 3: Fleet operations software for own or hired vehicles (where Travora fits)',
        bestIf: 'You operate tempo travellers, coaches, SUVs or cabs in India and lose time coordinating vehicles, drivers and fuel slips.',
        paragraphs: [
          'Travora gives your dispatch desk a vehicle register, trip scheduling and driver assignment, companion driver mobile app, repeat agent booking history, diesel/running cost logs, service history and CSV exports.',
        ],
        links: [
          { label: 'Travora vs Rezdy', href: '/compare/travora-vs-rezdy' },
          { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
        ],
      },
      {
        heading: 'Path 4: Spreadsheets and a shared calendar',
        bestIf: 'You run a handful of vehicles with one dispatcher and low trip overlap.',
        paragraphs: [
          'Until weekly departures collide or diesel costs go untracked, a simple spreadsheet and calendar remain cheaper and faster.',
        ],
      },
    ],
    loseTableTitle: 'Where Travora is not the right fit',
    loseRows: [
      { situation: 'Website "Book Now" cart & card payments', recommendation: 'An online tour booking engine' },
      { situation: 'Viator / GetYourGuide / Klook inventory sync', recommendation: 'An OTA channel manager' },
      { situation: 'Multi-day hotel + transport PDF quoting', recommendation: 'A travel agency CRM / itinerary builder' },
      { situation: 'Tax invoicing & GST filing', recommendation: 'Accounting software' },
      { situation: 'Digital waivers & automated review emails', recommendation: 'Guest booking software' },
    ],
    disclaimer:
      'Information based on publicly available sources; verify with each vendor. Rezdy overview retrieved from rezdy.com on 2026-12-15.',
    sources: [{ label: 'rezdy.com', url: 'https://www.rezdy.com/' }],
    relatedLinks: [
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'Travora vs Rezdy', href: '/compare/travora-vs-rezdy' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
      { label: 'fleet management software alternatives', href: '/alternatives' },
    ],
    faqs: [
      {
        question: 'What is the best Rezdy alternative for an Indian tour operator?',
        answer:
          'It depends on your business model. If you sell online activity tickets to walk-in or international tourists, compare booking engines like Bókun. If you run tempo travellers, coaches and cabs booked mostly through agents, corporates and WhatsApp, fleet operations software like Travora solves the daily dispatch gap.',
      },
      {
        question: 'Does Travora accept online bookings or connect to Viator?',
        answer:
          'No. Travora has no public checkout widget, payment gateway or OTA channel sync. It starts once a trip is confirmed and needs a vehicle, a driver, live trip visibility from the driver app, running cost tracking and vehicle maintenance records.',
      },
      {
        question: 'Does Travora generate invoices or calculate agent commissions?',
        answer:
          'No. Travora records customer profiles, booking history and vehicle running costs, and exports structured operational CSV files for external management review. Financial tax invoicing, GST filing, agent commission settlements and bookkeeping remain in your separate billing software.',
      },
    ],
    finalCta: {
      heading: 'Need fleet dispatch rather than another booking widget?',
      body: 'Book a demo to see how Travora keeps tempo travellers, coaches, drivers and running costs organised in one place.',
    },
  },
];

export function getCompareBySlug(slug: string) {
  return COMPARE_PAGES.find((p) => p.slug === slug);
}

export function getAlternativesBySlug(slug: string) {
  return ALTERNATIVES_PAGES.find((p) => p.slug === slug);
}
