import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, CalendarDays, Clock, Play, HeartHandshake, Megaphone, Settings2, Sparkles } from 'lucide-react';
import WebinarForm from './WebinarForm';
import StickyRegister from './StickyRegister';

// Registration page for the RWCC masterclass. Leads land in Zoho with
// Lead_Source "Webinars" via /api/join (modalType 'webinar').
// Layout follows the Stitch design (stitch_custom_page_ui_implementation.zip).
// ponytail: one webinar, hard-coded copy. Make this a [slug] route with a
// copy table when a second webinar runs.
const WEBINAR = 'The Restaurant Playbook | RWCC Masterclass';
const SPEAKER = 'Shreh Madan, Co-founder of Burgrill';
const DATE = 'Tuesday, 5th Jan, 2027';
const TIME = '4:00 PM onwards';

export const metadata: Metadata = {
  title: 'Making Your Restaurant the Talk of the Town | RWCC Masterclass',
  description:
    'Register for the RWCC masterclass with Shreh Madan, Co-founder of Burgrill, on building a restaurant brand customers notice, remember and keep coming back to.',
  alternates: { canonical: '/webinar' },
  openGraph: {
    title: 'Making Your Restaurant the Talk of the Town | RWCC Masterclass',
    description: `Learn how to build a distinctive restaurant brand from ${SPEAKER}. ${DATE}, ${TIME}.`,
    url: '/webinar',
    images: ['/images/shreh-madan.png'],
  },
};

// Cards alternate plum and sand and tilt alternately, like stickers on a board.
const TAKEAWAYS = [
  { title: 'Build a standout brand', body: 'Create a distinct identity in a competitive market.', Icon: Sparkles },
  { title: 'Marketing that works', body: 'Attract more customers through smarter marketing.', Icon: Megaphone },
  { title: 'Create memorable experiences', body: 'Improve customer experience and encourage repeat visits.', Icon: HeartHandshake },
  { title: 'Get operations right', body: 'Build consistency and efficiency as your restaurant grows.', Icon: Settings2 },
];

