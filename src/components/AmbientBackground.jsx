import { motion } from 'framer-motion';

/**
 * Nền động tinh tế: lưới mờ + các đốm sáng emerald/vàng trôi chậm bằng transform & opacity (60fps).
 */
export default function AmbientBackground({ theme = 'dark' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04120c]"
    >
      {/* Lớp nền sáng chuyển opacity mượt mà (vì CSS không transition trực tiếp linear-gradient) */}
      <div
        className={`absolute inset-0 bg-gradient-to-b from-[#f4faf7] via-[#eaf5ef] to-[#f6fbf8] transition-opacity duration-700 ease-out ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Lưới kỹ thuật mờ */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Đốm sáng xanh neon góc trên trái */}
      <motion.div
        animate={{
          x: [0, 35, -15, 0],
          y: [0, 25, -20, 0],
          opacity: [0.22, 0.34, 0.22],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-[120px] will-change-transform"
      />

      {/* Đốm sáng vàng ấm góc phải giữa */}
      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, -35, 15, 0],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-yellow-400/15 blur-[130px] will-change-transform"
      />

      {/* Đốm sáng xanh ngọc phía dưới */}
      <motion.div
        animate={{
          x: [0, 20, -25, 0],
          y: [0, -20, 25, 0],
          opacity: [0.16, 0.28, 0.16],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full bg-green-500/15 blur-[130px] will-change-transform"
      />
    </div>
  );
}
