/**
 * Hàm theo dõi sự kiện chuyển đổi (GA4 & Facebook Pixel).
 * Chỉ cần bật script trong index.html, hàm này sẽ tự động bắn sự kiện tương ứng.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  // Google Analytics 4 (gtag)
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // Facebook Pixel (fbq)
  if (typeof window.fbq === 'function') {
    if (eventName === 'lead_submit') {
      window.fbq('track', 'Lead', params);
    } else {
      window.fbq('trackCustom', eventName, params);
    }
  }

  if (import.meta.env.DEV) {
    console.info(`[Tracking] ${eventName}`, params);
  }
}
