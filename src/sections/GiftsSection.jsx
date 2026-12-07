import { motion } from 'framer-motion';
import { BriefcaseBusiness, Gift, GlobeLock, Repeat } from 'lucide-react';
import { GIFTS_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

const GIFT_ICONS = {
  Repeat,
  GlobeLock,
  BriefcaseBusiness,
};

/**
 * Section 7: Quà tặng khi đăng ký ("Học viên nhận thêm").
 */
export default function GiftsSection() {
  return (
    <section id="qua-tang" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={GIFTS_DATA.eyebrow}
          title={GIFTS_DATA.title}
          subtitle={GIFTS_DATA.subtitle}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {GIFTS_DATA.items.map((gift, idx) => {
            const Icon = GIFT_ICONS[gift.icon] || Gift;
            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card glass-card-hover relative flex flex-col justify-between rounded-3xl border-yellow-400/25 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400/35 bg-yellow-400/15 px-3 py-1 text-xs font-bold text-yellow-300">
                      <Gift className="h-3.5 w-3.5" />
                      {gift.badge}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/15 text-green-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">{gift.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {gift.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-green-500/15 pt-4">
                  {gift.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-green-500/25 bg-[#04120c]/60 px-2.5 py-1 text-[11px] font-semibold text-green-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
