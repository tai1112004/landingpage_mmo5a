import { motion } from 'framer-motion';
import { Briefcase, Clock, Handshake, UserCheck } from 'lucide-react';
import { DIFFERENTIATORS_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

const ICON_MAP = {
  UserCheck,
  Briefcase,
  Clock,
  Handshake,
};

/**
 * Section 5: Vì sao MMO5A khác biệt - 4 thẻ với hiệu ứng hover lift & glow viền.
 */
export default function WhyDifferentSection() {
  return (
    <section id="khac-biet" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={DIFFERENTIATORS_DATA.eyebrow}
          title={DIFFERENTIATORS_DATA.title}
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS_DATA.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || UserCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl p-[1px] transition-all"
              >
                {/* Viền gradient phát sáng khi hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500/30 via-emerald-500/10 to-yellow-400/30 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="glass-card relative flex h-full flex-col rounded-2xl border-0 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-green-400/30 bg-green-500/15 text-yellow-300 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
