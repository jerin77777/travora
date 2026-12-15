import type { Metadata } from 'next';
import Link from 'next/link';
import { BookDemoForm } from '@/components/marketing/BookDemoForm';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Book a Fleet Software Demo',
  description:
    'Book a Travora demo for your tour, charter, chauffeur or corporate transport fleet. See vehicles, drivers, trip dispatch, fuel costs and CSV reports.',
  alternates: { canonical: '/book-demo' },
};

const faqs = [
  {
    question: 'Who should join the Travora demo call?',
    answer:
      'Ideally the fleet owner, operations manager or head dispatcher who coordinates daily vehicles and drivers. Having the person who actually updates your current Excel sheet or WhatsApp dispatch group ensures the walkthrough covers real weekend scheduling bottlenecks rather than abstract features.',
  },
  {
    question: 'Do I need GPS hardware installed before taking a demo?',
    answer:
      'No. Travora requires zero hardware devices, dashcams or vehicle wiring before or after onboarding. During the demo, we show how the fleet overview map works using positions reported by the driver mobile app during active trips, alongside vehicle, driver and trip records.',
  },
  {
    question: 'Will I get pricing during or after the demo?',
    answer:
      'Yes. Because Travora uses Request Pricing rather than fixed public slabs, the walkthrough lets us verify your fleet size, user count and onboarding needs so we can give you an accurate quote. You can read how quotes are structured on our pricing page.',
  },
  {
    question: 'Where do I go if I already have an account?',
    answer:
      'If your transport organisation already uses Travora, you do not need to submit a demo form. Use the Sign in to Travora link to access your dashboard login directly, or consult the Travora user guide in documentation for workspace help.',
  },
];

export default function BookDemoPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <MarketingHeader />

      <main>
        <section className="mx-auto max-w-[1180px] px-5 pt-10">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Book a Demo', href: '/book-demo' },
            ]}
          />
        </section>

        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-10 md:grid-cols-[1fr_440px] md:items-start md:py-14">
          <section>
            <p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">
              See Travora in action
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Book a Travora demo — see your fleet workflow in one workspace
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Tell us how to reach you. We will get in touch to understand your fleet workflow —
              tempo travellers, charter coaches, chauffeur cabs or corporate shuttles — and arrange
              a live product demonstration.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                See fleet, driver and trip dispatch workflows live
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                Discuss your tour, charter, chauffeur or corporate operation
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                Get clear answers on setup, Request Pricing and honest product fit
              </li>
            </ul>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-slate-950">Helpful links while you wait</h2>
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-emerald-700">
                <Link href="/features" className="hover:underline">
                  fleet management software features
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/pricing" className="hover:underline">
                  fleet management software pricing
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/dashboard" className="hover:underline">
                  Sign in to Travora
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/contact" className="hover:underline">
                  contact Travora
                </Link>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,.08)] sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-950">Your contact details</h2>
            <BookDemoForm />
          </section>
        </div>

        <FaqSection faqs={faqs} />
      </main>

      <MarketingFooter />
    </div>
  );
}
