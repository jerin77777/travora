import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fleet Operations Management for Tour and Charter Companies',
  description: 'Travora centralizes vehicles, drivers, trip dispatch, customer records, fuel costs, maintenance and fleet reporting for transport businesses.',
  alternates: { canonical: '/' },
};

const demoUrl = 'https://www.anythingventures.in/contact';

const faqItems = [
  ['What is Travora?', 'Travora is fleet operations management software for tour operators, charter businesses, chauffeur services and other passenger transport companies.'],
  ['Is Travora only a GPS tracking application?', 'No. Travora also organizes vehicle records, driver assignments, trips, customers, fuel costs, maintenance and operational reports.'],
  ['Can tour operators manage different vehicles in one workspace?', 'Yes. Travora provides an organization-level workspace for registering vehicles and reviewing fleet availability and operational status.'],
  ['Does Travora include a driver application?', 'Travora includes a companion experience for drivers. The available scope should be confirmed during a product demonstration.'],
  ['Can I schedule trips and assign vehicles and drivers?', 'Yes. Trip information can be organized with vehicle and chauffeur assignments in the Travora dashboard.'],
  ['How does Travora help with fleet costs?', 'Users can record fuel expenses and running costs, keeping operational costs connected to the fleet and organization records.'],
  ['Can maintenance records be organized?', 'Travora provides maintenance records and vehicle service tracking for planned and completed operational activity.'],
  ['Can reports be exported?', 'Travora includes operational reporting and CSV exports for data used in fleet administration and audit work.'],
];

