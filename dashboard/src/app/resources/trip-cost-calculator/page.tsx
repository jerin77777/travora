import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { TripCostCalculator } from '@/components/marketing/TripCostCalculator';

export const metadata: Metadata = {
  title: 'Trip Cost Calculator for Indian Fleets',
  description:
    'Calculate tour and charter trip costs in ₹ and km: fuel, tolls, parking, driver batta, night halt, permits and per-seat cost. Free Indian fleet tool.',
  alternates: { canonical: '/resources/trip-cost-calculator' },
};

const faqs = [
  {
    question: 'How do I calculate per-km trip cost for a tempo traveller or bus?',
    answer:
      'Add total fuel cost, tolls, parking, total driver batta, night halt, state permits and any per-km maintenance reserve, then divide the total by total garage-to-garage kilometres. Include empty return legs so your per-km cost reflects the full operational run rather than passenger distance alone.',
  },
  {
    question: 'Should I include dead-head or empty return kilometres?',
    answer:
      'Yes. Fuel, driver time and tyre wear still happen when a vehicle drives empty to a pickup point or returns empty to the depot after dropping a group. Entering full garage-to-garage distance keeps your trip cost floor accurate and prevents under-quoting one-way charters.',
  },
  {
    question: 'Does this calculator add operator margin or GST automatically?',
    answer:
      'No. The tool calculates estimated operating cost (₹ total, ₹/km and ₹/seat) so you know your break-even floor. Your profit margin, agent commission and GST treatment belong in your commercial quote and accounting software, as tax applicability varies by service structure.',
  },
  {
    question: 'Does Travora store trip fuel and running costs automatically?',
    answer:
      'Travora logs fuel and running costs against vehicles inside your operations workspace so you can review spend across trips and export CSV reports at month end. Note that Travora does not generate customer invoices or calculate automatic package selling prices for you.',
  },
];

export default function TripCostCalculatorPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Resources', href: '/resources' },
                { name: 'Trip Cost Calculator', href: '/resources/trip-cost-calculator' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Trip cost calculator — estimate fuel, batta, tolls and per-seat cost in ₹
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
              Enter round-trip kilometres, mileage (km/L), diesel price (₹/L), tolls, parking,
              driver batta, night halt, state permits and per-km running allowance to calculate your
              operating cost floor before quoting.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-12">
          <TripCostCalculator />

          <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">
              Stop calculating trips one by one after the trip ends
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              You just estimated one trip by hand. See how Travora keeps{' '}
              <Link
                href="/features/fuel-running-costs"
                className="font-semibold text-emerald-800 underline"
              >
                fuel and running cost tracking
              </Link>{' '}
              and{' '}
              <Link
                href="/features/reports-csv-exports"
                className="font-semibold text-emerald-800 underline"
              >
                fleet reporting software
              </Link>{' '}
              connected for{' '}
              <Link
                href="/solutions/tour-operators"
                className="font-semibold text-emerald-800 underline"
              >
                fleet software for tour operators
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Want running costs logged against every vehicle, not lost in slips?"
          body="Book a demo to see how Travora tracks fuel entries, running costs, trips and CSV exports in one place."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
