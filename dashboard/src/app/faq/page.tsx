import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Fleet Management Software FAQ | Travora India',
  description:
    'Honest answers to common questions about Travora: GPS hardware vs driver app, pricing structure, Indian fleet workflows, CSV exports and setup.',
  alternates: { canonical: '/faq' },
};

const faqs = [
  {
    question: 'Does Travora require fitted GPS hardware in every vehicle?',
    answer:
      'No. Travora sells no GPS devices, cameras or vehicle sensors and requires zero wiring. Vehicle locations on the live map come from the companion driver mobile app reporting positions while a trip is active. If a contract requires fitted hardware, keep your existing tracker running alongside Travora separately.',
  },
  {
    question: 'What types of transport businesses use Travora?',
    answer:
      'Travora is built for passenger transport businesses in India: tour operators running tempo travellers and coaches, charter bus companies, chauffeur-driven cab fleets and corporate staff transport providers. It is less suited to long-haul freight trucking or single-owner vehicles without overlapping dispatches.',
  },
  {
    question: 'How is Travora priced?',
    answer:
      'Travora uses Request Pricing rather than published public slabs. Quotes depend on your active vehicle count, workspace seats and onboarding requirements, with zero hardware or installation fees. You can read how cost drivers work on our pricing page and request a custom quote during a demo.',
  },
  {
    question: 'Does Travora generate GST invoices, quotes or accounting ledgers?',
    answer:
      'No. Travora is fleet operations software, not an accounting or GST billing suite. You can record customer profiles, booking history, fuel expenses and vehicle running costs inside Travora, then export structured CSV reports for your accountant or external billing software.',
  },
  {
    question: 'Can I try Travora if we currently manage everything in Excel?',
    answer:
      'Yes. Moving off spreadsheets is the main reason Indian operators adopt Travora, and you do not have to migrate years of old files on day one. Start by adding active vehicles, drivers and this week’s trips. Compare the workflow side by side on our spreadsheet comparison page.',
  },
  {
    question: 'Does Travora replace existing GPS telematics like Loconav or TrackoBit?',
    answer:
      'Only if you do not need continuous hardware tracking, video telematics or driver behaviour scoring. Telematics tracks vehicles and driving behaviour; Travora coordinates trips, drivers, customers and running costs. Operators who need both run their tracker independently while moving dispatch into Travora.',
  },
  {
    question: 'What operational records can we export from Travora?',
    answer:
      'Travora includes operational reporting with CSV exports so you can share clean records for month-end reviews, management checks or accounting handoffs without manual copy-paste. Check the reporting feature page or speak with our team during a demo to confirm specific export formats.',
  },
  {
    question: 'How do drivers receive trip details and share live locations?',
    answer:
      'Drivers use the companion Travora driver mobile app on their phone, which connects directly to their assigned trip details and reports live positions during active trips. Exact driver app screens and team rollout steps are covered during the live product demonstration.',
  },
];

export default function FaqHubPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-20">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'FAQ', href: '/faq' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Fleet management software FAQ — straight answers before you book a demo
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Plain answers to the questions Indian operators ask before moving off Excel —
              covering GPS hardware vs driver app tracking, pricing structure, GST scope and exports.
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

        <section className="mx-auto max-w-[1180px] px-5 pt-14">
          <h2 className="text-xl font-bold text-slate-950">Browse by topic cluster</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              ['fleet management software features', '/features'],
              ['fleet software by industry', '/solutions'],
              ['fleet management spreadsheet alternative', '/compare/travora-vs-spreadsheets'],
              ['fleet management software comparison', '/compare'],
              ['fleet management software pricing', '/pricing'],
              ['fleet management guides and templates', '/resources'],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>

        <FaqSection faqs={faqs} heading="Common questions answered" />

        <FinalCtaBand
          heading="Still have a question specific to your fleet?"
          body="Ask it during a short live walkthrough — we will show you the exact screen and tell you plainly if something is outside Travora’s scope."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
