import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { FEATURE_PAGES } from '@/lib/seo/features-data';

export const metadata: Metadata = {
  title: 'Fleet Management Software Pricing | Request Quote',
  description:
    'Travora is priced on a Request Pricing basis for Indian tour, charter and chauffeur fleets. See what drives cost, what is not charged, and book a demo.',
  alternates: { canonical: '/pricing' },
};

const faqs = [
  {
    question: 'Why does Travora not publish fixed prices on this page?',
    answer:
      'Indian transport businesses differ sharply between an eight-vehicle tempo traveller operator and a mixed coach-and-corporate fleet. Request Pricing lets us confirm that Travora genuinely fits your dispatch workflow first, then quote based on your active vehicles and team setup rather than forcing mismatched tiers.',
  },
  {
    question: 'Are there any GPS hardware or installation fees?',
    answer:
      'No. Travora requires zero hardware purchases, zero vehicle wiring and zero monthly tracker rentals. Vehicle positions on the live map come from the driver mobile app during active trips. If you already pay a hardware GPS vendor, keep them separately if needed.',
  },
  {
    question: 'Can we review evaluation or trial options before committing?',
    answer:
      'Yes — speak directly with our team during your demo walkthrough to review evaluation options, workspace setup support and how quickly your active fleet data can be tested before rollout.',
  },
  {
    question: 'How do billing cycle and GST details work?',
    answer:
      'Billing cadence options and applicable tax details are confirmed directly on your formal quote once fleet size and workspace scope are reviewed during your product walkthrough.',
  },
  {
    question: 'Will we pay extra for fuel tracking or CSV exports?',
    answer:
      'No separate paid add-on is required for any of the core operational modules. Vehicle profiles, driver management, trip scheduling, customer booking history, fuel and running cost entries, maintenance records and CSV exports are all part of the core Travora operations workspace.',
  },
];

export default function PricingPage() {
  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Travora',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    provider: { '@type': 'Organization', name: 'Anything Ventures' },
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Pricing', href: '/pricing' },
              ]}
            />
            <p className="mt-6 text-xs font-bold uppercase tracking-[.14em] text-emerald-700">
              Request Pricing
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management software pricing — how Travora quotes your fleet
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Travora uses Request Pricing rather than fixed public slabs. Every quote is tailored
              to your active fleet size, office dispatch seats, and onboarding requirements — with
              zero GPS hardware, installation or per-ping fees.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-demo"
                className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800"
              >
                Book a Demo &amp; Request Pricing
              </Link>
              <Link
                href="/features"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-bold text-slate-800 hover:border-slate-400"
              >
                Explore features
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            What drives your Travora quote
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              [
                '1. Active vehicle count',
                'Whether you run tempo travellers, mini buses, full-size coaches, sedans or corporate staff cabs, your quote scales with the active fleet in your register.',
              ],
              [
                '2. Workspace seats & dispatchers',
                'Small fleets often start with an owner and one dispatcher; larger offices add coordinators, branch supervisors or accounts reviewers.',
              ],
              [
                '3. Onboarding & setup support',
                'Getting an eight-vehicle register running differs from setting up a multi-team charter operation. Onboarding scope is matched to your rollout.',
              ],
            ].map(([heading, body]) => (
              <div key={heading} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-950">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">
                Included in the core workspace
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {FEATURE_PAGES.map((f) => (
                  <li key={f.slug} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <Link href={`/features/${f.slug}`} className="hover:text-emerald-700 hover:underline">
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">
                What your quote does NOT include
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>
                  <strong>No GPS hardware or device rental:</strong> Travora does not sell or wire
                  tracking hardware into vehicles.
                </li>
                <li>
                  <strong>No AIS-140 hardware fees:</strong> Certified hardware compliance stays
                  with your GPS device provider if required.
                </li>
                <li>
                  <strong>No per-booking OTA commission:</strong> Travora is internal operations
                  software, not a consumer booking marketplace.
                </li>
                <li>
                  <strong>No GST filing or accounting module:</strong> Travora records operational
                  costs and exports CSVs; bookkeeping stays in your accounting software.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/features"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              fleet management software features
            </Link>
            <Link
              href="/compare/travora-vs-spreadsheets"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              fleet management spreadsheet alternative
            </Link>
            <Link
              href="/faq"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              fleet management software FAQ
            </Link>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Want a quote sized to your fleet?"
          body="Book a demo, share your active vehicle count and dispatch setup, and get a direct answer on fit and pricing."
          buttonLabel="Request Pricing"
        />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </div>
  );
}
