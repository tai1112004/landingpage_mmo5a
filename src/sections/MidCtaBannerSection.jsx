import { motion } from 'framer-motion';
import { ArrowRight, Clock, Flame } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useCountdown } from '../hooks/useCountdown';
import PrimaryButton from '../components/PrimaryButton';

/**
 * Dải CTA nhắc khan hiếm giữa trang (đặt ngay sau Lộ trình & Quà tặng).
 */
export default function MidCtaBannerSection({ onOpenModal }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(
    COURSE_CONFIG.openingDateISO
  );
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass-card flex flex-col items-center justify-between gap-6 rounded-3xl border-yellow-400/35 bg-gradient-to-r from-[#0a2a1c]/90 via-[#071d14]/90 to-[#0a2a1c]/90 p-6 shadow-glow-gold sm:p-8 lg:flex-row"
        >
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/15 px-3 py-1 text-xs font-bold text-yellow-300">
              <Flame className="h-3.5 w-3.5" />
              <span>
                Chỉ còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} suất cuối • Khai giảng{' '}
                {COURSE_CONFIG.openingDateLabel}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
              Đã xem xong lộ trình & quà tặng — giữ chỗ ngay trước khi khóa sổ
            </h3>

            {!isExpired && (
              <p className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-green-300 sm:text-sm">
                <Clock className="h-4 w-4 text-yellow-400" />
                <span>Thời gian giữ ưu đãi & suất học còn:</span>
                <span className="font-mono font-extrabold tabular-nums text-yellow-300">
                  {pad(days)}d : {pad(hours)}h : {pad(minutes)}m : {pad(seconds)}s
                </span>
              </p>
            )}
          </div>

          <PrimaryButton onClick={onOpenModal} className="w-full shrink-0 sm:w-auto">
            <span>Giữ 1 trong {COURSE_CONFIG.remainingSlots} chỗ cuối</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>
        </motion.div>
      </div>
    </section>
  );
}
