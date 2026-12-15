import Link from 'next/link';
import { SITE_URL } from '@/lib/seo/routes';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-slate-700">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-emerald-700">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

export function FaqSection({
  heading = 'Frequently asked questions',
  faqs,
}: {
  heading?: string;
  faqs: FaqItem[];
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-700">
          Frequently asked questions
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="cursor-pointer list-none pr-6 text-base font-bold text-slate-900 marker:hidden">
                {faq.question}
                <span className="float-right text-emerald-700">+</span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}

export function FinalCtaBand({
  heading,
  body,
  buttonLabel = 'Book a Demo',
  secondaryLabel = 'Explore features',
  secondaryHref = '/features',
}: {
  heading: string;
  body: string;
  buttonLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mx-auto max-w-[1180px] px-5 pb-20">
      <div className="rounded-3xl bg-slate-950 px-6 py-12 text-center text-white md:px-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          {body}
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/book-demo"
            className="rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            {buttonLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="rounded-lg border border-slate-700 px-6 py-3.5 text-sm font-bold text-white hover:border-slate-500"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
