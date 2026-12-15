import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { FEATURE_PAGES } from '@/lib/seo/features-data';

export const metadata: Metadata = {
  title: 'Fleet Management Software Features',
  description:
    'Nine working parts of Travora: fleet overview and live map, vehicles, drivers, trips, customers, fuel, maintenance and CSV reports. See what each one does.',
  alternates: { canonical: '/features' },
};

const faqs = [
  {
    question: 'What features are included in Travora fleet management software?',
    answer:
      'Travora includes nine core operational modules: fleet overview and live map, vehicle management, driver and chauffeur management, a companion driver mobile app, trip scheduling and dispatch, customer management, fuel and running costs, maintenance tracking, and operational reporting with CSV exports.',
  },
  {
    question: 'Do we have to use every module on day one?',
    answer:
      'No. Most Indian operators start with their vehicle register, active drivers and this week’s trip schedule, then add fuel logging, maintenance history and CSV reporting once the daily dispatch habit sticks.',
  },
  {
    question: 'Does Travora require fitted GPS hardware for the live map?',
    answer:
      'No. Travora has no GPS hardware, wiring or device rentals. Vehicle positions appear on the fleet overview map from the companion driver mobile app while a trip is running.',
  },
  {
    question: 'Can we export our data from Travora?',
    answer:
      'Yes. You can export individual ledgers (Trips, Drivers, Fuel, Maintenance, Feedback, Vehicles and Customers) to CSV, or download a combined Master Audit CSV from Reports.',
  },
];

export default function FeaturesHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Features', href: '/features' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management software features — what Travora does and which part you need
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Travora has nine working parts covering fleet overview with a live map, vehicles,
              drivers, the driver mobile app, trip scheduling, customers, fuel and running costs,
              maintenance records, and CSV reporting. Start with the break that hurts most.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-demo"
                className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800"
              >
                Book a Demo
              </Link>
              <Link
                href="/solutions"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-bold text-slate-800 hover:border-slate-400"
              >
                Explore fleet software by industry
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Start from the symptom
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-bold text-slate-900">If this is what goes wrong</th>
                  <th className="p-4 font-bold text-emerald-800">Start with</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {FEATURE_PAGES.map((f) => (
                  <tr key={f.slug} className="bg-white">
                    <td className="p-4 text-slate-700">{f.symptom}</td>
                    <td className="p-4">
                      <Link
                        href={`/features/${f.slug}`}
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        {f.name} →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-slate-950">
            All nine modules
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_PAGES.map((f) => (
              <Link
                key={f.slug}
                href={`/features/${f.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-emerald-700">
                    {f.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{f.description}</p>
                </div>
                <span className="mt-4 text-sm font-semibold text-emerald-700">
                  {f.primaryKeyword} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="See all nine modules together in one workspace"
          body="Book a demo to walk through the screens that matter most to your dispatch desk — and see pricing options on our pricing page."
          secondaryLabel="See pricing overview"
          secondaryHref="/pricing"
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
