import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Monitor, Quote, X, ZoomIn } from 'lucide-react';
import { SOCIAL_PROOF_DATA } from '../data/courseData';
import SectionHeader from '../components/SectionHeader';

/**
 * Section 8: Bằng chứng xã hội
 * - Carousel nhận xét (kéo/vuốt trên mobile + nút điều hướng)
 * - Bộ 5 ảnh chụp phản hồi Zalo thực tế (bấm vào để phóng to đọc rõ)
 */
export default function SocialProofSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);
  const items = SOCIAL_PROOF_DATA.testimonials;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50) handleNext();
    else if (info.offset.x > 50) handlePrev();
  };

  // Đóng lightbox bằng phím Esc
  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const current = items[activeIndex];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={SOCIAL_PROOF_DATA.eyebrow}
          title={SOCIAL_PROOF_DATA.title}
          subtitle={SOCIAL_PROOF_DATA.subtitle}
        />

        {/* Testimonial Carousel */}
        <div className="mt-10">
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-9">
            <Quote className="h-9 w-9 text-yellow-400/40" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="mt-4 cursor-grab active:cursor-grabbing"
              >
                <p className="text-base leading-relaxed text-slate-100 sm:text-lg">
                  {current.quote}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-green-500/15 pt-5">
                  <div>
                    <p className="text-base font-bold text-white">{current.name}</p>
                    <p className="text-xs text-slate-400">{current.role}</p>
                  </div>
                  <span className="rounded-full border border-green-400/30 bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-300">
                    {current.tag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Điều hướng carousel */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Xem nhận xét ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-yellow-400' : 'w-2.5 bg-green-500/30'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Nhận xét trước"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/25 bg-[#04120c]/70 text-slate-200 transition-colors hover:border-yellow-400/50 hover:text-yellow-300"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Nhận xét tiếp theo"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/25 bg-[#04120c]/70 text-slate-200 transition-colors hover:border-yellow-400/50 hover:text-yellow-300"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hình ảnh lớp học thực tế (Offline Hà Đông & Online) */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-extrabold text-white sm:text-lg">
              Không khí lớp học thực tế (Offline Hà Đông & Online)
            </h3>
            <span className="text-xs font-medium text-green-300">
              Bấm vào ảnh để xem rõ chi tiết
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SOCIAL_PROOF_DATA.classPhotos.map((photo, idx) => {
              const isOffline = photo.mode.includes('Offline');
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      imageUrl: photo.imageUrl,
                      student: photo.title,
                      caption: photo.caption,
                    })
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-green-500/20 bg-[#04120c]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      width={480}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold shadow-sm ${
                        isOffline
                          ? 'bg-yellow-400 text-[#04120c]'
                          : 'border border-green-400/50 bg-[#04120c]/85 text-green-300'
                      }`}
                    >
                      {isOffline ? (
                        <MapPin className="h-3 w-3" />
                      ) : (
                        <Monitor className="h-3 w-3" />
                      )}
                      {photo.mode}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#04120c]/80 text-yellow-300 ring-1 ring-yellow-400/40 transition-transform group-hover:scale-110">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-3 px-1 pb-1">
                    <p className="text-sm font-bold text-white">{photo.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bộ ảnh chụp tin nhắn phản hồi thực tế: chạy ngang vô hạn, di chuột vào là dừng */}
        <div className="marquee-wrapper relative mt-8 overflow-hidden py-2">
          <div
            className={`marquee-track gap-4 ${lightboxItem ? 'is-paused' : ''}`}
          >
            {[...SOCIAL_PROOF_DATA.feedbackGallery, ...SOCIAL_PROOF_DATA.feedbackGallery].map(
              (item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Xem phản hồi của ${item.student}`}
                  className="glass-card glass-card-hover group flex w-[180px] shrink-0 flex-col overflow-hidden rounded-2xl p-2.5 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 sm:w-[220px]"
                >
                  <div className="relative aspect-[9/15] w-full overflow-hidden rounded-xl border border-green-500/20 bg-[#04120c]">
                    <img
                      src={item.imageUrl}
                      alt={`Phản hồi của học viên ${item.student}`}
                      width={220}
                      height={366}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#04120c]/80 text-yellow-300 opacity-90 ring-1 ring-yellow-400/40 transition-transform group-hover:scale-110">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-2.5 px-1 pb-1">
                    <p className="text-xs font-bold text-white sm:text-sm">{item.student}</p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
                      {item.caption}
                    </p>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Lightbox xem ảnh tin nhắn rõ nét */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Phản hồi của học viên ${lightboxItem.student}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl border border-green-500/30 bg-[#04120c] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Đóng ảnh phản hồi"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#04120c]/90 text-white ring-1 ring-white/20 hover:text-yellow-300"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightboxItem.imageUrl}
                alt={`Phản hồi chi tiết của học viên ${lightboxItem.student}`}
                className="max-h-[78vh] w-auto rounded-xl object-contain"
              />
              <p className="mt-2.5 text-center text-xs font-semibold text-green-300">
                {lightboxItem.student} — {lightboxItem.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
