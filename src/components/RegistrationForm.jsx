import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { INTEREST_OPTIONS, MODE_OPTIONS } from '../data/courseData';
import { submitLead } from '../utils/submitLead';
import { trackEvent } from '../utils/tracking';
import PrimaryButton from './PrimaryButton';

const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ tên đầy đủ (tối thiểu 2 ký tự).'),
  phone: z
    .string()
    .trim()
    .regex(/^0\d{9}$/, 'Số điện thoại/Zalo phải gồm đúng 10 chữ số và bắt đầu bằng số 0.'),
  interest: z.string().min(1, 'Vui lòng chọn mảng kiến thức bạn quan tâm.'),
  mode: z.enum(['Offline Hà Đông', 'Online'], {
    errorMap: () => ({ message: 'Vui lòng chọn hình thức học.' }),
  }),
  website_url: z.string().optional(), // Honeypot chống spam
});

/**
 * Form đăng ký dùng chung cho cả Popup Modal và Section CTA cuối trang.
 */
export default function RegistrationForm({
  source = 'popup',
  onSuccess,
  idPrefix = 'form',
}) {
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      interest: INTEREST_OPTIONS[0],
      mode: MODE_OPTIONS[0],
      website_url: '',
    },
  });

  const selectedMode = watch('mode');

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      await submitLead({ ...data, source });
      trackEvent('lead_submit', {
        source,
        interest: data.interest,
        mode: data.mode,
      });
      setIsSubmitted(true);
      onSuccess?.(data);
    } catch (err) {
      setSubmitError(
        err?.message || 'Có lỗi kết nối khi gửi thông tin. Bạn vui lòng thử lại hoặc nhắn Zalo nhé!'
      );
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center rounded-2xl border border-green-500/30 bg-green-950/40 px-5 py-8 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 ring-1 ring-green-400/40">
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 text-green-400"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M8 18.5L15 25.5L28 11.5"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-bold text-white">Đã ghi nhận giữ chỗ thành công!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">
          Đội ngũ MMO5A sẽ liên hệ qua Zalo/SĐT của bạn trong thời gian sớm nhất để xác nhận lịch
          học và tư vấn lộ trình phù hợp.
        </p>
        <button
          type="button"
          onClick={() => {
            reset();
            setIsSubmitted(false);
          }}
          className="mt-5 text-xs font-medium text-green-300 underline underline-offset-4 hover:text-yellow-300"
        >
          Đăng ký thêm cho người khác
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot field ẩn chống bot spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website_url')}
        />
      </div>

      {/* Họ tên */}
      <div>
        <label
          htmlFor={`${idPrefix}-fullName`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
        >
          Họ và tên <span className="text-yellow-400">*</span>
        </label>
        <input
          id={`${idPrefix}-fullName`}
          type="text"
          autoComplete="name"
          placeholder="Ví dụ: Nguyễn Văn An"
          aria-invalid={Boolean(errors.fullName)}
          className="min-h-[46px] w-full rounded-xl border border-green-500/25 bg-[#04120c]/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          {...register('fullName')}
        />
        {errors.fullName && (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Số điện thoại / Zalo */}
      <div>
        <label
          htmlFor={`${idPrefix}-phone`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
        >
          Số điện thoại / Zalo <span className="text-yellow-400">*</span>
        </label>
        <input
          id={`${idPrefix}-phone`}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="09xxxxxxxx (10 chữ số)"
          aria-invalid={Boolean(errors.phone)}
          className="min-h-[46px] w-full rounded-xl border border-green-500/25 bg-[#04120c]/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          {...register('phone')}
        />
        {errors.phone && (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* Mảng quan tâm */}
      <div>
        <label
          htmlFor={`${idPrefix}-interest`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
        >
          Mảng quan tâm nhất
        </label>
        <select
          id={`${idPrefix}-interest`}
          aria-invalid={Boolean(errors.interest)}
          className="min-h-[46px] w-full rounded-xl border border-green-500/25 bg-[#04120c]/90 px-4 py-2.5 text-sm text-white transition-colors focus:border-yellow-400 focus:outline-none focus:ring-1 focus:ring-yellow-400"
          {...register('interest')}
        >
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#071d14] text-white">
              {option}
            </option>
          ))}
        </select>
        {errors.interest && (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.interest.message}
          </p>
        )}
      </div>

      {/* Hình thức học */}
      <div>
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">
          Hình thức học
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          {MODE_OPTIONS.map((option) => {
            const active = selectedMode === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setValue('mode', option, { shouldValidate: true })}
                aria-pressed={active}
                className={`min-h-[46px] rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border-yellow-400 bg-yellow-400/15 text-yellow-300 shadow-[0_0_20px_-6px_rgba(250,204,21,0.45)]'
                    : 'border-green-500/25 bg-[#04120c]/60 text-slate-300 hover:border-green-400/50 hover:text-white'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.mode && (
          <p role="alert" className="mt-1.5 text-xs text-rose-400">
            {errors.mode.message}
          </p>
        )}
      </div>

      {/* Thông báo lỗi nếu gửi thất bại */}
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2.5 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{submitError}</span>
        </div>
      )}

      <PrimaryButton type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang gửi đăng ký...
          </>
        ) : (
          <>
            Giữ chỗ lớp khai giảng
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </PrimaryButton>

      <p className="text-center text-[11px] text-slate-400">
        Thông tin của bạn được bảo mật. Không spam, chỉ tư vấn đúng nhu cầu học.
      </p>
    </form>
  );
}
