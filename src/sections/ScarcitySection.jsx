import { motion } from 'framer-motion';
import { Calendar, Flame, Users } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useCountdown } from '../hooks/useCountdown';
import PrimaryButton from '../components/PrimaryButton';
import SeatVisualizer from '../components/SeatVisualizer';

/**
 * Section 10: Khan hiếm - "Còn X/5 chỗ" với progress bar động + đồng hồ đếm ngược.
 */
export default function ScarcitySection({ onOpenModal }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(
    COURSE_CONFIG.openingDateISO
  );

  const filledSlots = Math.max(
    0,
    COURSE_CONFIG.maxStudents - COURSE_CONFIG.remainingSlots
  );
  const fillPercent = Math.min(
    100,
    Math.round((filledSlots / COURSE_CONFIG.maxStudents) * 100)
  );

  const timeUnits = [
    { label: 'Ngày', value: days },
    { label: 'Giờ', value: hours },
    { label: 'Phút', value: minutes },
    { label: 'Giây', value: seconds },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-card relative overflow-hidden rounded-3xl border-yellow-400/35 p-6 text-center shadow-glow-gold sm:p-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-yellow-300">
            <Flame className="h-3.5 w-3.5" />
            <span>Sĩ số giới hạn • Khai giảng {COURSE_CONFIG.openingDateLabel}</span>
          </div>

          <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
            Chỉ còn{' '}
            <span className="text-gradient-gold">
              {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} chỗ
            </span>{' '}
            cho đợt khai giảng này
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-300 sm:text-base">
            Để đảm bảo chất lượng kèm 1-1 cầm tay chỉ việc, lớp sẽ tự động đóng đăng ký ngay khi đủ{' '}
            {COURSE_CONFIG.maxStudents} học viên.
          </p>

          {/* Trực quan 5 suất học + Progress bar */}
          <div className="mx-auto mt-7 max-w-xl space-y-4">
            <SeatVisualizer />

            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-green-300">
                  <Users className="h-4 w-4" />
                  Đã có {filledSlots}/{COURSE_CONFIG.maxStudents} học viên giữ chỗ
                </span>
                <span className="text-yellow-300">
                  Còn {COURSE_CONFIG.remainingSlots} suất
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full border border-green-500/25 bg-[#04120c]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${fillPercent}%` }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-green-500 via-emerald-400 to-yellow-400"
                />
              </div>
            </div>
          </div>

          {/* Đồng hồ đếm ngược */}
          <div className="mt-8">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-green-400" />
              {isExpired ? 'Lớp học đang diễn ra' : 'Thời gian còn lại tới ngày khai giảng'}
            </p>
            <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-green-500/25 bg-[#04120c]/80 px-2 py-3 sm:py-4"
                >
                  <div className="text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-green-300">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <PrimaryButton onClick={onOpenModal}>
              Giữ ngay 1 trong {COURSE_CONFIG.remainingSlots} chỗ cuối
            </PrimaryButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
