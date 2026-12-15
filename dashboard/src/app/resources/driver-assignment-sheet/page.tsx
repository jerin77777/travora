import type { Metadata } from 'next';
import Link from 'next/link';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { DriverAssignmentSheetTool } from '@/components/marketing/DriverAssignmentSheetTool';

export const metadata: Metadata = {
  title: 'Driver Assignment Sheet Template',
  description:
    'Free printable driver assignment sheet for Indian fleets: date, route, pickup, vehicle plate, driver, odometer and sign-off. Formula-free A4 duty layout.',
  alternates: { canonical: '/resources/driver-assignment-sheet' },
};

const faqs = [
  {
    question: 'What fields should a driver assignment sheet include?',
    answer:
      'A reliable daily duty sheet needs the date, trip reference, route or pickup point, reporting time, vehicle plate with seating capacity, driver name and contact number, start and end odometer readings, batta or night-halt notes, and sign-off columns for both the dispatcher and the driver.',
  },
  {
    question: 'Why is this driver assignment template formula-free?',
    answer:
      'Dispatch desks frequently print daily sheets, write last-minute changes by hand at the depot gate, or share quick PDFs. Avoiding complex Excel formulas ensures rows never break with #REF! errors when a coordinator inserts a rush trip or swaps a chauffeur at 6 am.',
  },
  {
    question: 'Can I print this sheet on standard A4 paper?',
    answer:
      'Yes. The layout is designed for clean A4 landscape printing so every column — from route and pickup details to odometer readings and sign-off boxes — stays readable with plenty of room for handwritten notes at the depot or inside the vehicle.',
  },
];

export default function DriverAssignmentSheetPage() {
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
                { name: 'Driver Assignment Sheet', href: '/resources/driver-assignment-sheet' },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              Driver assignment sheet — printable daily duty slip without spreadsheet formulas
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
              Lay out date, trip reference, route, reporting time, vehicle plate, driver name,
              odometer readings, batta notes and sign-offs on one clean printable A4 sheet.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-12">
          <DriverAssignmentSheetTool />

          <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8 print:hidden">
            <h2 className="text-xl font-bold text-slate-950">
              When paper duty sheets start breaking down
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              As soon as two coordinators update separate copies or swaps happen mid-shift, move to{' '}
              <Link
                href="/features/driver-management"
                className="font-semibold text-emerald-800 underline"
              >
                driver management software
              </Link>{' '}
              and{' '}
              <Link
                href="/features/trip-scheduling-dispatch"
                className="font-semibold text-emerald-800 underline"
              >
                trip scheduling software
              </Link>{' '}
              built for{' '}
              <Link
                href="/solutions/chauffeur-services"
                className="font-semibold text-emerald-800 underline"
              >
                chauffeur management software
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} />

        <FinalCtaBand
          heading="Tired of rebuilding tomorrow's duty sheet every evening?"
          body="Book a demo to see how Travora connects drivers, vehicles and trip assignments in one live dispatch view."
        />
      </main>

      <MarketingFooter />
    </div>
  );
}
