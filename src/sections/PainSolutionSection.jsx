import { motion } from 'framer-motion';
import { AlertTriangle, ArrowDown, CheckCircle2 } from 'lucide-react';
import { PAIN_POINTS_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

/**
 * Section 4: Nỗi đau -> Giải pháp.
 */
export default function PainSolutionSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={PAIN_POINTS_DATA.eyebrow}
          title={PAIN_POINTS_DATA.title}
        />

        {/* 3 thẻ nỗi đau */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PAIN_POINTS_DATA.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card rounded-2xl border-rose-500/20 p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mũi tên chuyển tiếp sang Giải pháp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 }}
          className="my-8 flex justify-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-green-400/40 bg-green-500/15 text-green-300">
            <ArrowDown className="h-5 w-5" />
          </div>
        </motion.div>

        {/* Thông điệp giải pháp */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-card relative overflow-hidden rounded-3xl border-green-400/35 p-6 text-center shadow-glow-green sm:p-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-green-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-green-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {PAIN_POINTS_DATA.solutionBadge}
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-gradient-gold sm:text-3xl">
            {PAIN_POINTS_DATA.solutionTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {PAIN_POINTS_DATA.solutionDescription}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
