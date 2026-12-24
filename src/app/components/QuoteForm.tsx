'use client';

import { useState, FormEvent } from 'react';
import { siteConfig } from '../data/site';


export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // Replace with your Formspree / Web3Forms URL
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ENDPOINT', {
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
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-900">
        <p className="text-lg font-semibold">Quote request received!</p>
        <p className="mt-1 text-sm text-emerald-700">
          We will text or call you shortly to confirm pricing and availability.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(561) 555-0199"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="breed" className="mb-1 block text-sm font-medium">
            Dog Breed &amp; Weight
          </label>
          <input
            id="breed"
            name="breed"
            required
            placeholder="e.g., Goldendoodle, 45 lbs"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="neighborhood" className="mb-1 block text-sm font-medium">
            Neighborhood
          </label>
          <input
            id="neighborhood"
            name="neighborhood"
            required
            placeholder="e.g., East Boca, Mizner, West Boca"
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-medium">
          Service Needed / Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Full groom, bath & tidy, preferred days..."
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-600 focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-600">
          Something went wrong. Please call or text us directly instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending...' : 'Request Free Quote'}
      </button>
    </form>
  );
}