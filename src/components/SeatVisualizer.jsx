import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';

/**
 * Hiển thị trực quan 5 suất học viên trong lớp:
 * - Các suất đã có người giữ chỗ (xanh mờ + icon check)
 * - Các suất còn trống (viền vàng phát sáng + chấm nhấp nháy nhẹ)
 */
export default function SeatVisualizer({ compact = false }) {
  const total = COURSE_CONFIG.maxStudents;
  const remaining = Math.min(total, Math.max(0, COURSE_CONFIG.remainingSlots));
  const filled = total - remaining;

  const seats = Array.from({ length: total }, (_, idx) => ({
    index: idx + 1,
    isTaken: idx < filled,
  }));

  return (
    <div
      className={`rounded-2xl border border-green-500/25 bg-[#04120c]/75 ${
        compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-200">
          Sĩ số lớp tối đa {total} học viên
        </span>
        <span className="inline-flex items-center gap-1.5 font-extrabold text-yellow-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400" />
          </span>
          Đã giữ {filled}/{total} • Còn {remaining} chỗ
        </span>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {seats.map((seat) =>
          seat.isTaken ? (
            <div
              key={seat.index}
              className="flex flex-col items-center justify-center rounded-xl border border-green-500/20 bg-green-950/50 py-2 text-center opacity-75"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 text-[10px] font-semibold text-slate-400">
                Đã giữ
              </span>
            </div>
          ) : (
            <motion.div
              key={seat.index}
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-yellow-400/75 bg-yellow-400/10 py-2 text-center shadow-[0_0_16px_-4px_rgba(250,204,21,0.35)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-300">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 text-[10px] font-extrabold text-yellow-300">
                Còn trống
              </span>
            </motion.div>
          )
        )}
      </div>

      {!compact && (
        <p className="mt-3 text-center text-[11px] text-slate-400">
          Khi đủ {total} học viên, form đăng ký sẽ tự động đóng và chuyển sang đợt khai giảng tháng sau.
        </p>
      )}
    </div>
  );
}