function DashboardPreview() {
  return (
    <div className="relative mx-auto max-w-[560px] rounded-[20px] border border-slate-200 bg-white p-2 shadow-[0_30px_80px_rgba(15,23,42,.16)]">
      <div className="overflow-hidden rounded-[14px] border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="h-2 w-24 rounded-full bg-slate-100" />
        </div>
        <div className="grid grid-cols-[76px_1fr]">
          <div className="border-r border-slate-200 bg-slate-950 p-3">
            <img src="/logo-white.png" alt="Travora" className="mb-5 h-6 w-full object-contain object-left" />
            {['Overview', 'Vehicles', 'Drivers', 'Trips', 'Reports'].map((item, index) => (
              <div key={item} className={`mb-2 rounded px-2 py-1.5 text-[8px] ${index === 1 ? 'bg-emerald-500 text-white' : 'text-slate-400'}`}>{item}</div>
            ))}
          </div>
          <div className="bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div><div className="text-xs font-bold text-slate-900">Fleet overview</div><div className="mt-1 h-1.5 w-24 rounded bg-slate-200" /></div>
              <div className="rounded-md bg-emerald-700 px-2 py-1.5 text-[8px] font-bold text-white">Add vehicle</div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[['Active fleet', '18'], ['On trip', '12'], ['In service', '3']].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-white p-2">
                  <div className="text-[8px] text-slate-500">{label}</div>
                  <div className="mt-1 text-sm font-bold text-slate-900">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-[1.2fr_.8fr] gap-2">
              <div className="h-32 rounded-lg border border-slate-200 bg-white p-2">
                <div className="text-[8px] font-bold text-slate-700">Fleet locations</div>
                <div className="relative mt-2 h-24 overflow-hidden rounded bg-emerald-50">
                  <div className="absolute left-[22%] top-[35%] h-2 w-2 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                  <div className="absolute left-[58%] top-[22%] h-2 w-2 rounded-full bg-emerald-600 ring-4 ring-emerald-100" />
                  <div className="absolute left-[72%] top-[62%] h-2 w-2 rounded-full bg-amber-500 ring-4 ring-amber-100" />
                  <div className="absolute bottom-3 left-3 h-1 w-20 rounded bg-slate-200" />
                </div>
              </div>
              <div className="h-32 rounded-lg border border-slate-200 bg-white p-2">
                <div className="text-[8px] font-bold text-slate-700">Fleet status</div>
                {[['Active', '72%'], ['On trip', '18%'], ['Service', '10%']].map(([label, width], index) => (
                  <div key={label} className="mt-3"><div className="mb-1 flex justify-between text-[7px] text-slate-500"><span>{label}</span><span>{width}</span></div><div className="h-1.5 rounded bg-slate-100"><div className={`h-full rounded ${index === 0 ? 'w-[72%] bg-emerald-500' : index === 1 ? 'w-[18%] bg-blue-500' : 'w-[10%] bg-amber-500'}`} /></div></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5">
        <Link href="/" aria-label="Travora home"><img src="/logo.png" alt="Travora" className="h-9 object-contain" /></Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex" aria-label="Main navigation">
          <Link href="/#features" className="hover:text-emerald-700">Features</Link>
          <Link href="/#industries" className="hover:text-emerald-700">Industries</Link>
          <Link href="/docs" className="hover:text-emerald-700">Documentation</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/dashboard" className="hidden px-3 py-2 text-sm font-semibold text-slate-700 sm:block">Sign in</Link>
          <a href={demoUrl} className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800">Book a Demo</a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><img src="/logo-white.png" alt="Travora" className="h-9" /><p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">Fleet operations management software for tour operators, charter businesses and chauffeur services.</p></div>
        <div><div className="text-sm font-bold text-white">Product</div><div className="mt-4 flex flex-col gap-3 text-sm"><Link href="/fleet-management-software">Fleet Management Software</Link><Link href="/#features">Features</Link><Link href="/dashboard">Sign in</Link></div></div>
        <div><div className="text-sm font-bold text-white">Learn</div><div className="mt-4 flex flex-col gap-3 text-sm"><Link href="/docs">Platform documentation</Link><Link href="/#industries">Industry solutions</Link><a href={demoUrl}>Contact Anything Ventures</a></div></div>
      </div>
      <div className="border-t border-slate-800"><div className="mx-auto max-w-[1180px] px-5 py-5 text-xs text-slate-500">© 2026 Travora. Developed by Anything Ventures.</div></div>
    </footer>
  );
}

export default function HomePage() {
  const features = [
    ['Fleet overview and live map', 'See vehicle locations and operational status together so dispatch teams can respond with clearer context.', 'Organization fleet visibility', 'Map, status and assignments'],
    ['Vehicle management', 'Keep registration profiles, capacity, availability and vehicle status in an organized fleet register.', 'Manage vehicles consistently', 'Profiles, capacity and status'],
    ['Driver and chauffeur management', 'Maintain driver information and assignment records without relying on separate spreadsheets.', 'Organize people and assignments', 'Profiles and availability'],
    ['Driver mobile app', 'Give drivers a companion mobile experience connected to their trip information.', 'Keep drivers informed', 'Mobile trip experience'],
    ['Trip scheduling and dispatch', 'Organize trip details, customer requirements and vehicle and chauffeur assignments.', 'Coordinate daily operations', 'Trips and assignments'],
    ['Customer management', 'Keep customer profiles and booking history with the trips they relate to.', 'Improve customer follow-up', 'Profiles and booking history'],
    ['Fuel and running costs', 'Record fuel and operating expenses for more consistent fleet cost visibility.', 'Understand fleet expenditure', 'Fuel and cost records'],
    ['Maintenance records', 'Track maintenance events and upcoming service needs for the vehicles in your fleet.', 'Plan vehicle care', 'Service history and records'],
    ['Operational reporting', 'Review fleet activity and export CSV reports for administration and audit processes.', 'Turn records into insight', 'CSV and master reports'],
  ];

  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-16 md:grid-cols-[1fr_1.08fr] md:py-24">
            <div>
              <div className="mb-5 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-emerald-800">Built for transport operations</div>
              <h1 className="max-w-[650px] text-4xl font-extrabold leading-[1.08] tracking-[-.04em] text-slate-950 sm:text-5xl md:text-[58px]">Fleet operations management for tour and charter businesses</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Travora brings vehicles, drivers, trips, customers, costs and maintenance records into one operational workspace.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={demoUrl} className="rounded-lg bg-emerald-700 px-6 py-3.5 text-center text-sm font-bold text-white shadow-[0_10px_30px_rgba(4,120,87,.18)] hover:bg-emerald-800">Book a Demo</a>
                <Link href="#features" className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-bold text-slate-800 hover:border-slate-400">Explore Features</Link>
              </div>
              <p className="mt-5 text-xs font-medium text-slate-500">For tour operators, charter coaches, chauffeur services and corporate transport providers.</p>
            </div>
            <DashboardPreview />
          </div>
        </section>

        <section className="border-b border-slate-200">
          <div className="mx-auto grid max-w-[1180px] gap-5 px-5 py-8 sm:grid-cols-3">
            {[['Centralized fleet register', 'Vehicle profiles, availability and operational status'], ['Connected trip operations', 'Customer, vehicle and chauffeur coordination'], ['Clear operational records', 'Costs, maintenance and report exports']].map(([title, text]) => (
              <div key={title} className="border-l-2 border-emerald-600 pl-4"><div className="text-sm font-bold text-slate-900">{title}</div><div className="mt-1 text-sm text-slate-500">{text}</div></div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[.85fr_1.15fr]">
            <div><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">Operational problem</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Fleet operations should not depend on disconnected records.</h2></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['Vehicle information spread across spreadsheets', 'Unclear and delayed driver assignments', 'Difficulty coordinating multiple trips', 'Disconnected customer and booking records', 'Limited visibility into fuel and running costs', 'Maintenance work recorded inconsistently', 'Time-consuming operational reporting'].map((item) => (
                <div key={item} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm font-medium text-slate-700"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />{item}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-[1180px] px-5">
            <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-400">Centralized operations</p><h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">One workspace for the work behind every journey.</h2><p className="mt-5 leading-7 text-slate-300">Travora connects day-to-day fleet administration in an organization-level workspace, helping teams move from scattered information to repeatable processes.</p></div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">{[['Plan', 'Register vehicles, drivers and trip requirements.'], ['Coordinate', 'Assign vehicles and chauffeurs to scheduled operations.'], ['Review', 'Track activity, costs, maintenance and export reports.']].map(([title, text], i) => (<div key={title} className="rounded-2xl border border-slate-800 bg-slate-900 p-6"><div className="text-xs font-bold text-emerald-400">0{i + 1}</div><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></div>))}</div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-[1180px] px-5 py-20">
          <div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">Product capabilities</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Operational tools built around the fleet lifecycle.</h2></div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, description, benefit, detail]) => (
              <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-[0_16px_50px_rgba(15,23,42,.08)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><span className="h-4 w-4 rounded border-2 border-current" /></div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                <div className="mt-5 border-t border-slate-100 pt-4"><div className="text-xs font-bold uppercase tracking-wide text-emerald-700">{benefit}</div><div className="mt-1 text-xs text-slate-500">{detail}</div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="industries" className="border-y border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-[1180px] px-5">
            <div className="text-center"><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">Industry solutions</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Designed around passenger transport operations.</h2></div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[
              ['Tour operators', 'Coordinate vehicles and chauffeurs across itineraries and customer groups.'],
              ['Charter bus companies', 'Maintain coach records and organize vehicle assignments for charter work.'],
              ['Chauffeur services', 'Manage private transport vehicles, drivers and scheduled trips.'],
              ['Corporate transport', 'Support organization-level transport operations and administrative reporting.'],
            ].map(([title, text]) => (<article key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></article>))}</div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 py-20">
          <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">How it works</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">A practical operational workflow.</h2></div>
            <ol className="grid gap-3 sm:grid-cols-2">{[
              ['Add vehicles and drivers', 'Create organization records for the fleet and team.'], ['Organize customer and trip information', 'Keep booking and operational details together.'], ['Assign vehicles and chauffeurs', 'Connect resources to scheduled trips.'], ['Monitor operational activity', 'Review fleet and trip status in the dashboard.'], ['Record expenses and maintenance', 'Maintain running cost and service information.'], ['Review reports', 'Use operational data and CSV exports for administration.'],
            ].map(([title, text], i) => (<li key={title} className="flex gap-4 rounded-xl border border-slate-200 p-5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">{i + 1}</span><div><h3 className="text-sm font-bold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div></li>))}</ol>
          </div>
        </section>

        <section className="bg-emerald-950 py-16 text-white"><div className="mx-auto grid max-w-[1180px] gap-8 px-5 md:grid-cols-2"><div><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-400">Product demonstration</p><h2 className="mt-3 text-3xl font-bold">See the complete operational picture after sign-in.</h2></div><div className="text-sm leading-7 text-emerald-50"><p>A Travora demonstration can show the fleet overview, vehicle and driver records, trip assignments, customer directory, fuel and expense tracking, maintenance records and reporting.</p><a href={demoUrl} className="mt-5 inline-block rounded-lg bg-white px-5 py-3 font-bold text-emerald-900">Schedule a Demonstration</a></div></div></section>

        <section className="mx-auto max-w-[1180px] px-5 py-20">
          <div className="mx-auto max-w-3xl text-center"><p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">Frequently asked questions</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Fleet operations questions, answered.</h2></div>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">{faqItems.map(([question, answer]) => (<details key={question} className="group py-5"><summary className="cursor-pointer list-none text-base font-bold text-slate-900 marker:hidden">{question}<span className="float-right text-emerald-700">+</span></summary><p className="mt-3 pr-8 text-sm leading-7 text-slate-600">{answer}</p></details>))}</div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pb-20"><div className="rounded-3xl bg-slate-950 px-6 py-12 text-center text-white md:px-12"><h2 className="text-3xl font-bold tracking-tight">Put your fleet operations in one place.</h2><p className="mx-auto mt-4 max-w-xl text-slate-300">Schedule a Travora product demonstration and see how the platform fits your vehicles, drivers and transport workflows.</p><a href={demoUrl} className="mt-7 inline-block rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-emerald-400">Book a Demo</a></div></section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Travora',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description: 'Fleet operations management software for tour operators, charter businesses and chauffeur services.',
        publisher: { '@type': 'Organization', name: 'Anything Ventures', url: 'https://www.anythingventures.in' },
        offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder' }
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }))
      }) }} />
    </>
  );
}
