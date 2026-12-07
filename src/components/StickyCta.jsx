import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck2 } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useCountdown } from '../hooks/useCountdown';

/**
 * Nút CTA cố định (Sticky) hiển thị sau khi đóng popup:
 * - Mobile: thanh nổi ở đáy màn hình kèm đếm ngược & số chỗ
 * - Desktop: nút nổi ở góc dưới bên phải với chấm Live nhấp nháy
 */
export default function StickyCta({ visible, onClick }) {
  const { days, hours, isExpired } = useCountdown(COURSE_CONFIG.openingDateISO);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-green-500/25 bg-[#04120c]/95 p-3 backdrop-blur-lg sm:inset-x-auto sm:bottom-6 sm:right-6 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
        >
          <motion.button
            type="button"
            onClick={onClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-300 px-5 py-3 text-sm font-extrabold text-[#04120c] shadow-glow-gold transition-shadow hover:shadow-[0_0_36px_rgba(250,204,21,0.5)] sm:w-auto sm:rounded-full sm:px-6"
          >
            {/* Chấm trạng thái nhấp nháy */}
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-600 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-600" />
            </span>

            <CalendarCheck2 className="h-4 w-4 shrink-0" />
            <span>Đăng ký giữ chỗ</span>

            <span className="rounded-full bg-[#04120c]/15 px-2.5 py-0.5 text-xs font-extrabold">
              Còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents}
              {!isExpired ? ` • ${days}d ${hours}h` : ''}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
