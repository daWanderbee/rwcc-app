'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';

// Homepage promo for the 5 Jan webinar. Native <dialog> gives focus trap, Esc
// and backdrop for free. Shown once per browser session, never after the event.
// ponytail: date hard-coded with the webinar; remove this component once it's over.
const ENDS = new Date('2027-01-05T18:00:00+05:30').getTime();
const SEEN = 'rwcc-webinar-popup';

export default function WebinarPopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (Date.now() > ENDS) return;
    try {
      if (sessionStorage.getItem(SEEN)) return;
      sessionStorage.setItem(SEEN, '1');
    } catch {
      // storage blocked: still show it, just not remembered
    }
    const t = setTimeout(() => ref.current?.showModal(), 2000);
    return () => clearTimeout(t);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="Free webinar: Making Your Restaurant the Talk of the Town"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(90vw,calc(90vh*1000/1350))] max-w-none overflow-visible border-0 bg-transparent p-0 backdrop:bg-[#4A1525]/70"
    >
      <div className="relative">
        <Link href="/webinar" onClick={close} className="block overflow-hidden rounded-2xl shadow-2xl outline-none focus-visible:ring-4 focus-visible:ring-[#F3B343]">
          <Image
            src="/images/webinar-creative.jpg"
            alt="Free webinar with Shreh Madan, Co-founder of Burgrill: Making Your Restaurant the Talk of the Town. Tuesday 5th Jan 2027, 4 PM onwards. Register now."
            width={1000}
            height={1350}
            className="h-auto w-full"
          />
        </Link>
        <button
          type="button"
          onClick={close}
          autoFocus
          aria-label="Close"
          className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#942A45] text-[#FFF2E0] shadow-lg hover:bg-[#4A1525]"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </dialog>
  );
}
