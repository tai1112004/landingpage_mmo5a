import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Sparkles, Users, X } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useCountdown } from '../hooks/useCountdown';
import RegistrationForm from './RegistrationForm';

/**
 * Modal đăng ký giữ chỗ:
 * - Mobile: dạng bottom sheet trượt từ dưới lên
 * - Desktop: hộp thoại căn giữa màn hình, nền blur tối
 * - Đầy đủ accessibility: focus trap, Esc đóng, click ngoài đóng, trả focus khi đóng, khóa scroll nền.
 */
export default function RegistrationModal({ isOpen, onClose, onSubmitted }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const { days, hours, minutes, seconds, isExpired } = useCountdown(
    COURSE_CONFIG.openingDateISO
  );
  const pad = (n) => String(n).padStart(2, '0');

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus vào nút đóng hoặc phần tử đầu tiên khi mở modal
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusableSelectors =
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const focusables = Array.from(dialogRef.current.querySelectorAll(focusableSelectors)).filter(
          (el) => el.offsetParent !== null
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Box (Mobile bottom sheet -> Desktop centered modal) */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border-green-500/30 p-5 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-7"
          >
            {/* Thanh kéo trang trí trên mobile */}
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-green-500/30 sm:hidden" />

            {/* Nút đóng (X) */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ đăng ký"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-green-500/25 bg-[#04120c]/70 text-slate-300 transition-colors hover:border-yellow-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header modal */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-300">
                  <Users className="h-3.5 w-3.5" />
                  <span>
                    Còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} chỗ
                  </span>
                </div>

                {!isExpired && (
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 font-mono text-[11px] font-bold tabular-nums text-green-300">
                    <Clock className="h-3 w-3 text-yellow-400" />
                    <span>
                      {pad(days)}d:{pad(hours)}h:{pad(minutes)}m:{pad(seconds)}s
                    </span>
                  </div>
                )}
              </div>

              <h2 id="modal-title" className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
                Giữ chỗ lớp khai giảng
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-green-300 sm:text-sm">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                Chỉ nhận tối đa {COURSE_CONFIG.maxStudents} học viên/lớp • Kèm 1-1 sát sao
              </p>
            </div>

            <div className="mt-5 border-t border-green-500/15 pt-5">
              <RegistrationForm
                idPrefix="modal"
                source="popup-modal"
                onSuccess={() => {
                  onSubmitted?.();
                }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
