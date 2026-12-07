import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS_DATA } from '../data/courseData';

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

/**
 * Section 3: Thanh số liệu đếm tăng dần khi cuộn tới.
 */
export default function StatsSection() {
  return (
    <section aria-label="Thông số lớp học" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card grid grid-cols-2 gap-4 rounded-3xl p-5 sm:p-7 lg:grid-cols-4 lg:gap-6"
        >
          {STATS_DATA.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-green-500/15 bg-[#04120c]/55 p-4 text-center sm:p-5"
            >
              <div className="text-2xl font-extrabold text-gradient-gold sm:text-3xl lg:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix || ''}
                />
              </div>
              <p className="mt-1.5 text-xs font-bold text-white sm:text-sm">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                {stat.sub}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
