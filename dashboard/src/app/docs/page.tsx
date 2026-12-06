import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Travora Platform Documentation',
  description: 'Learn how to use Travora to manage vehicles, drivers, trips, customers, expenses, maintenance and operational reports.',
  alternates: { canonical: '/docs' },
};

const demoUrl = 'https://www.anythingventures.in/contact';

const sections = [
  ['Getting started', 'overview'],
  ['Organization workspace', 'organization'],
  ['Fleet overview', 'fleet-overview'],
  ['Vehicles', 'vehicles'],
  ['Drivers and chauffeurs', 'drivers'],
  ['Driver mobile app', 'driver-app'],
  ['Trips and dispatch', 'trips'],
  ['Customer directory', 'customers'],
  ['Fuel and costs', 'fuel-costs'],
  ['Maintenance', 'maintenance'],
  ['Reports and exports', 'reports'],
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5">
          <div className="flex items-center gap-5">
            <Link href="/" aria-label="Travora home"><img src="/logo.png" alt="Travora" className="h-8" /></Link>
            <span className="h-5 w-px bg-slate-200" />
            <span className="text-sm font-bold text-slate-700">Documentation</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-sm font-semibold text-slate-600 hover:text-emerald-700 sm:block">Website</Link>
            <Link href="/dashboard" className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">Sign in</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] lg:grid-cols-[248px_minmax(0,760px)_200px]">
        <aside className="hidden border-r border-slate-200 lg:block">
          <nav className="sticky top-16 h-[calc(100vh-64px)] overflow-y-auto px-5 py-8" aria-label="Documentation navigation">
            <div className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">Platform guide</div>
            <div className="mt-4 flex flex-col gap-1">
              {sections.map(([label, id], index) => (
                <a key={id} href={`#${id}`} className={`rounded-md px-3 py-2 text-sm ${index === 0 ? 'bg-emerald-50 font-bold text-emerald-800' : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}>{label}</a>
              ))}
            </div>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <div className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">Get help</div>
              <a href={demoUrl} className="mt-3 block text-sm font-bold text-emerald-700">Request a demonstration</a>
            </div>
          </nav>
        </aside>

        <main className="min-w-0 px-5 py-10 md:px-10 md:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex gap-2"><li><Link href="/" className="hover:text-emerald-700">Travora</Link></li><li>/</li><li aria-current="page" className="font-medium text-slate-700">Documentation</li></ol>
          </nav>

          <article>
            <section id="overview" className="scroll-mt-24 pt-8">
              <p className="text-sm font-bold text-emerald-700">Platform documentation</p>
              <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-950">Using Travora</h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">This guide explains how to organize fleet operations in Travora: from adding vehicles and drivers to scheduling trips, recording costs and reviewing reports.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  ['Set up the fleet', 'Register vehicles and chauffeurs in the organization workspace.'],
                  ['Plan operations', 'Create trips and assign vehicles and drivers.'],
                  ['Maintain records', 'Record fuel, running costs and maintenance activity.'],
                  ['Review activity', 'Use operational reports and CSV exports for administration.'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-xl border border-slate-200 p-5"><h2 className="font-bold text-slate-950">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>
                ))}
              </div>
            </section>

            <section id="organization" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Organization workspace</h2>
              <p className="mt-4 leading-7 text-slate-600">Travora uses an organization-level workspace for fleet records. Vehicles, drivers, trips and reports belong to the organization selected when a user signs in.</p>
              <div className="mt-5 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 px-5 py-4 text-sm leading-6 text-emerald-950"><strong>Before adding data:</strong> confirm the correct organization and workspace. Organization administrators can manage access separately from the fleet dashboard.</div>
            </section>

            <section id="fleet-overview" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Fleet overview and live map</h2>
              <p className="mt-4 leading-7 text-slate-600">The Overview page brings together fleet totals, active trips, available staff and operational status. It includes a vehicle map to show locations and vehicle state in a shared view.</p>
              <h3 className="mt-6 text-lg font-bold text-slate-950">What you can review</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600"><li>Total vehicles and current fleet status</li><li>Active trips and trip activity</li><li>Vehicle and chauffeur assignments</li><li>Vehicle locations shown on the map</li><li>Maintenance and operational alerts</li></ul>
            </section>

            <section id="vehicles" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Vehicles</h2>
              <p className="mt-4 leading-7 text-slate-600">Use Vehicles to maintain a fleet register and review availability. Each vehicle profile can include identification, make and model, category, passenger capacity, fuel type, odometer, status, assigned driver, insurance and service information.</p>
              <ol className="mt-6 space-y-4"><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">1</span><span>Open <strong>Vehicles</strong> and select <strong>Add vehicle</strong>.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">2</span><span>Enter the registration plate and available vehicle information.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">3</span><span>Set passenger capacity, status and the assigned chauffeur where applicable.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">4</span><span>Save the profile, then open it to review or update details.</span></li></ol>
              <p className="mt-5 text-sm leading-7 text-slate-600">Vehicle documents and gallery files can be attached to a vehicle profile where configured for the organization.</p>
            </section>

            <section id="drivers" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Drivers and chauffeurs</h2>
              <p className="mt-4 leading-7 text-slate-600">Use Drivers to keep employee or contractor records together. A driver profile can contain contact information, license details, assigned vehicle, status and operational documents.</p>
              <h3 className="mt-6 text-lg font-bold text-slate-950">Creating an assignment</h3>
              <p className="mt-2 leading-7 text-slate-600">Open a driver or vehicle record, review the current assignment, and update it from the available fleet information. For trip-specific assignment, use the Trips workflow described below.</p>
            </section>

            <section id="driver-app" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Driver mobile app</h2>
              <p className="mt-4 leading-7 text-slate-600">Travora includes a companion mobile experience for drivers. It is intended to provide a focused view of trip and operational information outside the main desktop dashboard.</p>
              <p className="mt-4 leading-7 text-slate-600">Available mobile features and device configuration should be confirmed during setup. Do not assume that every phone or operating environment is enabled until it has been validated for your organization.</p>
            </section>

            <section id="trips" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Trips and dispatch</h2>
              <p className="mt-4 leading-7 text-slate-600">Use Trips to organize scheduled operations, customer requirements and the vehicle and chauffeur assigned to a journey.</p>
              <ol className="mt-6 space-y-4"><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">1</span><span>Open <strong>Trips</strong> and select <strong>Add trip</strong>.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">2</span><span>Enter the trip name, dates and relevant customer or route information.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">3</span><span>Assign an available vehicle and chauffeur.</span></li><li className="flex gap-3 text-sm leading-7 text-slate-600"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-bold text-white">4</span><span>Save or update the trip as operational details change.</span></li></ol>
            </section>

            <section id="customers" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Customer directory</h2>
              <p className="mt-4 leading-7 text-slate-600">The Customers view uses trip and customer information to provide a directory and booking history. Keep customer names and contact information consistent so records remain easy to locate.</p>
            </section>

            <section id="fuel-costs" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Fuel and running costs</h2>
              <p className="mt-4 leading-7 text-slate-600">Use Fuel and Costs to record fuel purchases and operational expenses. Enter dates, vehicle information and amounts consistently so records can be reviewed across the organization.</p>
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-600"><strong>Good practice:</strong> record costs promptly and retain supporting documents according to the organization&apos;s accounting process.</div>
            </section>

            <section id="maintenance" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Vehicle maintenance</h2>
              <p className="mt-4 leading-7 text-slate-600">Travora provides maintenance records for planned and completed vehicle care. Add service information in the vehicle or maintenance workflow, including the service type, date and relevant operational notes.</p>
              <p className="mt-4 leading-7 text-slate-600">Review maintenance status alongside vehicle availability before assigning a vehicle to a trip.</p>
            </section>

            <section id="reports" className="scroll-mt-24 pt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Reports and exports</h2>
              <p className="mt-4 leading-7 text-slate-600">The Reports area provides operational reporting and CSV exports for fleet administration and audit work. Export scope and available report types should be verified from the dashboard for each organization.</p>
              <h3 className="mt-6 text-lg font-bold text-slate-950">Before exporting</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600"><li>Confirm the organization and reporting period.</li><li>Review the current vehicle, trip and cost records.</li><li>Use a consistent export format for subsequent analysis.</li><li>Apply internal access controls to downloaded operational data.</li></ul>
            </section>

            <section className="mt-14 rounded-2xl bg-slate-950 p-7 text-white">
              <h2 className="text-xl font-bold">Need help configuring Travora?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">Request a demonstration to discuss the organization setup and available platform workflows.</p>
              <a href={demoUrl} className="mt-5 inline-block rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950">Book a Demo</a>
            </section>
          </article>
        </main>

        <aside className="hidden border-l border-slate-100 xl:block">
          <div className="sticky top-16 px-5 py-14">
            <div className="text-xs font-bold uppercase tracking-[.12em] text-slate-400">On this page</div>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {sections.slice(0, 7).map(([label, id]) => <a key={id} href={`#${id}`} className="text-slate-500 hover:text-emerald-700">{label}</a>)}
            </div>
          </div>
        </aside>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Travora', item: 'https://travora.anythingventures.in/' },
          { '@type': 'ListItem', position: 2, name: 'Documentation', item: 'https://travora.anythingventures.in/docs' },
        ],
      }) }} />
    </div>
  );
}
