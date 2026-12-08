import { useEffect, useRef, useState } from 'react';

/**
 * Hook quản lý giao diện Tối (dark) / Sáng (light).
 * Mặc định luôn vào trang ở giao diện Tối, chuyển sang Sáng khi người dùng bấm nút so sánh.
 */
export function useTheme() {
  const [theme, setTheme] = useState('dark');
  const transitionTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('theme-light');
    } else {
      root.classList.remove('theme-light');
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 780);

    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
}
