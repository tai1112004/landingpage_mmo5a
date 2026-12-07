/**
 * HÀM GỬI DỮ LIỆU ĐĂNG KÝ (LEAD SUBMISSION)
 *
 * Hướng dẫn tích hợp Google Apps Script / Google Sheets / Webhook:
 * 1. Tạo Google Sheet -> Extensions -> Apps Script -> dán hàm doPost(e) nhận JSON hoặc FormData.
 * 2. Deploy -> New deployment -> Web app -> Who has access: Anyone -> copy URL.
 * 3. Dán URL đó vào file `.env` với biến `VITE_FORM_ENDPOINT=https://script.google.com/macros/s/.../exec`.
 * 4. Lưu ý với Google Apps Script: nếu gặp CORS khi gửi `application/json`, bạn có thể gửi
 *    `Content-Type: text/plain;charset=utf-8` (Apps Script vẫn đọc được `JSON.parse(e.postData.contents)`).
 */
export async function submitLead(payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();

  // Honeypot check: nếu bot tự điền trường ẩn thì bỏ qua âm thầm
  if (payload.website_url) {
    return { ok: true, skipped: true };
  }

  const cleanPayload = {
    fullName: payload.fullName.trim(),
    phone: payload.phone.trim(),
    interest: payload.interest,
    mode: payload.mode,
    source: payload.source || 'landing-page-mmo5a',
    submittedAt: new Date().toISOString(),
  };

  // Nếu chưa cấu hình VITE_FORM_ENDPOINT trong .env -> chạy chế độ mô phỏng ở môi trường dev
  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.warn(
        '[submitLead] Chưa cấu hình VITE_FORM_ENDPOINT trong .env. Đang mô phỏng gửi thành công:',
        cleanPayload
      );
      await new Promise((resolve) => setTimeout(resolve, 800));
      return { ok: true, demo: true };
    }
    throw new Error('Chưa cấu hình địa chỉ nhận dữ liệu (VITE_FORM_ENDPOINT).');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      // Dùng text/plain giúp tương thích tốt với Google Apps Script Web App tránh preflight CORS
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(cleanPayload),
  });

  if (!response.ok) {
    throw new Error(`Gửi đăng ký thất bại (mã lỗi ${response.status}). Vui lòng thử lại.`);
  }

  return { ok: true };
}
