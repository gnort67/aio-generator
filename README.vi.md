# AIO Generator

**AIO Generator** là bộ sưu tập công cụ tạo dữ liệu trực tuyến tất-cả-trong-một, nhanh và thân thiện với quyền riêng tư, dành cho lập trình viên, nhà thiết kế và kiểm thử viên. Mọi công cụ đều chạy hoàn toàn trên trình duyệt của bạn — không có backend, không cần tài khoản, không theo dõi.

Ngôn ngữ: [English](./README.md) | **Tiếng Việt**

---

## Tính năng

- **9 công cụ trong một bộ**
  1. **Tạo người dùng ngẫu nhiên** — hồ sơ người dùng giả chân thực (qua [API Ninjas](https://api-ninjas.com), gói miễn phí)
  2. **Tạo mật khẩu** — mật khẩu ngẫu nhiên mạnh, tuỳ chỉnh toàn diện kèm thước đo độ mạnh/entropy
  3. **Tạo thẻ Meta** — thẻ meta SEO, Open Graph & Twitter Card kèm xem trước kết quả tìm kiếm trực tiếp
  4. **Tạo UUID** — UUID chuẩn RFC-4122 phiên bản v4 (ngẫu nhiên) và v7 (theo thời gian)
  5. **Tạo dữ liệu giả** — bộ dữ liệu giả có cấu trúc (tên, email, địa chỉ, công ty…) xuất được dạng bảng/JSON/CSV
  6. **Tạo số ngẫu nhiên** — số nguyên hoặc thập phân trong khoảng tuỳ chỉnh, kèm thống kê tổng/trung bình
  7. **Tạo mã QR** — mã QR cho văn bản, URL, Wi-Fi, email, SMS, số điện thoại hoặc danh thiếp (vCard), tải về dạng PNG/SVG
  8. **Tạo màu ngẫu nhiên** — màu đơn lẻ hoặc bảng phối màu hài hoà (bổ túc, tương đồng, bộ ba, đơn sắc)
  9. **Tạo ảnh ngẫu nhiên** — ảnh giữ chỗ ngẫu nhiên theo danh mục (qua API Ninjas, gói miễn phí)

- **Giao diện song ngữ** — Tiếng Anh và Tiếng Việt, chuyển đổi bất cứ lúc nào, tự động nhận diện theo trình duyệt ở lần truy cập đầu tiên
- **Giao diện Sáng / Tối / Hệ thống** — ghi nhớ lựa chọn của bạn
- **Yêu thích** — ghim những công cụ bạn dùng nhiều nhất lên thanh điều hướng
- **Lịch sử** — lưu lại kết quả gần đây cho từng công cụ (lưu cục bộ, không gửi đi bất cứ đâu)
- **Sao chép / Xuất file** — sao chép chỉ với một cú nhấp, cùng với xuất JSON/CSV/TXT/PNG/SVG khi phù hợp
- **Có thể cài đặt như PWA** — thêm AIO Generator vào màn hình chính / máy tính và dùng các công cụ chính ngay cả khi ngoại tuyến
- **Responsive hoàn chỉnh** — trải nghiệm mượt mà từ điện thoại nhỏ đến màn hình máy tính lớn
- **Không dùng emoji** — sử dụng bộ icon nhất quán ([lucide-react](https://lucide.dev)) xuyên suốt thay thế
- **Ghi nhớ tuỳ chỉnh** — giao diện, ngôn ngữ, mục yêu thích, khoá API và lịch sử đều được lưu trong `localStorage` chỉ trên thiết bị của bạn

## Công nghệ sử dụng

- [React 19](https://react.dev) + [React Router](https://reactrouter.com)
- Công cụ build [Vite](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- JavaScript thuần (không dùng TypeScript)
- [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) (giao diện) + [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (giá trị được tạo) qua Google Fonts
- Bộ icon [lucide-react](https://lucide.dev)
- [`qrcode`](https://www.npmjs.com/package/qrcode) để tạo mã QR
- [API Ninjas](https://api-ninjas.com) cho công cụ Tạo người dùng ngẫu nhiên và Tạo ảnh ngẫu nhiên (gói miễn phí)

## Bắt đầu

### Yêu cầu

- [Node.js](https://nodejs.org) phiên bản 18 trở lên
- npm (đi kèm với Node.js)

### Cài đặt

```bash
# 1. Giải nén dự án rồi di chuyển vào thư mục
cd aio-generator

# 2. Cài đặt các gói phụ thuộc
npm install

# 3. Khởi chạy máy chủ phát triển cục bộ
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`.

### Build cho production

```bash
npm run build
```

Trang tĩnh đã tối ưu sẽ được tạo trong thư mục `dist/`. Bạn có thể xem trước cục bộ bằng:

```bash
npm run preview
```

Vì ứng dụng dùng router dạng hash và chỉ dùng đường dẫn tài nguyên tương đối, nội dung trong `dist/` có thể được triển khai **như file tĩnh trên bất kỳ hosting nào** (Nginx, Apache, GitHub Pages, Netlify, Vercel static, S3, v.v.) mà không cần cấu hình rewrite đặc biệt nào từ server.

## Sử dụng các công cụ dùng API Ninjas

Công cụ **Tạo người dùng ngẫu nhiên** và **Tạo ảnh ngẫu nhiên** gọi trực tiếp API miễn phí của [API Ninjas](https://api-ninjas.com) ngay từ trình duyệt của bạn. Để sử dụng:

1. Tạo tài khoản miễn phí tại [api-ninjas.com/register](https://api-ninjas.com/register).
2. Sao chép khoá API từ bảng điều khiển API Ninjas của bạn.
3. Trong AIO Generator, mở **Cài đặt** (biểu tượng bánh răng) → **API Ninjas** → dán khoá của bạn → **Lưu**.

Khoá API của bạn chỉ được lưu trong `localStorage` của trình duyệt — không bao giờ được gửi tới bất kỳ máy chủ nào khác ngoài `api.api-ninjas.com`, và không bao giờ được đóng gói trong ứng dụng hay chia sẻ với bất kỳ ai.

> 7 công cụ còn lại hoạt động hoàn toàn ngoại tuyến, không cần khoá API.

## Cấu trúc dự án

```
aio-generator/
├── public/                 # Tài nguyên tĩnh: icon, favicon, manifest, service worker
├── src/
│   ├── components/
│   │   ├── layout/          # Khung ứng dụng: Sidebar, Topbar, MobileNav, modal Cài đặt, Footer
│   │   └── ui/               # Thành phần giao diện dùng chung: Button, Form, CopyButton…
│   ├── context/             # Theme, Ngôn ngữ, Cài đặt (khoá API/yêu thích/lịch sử), Toast
│   ├── i18n/                # Từ điển dịch en.json / vi.json
│   ├── lib/                 # Hàm hỗ trợ random/crypto, client API, danh sách công cụ, dữ liệu giả
│   ├── pages/                # Mỗi công cụ một trang + Trang chủ + NotFound
│   ├── App.jsx               # Thiết lập Router & Provider
│   ├── index.css             # Token theme Tailwind v4 & style nền tảng
│   └── main.jsx               # Điểm khởi chạy, đăng ký service worker
├── index.html
├── vite.config.js
└── package.json
```

## Ghi chú triển khai

- Ứng dụng dùng `HashRouter`, nên không cần cấu hình rewrite phía server — hoạt động ngay trên bất kỳ hosting tĩnh nào, kể cả khi phục vụ từ một thư mục con.
- `vite.config.js` đặt `base: './'` để mọi URL tài nguyên đã build đều là đường dẫn tương đối.
- Manifest PWA và service worker (`public/manifest.webmanifest`, `public/sw.js`) cho phép hiển thị lời nhắc "Thêm vào màn hình chính" / "Cài đặt ứng dụng" và lưu cache ngoại tuyến cơ bản cho phần khung ứng dụng.

## Quyền riêng tư

AIO Generator không chạy bất kỳ backend nào và không thu thập dữ liệu phân tích. Mọi thứ (giao diện, ngôn ngữ, khoá API, mục yêu thích, lịch sử) chỉ được lưu trong `localStorage` của trình duyệt bạn. Bạn có thể xoá toàn bộ dữ liệu cục bộ bất cứ lúc nào tại **Cài đặt → Dữ liệu & quyền riêng tư → Xoá toàn bộ dữ liệu cục bộ**.

## Giấy phép

MIT — tự do sử dụng, chỉnh sửa và phân phối.

## Ghi công

- **Tác giả:** gnort67
- **Được xây dựng với sự hỗ trợ của:** [Claude](https://claude.com) (Anthropic)
- Dữ liệu người dùng ngẫu nhiên & ảnh ngẫu nhiên được cung cấp bởi [API Ninjas](https://api-ninjas.com)
