import { Flame, ArrowRight } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useCountdown } from '../hooks/useCountdown';

/**
 * Thanh thông báo khan hiếm ghim trên cùng màn hình (Above-the-fold).
 * Luôn hiển thị số chỗ còn lại + đồng hồ đếm ngược + nút mở modal nhanh.
 */
export default function AnnouncementBar({ onOpenModal }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(
    COURSE_CONFIG.openingDateISO
  );

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="fixed inset-x-0 top-0 z-40 border-b border-yellow-400/25 bg-[#03100a]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[46px] max-w-6xl items-center justify-between gap-2.5 px-3 py-2 text-xs sm:min-h-[52px] sm:px-6 sm:text-sm lg:px-8">
        {/* Trái: Trạng thái Live + Số chỗ */}
        <div className="flex items-center gap-2 truncate">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-400" />
          </span>
          <span className="truncate font-semibold text-slate-100">
            Khai giảng {COURSE_CONFIG.openingDateLabel}:{' '}
            <strong className="text-yellow-300">
              Chỉ còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} chỗ
            </strong>
          </span>
        </div>

        {/* Phải: Đếm ngược + nút giữ chỗ nhanh */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
          {!isExpired && (
            <div className="hidden items-center gap-2 font-mono text-xs font-bold tabular-nums text-green-300 sm:flex sm:text-sm">
              <Flame className="h-4 w-4 text-yellow-400" />
              <span>Đóng lớp sau:</span>
              <span className="rounded-md bg-green-500/15 px-2.5 py-1 text-yellow-300 ring-1 ring-green-500/30">
                {pad(days)}d : {pad(hours)}h : {pad(minutes)}m : {pad(seconds)}s
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-3.5 py-1.5 text-xs font-extrabold text-[#04120c] shadow-sm transition-transform hover:scale-105 active:scale-95 sm:text-sm"
          >
            <span>Giữ chỗ</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
