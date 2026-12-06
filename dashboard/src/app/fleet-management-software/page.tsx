import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fleet Management Software',
  description: 'Explore Travora fleet management software for vehicles, drivers, trip dispatch, fuel costs, maintenance, customer records and operational reports.',
  alternates: { canonical: '/fleet-management-software' },
};

const demoUrl = 'https://www.anythingventures.in/contact';

const faqs = [
  ['What is fleet management software?', 'Fleet management software is a central system used to organize vehicles, drivers, trips, operational costs, maintenance records and fleet reports.'],
  ['How does fleet management software work?', 'Teams add fleet and organization data, schedule operations, assign drivers and vehicles, record costs and maintenance, and review operational reports.'],
  ['What is the difference between GPS tracking and fleet management?', 'GPS tracking mainly provides location or telemetry information. Fleet management covers the wider operating process, including vehicle records, driver assignments, trips, costs and maintenance.'],
  ['What should a fleet management dashboard include?', 'A useful fleet dashboard includes fleet status, vehicle availability, trip activity, driver assignments, location information and links to costs, maintenance and reports.'],
];

export default function FleetManagementPage() {
  return (
    <div className="bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5">
          <Link href="/" aria-label="Travora home"><img src="/logo.png" alt="Travora" className="h-9" /></Link>
          <nav className="hidden gap-6 text-sm font-semibold text-slate-600 md:flex"><Link href="/#features">Features</Link><Link href="/#industries">Industries</Link><Link href="/docs">Documentation</Link></nav>
          <a href={demoUrl} className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white">Book a Demo</a>
        </div>
      </header>
      <main>
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1180px] px-5 py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><ol className="flex gap-2"><li><Link href="/" className="hover:text-emerald-700">Home</Link></li><li>/</li><li aria-current="page" className="font-medium text-slate-700">Fleet Management Software</li></ol></nav>
            <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.15fr_.85fr]">
              <div><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">Fleet management system</p><h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 md:text-[58px]">Fleet Management Software for Transport Companies</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Travora centralizes vehicles, drivers, trips, customers, fuel costs, maintenance and operational reporting for tour operators and charter businesses.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={demoUrl} className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white">Request a Travora Demo</a><Link href="/#features" className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-bold text-slate-800">Explore Features</Link></div></div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xl"><img src="/login-hero.jpg" alt="Fleet vehicles organized at a transport depot" className="h-[300px] w-full rounded-xl object-cover" /></div>
            </div>
          </div>
        </section>

        <article>
          <div className="mx-auto max-w-[1180px] px-5 py-16">
            <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
              <aside className="h-fit lg:sticky lg:top-28"><div className="rounded-xl border border-slate-200 p-5"><h2 className="text-sm font-bold text-slate-950">On this page</h2><nav className="mt-4 flex flex-col gap-3 text-sm text-slate-600"><a href="#challenges">Challenges</a><a href="#solution">How Travora helps</a><a href="#features">Capabilities</a><a href="#industries">Use cases</a><a href="#comparison">Manual vs software</a><a href="#faq">FAQs</a></nav></div></aside>
              <div className="max-w-3xl">
                <section className="prose-sections"><h2 className="text-3xl font-bold tracking-tight text-slate-950">What is fleet management software?</h2><p className="mt-4 text-lg leading-8 text-slate-600">Fleet management software gives transport businesses a structured place to manage the people, vehicles and records involved in daily operations. A complete system goes beyond showing where a vehicle is: it connects vehicle information, driver availability, trip assignments, customer records, operating costs and maintenance activity.</p><p className="mt-4 leading-7 text-slate-600">Travora is vehicle fleet management software for touring and passenger transport operations. It is designed to help businesses organize an operational workspace rather than operate as a tracking-only application.</p></section>

                <section id="challenges" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Challenges faced by transport businesses</h2><p className="mt-4 leading-7 text-slate-600">Small and medium-sized fleet operators often begin with spreadsheets, phone calls and local documents. These methods can become difficult to maintain as the number of vehicles, drivers and trips grows.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{['Vehicle details stored in different files', 'Driver assignments confirmed through calls or messages', 'Trip details disconnected from customer records', 'Fuel and running expenses difficult to reconcile', 'Maintenance records missing or scattered', 'Manual reports created for each review period'].map((item) => <div key={item} className="rounded-lg border border-slate-200 p-4 text-sm font-medium">{item}</div>)}</div></section>

                <section id="solution" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">How Travora helps fleet operators</h2><p className="mt-4 leading-7 text-slate-600">Travora creates an organization-level fleet workspace. Teams can register vehicles and maintain profiles, organize drivers, schedule trips, associate customer information, record fuel and running costs, track maintenance and export operational reports.</p><p className="mt-4 leading-7 text-slate-600">The platform is particularly relevant to businesses that coordinate passenger transport rather than simply monitor vehicle telemetry. The objective is to give operational teams a shared view of the resources and records that support each journey.</p></section>

                <section id="features" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Fleet operations features</h2>
                  {[
                    ['Vehicle management', 'Vehicle management software helps teams maintain a consistent register. Travora supports vehicle registration, profiles, capacity, availability and operational status. A register can include make, model, seats, fuel type, odometer, insurance and maintenance information.'],
                    ['Driver and chauffeur management', 'Driver management software keeps driver profiles and assignments organized. Travora is designed to help fleet teams manage chauffeurs and connect them with vehicles and trips. A driver companion mobile experience provides a focused view of trip-related activity.'],
                    ['Trip scheduling and dispatch', 'Trip dispatch software helps convert customer requirements into a scheduled operation. Travora organizes trip information and vehicle and driver assignments so dispatch teams can work from one operational record.'],
                    ['Fleet visibility and live map', 'A fleet dashboard brings vehicle status and locations into a shared view. Travora includes a live vehicle map as part of fleet overview, helping teams understand the current operational context.'],
                    ['Customer management', 'Customer profiles and booking history keep transport bookings and operational context together. This can reduce the need to search separate customer documents before confirming or following up on a trip.'],
                    ['Fuel and expense management', 'Fleet fuel management records fuel and running costs in one place. Travora also keeps expense records connected to the organization workspace for review and reporting.'],
                    ['Vehicle maintenance management', 'Maintenance management software helps teams organize service history and vehicle care. Travora records maintenance activity and related operational status, reducing reliance on undocumented service notes.'],
                    ['Operational reporting', 'Travora provides operational reporting and CSV exports. Reports and master audit records support administrative review and help teams export data for external processes.'],
                  ].map(([title, text]) => <div key={title} className="mt-7 border-l-2 border-emerald-600 pl-5"><h3 className="text-xl font-bold text-slate-950">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></div>)}
                </section>

                <section id="industries" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Fleet software for specific transport businesses</h2><div className="mt-6 space-y-5">{[
                  ['Tour operators', 'Tour operators coordinate itineraries, vehicles, chauffeurs and customer groups. Travora provides a shared environment for the operational records that support recurring touring work.'],
                  ['Charter bus companies', 'Charter operators need vehicle capacity, availability and trip assignments clearly organized. Travora can help teams maintain coach profiles and plan vehicle and driver coverage.'],
                  ['Chauffeur services', 'Chauffeur businesses manage customer trips and private transport schedules. Travora brings the driver, vehicle and booking details into the fleet operation.'],
                  ['Corporate transport providers', 'Corporate transport operations require structured organization-level records. Travora supports vehicle, driver, trip and report workflows for administrative teams.'],
                ].map(([title, text]) => <div key={title}><h3 className="text-xl font-bold text-slate-950">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></div>)}</div></section>

                <section id="comparison" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Manual fleet management vs centralized software</h2><div className="mt-6 overflow-hidden rounded-xl border border-slate-200"><table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr><th className="p-4">Area</th><th className="p-4">Manual process</th><th className="p-4">Centralized software</th></tr></thead><tbody className="divide-y divide-slate-200">{[['Vehicle records','Often stored across files','Organized in a fleet register'],['Assignments','Confirmed by calls or messages','Linked to trip records'],['Costs','Collected and reconciled later','Recorded against operating activity'],['Maintenance','Notes stored inconsistently','Visible in vehicle service records'],['Reports','Prepared repeatedly','Created from shared operational data']].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="p-4 align-top">{cell}</td>)}</tr>)}</tbody></table></div></section>

                <section className="mt-14"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Implementation and getting started</h2><p className="mt-4 leading-7 text-slate-600">Any demonstration should be used to confirm the fit for a specific organization, including its fleet structure, trip process and reporting needs. Teams should validate onboarding, data import and access requirements with Anything Ventures before deployment.</p></section>

                <section id="faq" className="mt-14 scroll-mt-28"><h2 className="text-3xl font-bold tracking-tight text-slate-950">Fleet management software FAQs</h2><div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">{faqs.map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer font-bold text-slate-950">{question}</summary><p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p></details>)}</div></section>
              </div>
            </div>
          </div>
        </article>

        <section className="bg-slate-950 py-16 text-white"><div className="mx-auto max-w-[1180px] px-5 text-center"><h2 className="text-3xl font-bold">See Travora in your fleet operation</h2><p className="mx-auto mt-4 max-w-xl text-slate-300">Schedule a demonstration to review vehicles, drivers, trip dispatch, costs, maintenance and reporting.</p><a href={demoUrl} className="mt-7 inline-block rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950">Book a Demo</a></div></section>
      </main>
      <footer className="border-t border-slate-200 py-8"><div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 text-sm text-slate-500 sm:flex-row sm:justify-between"><span>© 2026 Travora</span><Link href="/">Back to homepage</Link></div></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:'Home',item:'https://travora.anythingventures.in/'},{'@type':'ListItem',position:2,name:'Fleet Management Software',item:'https://travora.anythingventures.in/fleet-management-software'}] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([question,answer]) => ({ '@type':'Question',name:question,acceptedAnswer:{ '@type':'Answer',text:answer }})) }) }} />
    </div>
  );
}
