'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';

// Add press pieces here, newest first. Cards render only for what's listed.
// { outlet: 'The Hindu', headline: '...', date: 'Oct 2026', url: 'https://...' }
// ponytail: top 5 outlets only. Photos are real Club member restaurants from the
// reels folder (portrait, so `pos` keeps each shop sign in the crop). Full list of
// 14 online pieces is in ../CHANGELOG.md (2026-12-02).
const LEADERBOARD = "CHUK launches India's first public leaderboard ranking restaurants by their switch away from plastic tableware";
const LAUNCH = 'As diners turn conscious about sustainability, CHUK launches Restaurants Who Care Club';

const coverage: { outlet: string; headline: string; date: string; url: string; image: string; pos: string }[] = [
  { outlet: 'Hindustan Times', headline: LEADERBOARD, date: 'Sep 2026', image: '/images/reels/the-benne-kitchen.jpg', pos: '50% 42%', url: 'https://htsyndication.com/pnn/article/chuk-launches-india-s-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware/104424231' },
  { outlet: 'Outlook Business', headline: LEADERBOARD, date: 'Sep 2026', image: '/images/reels/ka-ching.jpg', pos: '50% 30%', url: 'https://www.outlookbusiness.com/spotlight/news-wire/chuk-launches-india-8217-s-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware' },
  { outlet: 'The Tribune', headline: LEADERBOARD, date: 'Sep 2026', image: '/images/reels/oye-kake.jpg', pos: '50% 20%', url: 'https://www.tribuneindia.com/news/business/chuk-launches-indias-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware/' },
  { outlet: 'ANI', headline: LAUNCH, date: 'Jul 2026', image: '/images/reels/bambaiya.jpg', pos: '50% 34%', url: 'https://www.aninews.in/news/business/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club20260709171816/' },
  { outlet: 'ThePrint', headline: LAUNCH, date: 'Jul 2026', image: '/images/reels/sahibs-brick-oven-pizza.jpg', pos: '50% 55%', url: 'https://theprint.in/ani-press-releases/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club/2982049/' },
];

// Two wide cards, then three (lg); first card full-width then pairs (sm).
const SPAN = ['sm:col-span-2 lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2'];

export default function MediaSection() {
  return (
    <section
      id="media"
      className="relative z-10 w-full bg-[#F2DABB] text-[#942A45] font-['Karbon'] pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 md:pb-24 lg:pb-28 xl:pb-32 px-4 sm:px-8 lg:px-12 xl:px-16"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-3"
          >
            In the Media
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg lg:text-xl text-[#942A45]/85 font-medium leading-relaxed"
          >
            What people are writing about the Club and the restaurants in it.
          </motion.p>
        </div>

        {coverage.length > 0 && (
          <div className="w-full grid gap-5 sm:grid-cols-2 lg:grid-cols-6 mb-10">
            {coverage.map((item, i) => (
              <motion.a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#942A45]/20 bg-[#F2DABB] hover:bg-[#942A45] hover:text-[#F2DABB] transition-colors ${SPAN[i]}`}
              >
                <div className={`relative w-full overflow-hidden ${i < 2 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    style={{ objectPosition: item.pos }}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#942A45] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#F2DABB]">
                    {item.outlet}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider opacity-75 mb-3">{item.date}</div>
                    <div className="text-lg sm:text-xl font-bold leading-snug">{item.headline}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold">
                    Read the piece <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-[#942A45] text-[#F2DABB] px-6 py-5 sm:px-8">
          <p className="text-base sm:text-lg font-medium text-center sm:text-left">
            Writing about restaurants that care? We can connect you with Club members.
          </p>
          <a
            href="mailto:hello@chuk.in?subject=RWCC%20media%20enquiry"
            className="inline-flex items-center gap-2 shrink-0 rounded-full bg-[#F2DABB] text-[#942A45] px-5 py-2.5 font-bold hover:bg-[#F3B343] transition-colors"
          >
            <Mail className="w-4 h-4" /> Media enquiries
          </a>
        </div>
      </div>
    </section>
  );
}
