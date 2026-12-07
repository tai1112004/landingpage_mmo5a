import { motion } from 'framer-motion';

/**
 * Nút CTA chính với hiệu ứng ánh sáng quét (shine) và scale mượt khi hover/tap.
 * Đảm bảo chiều cao tối thiểu 44px cho thao tác chạm trên mobile.
 */
export default function PrimaryButton({
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  variant = 'gold',
  ...props
}) {
  const baseStyles =
    'relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#04120c] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base';

  const variantStyles =
    variant === 'gold'
      ? 'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-300 text-[#04120c] shadow-glow-gold hover:shadow-[0_0_40px_-2px_rgba(250,204,21,0.55)]'
      : 'bg-gradient-to-r from-green-500 to-emerald-400 text-[#04120c] shadow-glow-green hover:shadow-[0_0_36px_-2px_rgba(34,197,94,0.5)]';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {/* Vệt sáng lướt nhẹ */}
      {!disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
