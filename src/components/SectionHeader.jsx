import { motion } from 'framer-motion';

/**
 * Tiêu đề chuẩn cho từng section: 1 thông điệp chính, khoảng thở rộng rãi.
 */
export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto text-center' : 'text-left'} max-w-3xl`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-green-300">
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
