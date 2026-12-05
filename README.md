# Portfolio React – Đặng Hoàng Linh (`LinhHoang28`)

Portfolio cá nhân của sinh viên Vật lý Kỹ thuật (VNU-HCMUS), trình bày các dự án về hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển giao diện web với React.
Giao diện hỗ trợ song ngữ Việt/Anh, chế độ Sáng/Tối theo design token, biểu đồ cảm biến SVG tương tác và tích hợp GitHub API có bộ nhớ đệm offline.

## Tính năng chính
- **Trang chủ & Trang chi tiết dự án**: Điều hướng SPA bằng React Router (`/`, `/projects/:slug`, trang 404).
- **Lọc & tìm kiếm dự án**: Gom 6 nhóm chuyên môn (`Embedded & Hardware`, `Simulation`, `Machine Learning & Data`, `Signal & Image Processing`, `Software Engineering`, `Web`), đếm số lượng bằng `useMemo` và tìm kiếm debounce 300ms.
- **Biểu đồ cảm biến SVG**: Tự vẽ bằng SVG (LM35 nhiệt độ, LDR cường độ sáng), thanh trượt số điểm hiển thị, lưới tọa độ, tooltip khi hover hoặc focus bàn phím (`Tab`), thống kê Min / Trung bình / Max.
- **Tích hợp GitHub API**: Lọc theo whitelist (`portfolio-react`, `finance_planner`), cache `localStorage` 1 giờ kiểu *stale-while-revalidate*, timeout 5 giây bằng `AbortController`, hiển thị badge `Dữ liệu offline` khi mất mạng.
- **Form liên hệ**: Controlled form có validate từng ô khi rời ô/gửi, lưu nháp tự động, hỗ trợ endpoint (`VITE_CONTACT_ENDPOINT`) hoặc `mailto:` (`VITE_CONTACT_EMAIL`), honeypot và cooldown 30 giây.
- **Đa ngôn ngữ & Giao diện**: Chuyển đổi `vi` / `en` tức thì qua Context API; Light/Dark mode qua CSS design tokens chống nháy màn hình khi tải trang.

## Công nghệ sử dụng
- **React 19** & **React Router DOM**
- **Vite 8**
- **Tailwind CSS v4** kết hợp CSS Design Tokens (`src/styles/tokens.css`)
- **Oxlint**

## Cấu trúc thư mục
```text
src/
├── components/   # Header, Hero, AboutSkillsSection, ProjectsSection, LineChart, GitHubRepos, ContactForm, Footer...
├── context/      # ThemeContext, LanguageContext
├── data/         # profile.js, education.js, skills.js, projects.js, tagGroups.js, repos.js, measurements.js
├── hooks/        # useLocalStorage, useGithubRepos, useActiveSection, useDebounce, useTheme, useLanguage
├── i18n/         # translations.js (từ điển vi / en)
├── lib/          # github.js, contactForm.js
├── pages/        # HomePage.jsx, ProjectDetailPage.jsx, NotFoundPage.jsx
├── services/     # contact.js
└── styles/       # tokens.css
```

## Cách chạy & build
```bash
# Cài đặt thư viện
npm install

# Chạy môi trường phát triển
npm run dev

# Kiểm tra lint
npm run lint

# Kiểm tra đồng bộ khóa i18n (vi / en)
node scripts/check-i18n.mjs

# Đóng gói bản production
npm run build

# Xem thử bản build
npm run preview
```

## Biến môi trường
Sao chép `.env.example` thành `.env` và điền một trong hai biến sau để kích hoạt gửi form liên hệ:
```env
VITE_CONTACT_ENDPOINT=
VITE_CONTACT_EMAIL=
```

## Deploy SPA (cấu hình rewrite)
Do ứng dụng dùng `BrowserRouter` với các đường dẫn như `/projects/:slug`, máy chủ tĩnh cần rewrite mọi route chưa khớp về `index.html`:
- **Netlify**: Tạo file `public/_redirects` với nội dung:
  ```text
  /* /index.html 200
  ```
- **Vercel**: Tạo file `vercel.json` ở thư mục gốc:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **GitHub Pages**: Cấu hình copy `dist/index.html` sang `dist/404.html` khi deploy hoặc chuyển sang `HashRouter`.

## Các khái niệm React được áp dụng
- **Component & Props**: Tách giao diện thành các component độc lập và truyền dữ liệu từ `src/data/*` (`src/components/Hero.jsx`, `src/components/ProjectCard.jsx`).
- **State & Controlled Form**: Quản lý nhập liệu, trạng thái gửi và thông báo lỗi theo từng trường (`src/components/ContactForm.jsx`).
- **Custom Hooks & Effects**: Tải dữ liệu GitHub có cleanup `AbortController` (`src/hooks/useGithubRepos.js`), theo dõi cuộn trang bằng `IntersectionObserver` (`src/hooks/useActiveSection.js`), debounce tìm kiếm (`src/hooks/useDebounce.js`), lưu trữ bền vững (`src/hooks/useLocalStorage.js`).
- **Context API**: Chia sẻ cấu hình Light/Dark mode (`src/context/ThemeContext.jsx`) và đa ngôn ngữ (`src/context/LanguageContext.jsx`).
- **Conditional Rendering & List Keys**: Render có điều kiện các trường có dữ liệu và dùng `id`/`slug` ổn định (`src/components/ProjectList.jsx`, `src/pages/ProjectDetailPage.jsx`).
- **Tối ưu hiệu năng**: `React.memo` (`src/components/ProjectCard.jsx`), `useMemo` (`src/components/ProjectsSection.jsx`, `src/components/MeasurementsSection.jsx`), `useCallback` (`src/components/ProjectList.jsx`), `React.lazy` & `Suspense` (`src/App.jsx`, `src/pages/HomePage.jsx`).
