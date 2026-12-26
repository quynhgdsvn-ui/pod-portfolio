# POD Designer Portfolio

Trang web portfolio responsive dành cho **Print-on-Demand (POD) Designer**, lấy cảm hứng từ phong cách dark/light tương phản mạnh, typography siêu đậm, hiệu ứng cuộn stroke-to-fill, sticky stacking cards và gallery marquee.

## Cách thay ảnh & thông tin thật của bạn (cực nhanh)

1. **Đổi tên, email, dịch vụ, dự án, link mạng xã hội:**
   - Mở file `js/portfolio-data.js` và chỉnh các trường có chú thích tiếng Việt sẵn.
2. **Đổi ảnh sản phẩm POD của bạn:**
   - Thay trực tiếp ảnh trong thư mục `assets/images/` (giữ nguyên tên file hoặc sửa đường dẫn trong `js/portfolio-data.js`):
     - `hero-avatar.png` — Ảnh đại diện / nhân vật 3D ở Hero
     - `p1-main.png`, `p1-sub1.png`, `p1-sub2.png` — Bộ 3 ảnh Dự án 01
     - `p2-main.png`, `p2-sub1.png`, `p2-sub2.png` — Bộ 3 ảnh Dự án 02
     - `p3-main.png`, `p3-sub1.png`, `p3-sub2.png` — Bộ 3 ảnh Dự án 03
     - `gallery-varsity.png` — Ảnh bổ sung trên thanh chạy ngang Gallery
3. **Nhận tin nhắn thật từ form Contact:**
   - Tạo form miễn phí tại [Formspree.io](https://formspree.io) và dán link endpoint vào `formspreeEndpoint` trong `js/portfolio-data.js`.

## Cách Publish miễn phí cho người khác xem
- **Netlify Drop:** Kéo thả nguyên thư mục `pod-portfolio` lên `https://app.netlify.com/drop` -> có link ngay lập tức.
- **Vercel / Cloudflare Pages:** Upload hoặc kết nối GitHub repo chứa thư mục này (không cần bước build, output directory = `.`).
