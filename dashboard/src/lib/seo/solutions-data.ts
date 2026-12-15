import type { FaqItem } from '@/components/marketing/PageSections';

export interface SolutionPageData {
  slug: string;
  name: string;
  primaryKeyword: string;
  title: string;
  description: string;
  h1: string;
  answerBlock: string;
  weekSummary: string;
  fightingSummary: string;
  cycleHeading: string;
  cycleParagraphs: string[];
  breaks: { title: string; detail: string }[];
  mappings: { heading: string; body: string; linkLabel: string; linkHref: string }[];
  setupSteps: string[];
  notForSegment: string[];
  relatedLinks: { label: string; href: string }[];
  faqs: FaqItem[];
  finalCta: { heading: string; body: string };
}

export const SOLUTION_PAGES: SolutionPageData[] = [
  {
    slug: 'tour-operators',
    name: 'Tour operators',
    primaryKeyword: 'fleet software for tour operators',
    title: 'Fleet Software for Tour Operators',
    description:
      'Tempo travellers, multi-day tours and peak season. See how Indian tour operators run vehicle and driver dispatch without spreadsheets.',
    h1: 'Fleet software for tour operators — run your season from one register, not seven spreadsheets',
    answerBlock:
      'Travora is fleet operations software for tour operators running tempo travellers, mini buses and coaches across multi-day packages and group trips. Keep vehicles, drivers, trips, customers, running costs and maintenance in one place so peak season stops turning into Saturday morning arguments.',
    weekSummary:
      'Multi-day packages, groups of 8 to 40, peak April–June seasons, hill and backwater routes, and repeat travel agents.',
    fightingSummary:
      'Two departures promised the same Saturday vehicle, a driver double-committed, and packages quoted from memory.',
    cycleHeading: 'What a tour operator’s year looks like',
    cycleParagraphs: [
      'October to December brings enquiries from repeat travel agents and families across WhatsApp and email. January to March means preparing drivers and pulling coaches out of the workshop. April to June brings daily departures where half the morning allocations shift by 7 am.',
      'Running this from memory and Excel works at nine vehicles, and breaks between fifteen and twenty-five — or the first weekend two departures collide.',
    ],
    breaks: [
      { title: 'The double-booked Saturday', detail: 'Two departures, one vehicle — whoever confirmed last discovers the collision on departure morning.' },
      { title: 'The driver promised twice', detail: 'Dispatch allocates a driver to a hill run while the owner promised him to a wedding shuttle.' },
      { title: 'Packages quoted from memory', detail: 'Four-day itineraries priced at last year’s rate because diesel and toll costs sit in loose slips.' },
      { title: 'The vehicle sent overdue', detail: 'A tempo traveller leaves for a ghat route with servicing overdue because records stayed at the garage.' },
    ],
    mappings: [
      {
        heading: 'One register for tempo travellers, coaches and cabs',
        body: 'Filter vehicles by seating capacity, availability and status in ten seconds when an agent calls for an 18-seater.',
        linkLabel: 'vehicle management software',
        linkHref: '/features/vehicle-management',
      },
      {
        heading: 'Peak-season scheduling without lost promises',
        body: 'Create trip records with assigned vehicles and chauffeurs in one shared workspace.',
        linkLabel: 'trip scheduling software',
        linkHref: '/features/trip-scheduling-dispatch',
      },
      {
        heading: 'Remember repeat travel agents automatically',
        body: 'Keep booking history attached to customer and agent profiles so every follow-up has context.',
        linkLabel: 'customer management software for transport',
        linkHref: '/features/customer-management',
      },
      {
        heading: 'Price next season from real running costs',
        body: 'Log diesel and expenses against vehicles, and estimate quotes upfront with our free calculator.',
        linkLabel: 'trip cost calculator',
        linkHref: '/resources/trip-cost-calculator',
      },
    ],
    setupSteps: [
      'Add the vehicles you actually run (including hired-in peak-season units) with capacity and status.',
      'Add active tour drivers and chauffeurs to one shared roster.',
      'Schedule this week’s real departures rather than test entries.',
      'Log diesel slips per vehicle as trips return so cost records build naturally.',
    ],
    notForSegment: [
      'Not an online website booking engine or OTA channel manager (no Viator/GetYourGuide sync).',
      'Not a hotel/sightseeing itinerary PDF builder or GST invoicing package.',
      'Not a fitted GPS hardware provider — live map pings come from the driver app during active trips.',
    ],
    relatedLinks: [
      { label: 'trip scheduling software', href: '/features/trip-scheduling-dispatch' },
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'trip cost calculator', href: '/resources/trip-cost-calculator' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
    ],
    faqs: [
      {
        question: 'Is Travora a booking engine for selling tours online?',
        answer:
          'No. Customers do not book or pay on Travora. It runs the back-office operations — vehicles, drivers, trips, running costs and maintenance — behind bookings you already take via phone, WhatsApp or travel agents.',
      },
      {
        question: 'Can we manage both owned and attached peak-season vehicles?',
        answer:
          'Yes. You can register every vehicle you operate with its plate, model, seating capacity, availability and status in one register so dispatch sees full capacity during peak months.',
      },
      {
        question: 'How should we represent multi-day outstation tours?',
        answer:
          'Confirm multi-day trip structure and itinerary note options during your product demonstration so your team sets up multi-day packages cleanly from week one.',
      },
    ],
    finalCta: {
      heading: 'Ready for a calmer peak season?',
      body: 'Book a demo and walk through how Travora replaces fragmented Excel tabs for tour vehicles, drivers and running costs.',
    },
  },
  {
    slug: 'charter-bus-companies',
    name: 'Charter bus companies',
    primaryKeyword: 'charter bus fleet software',
    title: 'Charter Bus Fleet Software for India',
    description:
      'Keep coach profiles, seating capacities, driver rotation, trip allocations and maintenance history organised in one workspace for charter bus operators.',
    h1: 'Charter bus fleet software — keep every coach allocated, serviced and accounted for',
    answerBlock:
      'Charter bus companies juggle overlapping school, corporate, wedding and pilgrimage contracts across long-distance routes. Travora keeps your coach register, seating capacities, driver assignments, trip schedules, fuel spend and workshop service records in one shared workspace.',
    weekSummary:
      'Coach contracts for weddings, schools, corporates and pilgrimages; driver rotation; and constant questions on coach fitness.',
    fightingSummary:
      'Allocation sheets accurate on Monday and broken by Thursday, plus workshop status lost at the garage.',
    cycleHeading: 'Why charter allocation breaks on busy weeks',
    cycleParagraphs: [
      'A charter fleet deals in high-value coaches where sending a 35-seater instead of a 45-seater — or discovering a coach is still at the workshop at 5 am — damages contracts immediately.',
      'Centralising vehicle availability, maintenance status and driver assignments removes the guesswork between morning and night shift supervisors.',
    ],
    breaks: [
      { title: 'Allocation sheets going stale mid-week', detail: 'Shift supervisors update local copies while emergency charter changes happen by phone.' },
      { title: 'Workshop holds missing from dispatch', detail: 'A coach enters maintenance, but the dispatch board still marks it available.' },
      { title: 'Diesel and route costs unverified', detail: 'Long-haul charter fuel expenses are reconciled weeks after the trip closed.' },
    ],
    mappings: [
      {
        heading: 'Coach register with clear capacity & status',
        body: 'Track every coach plate, capacity and workshop hold in one shared register.',
        linkLabel: 'vehicle management software',
        linkHref: '/features/vehicle-management',
      },
      {
        heading: 'Service history visible before departure',
        body: 'Log repairs and service events per coach so dispatchers verify readiness before long routes.',
        linkLabel: 'vehicle maintenance tracking software',
        linkHref: '/features/maintenance-tracking',
      },
      {
        heading: 'Pre-trip safety checklists for the depot',
        body: 'Standardise pre-trip checks for brakes, tyres, PUC, fitness and fire safety.',
        linkLabel: 'vehicle maintenance checklist',
        linkHref: '/resources/vehicle-maintenance-checklist',
      },
    ],
    setupSteps: [
      'Register your coaches by plate, model and seat count.',
      'Mark any coach currently in maintenance so dispatch sees true free capacity.',
      'Enter active drivers and assign them to upcoming charter trips.',
    ],
    notForSegment: [
      'Not an individual seat-ticketing platform for scheduled intercity bus routes.',
      'Not fitted AIS-140 hardware or dashcam video telematics.',
      'Not an automated permit/fitness expiry reminder diary unless confirmed in demo.',
    ],
    relatedLinks: [
      { label: 'vehicle management software', href: '/features/vehicle-management' },
      { label: 'vehicle maintenance tracking software', href: '/features/maintenance-tracking' },
      { label: 'vehicle maintenance checklist', href: '/resources/vehicle-maintenance-checklist' },
      { label: 'fleet software for tour operators', href: '/solutions/tour-operators' },
    ],
    faqs: [
      {
        question: 'Is Travora built for public stage-carriage ticket booking?',
        answer:
          'No. Travora is operations software for whole-coach charter, contract and tour operators rather than per-seat online passenger ticketing.',
      },
      {
        question: 'Can dispatchers see when a coach is in maintenance?',
        answer:
          'Yes. Maintenance records and vehicle status live in the same workspace as trip scheduling so coaches in service are clearly flagged.',
      },
      {
        question: 'Does Travora store permit and fitness certificate expiry alerts?',
        answer:
          'Confirm exact compliance document fields and expiry alert behaviour during your live product demonstration.',
      },
    ],
    finalCta: {
      heading: 'Keep every charter coach visible and ready',
      body: 'Book a demo to see coach profiles, driver assignments, maintenance logs and CSV exports working together.',
    },
  },
  {
    slug: 'chauffeur-services',
    name: 'Chauffeur services',
    primaryKeyword: 'chauffeur management software',
    title: 'Chauffeur Management Software India',
    description:
      'Coordinate airport transfers, executive cabs, chauffeur rosters, mobile trip updates and client booking history in one workspace.',
    h1: 'Chauffeur management software — run airport transfers and executive trips without WhatsApp chaos',
    answerBlock:
      'Chauffeur services live on early-morning airport pickups, repeat executive clients and tight driver handoffs. Travora connects your sedans and SUVs, chauffeur roster, companion driver mobile app, trip schedule and customer booking history in one clean desk.',
    weekSummary:
      'Airport transfers, city full-day packages, corporate accounts, early mornings, and regular clients expecting familiar drivers.',
    fightingSummary:
      'Dispatch trapped in one coordinator’s phone and zero searchable record of who drove which client.',
    cycleHeading: 'Where chauffeur desks lose time daily',
    cycleParagraphs: [
      'An executive client wants the same driver for a 5 am terminal pickup, while two flights are delayed and another sedan is due for service.',
      'Having one browser roster with driver availability, trip assignments and the companion driver mobile app stops morning guesswork.',
    ],
    breaks: [
      { title: '5 am phone tag with drivers', detail: 'Chauffeurs call for flight/pickup details that sat in yesterday’s chat thread.' },
      { title: 'Lost client preferences', detail: 'Nobody can look up which chauffeur served a VIP client last month.' },
      { title: 'Untracked local fuel and toll logs', detail: 'Daily cab expenses are collected on loose slips weeks later.' },
    ],
    mappings: [
      {
        heading: 'Chauffeur availability and assignment history',
        body: 'Keep every chauffeur’s profile and trip history searchable by the entire dispatch team.',
        linkLabel: 'driver management software',
        linkHref: '/features/driver-management',
      },
      {
        heading: 'Companion driver mobile app',
        body: 'Give chauffeurs trip details on their phone and share trip-time map positions with the office.',
        linkLabel: 'driver app for transport companies',
        linkHref: '/features/driver-mobile-app',
      },
      {
        heading: 'Printable daily duty slip backup',
        body: 'Standardise depot shift handovers with our formula-free assignment sheet.',
        linkLabel: 'driver assignment sheet',
        linkHref: '/resources/driver-assignment-sheet',
      },
    ],
    setupSteps: [
      'Add your sedans, SUVs and executive vans.',
      'Set up active chauffeurs and preview the companion driver mobile app.',
      'Schedule tomorrow’s airport and city transfers in Travora.',
    ],
    notForSegment: [
      'Not an on-demand consumer ride-hailing app with dynamic surge pricing.',
      'Not an automated duty-tariff billing or GST invoicing engine.',
    ],
    relatedLinks: [
      { label: 'driver management software', href: '/features/driver-management' },
      { label: 'driver app for transport companies', href: '/features/driver-mobile-app' },
      { label: 'driver assignment sheet', href: '/resources/driver-assignment-sheet' },
      { label: 'customer management software for transport', href: '/features/customer-management' },
    ],
    faqs: [
      {
        question: 'Can we look up which chauffeur drove a corporate client last month?',
        answer:
          'Yes. Trip records link the customer, vehicle and chauffeur together, making historical lookups and CSV exports fast.',
      },
      {
        question: 'Does Travora calculate 8hr/80km chauffeur tariff packages?',
        answer:
          'No. Travora manages operational trips, vehicles, drivers and running costs, while package tariff billing and tax invoices stay in your billing tool.',
      },
      {
        question: 'Do chauffeurs need GPS devices installed in luxury sedans?',
        answer:
          'No. Nothing is wired into the vehicle. Positions appear on the overview map from the driver mobile app while a trip is running.',
      },
    ],
    finalCta: {
      heading: 'Give your chauffeur desk calmer mornings',
      body: 'Book a demo to see chauffeur rosters, trip scheduling, the companion driver app and customer history.',
    },
  },
  {
    slug: 'corporate-transport',
    name: 'Corporate transport',
    primaryKeyword: 'corporate transport management software',
    title: 'Corporate Transport Management Software',
    description:
      'Organise employee shuttles, shift cab rosters, vehicle profiles, driver assignments and CSV audit exports for Indian corporate transport teams.',
    h1: 'Corporate transport management software — clean rosters and audit-ready CSV exports',
    answerBlock:
      'Corporate and employee transport teams answer directly to admin and HR departments that demand structured logs. Travora organises your vehicles, drivers, scheduled trips, client records, fuel and maintenance entries, and exports clean CSV ledgers for monthly reviews.',
    weekSummary:
      'Fixed staff shuttles, late-shift cabs, corporate client accounts, and monthly reporting to HR or admin.',
    fightingSummary:
      'Admin reporting obligations falling on an operations team with no unified system to export clean records.',
    cycleHeading: 'Why corporate transport needs structured records',
    cycleParagraphs: [
      'Running corporate contracts is not just about getting staff to the gate on time — it is about proving which vehicle ran, which driver was assigned, and what operational activity occurred when an admin team audits the month.',
    ],
    breaks: [
      { title: 'Month-end admin reporting scramble', detail: 'Rebuilding shift and vehicle logs from daily spreadsheets takes days.' },
      { title: 'Disconnected client & trip records', detail: 'Corporate account history sits separate from daily vehicle allocation.' },
      { title: 'Unverified maintenance continuity', detail: 'Ensuring contract vehicles stay serviced requires shared workshop logs.' },
    ],
    mappings: [
      {
        heading: 'Corporate client profiles and history',
        body: 'Organise company accounts, booking history and feedback in one directory.',
        linkLabel: 'customer management software for transport',
        linkHref: '/features/customer-management',
      },
      {
        heading: 'Master Audit CSV and tab exports',
        body: 'Produce clean Trips, Drivers, Fuel, Maintenance and Master Audit CSVs in seconds.',
        linkLabel: 'fleet reporting software',
        linkHref: '/features/reports-csv-exports',
      },
      {
        heading: 'Driver roster and trip visibility',
        body: 'Track driver assignments and trip-time driver app positions cleanly.',
        linkLabel: 'driver management software',
        linkHref: '/features/driver-management',
      },
    ],
    setupSteps: [
      'Register vehicles assigned to corporate routes and backup capacity.',
      'Add drivers and corporate customer profiles.',
      'Record trips and export weekly or monthly CSV summaries from Reports.',
    ],
    notForSegment: [
      'Not automated employee shift-roster routing or SOS panic-button hardware.',
      'Confirm hosting region, DPDP/DPA and driver verification requirements directly during enterprise evaluation.',
    ],
    relatedLinks: [
      { label: 'customer management software for transport', href: '/features/customer-management' },
      { label: 'fleet reporting software', href: '/features/reports-csv-exports' },
      { label: 'driver management software', href: '/features/driver-management' },
      { label: 'charter bus fleet software', href: '/solutions/charter-bus-companies' },
    ],
    faqs: [
      {
        question: 'Can we export monthly operational logs for corporate admin audits?',
        answer:
          'Yes. Travora’s Reports tab provides Export Tab CSV for Trips, Drivers, Fuel, Maintenance and Feedback, plus a combined Master Audit CSV.',
      },
      {
        question: 'Does Travora support recurring shift rosters or automated cab routing?',
        answer:
          'Travora handles manual trip scheduling and vehicle/driver assignment rather than automated shift-optimisation algorithms. Confirm recurring trip workflow details during a demo.',
      },
      {
        question: 'How should corporate procurement verify data residency and security docs?',
        answer:
          'Ask our team during your demo or contact Anything Ventures for current hosting region and security documentation details before procurement sign-off.',
      },
    ],
    finalCta: {
      heading: 'Make monthly corporate transport reporting effortless',
      body: 'Book a demo to inspect Travora’s customer profiles, driver rosters, dispatch records and CSV exports.',
    },
  },
];

export function getSolutionBySlug(slug: string) {
  return SOLUTION_PAGES.find((s) => s.slug === slug);
}
