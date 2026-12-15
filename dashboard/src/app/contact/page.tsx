import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Contact Travora by Anything Ventures',
  description:
    'Contact Anything Ventures for general Travora enquiries, support questions or partnership discussions. Looking for a product walkthrough? Book a demo.',
  alternates: { canonical: '/contact' },
};

const faqs = [
  {
    question: 'Should I use the contact page or the demo page to see Travora?',
    answer:
      'Use the Book a Demo page if you want a live product walkthrough or a quote for your fleet. The contact page is strictly for general business enquiries, support questions, partnerships and administrative requests so demo enquiries go straight to the product team.',
  },
  {
    question: 'How do existing Travora users get password or permission help?',
    answer:
      'For new user accounts, permission changes or password resets inside an active Travora workspace, contact your organisation’s fleet administrator first as outlined in the Travora user guide.',
  },
  {
    question: 'How does Anything Ventures conduct product demonstrations?',
    answer:
      'Travora is built for passenger transport operators across India, and product demonstrations are conducted online via screen-share so your team can review the workspace directly from your office desk.',
  },
];

export default function ContactPage() {
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Travora',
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
                { name: 'Contact', href: '/contact' },
              ]}
            />
            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Contact Travora — general enquiries and support
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Looking for a product walkthrough or fleet quote? Go directly to{' '}
              <Link href="/book-demo" className="font-semibold text-emerald-700 underline">
                Book a Demo
              </Link>{' '}
              so your request routes immediately to our product team.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book-demo"
                className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white hover:bg-emerald-800"
              >
                Book a Demo
              </Link>
              <Link
                href="/docs"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-bold text-slate-800 hover:border-slate-400"
              >
                Read Travora documentation
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">Product walkthroughs &amp; pricing</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Request a live demo and tailored quote for your fleet size on our dedicated demo
                request page.
              </p>
              <Link
                href="/book-demo"
                className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline"
              >
                Book a Demo →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">Existing workspace support</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Consult the step-by-step user guide first, or contact your organisation’s fleet
                administrator for account and permission updates.
              </p>
              <Link
                href="/docs"
                className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline"
              >
                Travora documentation →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">Company &amp; general enquiries</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Learn more about Anything Ventures and Travora’s India-first operations focus, or
                review common questions first.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-emerald-700">
                <Link href="/about" className="hover:underline">
                  Travora by Anything Ventures →
                </Link>
                <Link href="/faq" className="hover:underline">
                  fleet management software FAQ →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Evaluating Travora for your fleet?"
          body="Request a product walkthrough directly so we can show you live dispatch, vehicle records and reporting."
        />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
    </div>
  );
}
