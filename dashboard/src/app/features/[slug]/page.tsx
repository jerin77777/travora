import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarketingFooter, MarketingHeader } from '@/components/marketing/SiteShell';
import { Breadcrumbs, FaqSection, FinalCtaBand } from '@/components/marketing/PageSections';
import { FEATURE_PAGES, getFeatureBySlug } from '@/lib/seo/features-data';

export function generateStaticParams() {
  return FEATURE_PAGES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getFeatureBySlug(slug);
  if (!data) return {};
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/features/${data.slug}` },
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getFeatureBySlug(slug);
  if (!data) notFound();

  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `Travora — ${data.name}`,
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
                { name: 'Features', href: '/features' },
                { name: data.name, href: `/features/${data.slug}` },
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
            <h2 className="text-2xl font-bold text-slate-950">{data.problemTitle}</h2>
            {data.problemParagraphs.map((p) => (
              <p key={p} className="mt-4 text-base leading-7 text-slate-600">
                {p}
              </p>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-bold text-slate-950">{data.capabilitiesTitle}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {data.capabilities.map((cap) => (
              <div key={cap.heading} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-950">{cap.heading}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{cap.body}</p>
              </div>
            ))}
          </div>

          {data.honestyNote && (
            <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <h2 className="text-lg font-bold text-amber-950">{data.honestyNote.heading}</h2>
              <p className="mt-2 text-sm leading-6 text-amber-950">{data.honestyNote.body}</p>
            </div>
          )}

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-950">A day in the life</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">{data.dayInLife}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-950">Who gets the most out of this</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-slate-700">
                {data.whoFor.map((w) => (
                  <li key={w} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-lg font-bold text-slate-950">Related features &amp; solutions</h2>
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

        <FinalCtaBand
          heading={`See ${data.name.toLowerCase()} in action`}
          body="Book a demo and walk through this workflow using realistic Indian fleet scenarios."
        />
      </main>

      <MarketingFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </div>
  );
}
