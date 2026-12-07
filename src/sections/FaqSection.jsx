import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

/**
 * Section 11: FAQ dạng accordion mượt mà.
 */
export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_DATA.items[0]?.id || null);

  return (
    <section id="hoi-dap" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={FAQ_DATA.eyebrow} title={FAQ_DATA.title} />

        <div className="mt-10 space-y-3.5">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card overflow-hidden rounded-2xl border-green-500/20"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-green-500/5"
                >
                  <span className="text-sm font-bold text-white sm:text-base">
                    {item.question}
                  </span>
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
                      <div className="border-t border-green-500/15 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-300">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
