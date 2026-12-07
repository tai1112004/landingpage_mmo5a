import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Clock, Handshake, UserCheck } from 'lucide-react';
import { DIFFERENTIATORS_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

const ICON_MAP = {
  UserCheck,
  Briefcase,
  Clock,
  Handshake,
};

const CARD_META = [
  { badge: 'Tối đa 5 người', footer: 'Theo sát từng học viên' },
  { badge: '100% Thực chiến', footer: 'Sửa lỗi ngay tại lớp' },
  { badge: 'Tối / T7 & CN', footer: 'Phù hợp người đi làm' },
  { badge: 'Đầu ra rõ ràng', footer: 'Hợp đồng B2C minh bạch' },
];

/**
 * Section 5: Vì sao MMO5A khác biệt (thiết kế lại sắc nét cho cả giao diện Sáng & Tối).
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
            const meta = CARD_META[idx] || CARD_META[0];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl p-[1px] transition-all"
              >
                {/* Viền gradient phát sáng khi hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-400/40 via-emerald-500/15 to-yellow-400/40 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-0 p-6">
                  {/* Thanh nhấn màu ở mép trên */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-400 via-emerald-400 to-yellow-400 opacity-80 transition-opacity group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-green-400/35 bg-green-500/15 text-yellow-300 shadow-glow-green transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full border border-yellow-400/35 bg-yellow-400/10 px-2.5 py-1 text-[11px] font-bold text-yellow-300">
                        {meta.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-green-500/15 pt-3.5 text-xs font-semibold text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-yellow-300" />
                    <span>{meta.footer}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
