import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import AmbientBackground from './components/AmbientBackground';
import AnnouncementBar from './components/AnnouncementBar';
import StarlightCursor from './components/StarlightCursor';
import RegistrationModal from './components/RegistrationModal';
import StickyCta from './components/StickyCta';
import NavbarSection from './sections/NavbarSection';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
import PainSolutionSection from './sections/PainSolutionSection';
import WhyDifferentSection from './sections/WhyDifferentSection';
import CurriculumSection from './sections/CurriculumSection';
import GiftsSection from './sections/GiftsSection';
import MidCtaBannerSection from './sections/MidCtaBannerSection';
import FooterSection from './sections/FooterSection';

// Lazy load các section bên dưới fold để tối ưu tốc độ tải ban đầu
const SocialProofSection = lazy(() => import('./sections/SocialProofSection'));
const InstructorSection = lazy(() => import('./sections/InstructorSection'));
const ScarcitySection = lazy(() => import('./sections/ScarcitySection'));
const FaqSection = lazy(() => import('./sections/FaqSection'));
const FinalCtaSection = lazy(() => import('./sections/FinalCtaSection'));

const SESSION_DISMISSED_KEY = 'mmo5a_modal_dismissed';
const SUBMITTED_KEY = 'mmo5a_lead_submitted';

function SectionFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-44 w-full animate-pulse rounded-3xl border border-green-500/15 bg-[#071d14]/50" />
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasDismissedOnce, setHasDismissedOnce] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [hasSubmitted, setHasSubmitted] = useState(() => {
    try {
      return (
        localStorage.getItem(SUBMITTED_KEY) === '1' ||
        sessionStorage.getItem(SUBMITTED_KEY) === '1'
      );
    } catch {
      return false;
    }
  });

  // Tự động bật Popup đăng ký sau ~0.8 giây khi vào trang (nếu chưa đóng & chưa gửi)
  useEffect(() => {
    if (hasDismissedOnce || hasSubmitted) return;

    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 800);

    return () => clearTimeout(timer);
  }, [hasDismissedOnce, hasSubmitted]);

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setHasDismissedOnce(true);
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, '1');
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }, []);

  const handleLeadSubmitted = useCallback(() => {
    setHasSubmitted(true);
    try {
      sessionStorage.setItem(SUBMITTED_KEY, '1');
      localStorage.setItem(SUBMITTED_KEY, '1');
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }, []);

  // Hiện Sticky CTA khi modal đang đóng (đặc biệt sau khi người dùng đã tắt popup)
  const showStickyCta = !isModalOpen && (hasDismissedOnce || !hasSubmitted);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden">
        <AmbientBackground theme={theme} />
        <StarlightCursor enabled={theme === 'dark'} />

        {/* Thanh thông báo khan hiếm ghim trên cùng */}
        <AnnouncementBar onOpenModal={handleOpenModal} />

        {/* 1. Navbar */}
        <NavbarSection
          onOpenModal={handleOpenModal}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          {/* 2. Hero */}
          <HeroSection onOpenModal={handleOpenModal} />

          {/* 3. Thanh số liệu */}
          <StatsSection />

          {/* 4. Nỗi đau -> Giải pháp */}
          <PainSolutionSection />

          {/* 5. Vì sao khác biệt */}
          <WhyDifferentSection />

          {/* 6. Lộ trình 6 module */}
          <CurriculumSection />

          {/* 7. Quà tặng khi đăng ký */}
          <GiftsSection />

          {/* Dải CTA nhắc khan hiếm giữa trang */}
          <MidCtaBannerSection onOpenModal={handleOpenModal} />

          {/* 8 - 12. Các section bên dưới fold (Lazy loaded) */}
          <Suspense fallback={<SectionFallback />}>
            <SocialProofSection />
            <InstructorSection />
            <ScarcitySection onOpenModal={handleOpenModal} />
            <FaqSection />
            <FinalCtaSection onSubmitted={handleLeadSubmitted} />
          </Suspense>
        </main>

        {/* 13. Footer */}
        <FooterSection />

        {/* Popup đăng ký giữ chỗ */}
        <RegistrationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSubmitted={handleLeadSubmitted}
        />

        {/* Nút CTA cố định sau khi đóng popup */}
        <StickyCta visible={showStickyCta} onClick={handleOpenModal} />
      </div>
    </MotionConfig>
  );
}
