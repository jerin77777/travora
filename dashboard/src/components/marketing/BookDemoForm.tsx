'use client';

import Link from 'next/link';
import { useState } from 'react';

export function BookDemoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      website: formData.get('website'),
    };

    try {
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Your request could not be sent. Please try again.');
      }

      form.reset();
      setMessage({ type: 'success', text: 'Thanks — your demo request has been sent. We’ll be in touch.' });
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Your request could not be sent. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="demo-name" className="mb-2 block text-sm font-semibold text-slate-800">Name</label>
        <input
          id="demo-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="demo-email" className="mb-2 block text-sm font-semibold text-slate-800">Work email</label>
        <input
          id="demo-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label htmlFor="demo-phone" className="mb-2 block text-sm font-semibold text-slate-800">
          Phone number <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id="demo-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          placeholder="+91 98XXX XXXXX"
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="demo-website">Leave this field empty</label>
        <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? 'Sending request…' : 'Request a Demo'}
      </button>

      {message && (
        <p
          role={message.type === 'error' ? 'alert' : 'status'}
          className={`rounded-lg px-4 py-3 text-sm ${message.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}
        >
          {message.text}
        </p>
      )}
      <p className="text-xs leading-5 text-slate-500">
        We’ll use these details only to follow up about your Travora demo request. See our{' '}
        <Link href="/privacy" className="font-semibold text-emerald-700 underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
