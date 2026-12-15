import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen01,
  LogIn01,
  Truck01,
  Users01,
  MarkerPin01,
  UserCheck01,
  BarChart03,
  Settings01,
  ArrowLeft,
  CheckCircle,
  SearchLg,
} from '@untitledui/icons';
import { Fuel } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://travora.anythingventures.in'),
  alternates: {
    canonical: '/docs',
  },
  title: 'User Guide | Travora Fleet Intelligence',
  description:
    'Customer user guide for Travora Fleet Intelligence: signing in, live fleet map, managing vehicles and drivers, trip dispatch, fuel and maintenance tracking, and CSV reports.',
  keywords: [
    'Travora user guide',
    'fleet management guide',
    'trip dispatch',
    'driver management',
    'fleet reports',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'article',
    title: 'Travora Fleet Intelligence — Customer User Guide',
    description:
      'Step-by-step guide to managing your fleet, drivers, trips, customers, fuel costs, and reports in Travora.',
    images: ['/login-hero.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travora Fleet Intelligence — User Guide',
    description:
      'Customer guide for operating your fleet in Travora Fleet Intelligence.',
    images: ['/login-hero.jpg'],
  },
};

const DOC_SECTIONS = [
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'overview', label: 'Overview & Live Map' },
  { id: 'vehicles', label: 'Managing Vehicles' },
  { id: 'drivers', label: 'Drivers & Mobile App' },
  { id: 'trips', label: 'Trip Dispatch' },
  { id: 'customers', label: 'Customers' },
  { id: 'fuel-costs', label: 'Fuel & Maintenance' },
  { id: 'reports', label: 'Reports & Exports' },
  { id: 'settings', label: 'Settings & Support' },
];

