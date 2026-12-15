import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { getSolutionBySlug, SOLUTION_PAGES } from '@/lib/seo/solutions-data';

export function generateStaticParams() {
  return SOLUTION_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getSolutionBySlug(slug);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/solutions/${data.slug}` },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getSolutionBySlug(slug);
  if (!data) notFound();

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `Travora for ${data.name}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    publisher: { '@type': 'Organization', name: 'Anything Ventures' },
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
                { name: 'Solutions', href: '/solutions' },
                { name: data.name, href: `/solutions/${data.slug}` },
              ]}
            />
            <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {data.h1}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              {data.answerBlock}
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
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-slate-950">{data.cycleHeading}</h2>
            {data.cycleParagraphs.map((p) => (
              <p key={p} className="mt-4 text-base leading-7 text-slate-600">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-bold text-slate-950">Where it breaks today</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {data.breaks.map((b) => (
              <div key={b.title} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-950">{b.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{b.detail}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-bold text-slate-950">
            How Travora maps onto your workflow
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {data.mappings.map((m) => (
              <div key={m.heading} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-950">{m.heading}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{m.body}</p>
                <Link
                  href={m.linkHref}
                  className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline"
                >
                  {m.linkLabel} →
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-950">What to set up first</h2>
              <ol className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {data.setupSteps.map((step, idx) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-bold text-emerald-700">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">What Travora is not</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {data.notForSegment.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {data.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:border-emerald-300"
              >
                {lnk.label}
              </Link>
            ))}
          </div>
        </section>

        <FaqSection faqs={data.faqs} />
        <FinalCtaBand heading={data.finalCta.heading} body={data.finalCta.body} />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </div>
  );
}
