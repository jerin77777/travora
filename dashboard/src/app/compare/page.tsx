import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { COMPARE_PAGES } from '@/lib/seo/compare-data';

export const metadata: Metadata = {
  title: 'Fleet Management Software Comparison',
  description:
    'Compare Travora honestly with spreadsheets, GPS telematics platforms and tour booking tools. See which category solves your dispatch problem.',
  alternates: { canonical: '/compare' },
};

const faqs = [
  {
    question: 'How does Travora approach competitor comparisons?',
    answer:
      'Every comparison page relies only on publicly available material from the vendor’s own site, with source links and an explicit section on where Travora is not the right fit. Unverified comparison cells are marked for direct vendor verification rather than guessed.',
  },
  {
    question: 'Why does Travora compare itself against GPS trackers?',
    answer:
      'Indian transport buyers regularly search for fleet software and land on GPS tracking platforms. Although both serve fleets, fitted telematics answers where a vehicle is and how it is driven, while Travora handles vehicles, drivers, trips, customers, running costs and maintenance.',
  },
  {
    question: 'Can Travora replace an existing GPS tracking device?',
    answer:
      'No. Travora has no GPS hardware, no wiring and no telematics integration. Vehicle positions on Travora’s map come only from the driver mobile app during active trips. If a contract requires fitted hardware, keep your tracker and run Travora separately.',
  },
  {
    question: 'Where should I start if I currently use Excel?',
    answer:
      'Start with the spreadsheet comparison first, because that is the most direct jump for small and mid-size tour and charter fleets. It shows plainly when a five-vehicle team should stay on Excel and when overlapping trips justify dedicated operations software.',
  },
];

export default function CompareHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Compare', href: '/compare' },
              ]}
            />
            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management software comparison — pick the category you are weighing up
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Most operators comparing Travora are weighing up one of four categories: spreadsheets
              and WhatsApp, hardware GPS telematics platforms, maintenance-first CMMS tools, or
              online tour booking engines. Pick a direct comparison below.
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
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Compare Travora side by side
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPARE_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-950 group-hover:text-emerald-700">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
                <span className="mt-4 text-sm font-semibold text-emerald-700">
                  Read comparison →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">
              Looking for vendor alternatives guides instead?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Explore multi-category alternatives lists for{' '}
              <Link href="/alternatives/loconav-alternatives" className="font-semibold text-emerald-700 underline">
                Loconav alternatives
              </Link>
              ,{' '}
              <Link href="/alternatives/samsara-alternatives" className="font-semibold text-emerald-700 underline">
                Samsara alternatives
              </Link>
              ,{' '}
              <Link href="/alternatives/rezdy-alternatives" className="font-semibold text-emerald-700 underline">
                Rezdy alternatives
              </Link>
              , or visit the{' '}
              <Link href="/alternatives" className="font-semibold text-emerald-700 underline">
                fleet management software alternatives
              </Link>{' '}
              hub.
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Want an honest fit check for your fleet?"
          body="Tell us what tools you run today — Excel, a GPS tracker, or a booking site — and we will show you where Travora fits and where it does not."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
