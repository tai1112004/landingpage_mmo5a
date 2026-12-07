import { useEffect, useState } from 'react';

/**
 * Hook đếm ngược tới thời điểm khai giảng (targetISO).
 * Tự động cập nhật mỗi giây và dừng sạch sẽ khi unmount.
 */
export function useCountdown(targetISO) {
  const calculateTimeLeft = () => {
    const targetTime = new Date(targetISO).getTime();
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(targetTime) || diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isExpired: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetISO]);

  return timeLeft;
}
