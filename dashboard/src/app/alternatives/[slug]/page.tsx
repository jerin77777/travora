import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { ALTERNATIVES_PAGES, getAlternativesBySlug } from '@/lib/seo/compare-data';
import { SITE_URL } from '@/lib/seo/routes';

export function generateStaticParams() {
  return ALTERNATIVES_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getAlternativesBySlug(slug);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/alternatives/${data.slug}` },
  };
}

export default async function AlternativesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getAlternativesBySlug(slug);
  if (!data) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.h1,
    publisher: { '@type': 'Organization', name: 'Anything Ventures' },
    url: `${SITE_URL}/alternatives/${data.slug}`,
    citation: data.sources.map((s) => s.url),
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
                { name: 'Alternatives', href: '/alternatives' },
                { name: data.name, href: `/alternatives/${data.slug}` },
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

        <section className="mx-auto max-w-[1180px] px-5 py-14">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950">{data.questionsHeading}</h2>
            <ol className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
              {data.questions.map((q, i) => (
                <li key={q} className="flex gap-3">
                  <span className="font-bold text-emerald-700">{i + 1}.</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 space-y-6">
            {data.routes.map((route) => (
              <article key={route.heading} className="rounded-2xl border border-slate-200 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-950">{route.heading}</h2>
                <p className="mt-2 text-sm font-semibold text-emerald-800">
                  Best if: {route.bestIf}
                </p>
                {route.paragraphs.map((p) => (
                  <p key={p} className="mt-3 text-sm leading-7 text-slate-600">
                    {p}
                  </p>
                ))}
                {route.links && route.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {route.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="text-sm font-semibold text-emerald-700 underline"
                      >
                        {lnk.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-xs leading-6 text-amber-950">
            {data.disclaimer}
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-900">
                <tr>
                  <th className="p-4 font-bold">{data.loseTableTitle}</th>
                  <th className="p-4 font-bold">What you should buy instead</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.loseRows.map((row) => (
                  <tr key={row.situation} className="bg-white">
                    <td className="p-4 font-medium text-slate-900">{row.situation}</td>
                    <td className="p-4 text-slate-600">{row.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </div>
  );
}
