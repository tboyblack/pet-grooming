'use client';

import { useState, type FormEvent } from 'react';
import { siteConfig } from '../data/site';


export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-900"
      >
        <p className="text-lg font-semibold">Quote request received!</p>
        <p className="mt-1 text-sm text-emerald-700">
          We will text or call you shortly to confirm pricing and availability.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={status === 'submitting'} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#536762]">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className="h-12 w-full rounded-xl border border-[#d6dfdc] bg-[#fcfcfa] px-4 text-sm outline-none transition focus:border-[#0e6862] focus:ring-4 focus:ring-[#0e6862]/10"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#536762]">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(561) 555-0199"
            className="h-12 w-full rounded-xl border border-[#d6dfdc] bg-[#fcfcfa] px-4 text-sm outline-none transition focus:border-[#0e6862] focus:ring-4 focus:ring-[#0e6862]/10"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="breed" className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#536762]">
            Dog Breed &amp; Weight
          </label>
          <input
            id="breed"
            name="breed"
            required
            placeholder="e.g., Goldendoodle, 45 lbs"
            className="h-12 w-full rounded-xl border border-[#d6dfdc] bg-[#fcfcfa] px-4 text-sm outline-none transition focus:border-[#0e6862] focus:ring-4 focus:ring-[#0e6862]/10"
          />
        </div>
        <div>
          <label htmlFor="neighborhood" className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#536762]">
            Neighborhood
          </label>
          <input
            id="neighborhood"
            name="neighborhood"
            required
            placeholder="e.g., East Boca, Mizner, West Boca"
            className="h-12 w-full rounded-xl border border-[#d6dfdc] bg-[#fcfcfa] px-4 text-sm outline-none transition focus:border-[#0e6862] focus:ring-4 focus:ring-[#0e6862]/10"
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#536762]">
          Service Needed / Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Full groom, bath & tidy, preferred days..."
          className="w-full rounded-xl border border-[#d6dfdc] bg-[#fcfcfa] px-4 py-3 text-sm outline-none transition focus:border-[#0e6862] focus:ring-4 focus:ring-[#0e6862]/10"
        />
      </div>

      {status === 'submitting' && (
        <p role="status" aria-live="polite" className="text-sm text-stone-600">
          Sending your request…
        </p>
      )}

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-600">
          Something went wrong. Please call or text us directly instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="h-12 w-full rounded-full bg-[#0e6862] px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(14,104,98,.18)] transition hover:bg-[#0a4f4a] disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending...' : 'Request Free Quote'}
      </button>
    </form>
  );
}