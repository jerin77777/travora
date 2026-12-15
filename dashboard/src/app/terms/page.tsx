import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for using the Travora website, free fleet calculators and templates, and Travora software by Anything Ventures.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Terms of Service', href: '/terms' },
              ]}
            />
            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Last updated: 15 December 2026 · Applies to travora.anythingventures.in, operated by
              Anything Ventures.
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-[1180px] px-5 py-14">
          <div className="max-w-3xl space-y-10 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-950">1. Acceptance of terms</h2>
              <p className="mt-3">
                By accessing the Travora website, documentation or free operational tools, you
                agree to these Terms of Service. Paid customer access to the Travora software
                workspace is governed separately by your agreed commercial quote and onboarding
                terms with Anything Ventures.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                2. Informational content &amp; competitor comparisons
              </h2>
              <p className="mt-3">
                Product descriptions, pricing overviews (Request Pricing) and third-party vendor
                comparisons are provided for informational evaluation only. Third-party platform
                capabilities change frequently and should be verified directly with each vendor
                before making procurement decisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                3. Free fleet tools &amp; printable templates
              </h2>
              <p className="mt-3">
                The Trip Cost Calculator, Vehicle Maintenance Checklist and Driver Assignment Sheet
                under `/resources` are provided on an &ldquo;as-is&rdquo; basis. Cost figures are
                illustrative operating estimates only (excluding operator margins, GST or state
                surcharges), and inspection checklists do not substitute for statutory commercial
                vehicle roadworthiness inspections or qualified mechanical servicing.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                4. Acceptable use &amp; intellectual property
              </h2>
              <p className="mt-3">
                You agree not to misuse public forms, attempt unauthorised access to `/dashboard`,
                `/admin` or `/api` endpoints, or scrape or redistribute Travora branding and software
                assets. All Travora trademarks, interface designs and documentation remain the
                property of Anything Ventures.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                5. Limitation of liability &amp; governing scope
              </h2>
              <p className="mt-3">
                To the extent permitted by applicable Indian law, Anything Ventures is not liable for
                indirect losses, missed quotes, mechanical breakdowns or regulatory penalties
                arising from reliance on free website calculators, templates or unverified
                third-party summaries.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">6. Contact</h2>
              <p className="mt-3">
                Questions about these terms may be directed via our{' '}
                <Link href="/contact" className="font-semibold text-emerald-700 underline">
                  contact Travora
                </Link>{' '}
                page, or review our{' '}
                <Link href="/privacy" className="font-semibold text-emerald-700 underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <MarketingFooter />
    </div>
  );
}
