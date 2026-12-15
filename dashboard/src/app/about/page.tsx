import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'About Travora by Anything Ventures',
  description:
    'Learn about Travora by Anything Ventures — fleet operations software for Indian tour operators, charter buses, chauffeur fleets and corporate transport.',
  alternates: { canonical: '/about' },
};

const faqs = [
  {
    question: 'Who builds and maintains Travora?',
    answer:
      'Travora is built and maintained by Anything Ventures. Our focus is practical web and mobile operations software for small and mid-size passenger transport operators in India who want to replace fragmented spreadsheets and manual coordination with one structured fleet workspace.',
  },
  {
    question: 'Who is Travora built for?',
    answer:
      'Travora is built for four passenger transport segments: tour operators running tempo travellers and coaches, charter bus companies, chauffeur-driven cab services, and corporate employee transport providers. It is less suited to long-haul freight trucking or single-owner vehicles without dispatch overlap.',
  },
  {
    question: 'Does Anything Ventures also sell GPS tracking hardware?',
    answer:
      'No. Anything Ventures does not manufacture, sell or install physical GPS devices, video dash cameras or vehicle diagnostic port sensors. Positions shown on Travora’s live map come solely from the companion driver mobile app while a trip is actively running.',
  },
  {
    question: 'How can I evaluate Travora for my business?',
    answer:
      'The fastest way is to schedule a live product walkthrough via our demo page. You can also review the nine product modules in our features overview or read our customer user guide in the documentation section before speaking with our team.',
  },
];

export default function AboutPage() {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Travora by Anything Ventures',
    mainEntity: {
      '@type': 'Organization',
      name: 'Anything Ventures',
      url: 'https://travora.anythingventures.in/',
    },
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
                { name: 'About', href: '/about' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Travora by Anything Ventures — practical operations software for Indian passenger fleets
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Travora is built by Anything Ventures for the transport operators who keep India’s
              tourism, charter, chauffeur and corporate commute businesses moving — putting
              vehicles, drivers, trips, customers, fuel expenses, maintenance logs and CSV exports
              in one workspace without forcing hardware contracts.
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
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-950">Why we built Travora</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Speak with a tour operator running fifteen tempo travellers or a charter bus owner
                handling wedding and school contracts, and the pattern is consistent. Bookings
                arrive by phone, WhatsApp and regular travel agents, yet daily coordination runs on
                spreadsheets, paper duty slips and one dispatcher’s memory.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                When operators search for software, they usually meet hardware GPS vendors focused
                on tracking devices or overseas enterprise tools built for North American trucking.
                Travora focuses directly on the Indian passenger dispatch desk.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">What we believe about fleet software</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>
                  <strong>Fit Indian workflows first:</strong> Tempo travellers, coaches, driver
                  batta, repeat travel agents and km/₹ records belong natively in the system.
                </li>
                <li>
                  <strong>Be honest about scope:</strong> Travora is not a GPS hardware provider,
                  not video telematics, and not GST accounting software.
                </li>
                <li>
                  <strong>Clarity beats bloat:</strong> A dispatcher should see what is free and
                  assign a driver without enterprise setup complexity.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              contact Travora
            </Link>
            <Link
              href="/docs"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              Travora documentation
            </Link>
            <Link
              href="/features"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
            >
              fleet management software features
            </Link>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="See how Travora fits your dispatch desk"
          body="Walk through your fleet structure, trip routine and reporting needs in a live session with our team."
        />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
    </div>
  );
}
