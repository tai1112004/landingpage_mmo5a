import { motion } from 'framer-motion';
import { Calendar, Globe, MapPin, MessageCircle, PhoneCall, Send } from 'lucide-react';
import { COURSE_CONFIG } from '../data/courseData';
import RegistrationForm from '../components/RegistrationForm';

/**
 * Section 12: CTA cuối trang với Form inline (dùng lại RegistrationForm) + Zalo/Messenger/Gọi điện + ai5.vn.
 */
export default function FinalCtaSection({ onSubmitted }) {
  return (
    <section id="dang-ky" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card grid gap-8 rounded-3xl border-green-400/30 p-6 shadow-glow-green sm:p-10 lg:grid-cols-12 lg:gap-10"
        >
          {/* Cột trái: Thông tin lớp & kênh liên hệ nhanh */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/35 bg-yellow-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-yellow-300">
                Đăng ký tư vấn & giữ chỗ
              </span>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                Sẵn sàng bắt đầu bài bản cùng{' '}
                <span className="text-gradient-gold">{COURSE_CONFIG.brandName}</span>?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Để lại thông tin bên cạnh hoặc nhắn trực tiếp qua Zalo/Messenger để được tư vấn lộ
                trình phù hợp với mục tiêu hiện tại của bạn.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>
                    <strong className="text-white">Địa điểm:</strong> {COURSE_CONFIG.location}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>
                    <strong className="text-white">Lịch học:</strong> {COURSE_CONFIG.schedule}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  <span>
                    <strong className="text-white">Website chính thức:</strong>{' '}
                    <a
                      href={COURSE_CONFIG.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-200"
                    >
                      {COURSE_CONFIG.websiteDisplay}
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            {/* Các nút liên hệ nhanh Zalo / Messenger / Gọi điện */}
            <div className="mt-8 border-t border-green-500/15 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hoặc kết nối trực tiếp
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={COURSE_CONFIG.contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-xs font-bold text-green-300 transition-colors hover:border-green-400 hover:bg-green-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Nhắn Zalo</span>
                </a>
                <a
                  href={COURSE_CONFIG.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-xs font-bold text-green-300 transition-colors hover:border-green-400 hover:bg-green-500/20"
                >
                  <Send className="h-4 w-4" />
                  <span>Facebook</span>
                </a>
                <a
                  href={COURSE_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-yellow-400/35 bg-yellow-400/10 px-4 py-2.5 text-xs font-bold text-yellow-300 transition-colors hover:border-yellow-400 hover:bg-yellow-400/20"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Gọi trực tiếp</span>
                </a>
              </div>
              <p className="mt-2.5 text-[11px] text-slate-400">
                Hotline: {COURSE_CONFIG.contact.phoneDisplay}
              </p>
            </div>
          </div>

          {/* Cột phải: Form đăng ký inline */}
          <div className="rounded-2xl border border-green-500/20 bg-[#04120c]/75 p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-white">Đăng ký giữ chỗ ngay</h3>
              <span className="rounded-full bg-yellow-400/15 px-3 py-1 text-xs font-bold text-yellow-300">
                Còn {COURSE_CONFIG.remainingSlots}/{COURSE_CONFIG.maxStudents} chỗ
              </span>
            </div>
            <RegistrationForm
              idPrefix="inline"
              source="final-cta-inline"
              onSuccess={onSubmitted}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
