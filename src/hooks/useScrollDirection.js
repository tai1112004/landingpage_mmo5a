import { useEffect, useRef, useState } from 'react';

/**
 * Theo dõi hướng cuộn trang để ẩn/hiện Navbar mượt mà.
 * Luôn hiển thị khi ở gần đầu trang (< 80px) hoặc khi cuộn lên.
 */
export function useScrollDirection(threshold = 10) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (currentY < 80) {
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      const diff = currentY - lastScrollY.current;
      if (Math.abs(diff) < threshold) return;

      setIsVisible(diff < 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return { isVisible, isScrolled };
}
