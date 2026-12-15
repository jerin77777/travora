import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { ALTERNATIVES_PAGES } from '@/lib/seo/compare-data';

export const metadata: Metadata = {
  title: 'Fleet Management Software Alternatives',
  description:
    'Explore alternatives to hardware telematics and booking-only tools for tour, charter and chauffeur fleets. Pick the category that fits your needs.',
  alternates: { canonical: '/alternatives' },
};

const faqs = [
  {
    question: 'How are alternatives pages different from comparison pages?',
    answer:
      'A comparison page puts Travora side by side with one specific vendor. An alternatives page starts from your situation as a current or prospective buyer of that vendor and lists multiple categories — including staying within telematics, accounting tools or spreadsheets where Travora is not the right fit.',
  },
  {
    question: 'Is Travora listed as the only alternative on these pages?',
    answer:
      'No. Recommending operations software to an operator who contractually requires fitted GPS hardware or automated route optimisation wastes everyone’s time. Each alternatives page outlines several realistic routes across categories and states plainly when another category beats Travora.',
  },
  {
    question: 'Can I keep my current GPS vendor and add Travora?',
    answer:
      'Yes, as two separate systems. Travora does not integrate with GPS hardware or telematics providers, so there is no data link between them. Many fleets keep hardware trackers for security or client mandates while moving trips, drivers, costs and maintenance into Travora.',
  },
  {
    question: 'What if my fleet still runs on Excel?',
    answer:
      'If your team has not adopted any platform yet and coordinates trips through spreadsheets and phone calls, skip the vendor alternatives list and review our direct comparison for moving off Excel, or check our fleet software features overview page first.',
  },
];

export default function AlternativesHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Alternatives', href: '/alternatives' },
              ]}
            />
            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management software alternatives — choose by the problem you need fixed
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Operators rarely leave a tool because of one missing button; they leave because they
              bought the wrong category. Pick the vendor guide below to see your realistic routes.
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
            Vendor alternatives guides
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ALTERNATIVES_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={`/alternatives/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-emerald-700">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
                <span className="mt-4 text-sm font-semibold text-emerald-700">View routes →</span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">Prefer a side-by-side comparison?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Start at the{' '}
              <Link href="/compare" className="font-semibold text-emerald-700 underline">
                fleet management software comparison
              </Link>{' '}
              hub or read our{' '}
              <Link
                href="/compare/travora-vs-spreadsheets"
                className="font-semibold text-emerald-700 underline"
              >
                fleet management spreadsheet alternative
              </Link>{' '}
              guide.
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Replacing a tool that does not fit?"
          body="Walk us through what your current system leaves out — trips, driver rosters, maintenance or costs — and see how Travora handles it."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
