import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { COMPARE_PAGES, getCompareBySlug } from '@/lib/seo/compare-data';
import { SITE_URL } from '@/lib/seo/routes';

export function generateStaticParams() {
  return COMPARE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getCompareBySlug(slug);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/compare/${data.slug}` },
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getCompareBySlug(slug);
  if (!data) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.h1,
    publisher: { '@type': 'Organization', name: 'Anything Ventures' },
    url: `${SITE_URL}/compare/${data.slug}`,
    ...(data.sources.length > 0 ? { citation: data.sources.map((s) => s.url) } : {}),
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
                { name: 'Compare', href: '/compare' },
                { name: data.name, href: `/compare/${data.slug}` },
              ]}
            />
            <p className="mt-6 text-xs font-bold uppercase tracking-[.14em] text-emerald-700">
              {data.categoryLabel}
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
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

        <section className="mx-auto max-w-[1180px] px-5 py-14">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">{data.competitorHeading}</h2>
              <p className="mt-2 text-sm text-slate-600">{data.competitorIntro}</p>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-slate-700">
                {data.competitorBullets.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.sources.length > 0 && (
                <p className="mt-5 text-xs text-slate-500">
                  Sources:{' '}
                  {data.sources.map((s, idx) => (
                    <span key={s.url}>
                      {idx > 0 && ' · '}
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-emerald-700"
                      >
                        {s.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">What Travora does</h2>
              <p className="mt-2 text-sm text-slate-600">
                Operations workspace built for Indian passenger transport:
              </p>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-slate-700">
                {data.travoraBullets.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 rounded-xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-xs leading-6 text-amber-950">
            {data.retrievedNote}
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th className="p-4 font-bold">{data.tableHeaders[0]}</th>
                  <th className="p-4 font-bold">{data.tableHeaders[1]}</th>
                  <th className="p-4 font-bold text-emerald-800">{data.tableHeaders[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.rows.map((row) => (
                  <tr key={row.label} className="bg-white">
                    <td className="p-4 font-semibold text-slate-900">{row.label}</td>
                    <td className="p-4 text-slate-600">{row.competitor}</td>
                    <td className="p-4 font-medium text-slate-900">{row.travora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">
                {data.tableHeaders[1]} is likely better if
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                {data.competitorBestFor.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">Travora is likely better if</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {data.travoraBestFor.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">Where Travora is not the right fit</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
              {data.notRightFit.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {data.extraSection && (
            <div className="mt-10 rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">{data.extraSection.heading}</h2>
              {data.extraSection.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-sm leading-7 text-slate-600">
                  {p}
                </p>
              ))}
              {data.extraSection.callout && (
                <p className="mt-4 rounded-lg bg-slate-100 p-4 text-xs font-medium text-slate-700">
                  {data.extraSection.callout}
                </p>
              )}
            </div>
          )}

          <div className="mt-10">
            <h2 className="text-lg font-bold text-slate-950">Related pages</h2>
            <div className="mt-4 flex flex-wrap gap-3">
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
          </div>
        </section>

        <FaqSection faqs={data.faqs} />
        <FinalCtaBand heading={data.finalCta.heading} body={data.finalCta.body} />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </div>
  );
}
