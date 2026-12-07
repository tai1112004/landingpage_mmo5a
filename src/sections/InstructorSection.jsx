import { motion } from 'framer-motion';
import { Award, Quote, User } from 'lucide-react';
import { INSTRUCTOR_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

/**
 * Section 9: Giảng viên (dùng placeholder có chú thích [CẦN THAY]).
 */
export default function InstructorSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={INSTRUCTOR_DATA.eyebrow}
          title={INSTRUCTOR_DATA.title}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-10 grid items-center gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-12"
        >
          {/* Ảnh giảng viên (width/height cố định tránh CLS) */}
          <div className="lg:col-span-4">
            <div className="mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl border border-green-500/30 bg-[#04120c]/80">
              {INSTRUCTOR_DATA.avatarUrl ? (
                <img
                  src={INSTRUCTOR_DATA.avatarUrl}
                  alt={INSTRUCTOR_DATA.name}
                  width={280}
                  height={350}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-green-400/35 bg-green-500/15 text-green-300">
                    <User className="h-10 w-10" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-yellow-300">
                    [CẦN THAY] Ảnh chân dung giảng viên
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Tỉ lệ khuyến nghị 4:5 (vd: 560x700px)
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tiểu sử, thành tích & triết lý */}
          <div className="lg:col-span-8">
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">
              {INSTRUCTOR_DATA.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-green-300">{INSTRUCTOR_DATA.role}</p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {INSTRUCTOR_DATA.bio}
            </p>

            <ul className="mt-5 space-y-2.5">
              {INSTRUCTOR_DATA.achievements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <blockquote className="mt-6 flex items-start gap-3 rounded-2xl border border-yellow-400/25 bg-yellow-400/10 p-4 text-sm italic leading-relaxed text-yellow-100">
              <Quote className="mt-0.5 h-5 w-5 shrink-0 text-yellow-300" />
              <p>{INSTRUCTOR_DATA.philosophy}</p>
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
