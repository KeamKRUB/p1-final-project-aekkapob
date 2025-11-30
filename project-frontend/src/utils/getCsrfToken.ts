export function getCsrfToken() {
  // ฟังก์ชันนี้จะทำงานฝั่ง Client (browser) เท่านั้น
  if (typeof document === 'undefined') {
    return null;
  }

  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i].trim();
    // ค้นหา Cookie ที่ชื่อ "XSRF-TOKEN" ที่ Spring Boot ส่งมา
    if (cookie.startsWith('XSRF-TOKEN=')) {
      return cookie.substring('XSRF-TOKEN='.length, cookie.length);
    }
  }
  return null; // ไม่พบ Token
}