import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import { useScrollDirection } from '../hooks/useScrollDirection';

/**
 * Section 1: Navbar mỏng, ẩn khi cuộn xuống và hiện lại khi cuộn lên.
 */
export default function NavbarSection({ onOpenModal, theme, onToggleTheme }) {
  const { isVisible, isScrolled } = useScrollDirection(10);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -130 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-[46px] z-30 transition-colors duration-300 sm:top-[52px] ${
        isScrolled
          ? 'border-b border-green-500/20 bg-[#04120c]/85 backdrop-blur-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo MMO5A */}
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
        >
          <img
            src="/logo-mmo5a.jpg"
            alt="Logo MMO5A - AI5 LMS"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-green-400/50 shadow-glow-green"
          />
          <div className="leading-none">
            <span className="block text-base font-extrabold tracking-wide text-white">
              {COURSE_CONFIG.brandName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-green-400">
              {COURSE_CONFIG.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Điều hướng nhanh trên desktop */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#khac-biet" className="transition-colors hover:text-yellow-300">
            Vì sao chọn
          </a>
          <a href="#lo-trinh" className="transition-colors hover:text-yellow-300">
            Lộ trình 6 module
          </a>
          <a href="#qua-tang" className="transition-colors hover:text-yellow-300">
            Quà tặng
          </a>
          <a href="#hoi-dap" className="transition-colors hover:text-yellow-300">
            Hỏi đáp
          </a>
        </nav>

        {/* Cụm nút bên phải: Đổi giao diện Sáng/Tối + Đăng ký */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            title={theme === 'dark' ? 'Xem giao diện sáng' : 'Quay lại giao diện tối'}
            className="inline-flex min-h-[40px] items-center gap-1.5 overflow-hidden rounded-xl border border-green-500/30 bg-green-500/10 px-3 py-2 text-xs font-semibold text-green-300 transition-colors hover:border-yellow-400/50 hover:text-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
          >
            <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ y: 14, opacity: 0, rotate: 25 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -14, opacity: 0, rotate: -25 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <Sun className="h-4 w-4 text-yellow-300" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ y: 14, opacity: 0, rotate: 25 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -14, opacity: 0, rotate: -25 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="hidden sm:inline">{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-yellow-400/50 bg-yellow-400/15 px-3.5 py-2 text-xs font-bold text-yellow-300 transition-all hover:bg-yellow-400 hover:text-[#04120c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 sm:text-sm"
          >
            <span>Đăng ký</span>
            <span className="rounded-md bg-yellow-400 px-1.5 py-0.5 text-[10px] font-extrabold text-[#04120c]">
              Còn {COURSE_CONFIG.remainingSlots}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