export default function WebinarPage() {
  return (
    <main className="min-h-screen w-full bg-[#FFF2E0] pb-20 text-[#942A45] lg:pb-0">

      <header className="bg-[#ED544B]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <Link href="/" className="flex items-center">
            <Image src="/images/rwcc-logo-horizontal.png" alt="Restaurants Who Care Club by Chuk" width={315} height={189} priority className="h-12 w-auto sm:h-14" />
          </Link>
          <a href="#register" className="hidden rounded-full border border-[#F2DABB] px-5 py-2 text-sm font-bold uppercase tracking-wider text-[#F2DABB] hover:bg-[#F2DABB] hover:text-[#ED544B] sm:inline-block">
            Register now
          </a>
        </div>
      </header>

      {/* 1. Hero */}
      <section className="bg-[#ED544B]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#942A45] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFF2E0] sm:text-sm">
                RWCC Masterclass | The Restaurant Playbook
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[1.08] tracking-tight text-[#F2DABB] sm:text-6xl xl:text-7xl">
              Making Your Restaurant the Talk of the Town
            </h1>
            <svg viewBox="0 0 260 10" className="mt-3 h-2.5 w-52 sm:w-64" aria-hidden>
              <path d="M0 5 Q 6.5 0 13 5 T 26 5 T 39 5 T 52 5 T 65 5 T 78 5 T 91 5 T 104 5 T 117 5 T 130 5 T 143 5 T 156 5 T 169 5 T 182 5 T 195 5 T 208 5 T 221 5 T 234 5 T 247 5 T 260 5" fill="none" stroke="#F2DABB" strokeWidth="3" />
            </svg>

            <p className="mt-5 max-w-xl text-xl leading-snug text-[#4A1525] sm:text-2xl">
              Build a restaurant brand that customers notice, remember, and keep coming back to.
            </p>

            <div className="mt-7 rounded-2xl bg-[#942A45] p-5 text-[#FFF2E0] shadow-lg sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="block text-sm font-bold uppercase tracking-wider">Featuring</span>
                  <span className="block text-3xl font-black text-[#F2DABB]">Shreh Madan</span>
                  <span className="block text-base">Co-founder, Burgrill</span>
                </div>
                {/* Same mark as the WhatsApp creative: a LIVE play badge, then "Free webinar". */}
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F3B343] py-1 pl-1 pr-4 text-[#4A1525]">
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#4A1525] px-2 py-0.5 text-xs font-black uppercase leading-none">
                    <Play className="h-3 w-3 fill-current" aria-hidden /> Live
                  </span>
                  <span className="text-base font-black">Free webinar</span>
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#FFF2E0]/90 sm:text-lg">
                Shreh brings hands-on experience in building and scaling a restaurant brand. In this session, Shreh will
                share practical insights and learnings on brand building, marketing, customer engagement and growing a
                restaurant business.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#FFF2E0]/40 pt-4 text-lg font-bold sm:text-xl">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-6 w-6 text-[#F3B343]" aria-hidden /> {DATE}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-6 w-6 text-[#F3B343]" aria-hidden /> {TIME}
                </span>
              </div>
            </div>

            <a href="#register" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#942A45] px-8 py-4 font-bold text-[#FFF2E0] shadow-lg transition hover:bg-[#4A1525] active:scale-[0.98]">
              Register Now <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <Image
            src="/images/shreh-madan-cutout.png"
            alt="Shreh Madan, Co-founder of Burgrill"
            width={519}
            height={540}
            priority
            sizes="(min-width: 1024px) 519px, 80vw"
            className="mx-auto h-auto w-full max-w-xs drop-shadow-xl sm:max-w-sm lg:max-w-[519px]"
          />
        </div>

      </section>

      <Wave from="#ED544B" to="#F3B343" />

      {/* 2. Takeaways */}
      <section className="overflow-hidden bg-[#F3B343] py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="text-base font-bold uppercase tracking-wider text-[#4A1525] sm:text-lg">4 big takeaways</span>
          <h2 className="mt-2 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            What&apos;s in it for{' '}
            <span className="relative inline-block">
              your restaurant?
              <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden>
                <path d="M2 8 C 60 2 120 12 180 6 S 280 4 298 7" fill="none" stroke="#942A45" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {TAKEAWAYS.map(({ title, body, Icon }, i) => {
              const dark = i % 2 === 0;
              return (
                <li
                  key={title}
                  className={`group relative overflow-hidden rounded-3xl border-2 border-[#942A45] p-6 pt-8 transition duration-300 hover:-translate-y-1 hover:rotate-0 ${
                    dark
                      ? 'rotate-[-1.5deg] bg-[#942A45] text-[#F2DABB] shadow-[6px_6px_0_#F2DABB] hover:shadow-[10px_10px_0_#F2DABB]'
                      : 'rotate-[1.5deg] bg-[#F2DABB] text-[#942A45] shadow-[6px_6px_0_#942A45] hover:shadow-[10px_10px_0_#942A45]'
                  } ${i % 2 ? 'lg:mt-8' : ''}`}
                >
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute right-5 top-3 text-[5rem] font-black leading-none ${
                      dark ? 'text-[#F2DABB]/10' : 'text-[#942A45]/10'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-110 group-hover:rotate-6 ${
                      dark ? 'bg-[#F3B343] text-[#942A45]' : 'bg-[#942A45] text-[#F3B343]'
                    }`}
                  >
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="relative mt-6 text-2xl font-black leading-tight">{title}</h3>
                  <p className={`relative mt-3 text-lg leading-snug ${dark ? 'text-[#F2DABB]/85' : 'text-[#4A1525]'}`}>{body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Wave from="#F3B343" to="#942A45" />

      {/* 3. About RWCC */}
      <section className="bg-[#942A45] py-12 text-[#FFF2E0] sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="text-base font-bold uppercase tracking-wider text-[#F3B343] sm:text-lg">About the club</span>
          <h2 className="mt-2 text-4xl font-black leading-tight sm:text-5xl">Restaurants Who Care Club</h2>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-[#FFF2E0]/90 sm:text-2xl">
            Restaurants Who Care Club (RWCC) by Chuk brings restaurants together to connect, share ideas and grow through
            industry insights, expert sessions and meaningful conversations.
          </p>
          <Link href="/#hero" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FFF2E0] px-6 py-2.5 text-base font-bold uppercase tracking-wider hover:bg-[#FFF2E0] hover:text-[#942A45]">
            Know more <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      <Wave from="#942A45" to="#F2DABB" flip />

      {/* 4. Registration */}
      <section id="register" className="scroll-mt-4 bg-[#F2DABB] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <WebinarForm webinar={WEBINAR} when={`${DATE} at 4:00 PM onwards`} />
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="border-t border-[#942A45]/10 bg-[#FFF2E0]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 text-base sm:flex-row sm:justify-between sm:px-8">
          <div className="flex items-center gap-2">
            <Image src="/images/rwcc.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            <span className="text-[#4A1525]">Restaurants Who Care Club by Chuk</span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-5 text-sm font-bold">
            <Link href="/" className="hover:underline">restaurantswhocare.com</Link>
            <a href="https://www.instagram.com/chukitnow/" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
            <a href="https://wa.me/917800034448" target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp +91 78000-34448</a>
          </nav>
        </div>
      </footer>

      <StickyRegister />
    </main>
  );
}

// Wavy divider: `from` is the section above, `to` the one below.
function Wave({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <div aria-hidden style={{ backgroundColor: from }} className="-mt-px leading-[0]">
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 lg:h-16 ${flip ? '-scale-x-100' : ''}`}
      >
        <path d="M0 40 C 240 90 480 -10 720 40 S 1200 90 1440 40 V 80 H 0 Z" fill={to} />
      </svg>
    </div>
  );
}

