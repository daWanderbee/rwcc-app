'use client';

import { useState } from 'react';
import { CalendarPlus, CheckCircle2 } from 'lucide-react';
import { googleCalendarUrl, PUBLIC_DETAILS } from '@/lib/webinar-calendar';

const FIELDS = [
  { name: 'contactName', label: 'Full Name', autoComplete: 'name', placeholder: 'Aarav Sharma' },
  { name: 'restaurantName', label: 'Restaurant / Business Name', autoComplete: 'organization', placeholder: 'The Spice Kitchen' },
  { name: 'city', label: 'City', autoComplete: 'address-level2', placeholder: 'New Delhi' },
  { name: 'designation', label: 'Your Designation', autoComplete: 'organization-title', placeholder: 'Founder / Operations Lead' },
  { name: 'email', label: 'Email Address', autoComplete: 'email', type: 'email', placeholder: 'you@restaurant.com' },
  { name: 'phone', label: 'Contact / WhatsApp Number', autoComplete: 'tel', type: 'tel', placeholder: '+91 98765 43210' },
] as const;

const labelClass = 'mb-1.5 block text-sm font-bold uppercase tracking-wider text-[#942A45]';
const inputClass =
  'w-full rounded-lg border border-[#942A45]/40 bg-[#FFF2E0] px-4 py-3 text-lg text-[#4A1525] placeholder:text-[#4A1525]/60 focus-visible:border-[#942A45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#942A45]/20';

export default function WebinarForm({ webinar, when }: { webinar: string; when: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, webinar, modalType: 'webinar' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      (window as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'generate_lead', { lead_source: 'Webinars' });
      setState('done');
    } catch {
      setError("We couldn't save your registration. Please try again, or WhatsApp us on +91 78000-34448.");
      setState('idle');
    }
  }

  return (
    <div className="rounded-3xl border border-[#942A45] bg-[#FFF2E0] p-6 text-[#942A45] shadow-xl sm:p-8">
      {state === 'done' ? (
        <div className="flex flex-col items-center py-8 text-center" role="status">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#82B74B]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mb-2 text-4xl font-black">You&apos;re registered!</h2>
          <p className="max-w-sm text-lg text-[#4A1525]">
            We&apos;re looking forward to having you at the RWCC Masterclass. Joining details will be shared with you
            shortly.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={googleCalendarUrl(PUBLIC_DETAILS)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#942A45] px-6 py-3 font-bold text-[#FFF2E0] hover:bg-[#4A1525]"
            >
              <CalendarPlus className="h-5 w-5" aria-hidden /> Google Calendar
            </a>
            <a
              href="/webinar/calendar.ics"
              download
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#942A45] px-6 py-3 font-bold hover:bg-[#942A45] hover:text-[#FFF2E0]"
            >
              <CalendarPlus className="h-5 w-5" aria-hidden /> Outlook / Apple
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <h2 className="text-3xl font-black sm:text-4xl">Save Your Seat</h2>
          <p className="mb-6 mt-1 text-base text-[#4A1525]">
            Join us for an insightful session with Shreh Madan on {when}.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name} className={labelClass}>{f.label} *</label>
                <input
                  id={f.name}
                  name={f.name}
                  type={'type' in f ? f.type : 'text'}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  required
                  {...(f.name === 'phone' && { inputMode: 'tel', pattern: '[0-9+ ()-]{10,}', title: 'At least 10 digits' })}
                  className={inputClass}
                />
              </div>
            ))}
          </div>

          {error && <p className="mt-4 text-base font-bold text-[#D9453C]" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={state === 'sending'}
            className="mt-6 w-full rounded-full bg-[#942A45] py-4 text-lg font-bold text-[#FFF2E0] shadow-lg transition hover:bg-[#4A1525] active:scale-[0.98] disabled:opacity-60"
          >
            {state === 'sending' ? 'Registering…' : 'Register Now'}
          </button>
        </form>
      )}
    </div>
  );
}
