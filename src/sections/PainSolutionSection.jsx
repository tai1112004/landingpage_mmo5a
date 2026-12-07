import { motion } from 'framer-motion';
import {
  ArrowDown,
  CheckCircle2,
  Compass,
  MessageSquareOff,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { PAIN_POINTS_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

const PAIN_META = [
  { icon: Compass, tag: 'Lạc hướng • Tốn thời gian' },
  { icon: TrendingDown, tag: 'Đốt ngân sách • Không ra đơn' },
  { icon: MessageSquareOff, tag: 'Bí kỹ thuật • Dễ bỏ cuộc' },
];

/**
 * Section 4: Nỗi đau -> Giải pháp (thiết kế lại sắc nét cho cả giao diện Sáng & Tối).
 */
export default function PainSolutionSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={PAIN_POINTS_DATA.eyebrow}
          title={PAIN_POINTS_DATA.title}
        />

        {/* 3 thẻ nỗi đau có đánh số 01 - 03, viền nhấn & tag hậu quả */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PAIN_POINTS_DATA.items.map((item, idx) => {
            const meta = PAIN_META[idx] || PAIN_META[0];
            const Icon = meta.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card glass-card-hover group relative flex flex-col justify-between overflow-hidden rounded-3xl border-rose-500/25 p-6"
              >
                {/* Thanh nhấn màu mảnh ở mép trên */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500/80 via-amber-400/70 to-transparent"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/10 text-rose-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-extrabold tracking-tight text-rose-400/40">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold leading-snug text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-rose-500/15 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    {meta.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Nhịp chuyển tiếp mượt từ Vấn đề -> Giải pháp: thanh chạy xuống + chữ hiện ra */}
        <div className="my-8 flex flex-col items-center">
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="h-12 w-0.5 rounded-full bg-gradient-to-b from-rose-400/50 via-emerald-400/70 to-green-400 sm:h-16"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -8 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="my-1 inline-flex items-center gap-2.5 rounded-full border border-green-400/45 bg-green-500/15 px-6 py-2.5 text-sm font-extrabold text-green-300 shadow-glow-green sm:text-base"
          >
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-4 w-4 text-yellow-300 sm:h-5 sm:w-5" />
            </motion.span>
            <span>Thay vì tự bơi một mình</span>
          </motion.div>

          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="h-12 w-0.5 rounded-full bg-gradient-to-b from-green-400 via-yellow-400/80 to-yellow-400 sm:h-16"
          />
        </div>

        {/* Thẻ giải pháp nổi bật */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-card relative overflow-hidden rounded-3xl border-green-400/35 p-6 text-center shadow-glow-green sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-emerald-400"
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-green-300">
            <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
            {PAIN_POINTS_DATA.solutionBadge}
          </span>

          <h3 className="mt-4 text-2xl font-extrabold text-gradient-gold sm:text-3xl">
            {PAIN_POINTS_DATA.solutionTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {PAIN_POINTS_DATA.solutionDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {[
              'Tối đa 5 học viên / lớp',
              'Kèm 1-1 cầm tay chỉ việc',
              'Sửa lỗi trực tiếp trên case thật',
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 rounded-xl border border-green-500/25 bg-[#04120c]/60 px-3.5 py-2 text-xs font-semibold text-green-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-yellow-300" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
