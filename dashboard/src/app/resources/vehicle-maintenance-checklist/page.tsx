import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { MaintenanceChecklistTool } from '@/components/marketing/MaintenanceChecklistTool';

export const metadata: Metadata = {
  title: 'Vehicle Maintenance Checklist (India)',
  description:
    'Printable pre-trip, weekly and monthly vehicle maintenance checklist for Indian buses, tempo travellers and cabs — covering PUC, fitness, tyres and brakes.',
  alternates: { canonical: '/resources/vehicle-maintenance-checklist' },
};

const faqs = [
  {
    question: 'What documents should an Indian tourist vehicle pre-trip check verify?',
    answer:
      'Before leaving the depot, verify an active PUC certificate, valid commercial Fitness Certificate, state or national permit papers, insurance copy, vehicle registration copy and the assigned driver’s commercial driving licence. Checking these before departure avoids border delays and passenger disruption mid-trip.',
  },
  {
    question: 'How often should a tempo traveller or charter bus be inspected?',
    answer:
      'Run a quick pre-trip safety and statutory document check before every scheduled departure, a fluid and underbody check weekly at the depot, and a deeper workshop review covering brakes, suspension, belts, filters and alignment monthly or at manufacturer-recommended kilometre intervals.',
  },
  {
    question: 'What counts as an immediate no-go failure before a trip?',
    answer:
      'Faulty service brakes, worn or damaged tyres, missing headlights or brake lamps, expired statutory papers such as fitness or permit documents, or an uncharged fire extinguisher should hold the vehicle from passenger duty until resolved by a qualified workshop mechanic.',
  },
];

export default function VehicleMaintenanceChecklistPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <MarketingHeader />

      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-12 md:py-16">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Resources', href: '/resources' },
                {
                  name: 'Vehicle Maintenance Checklist',
                  href: '/resources/vehicle-maintenance-checklist',
                },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Vehicle maintenance checklist — pre-trip, weekly and monthly checks for Indian fleets
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
              Printable inspection sheet built for tempo travellers, coaches and cabs — covering PUC,
              fitness certificate, permits, tyres, brakes, lights, fluids and fire safety.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-12">
          <MaintenanceChecklistTool />

          <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8 print:hidden">
            <h2 className="text-xl font-bold text-slate-950">
              Keep workshop status visible to dispatchers
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Once paper slips pile up in gloveboxes, dispatch forgets which coach is fit for
              Saturday. Connect{' '}
              <Link
                href="/features/maintenance-tracking"
                className="font-semibold text-emerald-800 underline"
              >
                vehicle maintenance tracking software
              </Link>{' '}
              with{' '}
              <Link
                href="/features/vehicle-management"
                className="font-semibold text-emerald-800 underline"
              >
                vehicle management software
              </Link>{' '}
              for{' '}
              <Link
                href="/solutions/charter-bus-companies"
                className="font-semibold text-emerald-800 underline"
              >
                charter bus fleet software
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Keep service history next to vehicle availability"
          body="Book a demo to see how Travora stores vehicle profiles, status and maintenance records in one shared register."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
