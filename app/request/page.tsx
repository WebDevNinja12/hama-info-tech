'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

export default function RequestPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('err');
        setMessage(json.error || 'Could not send request');
        return;
      }
      setStatus('ok');
      setMessage('Request received. We will contact you soon.');
      form.reset();
    } catch {
      setStatus('err');
      setMessage('Network error. Try again.');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-navy text-white">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-4">
          <Link href="/" className="font-semibold">
            Hama Info Tech
          </Link>
          <Link href="/" className="text-sm text-gold-soft">
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 py-10">
        <h1 className="text-2xl font-semibold text-navy">Service request</h1>
        <p className="mt-2 text-sm text-slate-600">
          Share a short description. Fields marked * are required.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Full name *</span>
            <input
              name="name"
              required
              maxLength={120}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Email *</span>
            <input
              name="email"
              type="email"
              required
              maxLength={200}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Phone</span>
            <input
              name="phone"
              maxLength={40}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Service type *</span>
            <select
              name="service"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              defaultValue=""
            >
              <option value="" disabled>
                Select…
              </option>
              <option value="website">Business website</option>
              <option value="app">Web or mobile app</option>
              <option value="support">IT support</option>
              <option value="static">Static site / brochure</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-slate-700">Details *</span>
            <textarea
              name="message"
              required
              maxLength={2000}
              rows={5}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          {/* Honeypot */}
          <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full rounded-lg bg-navy py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending…' : 'Submit request'}
          </button>

          {message && (
            <p
              className={`text-sm ${
                status === 'ok' ? 'text-emerald-700' : status === 'err' ? 'text-red-600' : ''
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
