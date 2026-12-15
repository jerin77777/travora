import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { SOLUTION_PAGES } from '@/lib/seo/solutions-data';

export const metadata: Metadata = {
  title: 'Fleet Software by Industry',
  description:
    'Fleet software for tour operators, charter bus companies, chauffeur services and corporate transport. Pick the workflow that matches your operation.',
  alternates: { canonical: '/solutions' },
};

const faqs = [
  {
    question: 'Which industries does Travora work for?',
    answer:
      'Travora is built for four passenger transport sectors: tour operators, charter bus companies, chauffeur services and corporate transport providers. All of them run vehicles, drivers and trips, so one product covers them.',
  },
  {
    question: 'Do I need a different plan for coaches versus tempo travellers?',
    answer:
      'No. Vehicle type and seating capacity are fields on the vehicle profile, not separate plans or separate products. Coaches, tempo travellers and sedans all sit in the same register.',
  },
  {
    question: 'What if I run more than one kind of transport business?',
    answer:
      'That is common in India. Because Travora stores vehicles, drivers and trips in one workspace, a coach can handle a tour package one week and a corporate contract the next without running two separate registers.',
  },
  {
    question: 'Does Travora work for a single-vehicle operator?',
    answer:
      'It works, though it is usually more software than a single owner-driver needs. The real payoff arrives once trips overlap and more than one person needs to see the same fleet.',
  },
];

export default function SolutionsHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Solutions', href: '/solutions' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet software by industry — find the workflow that matches your operation
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Travora serves four passenger transport businesses: tour operators, charter bus
              companies, chauffeur services and corporate transport providers. Pick the workflow
              that matches your week.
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
                fleet management software features
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">Which one is you?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SOLUTION_PAGES.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-emerald-700">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    <strong className="text-slate-900">Your week:</strong> {s.weekSummary}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    <strong className="text-slate-900">Daily friction:</strong> {s.fightingSummary}
                  </p>
                </div>
                <span className="mt-5 text-sm font-semibold text-emerald-700">
                  {s.primaryKeyword} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Tell us what a normal week looks like"
          body="Book a demo and describe your week — how trips arrive, who allocates vehicles, and where details get lost."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
