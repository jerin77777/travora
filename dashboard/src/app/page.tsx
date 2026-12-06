import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Truck01,
  MarkerPin01,
  Users01,
  BarChart03,
  Building02,
  LogIn01,
  CheckCircle,
} from '@untitledui/icons';
import { Fuel } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://travoravoyages.com'),
  title: 'Travora Fleet Intelligence — Real-Time Fleet, Dispatch & Telemetry Platform',
  description:
    'Unified multi-organization fleet management platform for touring coaches, executive vans, live GPS telemetry, chauffeur dispatch, fuel tracking, and audit reporting.',
  keywords: [
    'fleet management',
    'GPS telemetry',
    'chauffeur dispatch',
    'touring fleet',
    'vehicle compliance',
    'fuel expense tracking',
    'Travora',
  ],
  authors: [{ name: 'Travora Fleet Intelligence' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Travora Fleet Intelligence — Fleet Operations & Live Telemetry',
    description:
      'Every vehicle, trip, and cost — one dashboard. Manage multi-organization fleets, live OpenStreetMap telemetry, drivers, and compliance in real time.',
    siteName: 'Travora Fleet Intelligence',
    images: [
      {
        url: '/login-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Travora Fleet Hub Aerial View',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travora Fleet Intelligence — Fleet Operations & Live Telemetry',
    description:
      'Real-time fleet management, GPS telemetry, chauffeur dispatch, and operational reporting.',
    images: ['/login-hero.jpg'],
  },
};

const FEATURES = [
  {
    title: 'Live GPS Telemetry',
    description:
      'Real-time vehicle tracking on OpenStreetMap powered by MongoDB telemetry ingestion with zero Firestore write overhead.',
    icon: MarkerPin01,
  },
  {
    title: 'Fleet & Compliance Register',
    description:
      'Track vehicle health scores, odometers, insurance expiries, and Cloudflare R2 compliance documents in one place.',
    icon: Truck01,
  },
  {
    title: 'Chauffeur & Driver Roster',
    description:
      'Manage driver licenses, ratings, vehicle assignments, and instant FCM V1 trip dispatch notifications.',
    icon: Users01,
  },
  {
    title: 'Multi-Organization Isolation',
    description:
      'Provision isolated organization IDs via the Admin Portal so each regional branch sees only its own fleet.',
    icon: Building02,
  },
  {
    title: 'Fuel & Expense Audits',
    description:
      'Monitor fuel station receipts, per-litre efficiency, and operational expenditure across your fleet.',
    icon: Fuel,
  },
  {
    title: 'Executive CSV Reporting',
    description:
      'Export RFC 4180 compliant reports for trips, drivers, fuel logs, and customer feedback with one click.',
    icon: BarChart03,
  },
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Travora Fleet Intelligence',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Multi-organization fleet management, live GPS telemetry, chauffeur dispatch, and operational analytics platform.',
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Travora Fleet Intelligence"
              className="h-9 object-contain dark:hidden"
            />
            <img
              src="/logo-white.png"
              alt="Travora Fleet Intelligence"
              className="hidden h-9 object-contain dark:block"
            />
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
              Fleet
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
            <a href="#features" className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400">
              Features
            </a>
            <a href="#platform" className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400">
              Platform
            </a>
            <Link href="/docs" className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400">
              Docs
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <LogIn01 className="h-4 w-4" />
              Log in
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Real-Time Fleet Operations &amp; Telemetry
              </span>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px] lg:leading-[1.1] dark:text-white">
                Every vehicle, trip, and cost —{' '}
                <span className="text-emerald-700 dark:text-emerald-400">one dashboard.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Travora keeps your fleet operations, live GPS tracking, chauffeur dispatch, and
                running costs in sync across every organization branch in real time.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <LogIn01 className="h-4 w-4" />
                  Log in to Dashboard
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Explore Capabilities
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  Multi-Org RBAC
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  MongoDB GPS Telemetry
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  Cloudflare R2 Storage
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl dark:border-slate-800">
              <img
                src="/login-hero.jpg"
                alt="Travora Fleet Hub aerial view showing commercial coaches and logistics bays"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <div className="text-xs font-bold">Live Operations Ready</div>
                  <div className="text-[11px] text-slate-300">
                    OpenStreetMap Telemetry • FCM V1 Dispatch
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section
          id="features"
          className="border-t border-slate-200 bg-slate-50/70 py-16 lg:py-24 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Platform Capabilities
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Built for modern touring &amp; charter fleets
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Everything your dispatchers, fleet managers, and regional administrators need in one
                unified workspace.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/50 dark:bg-emerald-950/50 dark:text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {feat.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section id="platform" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-900 px-8 py-10 text-white sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Ready to manage your organization&apos;s fleet?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                Sign in with your organization account to access vehicles, drivers, and live tours.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
            >
              <LogIn01 className="h-4 w-4" />
              Log in now
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-slate-500 lg:px-8 dark:text-slate-400">
          <span>&copy; 2026 Travora Fleet Intelligence. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/docs" className="hover:text-emerald-700 dark:hover:text-emerald-400">
              Documentation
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
