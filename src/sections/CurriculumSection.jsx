import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Megaphone,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { CURRICULUM_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

const MODULE_ICONS = {
  Megaphone,
  Search,
  TrendingUp,
  ShieldCheck,
  Bot,
  Code2,
};

/**
 * Section 6: Lộ trình 6 module
 * - Desktop (md+): Timeline dọc 2 bên với đường kẻ vẽ dần theo cuộn trang.
 * - Mobile (<md): Accordion mượt mà, chạm để mở chi tiết.
 */
export default function CurriculumSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="lo-trinh" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={CURRICULUM_DATA.eyebrow}
          title={CURRICULUM_DATA.title}
          subtitle={CURRICULUM_DATA.subtitle}
        />

        {/* MOBILE: Accordion */}
        <div className="mt-10 space-y-3 md:hidden">
          {CURRICULUM_DATA.modules.map((mod, idx) => {
            const Icon = MODULE_ICONS[mod.icon] || Code2;
            const isOpen = openIndex === idx;

            return (
              <div
                key={mod.id}
                className="glass-card overflow-hidden rounded-2xl border-green-500/25"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500/15 text-sm font-extrabold text-yellow-300 ring-1 ring-green-400/30">
                      0{mod.id}
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-white">{mod.title}</span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-green-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-yellow-300' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-green-500/15 px-4 pb-4 pt-3 text-sm">
                        <div className="flex items-start gap-2.5 text-slate-300">
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                          <p className="leading-relaxed">{mod.description}</p>
                        </div>
                        <div className="mt-3 rounded-xl border border-yellow-400/25 bg-yellow-400/10 p-3 text-xs leading-relaxed text-yellow-100">
                          <span className="font-bold text-yellow-300">
                            Sau module này bạn làm được:{' '}
                          </span>
                          {mod.outcome}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* DESKTOP: Timeline dọc 2 bên */}
        <div ref={timelineRef} className="relative mt-14 hidden md:block">
          {/* Đường trục giữa */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-1/2 top-4 w-0.5 -translate-x-1/2 bg-green-500/15"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-1/2 top-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-yellow-400 via-green-400 to-emerald-500"
          />

          <div className="space-y-10">
            {CURRICULUM_DATA.modules.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.icon] || Code2;
              const isLeft = idx % 2 === 0;

              return (
                <div key={mod.id} className="relative grid grid-cols-2 items-center gap-12">
                  {/* Nút số thứ tự ở giữa */}
                  <div className="absolute left-1/2 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-yellow-400 bg-[#04120c] text-sm font-extrabold text-yellow-300 shadow-glow-gold">
                    0{mod.id}
                  </div>

                  {/* Card nằm bên trái hoặc bên phải */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={isLeft ? 'col-start-1' : 'col-start-2'}
                  >
                    <div className="glass-card glass-card-hover rounded-2xl p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/15 text-green-300 ring-1 ring-green-400/25">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white">{mod.title}</h3>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {mod.description}
                      </p>

                      <div className="mt-4 flex items-start gap-2 rounded-xl border border-yellow-400/25 bg-yellow-400/10 p-3.5 text-xs leading-relaxed text-yellow-100">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-yellow-300" />
                        <p>
                          <span className="font-bold text-yellow-300">
                            Sau module này bạn làm được:{' '}
                          </span>
                          {mod.outcome}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
