import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Fleet Management Guides & Templates',
  description:
    'Free Indian fleet tools: trip cost calculator (₹ and km), printable vehicle maintenance checklist and driver duty assignment sheet. No login needed.',
  alternates: { canonical: '/resources' },
};

const tools = [
  {
    name: 'Trip Cost Calculator',
    anchor: 'trip cost calculator',
    href: '/resources/trip-cost-calculator',
    desc: 'Estimate total trip cost, cost per km and cost per seat before quoting — covers fuel, tolls, parking, driver batta, night halt, permits and per-km running allowance.',
  },
  {
    name: 'Vehicle Maintenance Checklist',
    anchor: 'vehicle maintenance checklist',
    href: '/resources/vehicle-maintenance-checklist',
    desc: 'Printable pre-trip, weekly and monthly inspection checklist for Indian tempo travellers, coaches and cabs — including PUC, fitness, brakes, tyres and fire safety.',
  },
  {
    name: 'Driver Assignment Sheet',
    anchor: 'driver assignment sheet',
    href: '/resources/driver-assignment-sheet',
    desc: 'Formula-free printable A4 duty sheet with columns for date, trip ref, route, reporting time, vehicle plate, driver name, odometer and sign-off.',
  },
];

const faqs = [
  {
    question: 'Do I need a Travora account to use these tools?',
    answer:
      'No. All three tools — the trip cost calculator, the vehicle maintenance checklist and the driver assignment sheet — are open for any Indian fleet operator, dispatcher or driver supervisor to use or print directly without registering or requesting a demo.',
  },
  {
    question: 'Are the templates tailored to Indian fleet terms?',
    answer:
      'Yes. Instead of overseas terms like IFTA or CDL, the calculator and printable checklists use kilometres, litres, rupees, driver batta, night halt, state permits, PUC certificates and commercial fitness checks used daily by Indian tour, charter, chauffeur and corporate transport operators.',
  },
  {
    question: 'Can we edit the default inputs in the trip cost calculator?',
    answer:
      'Yes. Diesel prices, vehicle mileage, driver batta and permit charges vary across states, seasons and vehicle classes. Every input field is editable so you can enter the exact numbers your fleet sees on local routes rather than relying on generic assumptions.',
  },
  {
    question: 'How do these tools connect to Travora software?',
    answer:
      'These free tools solve single-trip costing and paper handoffs manually. When your team is ready to track vehicle profiles, driver availability, scheduled trips, fuel expenses, service history and CSV exports in one live system, you can review Travora via our features page or book a demo.',
  },
];

export default function ResourcesHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Resources', href: '/resources' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management guides and templates — practical tools for daily Indian transport work
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Built for Indian passenger transport teams working in kilometres, litres and rupees.
              No sign-up required.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-demo"
                className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800"
              >
                Book a Demo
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
          <div className="grid gap-6 md:grid-cols-3">
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <h2 className="text-xl font-bold text-slate-950 group-hover:text-emerald-700">
                    {t.name}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{t.desc}</p>
                </div>
                <span className="mt-5 text-sm font-semibold text-emerald-700">{t.anchor} →</span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">When templates stop scaling</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Once weekend trips overlap, two coordinators edit separate copies, or month-end cost
              reconciliation takes days, explore{' '}
              <Link href="/features" className="font-semibold text-emerald-700 underline">
                fleet management software features
              </Link>{' '}
              or read our{' '}
              <Link href="/faq" className="font-semibold text-emerald-700 underline">
                fleet management software FAQ
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Ready to move beyond printable sheets?"
          body="Book a demo to see how Travora brings your vehicles, drivers, trip schedules, running costs and maintenance logs into one place."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
