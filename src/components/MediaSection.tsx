'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';

// Add press pieces here, newest first. Cards render only for what's listed.
// { outlet: 'The Hindu', headline: '...', date: 'Oct 2026', url: 'https://...' }
// ponytail: syndicated wire copy, so each wave shares one headline; online pieces only, print clippings have no URL.
const LEADERBOARD = "CHUK launches India's first public leaderboard ranking restaurants by their switch away from plastic tableware";
const LAUNCH = 'As diners turn conscious about sustainability, CHUK launches Restaurants Who Care Club';

const coverage: { outlet: string; headline: string; date: string; url: string }[] = [
  { outlet: 'HT Syndication', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://htsyndication.com/pnn/article/chuk-launches-india-s-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware/104424231' },
  { outlet: 'Outlook Business', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://www.outlookbusiness.com/spotlight/news-wire/chuk-launches-india-8217-s-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware' },
  { outlet: 'The Tribune', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://www.tribuneindia.com/news/business/chuk-launches-indias-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware/' },
  { outlet: 'NewsX', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://www.newsx.com/bl-news/chuk-launches-indias-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware-275443/' },
  { outlet: 'India News', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://english.indianews.in/india-news/chuk-launches-indias-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware-863289/' },
  { outlet: 'Punjab Kesari', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://english.punjabkesari.com/business/chuk-launches-indias-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware/' },
  { outlet: 'Bhaskar Live', headline: LEADERBOARD, date: 'Sep 2026', url: 'https://bhaskarlive.in/business/chuk-launches-indiaamp8217s-first-public-leaderboard-ranking-restaurants-by-their-switch-away-from-plastic-tableware-2144728' },
  { outlet: 'ANI', headline: LAUNCH, date: 'Jul 2026', url: 'https://www.aninews.in/news/business/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club20260709171816/' },
  { outlet: 'Outlook Business', headline: LAUNCH, date: 'Jul 2026', url: 'https://www.outlookbusiness.com/spotlight/news-wire/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club' },
  { outlet: 'The Tribune', headline: LAUNCH, date: 'Jul 2026', url: 'https://www.tribuneindia.com/news/business/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club/' },
  { outlet: 'ThePrint', headline: LAUNCH, date: 'Jul 2026', url: 'https://theprint.in/ani-press-releases/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club/2982049/' },
  { outlet: 'India News', headline: LAUNCH, date: 'Jul 2026', url: 'https://english.indianews.in/india-news/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club-855000/' },
  { outlet: 'NewsX', headline: LAUNCH, date: 'Jul 2026', url: 'https://www.newsx.com/bl-news/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club-246676/' },
  { outlet: 'Punjab Kesari', headline: LAUNCH, date: 'Jul 2026', url: 'https://english.punjabkesari.com/business/as-diners-turn-conscious-about-sustainability-chuk-launches-restaurants-who-care-club/' },
];

export default function MediaSection() {
  return (
    <section
      id="media"
      className="relative z-10 w-full bg-[#F2DABB] text-[#942A45] font-['Karbon'] pt-16 sm:pt-24 lg:pt-28 pb-4 px-4 sm:px-8 lg:px-12 xl:px-16"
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
          <div className="w-full grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-10">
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
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-[#942A45]/20 bg-[#F2DABB] p-6 hover:bg-[#942A45] hover:text-[#F2DABB] transition-colors"
              >
                <div>
                  <div className="text-xs font-black uppercase tracking-wider opacity-75 mb-3">
                    {item.outlet} · {item.date}
                  </div>
                  <div className="text-lg sm:text-xl font-bold leading-snug">{item.headline}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold">
                  Read the piece <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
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