export default function DocsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Travora Fleet Intelligence Customer User Guide',
    description:
      'Step-by-step customer guide covering signing in, live fleet tracking, vehicle and driver management, trip dispatch, fuel costs, and CSV reporting.',
    author: {
      '@type': 'Organization',
      name: 'Travora Fleet Intelligence',
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Travora Fleet Intelligence"
                className="h-8 object-contain dark:hidden"
              />
              <img
                src="/logo-white.png"
                alt="Travora Fleet Intelligence"
                className="hidden h-8 object-contain dark:block"
              />
            </Link>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
              User Guide
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/features"
              className="hidden rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Features
            </Link>
            <Link
              href="/faq"
              className="hidden rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex dark:text-slate-300 dark:hover:bg-slate-800"
            >
              FAQ
            </Link>
            <Link
              href="/book-demo"
              className="hidden rounded-lg border border-emerald-700 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 sm:inline-flex dark:border-emerald-500 dark:text-emerald-400"
            >
              Book a Demo
            </Link>
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:inline-flex dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600"
            >
              <LogIn01 className="h-3.5 w-3.5" />
              Log in
            </Link>
          </div>
        </div>
      </header>

      {/* Main Docs Layout */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-[240px_1fr] lg:px-8">
        {/* Sidebar Table of Contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <BookOpen01 className="h-4 w-4 text-emerald-600" />
              On This Page
            </div>
            <nav aria-label="Documentation sections" className="flex flex-col gap-1">
              {DOC_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Documentation Article */}
        <article className="min-w-0 max-w-4xl space-y-12">
          {/* Intro */}
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Customer Documentation
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Travora Fleet Intelligence User Guide
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Welcome to Travora. This guide walks you through everything you need to run daily
              fleet operations — from signing in and monitoring live vehicles on the map to
              dispatching trips, logging fuel and maintenance, and exporting audit-ready reports.
            </p>
          </header>

          {/* Section 1: Getting Started */}
          <section id="getting-started" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <LogIn01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                1. Getting Started &amp; Signing In
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              To access your organization&apos;s fleet workspace, select <strong>Log in</strong>{' '}
              from the home page (or go to the dashboard login screen) and enter the work email and
              password provided by your fleet administrator.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Staying Signed In
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Leave <strong>Keep me signed in</strong> checked on your own computer so your
                  session stays active while you work. Use the <strong>Sign Out</strong> button in
                  the top-right header when stepping away from a shared device.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Navigation &amp; Header Tools
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Use the left sidebar to switch between fleet modules and check live{' '}
                  <strong>Fleet Status</strong> counts (Active, In Service, and Alerts). The top
                  header includes a global search bar, a date range filter, and a Light/Dark theme
                  toggle.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Overview & Live Map */}
          <section id="overview" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <SearchLg className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                2. Overview &amp; Live Fleet Map
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The <strong>Overview</strong> tab is your command center. It brings together key
              metrics, active alerts, and a live map so dispatchers can see where every vehicle is
              at a glance.
            </p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Live Map Visibility:</strong> View operational vehicle status across your
                  organisation and live map positions reported by the driver mobile app while a
                  trip is active (no fitted GPS hardware required).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Date Filtering:</strong> Narrow dashboard metrics to{' '}
                  <em>Today</em>, <em>This week</em>, <em>This month</em>, or{' '}
                  <em>This quarter</em> using the calendar selector in the header.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Instant Search:</strong> Type a vehicle name, plate, driver, or trip into
                  the header search box to filter results quickly.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3: Vehicles */}
          <section id="vehicles" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Truck01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3. Managing Vehicles
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Open the <strong>Vehicles</strong> tab to maintain your complete fleet roster,
              inspect individual vehicle records, and keep availability statuses up to date.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: 'Add & Edit Vehicles',
                  desc: 'Register new coaches, vans, or sedans with plate numbers, capacities, and status, or update existing records anytime.',
                },
                {
                  title: 'Vehicle Details',
                  desc: 'Select any vehicle row to view its full profile, current assignment, and operational history.',
                },
                {
                  title: 'Export Fleet List',
                  desc: 'Click Export CSV to download your current vehicle roster for offline review or sharing.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Drivers */}
          <section id="drivers" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Users01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                4. Drivers &amp; Chauffeur Mobile App
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The <strong>Drivers</strong> tab helps you manage your chauffeur team, track license
              and availability details, and preview the companion driver experience.
            </p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Driver Roster:</strong> Add new chauffeurs, update contact or license
                  information, and monitor who is available or on a trip.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Driver Mobile App Companion:</strong> Open the{' '}
                  <strong>Travora Driver Mobile App</strong> preview from the dashboard to see how
                  chauffeurs receive trip assignments and share live updates on the road.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 5: Trips */}
          <section id="trips" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <MarkerPin01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5. Trip Dispatch &amp; Scheduling
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Use the <strong>Trips</strong> tab to plan routes, assign a vehicle and chauffeur, and
              monitor every journey from scheduled departure to completion.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong>Tip:</strong> When creating or editing a trip, verify the assigned driver,
                vehicle, pickup/drop-off details, and schedule time so your chauffeur and operations
                team stay aligned.
              </p>
            </div>
          </section>

          {/* Section 6: Customers */}
          <section id="customers" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <UserCheck01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                6. Customers &amp; Feedback
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The <strong>Customers</strong> tab keeps client profiles, booking history, and service
              feedback organized in one place. You can search customer records and export your
              customer list using <strong>Export CSV</strong>.
            </p>
          </section>

          {/* Section 7: Fuel & Maintenance */}
          <section id="fuel-costs" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Fuel className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                7. Fuel, Running Costs &amp; Maintenance
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Keep operating expenses transparent in the <strong>Fuel &amp; Costs</strong> tab.
              Record fuel fill-ups, track per-vehicle spend, and monitor upcoming or active
              maintenance work so vehicles return to service on schedule.
            </p>
          </section>

          {/* Section 8: Reports */}
          <section id="reports" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <BarChart03 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                8. Reports &amp; CSV Exports
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Visit the <strong>Reports</strong> tab whenever you need structured operational
              summaries for accounting, management reviews, or compliance audits.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Export Tab CSV
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Switch between Trips, Drivers, Fuel, Maintenance, or Feedback views and click{' '}
                  <strong>Export Tab CSV</strong> to download that specific ledger.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Master Audit CSV
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Click <strong>Master Audit CSV</strong> to export a combined summary across your
                  fleet operations in a single spreadsheet-ready file.
                </p>
              </div>
            </div>
          </section>

          {/* Section 9: Settings & Support */}
          <section id="settings" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-2.5">
              <Settings01 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                9. Settings &amp; Support
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Use the <strong>Settings</strong> tab in the sidebar to review and adjust your
              workspace preferences. If you need a new user account, permission change, or password
              reset, please contact your organization&apos;s fleet administrator.
            </p>
          </section>
        </article>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-slate-500 lg:px-8 dark:text-slate-400">
          <span>&copy; 2026 Travora Fleet Intelligence.</span>
          <div className="flex items-center gap-5">
            <Link href="/features" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Features
            </Link>
            <Link href="/faq" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Contact
            </Link>
            <Link href="/book-demo" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Book a Demo
            </Link>
            <Link href="/" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Dashboard Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
