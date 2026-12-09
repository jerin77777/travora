import type { Metadata } from 'next';
import Link from 'next/link';
import { BookDemoForm } from '@/components/marketing/BookDemoForm';

export const metadata: Metadata = {
  title: 'Book a Travora Demo',
  description: 'Request a Travora product demonstration for your tour, charter or passenger transport business.',
  alternates: { canonical: '/book-demo' },
};

export default function BookDemoPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" aria-label="Travora home"><img src="/logo.png" alt="Travora" className="h-9" /></Link>
          <Link href="/docs" className="text-sm font-semibold text-slate-600 hover:text-emerald-700">Documentation</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:grid-cols-[1fr_440px] md:items-center md:py-20">
        <section>
          <p className="text-sm font-bold uppercase tracking-[.14em] text-emerald-700">See Travora in action</p>
          <h1 className="mt-4 max-w-xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Book a Travora demo</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Tell us how to reach you. We’ll get in touch to understand your fleet workflow and arrange a product demonstration.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />See fleet, driver and trip workflows</li>
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />Discuss your tour or charter operation</li>
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />Get answers about setup and product fit</li>
          </ul>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,.08)] sm:p-8">
          <h2 className="mb-6 text-xl font-bold text-slate-950">Your contact details</h2>
          <BookDemoForm />
        </section>
      </div>
    </main>
  );
}
