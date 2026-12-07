import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MapPin,
  Play,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { COURSE_CONFIG, HERO_DATA } from '../data/courseData';
import PrimaryButton from '../components/PrimaryButton';
import SeatVisualizer from '../components/SeatVisualizer';

/**
 * Section 2: Hero 2 cột trên desktop, 1 cột trên mobile.
 * Hiệu ứng vào trang theo từng lớp + parallax nhẹ ở khối minh họa.
 */
export default function HeroSection({ onOpenModal }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Parallax nhẹ bằng transform (60fps)
  const illustrationY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44 lg:pb-28 lg:pt-48"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Cột trái: Nội dung chính */}
        <div className="lg:col-span-7">
          {/* Lớp 1: Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-yellow-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{COURSE_CONFIG.heroBadge}</span>
          </motion.div>

          {/* Lớp 2: Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[clamp(1.95rem,4.5vw,3.35rem)] font-extrabold leading-[1.15] tracking-tight text-white"
          >
            Từ con số 0 đến{' '}
            <span className="text-gradient-gold">kiếm tiền online thật</span>, có người cầm tay
            chỉ việc
          </motion.h1>

          {/* Lớp 3: Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex items-start gap-2 text-base font-semibold leading-snug text-green-300 sm:items-center sm:text-lg"
          >
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400 sm:mt-0" />
            <span>{HERO_DATA.subHeadline}</span>
          </motion.p>

          {/* Điểm nhấn ngắn */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 space-y-2.5 text-sm text-slate-300 sm:text-base"
          >
            {HERO_DATA.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>

          {/* Lớp 4: 2 nút CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <PrimaryButton onClick={onOpenModal} className="w-full sm:w-auto">
              <span>{HERO_DATA.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>

            <a
              href="#lo-trinh"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-green-500/35 bg-green-950/40 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-green-400/60 hover:bg-green-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 sm:w-auto sm:text-base"
            >
              <Play className="h-4 w-4 text-green-400" />
              <span>{HERO_DATA.secondaryCta}</span>
            </a>
          </motion.div>

          {/* Thanh trực quan 5 suất học (3 đã giữ - 2 còn trống) ngay trên Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl"
          >
            <SeatVisualizer compact />
          </motion.div>
        </div>

        {/* Cột phải: Khối minh họa động (card nổi lơ lửng) */}
        <motion.div
          style={{ y: illustrationY }}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Hào quang nền sau khối minh họa */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-green-500/20 via-emerald-400/10 to-yellow-400/20 blur-2xl"
          />

          <div className="glass-card relative rounded-3xl p-5 sm:p-6">
            {/* Header card dashboard minh họa */}
            <div className="flex items-center justify-between border-b border-green-500/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Mô hình thực chiến</p>
                  <p className="text-sm font-bold text-white">Ads • SEO AI • Automation</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2.5 py-1 text-[11px] font-bold text-green-300">
                <TrendingUp className="h-3 w-3" />
                Live Case
              </span>
            </div>

            {/* Biểu đồ cột tăng trưởng minh họa */}
            <div className="mt-5 rounded-2xl border border-green-500/15 bg-[#04120c]/70 p-4">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="text-slate-400">Hiệu suất chiến dịch & Traffic</span>
                <span className="font-semibold text-yellow-300">Tối ưu theo dữ liệu</span>
              </div>
              <div className="flex h-28 items-end gap-2.5 pt-2">
                {[28, 42, 38, 56, 68, 84, 96].map((height, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.55 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ height: `${height}%`, transformOrigin: 'bottom' }}
                    className={`flex-1 rounded-t-lg ${
                      idx >= 5
                        ? 'bg-gradient-to-t from-yellow-500 to-yellow-300 shadow-glow-gold'
                        : 'bg-gradient-to-t from-green-700/70 to-green-400/80'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 3 badge nền tảng Google / Meta / YouTube */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { name: 'Google Ads', sub: 'Search & SEO', color: 'text-yellow-300' },
                { name: 'Meta Ads', sub: 'FB & Reels', color: 'text-green-300' },
                { name: 'YouTube', sub: 'Video & Reup', color: 'text-emerald-300' },
              ].map((platform, idx) => (
                <motion.div
                  key={platform.name}
                  animate={{ y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
                  transition={{
                    duration: 4 + idx,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rounded-xl border border-green-500/20 bg-[#071d14]/80 p-3 text-center"
                >
                  <p className={`text-xs font-extrabold ${platform.color}`}>{platform.name}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{platform.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Card nhỏ nổi phía dưới */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center justify-between rounded-2xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-3"
            >
              <div>
                <p className="text-xs font-semibold text-yellow-200">Lớp giới hạn sĩ số</p>
                <p className="text-sm font-extrabold text-white">
                  Còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} chỗ khai giảng
                </p>
              </div>
              <span className="rounded-lg bg-yellow-400 px-2.5 py-1 text-xs font-extrabold text-[#04120c]">
                1 kèm 1
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
