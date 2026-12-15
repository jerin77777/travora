import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs } from '@/components/marketing/PageSections';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Travora by Anything Ventures covering demo request details, workspace records, driver app trip pings and DPDP rights in India.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Privacy Policy', href: '/privacy' },
              ]}
            />
            <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Last updated: 15 December 2026 · Operated by Anything Ventures for Travora
              (travora.anythingventures.in).
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-[1180px] px-5 py-14">
          <div className="max-w-3xl space-y-10 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-950">1. Who we are and scope</h2>
              <p className="mt-3">
                This Privacy Policy explains how Anything Ventures collects, uses and protects
                personal data when you visit the Travora website, use our free fleet tools,
                submit a product demonstration request, or operate an authorised Travora workspace.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                2. Information collected on the public website
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong>Demo requests (`/book-demo`):</strong> We collect your name, work email
                  address and optional phone number solely to follow up on your Travora product
                  demonstration and Request Pricing enquiry.
                </li>
                <li>
                  <strong>Free resource tools (`/resources/*`):</strong> Inputs entered into the Trip
                  Cost Calculator, Vehicle Maintenance Checklist and Driver Assignment Sheet run
                  locally in your browser and are not transmitted to Travora servers.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                3. Operational workspace &amp; driver app data
              </h2>
              <p className="mt-3">
                For authorised customer organisations using the Travora dashboard and companion
                driver mobile experience, we process organisation-level fleet data (vehicle
                profiles, driver profiles, trip schedules, customer booking history, fuel logs and
                maintenance records), authentication credentials, uploaded operational files, and
                location pings sent by the driver mobile app while a trip is actively running.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                4. Purpose limitation &amp; data sharing
              </h2>
              <p className="mt-3">
                We do not sell personal data. Demo contact details are used strictly to respond to
                your enquiry via our email delivery provider. Workspace data is processed to deliver
                the Travora service to your organisation and is segregated at the organisation level.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">
                5. Your rights under Indian data protection principles (DPDP Act, 2023)
              </h2>
              <p className="mt-3">
                In accordance with applicable Indian data protection principles, you may request
                confirmation of personal data processed from your demo submission, ask for
                correction of inaccurate contact details, or request deletion of your enquiry
                details. Organisation users should contact their fleet administrator first for
                workspace-level record updates.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-950">6. Contact &amp; updates</h2>
              <p className="mt-3">
                For privacy questions or data requests, visit our{' '}
                <Link href="/contact" className="font-semibold text-emerald-700 underline">
                  contact Travora
                </Link>{' '}
                page or review our{' '}
                <Link href="/terms" className="font-semibold text-emerald-700 underline">
                  Terms of Service
                </Link>
                . We update this page whenever our data practices or legal disclosures change.
              </p>
            </section>
          </div>
        </article>
      </main>

      <MarketingFooter />
    </div>
  );
}
