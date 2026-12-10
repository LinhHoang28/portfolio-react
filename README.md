# Portfolio Cá Nhân – Đặng Hoàng Linh (`LinhHoang28`)

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)
![Oxlint](https://img.shields.io/badge/Linter-Oxlint-f59e0b)
![i18n](https://img.shields.io/badge/i18n-VI%20%7C%20EN-10b981)

Ứng dụng web portfolio cá nhân (SPA) của sinh viên ngành **Vật lý Kỹ thuật – Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (VNU-HCMUS)**, giới thiệu các dự án thuộc lĩnh vực hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển giao diện web với React.

- **Live Demo:** `https://portfolio-react-linhhoang28.vercel.app/`
- **Repository:** `https://github.com/LinhHoang28/portfolio-react`

## Tính năng nổi bật

- **Điều hướng SPA & Trang chi tiết dự án:** Tổ chức định tuyến phía client bằng React Router (`/`, `/projects/:slug`, trang `404`), hỗ trợ cuộn mượt tới từng section (`#hash`), tự động cuộn về đầu trang khi chuyển route và tôn trọng thiết lập `prefers-reduced-motion`.
- **Phân nhóm, lọc & tìm kiếm dự án thời gian thực:** Phân loại dự án theo 6 nhóm chuyên môn (`Embedded & Hardware`, `Simulation`, `Machine Learning & Data`, `Signal & Image Processing`, `Software Engineering`, `Web`), tính toán số lượng thẻ bằng `useMemo` và lọc từ khoá với độ trễ debounce `300ms`.
- **Biểu đồ đo lường cảm biến SVG tương tác:** Tự dựng biểu đồ đường bằng SVG thuần cho dữ liệu cảm biến (nhiệt độ LM35, cường độ sáng LDR), cho phép điều chỉnh số điểm hiển thị qua thanh trượt, xem tooltip bằng chuột hoặc điều hướng bàn phím (`Tab`), kèm thống kê tự động `Min / Trung bình / Max`.
- **Tích hợp GitHub API kèm bộ nhớ đệm offline:** Lọc repository theo danh sách cho phép (`portfolio-react`, `finance_planner`), áp dụng chiến lược *stale-while-revalidate* lưu `localStorage` trong 1 giờ, ngắt request quá `5 giây` bằng `AbortController` và hiển thị huy hiệu `Dữ liệu offline` khi mất kết nối.
- **Form liên hệ đa chế độ & chống spam:** Controlled form kiểm tra hợp lệ từng trường khi rời ô (`onBlur`) và khi gửi (`onSubmit`), tự động lưu bản nháp vào `localStorage`, hỗ trợ gửi qua API endpoint (`VITE_CONTACT_ENDPOINT`) hoặc tự động chuyển sang `mailto:` (`VITE_CONTACT_EMAIL`), tích hợp honeypot và thời gian chờ `30 giây` giữa hai lần gửi.
- **Song ngữ Việt/Anh & Giao diện Sáng/Tối:** Chuyển đổi tức thì giữa `vi` và `en` qua Context API (đồng bộ 108 khoá dịch); hỗ trợ Light/Dark mode bằng CSS Design Tokens kết hợp inline script trong `index.html` để loại bỏ hiện tượng nháy màn hình (FOUC) khi tải trang.

---

## Công nghệ sử dụng

| Nhóm | Công nghệ / Công cụ | Vai trò trong dự án |
| :--- | :--- | :--- |
| **Core & Routing** | React 19, React Router DOM | Xây dựng giao diện component và điều hướng SPA |
| **Build Tool** | Vite 8 | Môi trường phát triển nhanh và đóng gói code-splitting |
| **Styling & Theme** | Tailwind CSS v4, CSS Design Tokens | Hệ thống màu sắc, khoảng cách và chuyển đổi Light/Dark mode |
| **Chất lượng mã nguồn** | Oxlint, Node.js Script (`check-i18n.mjs`) | Kiểm tra quy tắc code và đối chiếu khoá dịch đa ngôn ngữ |
| **Tối ưu tài nguyên** | AVIF / WebP, PWA Icons | Giảm dung lượng hình ảnh dự án và hỗ trợ biểu tượng đa thiết bị |

---

## Cấu trúc dự án

```text
portfolio-react/
├── public/
│   ├── images/projects/      # Ảnh dự án đã tối ưu định dạng (.avif, .webp, .jpg)
│   └── _redirects            # Cấu hình rewrite route SPA cho Netlify
├── scripts/
│   └── check-i18n.mjs        # Script kiểm tra khớp 108 khoá dịch giữa vi và en
├── src/
│   ├── components/           # Các component giao diện (Header, Hero, LineChart, GitHubRepos, ContactForm...)
│   ├── context/              # ThemeContext, LanguageContext và store quản lý trạng thái
│   ├── data/                 # Dữ liệu tĩnh (profile, education, skills, projects, tagGroups, repos, measurements)
│   ├── hooks/                # Custom hooks (useGithubRepos, useDebounce, useLocalStorage, useActiveSection...)
│   ├── i18n/                 # Từ điển bản dịch song ngữ vi / en (translations.js)
│   ├── lib/                  # Tiện ích xử lý GitHub API và validate form (github.js, contactForm.js)
│   ├── pages/                # Các trang chính (HomePage, ProjectDetailPage, NotFoundPage)
│   ├── services/             # Tầng gọi dịch vụ gửi liên hệ (contact.js)
│   ├── styles/               # Định nghĩa biến màu và design tokens (tokens.css)
│   ├── App.jsx               # Cấu hình Routes, Suspense, lazy loading và ScrollManager
│   └── main.jsx              # Điểm khởi chạy ứng dụng, bọc BrowserRouter và các Provider
├── index.html                # Metadata SEO, Open Graph và script khởi tạo theme chống FOUC
├── vercel.json               # Cấu hình rewrite route SPA cho Vercel
└── package.json              # Khai báo dependencies và các lệnh scripts