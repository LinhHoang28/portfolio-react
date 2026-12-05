export const translations = {
  vi: {
    common: {
      title: 'Đặng Hoàng Linh · Portfolio',
      metaDescription:
        'Portfolio cá nhân của Đặng Hoàng Linh — hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển web với React.',
      close: 'Đóng',
      backHome: 'Về trang chủ',
      loading: 'Đang tải...',
      lightMode: '☀️ Chế độ Sáng',
      darkMode: '🌙 Chế độ Tối',
      langSwitch: 'EN',
    },
    nav: {
      about: 'Giới thiệu',
      projects: 'Dự án',
      measurements: 'Cảm biến',
      github: 'GitHub',
      contact: 'Liên hệ',
    },
    hero: {
      greeting: 'Xin chào, mình là {name}',
      viewProjects: 'Xem dự án',
      contact: 'Liên hệ',
      downloadCv: 'Tải CV',
      avatarAlt: 'Ảnh đại diện {name}',
    },
    about: {
      heading: 'Giới thiệu & Kỹ năng',
      educationHeading: 'Học vấn',
      skillsHeading: 'Kỹ năng & Công cụ',
      gpaLabel: 'GPA: {gpa}',
      coursesLabel: 'Môn liên quan: {courses}',
    },
    projects: {
      heading: 'Dự án của mình',
      searchPlaceholder: 'Tìm theo tên, mô tả hoặc công nghệ...',
      searchAria: 'Tìm dự án theo tên, mô tả hoặc công nghệ',
      countSummary: 'Hiển thị {shown} / {total} dự án',
      filterAll: 'Tất cả',
      empty: 'Không có dự án phù hợp.',
      resetFilters: 'Xóa bộ lọc',
      featured: 'Nổi bật',
      viewDetail: 'Xem chi tiết →',
      sourceCode: 'Mã nguồn',
      demo: 'Demo',
      openDetailAria: 'Xem chi tiết dự án {title}',
    },
    detail: {
      backToList: '← Quay lại danh sách dự án',
      problem: 'Vấn đề',
      approach: 'Cách làm',
      results: 'Kết quả',
      images: 'Hình ảnh',
      navAria: 'Điều hướng dự án trước và sau',
      notFoundCode: '404',
      notFoundTitle: 'Không tìm thấy trang',
      notFoundDesc: 'Đường dẫn bạn truy cập không tồn tại hoặc dự án đã được di chuyển.',
    },
    sensor: {
      heading: 'Dữ liệu cảm biến',
      emptySeries: 'Chưa có chuỗi dữ liệu đo.',
      emptyPoints: 'Chưa có dữ liệu.',
      pointsCount: 'Số điểm hiển thị: {count}',
      min: 'Min',
      avg: 'Trung bình',
      max: 'Max',
      sourceLabel: 'Nguồn dữ liệu: {source}',
      chartAria:
        'Biểu đồ {label}: {count} điểm, nhỏ nhất {min} {unit}, trung bình {avg} {unit}, lớn nhất {max} {unit}',
      sampleLabel: 'Mẫu {index}',
      pointAria: 'Thời điểm Mẫu {index}: {value} {unit}',
      tooltipPrefix: 'Thời điểm: Mẫu #{index}',
    },
    github: {
      heading: 'Repo GitHub',
      offlineBadge: 'Dữ liệu offline',
      refresh: 'Làm mới',
      updatedAt: 'Cập nhật {date}',
    },
    form: {
      heading: 'Liên hệ với mình',
      nameLabel: 'Họ tên',
      namePlaceholder: 'Ví dụ: Nguyễn Văn A',
      emailLabel: 'Email',
      emailPlaceholder: 'ten@example.com',
      messageLabel: 'Nội dung',
      messagePlaceholder: 'Nhập nội dung bạn muốn trao đổi (tối thiểu 10 ký tự)...',
      submit: 'Gửi',
      submitting: 'Đang gửi...',
      sentSuccess: 'Đã gửi. Cảm ơn bạn, {name}!',
      mailtoReady: 'Đã chuẩn bị nội dung gửi tới {email}.',
      openMailApp: 'Mở ứng dụng email để gửi ngay ↗',
      unconfigured:
        'Chức năng gửi trực tuyến chưa được cấu hình (chưa có endpoint hoặc email nhận). Dữ liệu bạn nhập vẫn được giữ lại.',
      sendFailed: 'Gửi thất bại. Vui lòng thử lại sau.',
    },
    errors: {
      nameRequired: 'Chưa nhập họ tên (gợi ý: nhập tên đầy đủ của bạn).',
      emailInvalid: 'Email chưa hợp lệ (gợi ý: ten@example.com).',
      messageTooShort:
        'Nội dung cần ít nhất 10 ký tự (gợi ý: mô tả ngắn điều bạn muốn trao đổi).',
      invalidRequest: 'Yêu cầu không hợp lệ.',
      cooldown: 'Vui lòng đợi {seconds} giây trước khi gửi lại.',
      httpError: 'Không thể gửi lúc này (HTTP {status}). Vui lòng thử lại sau.',
    },
    footer: {
      backToTop: 'Lên đầu trang ↑',
    },
    a11y: {
      skipToContent: 'Bỏ qua điều hướng',
      mainNav: 'Điều hướng chính',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      switchToLight: 'Chuyển sang chế độ sáng',
      switchToDark: 'Chuyển sang chế độ tối',
      switchToEn: 'Switch interface language to English',
      switchToVi: 'Chuyển ngôn ngữ giao diện sang Tiếng Việt',
      loadingChart: 'Đang tải biểu đồ cảm biến',
      loadingRepos: 'Đang tải danh sách repo',
    },
  },
  en: {
    common: {
      title: 'Dang Hoang Linh · Portfolio', // CẦN DUYỆT
      metaDescription:
        'Personal portfolio of Dang Hoang Linh — embedded systems, engineering simulation, signal processing, and React web development.', // CẦN DUYỆT
      close: 'Close', // CẦN DUYỆT
      backHome: 'Back to home', // CẦN DUYỆT
      loading: 'Loading...', // CẦN DUYỆT
      lightMode: '☀️ Light Mode', // CẦN DUYỆT
      darkMode: '🌙 Dark Mode', // CẦN DUYỆT
      langSwitch: 'VI', // CẦN DUYỆT
    },
    nav: {
      about: 'About', // CẦN DUYỆT
      projects: 'Projects', // CẦN DUYỆT
      measurements: 'Sensors', // CẦN DUYỆT
      github: 'GitHub', // CẦN DUYỆT
      contact: 'Contact', // CẦN DUYỆT
    },
    hero: {
      greeting: "Hi, I'm {name}", // CẦN DUYỆT
      viewProjects: 'View projects', // CẦN DUYỆT
      contact: 'Contact', // CẦN DUYỆT
      downloadCv: 'Download CV', // CẦN DUYỆT
      avatarAlt: 'Avatar of {name}', // CẦN DUYỆT
    },
    about: {
      heading: 'About & Skills', // CẦN DUYỆT
      educationHeading: 'Education', // CẦN DUYỆT
      skillsHeading: 'Skills & Tools', // CẦN DUYỆT
      gpaLabel: 'GPA: {gpa}', // CẦN DUYỆT
      coursesLabel: 'Relevant coursework: {courses}', // CẦN DUYỆT
    },
    projects: {
      heading: 'My Projects', // CẦN DUYỆT
      searchPlaceholder: 'Search by title, description, or tech...', // CẦN DUYỆT
      searchAria: 'Search projects by title, description, or technology', // CẦN DUYỆT
      countSummary: 'Showing {shown} / {total} projects', // CẦN DUYỆT
      filterAll: 'All', // CẦN DUYỆT
      empty: 'No matching projects found.', // CẦN DUYỆT
      resetFilters: 'Reset filters', // CẦN DUYỆT
      featured: 'Featured', // CẦN DUYỆT
      viewDetail: 'View details →', // CẦN DUYỆT
      sourceCode: 'Source', // CẦN DUYỆT
      demo: 'Demo', // CẦN DUYỆT
      openDetailAria: 'View details for project {title}', // CẦN DUYỆT
    },
    detail: {
      backToList: '← Back to projects', // CẦN DUYỆT
      problem: 'Problem', // CẦN DUYỆT
      approach: 'Approach', // CẦN DUYỆT
      results: 'Results', // CẦN DUYỆT
      images: 'Images', // CẦN DUYỆT
      navAria: 'Previous and next project navigation', // CẦN DUYỆT
      notFoundCode: '404', // CẦN DUYỆT
      notFoundTitle: 'Page not found', // CẦN DUYỆT
      notFoundDesc: 'The page you visited does not exist or the project has moved.', // CẦN DUYỆT
    },
    sensor: {
      heading: 'Sensor Telemetry', // CẦN DUYỆT
      emptySeries: 'No measurement series available.', // CẦN DUYỆT
      emptyPoints: 'No data available.', // CẦN DUYỆT
      pointsCount: 'Visible samples: {count}', // CẦN DUYỆT
      min: 'Min', // CẦN DUYỆT
      avg: 'Average', // CẦN DUYỆT
      max: 'Max', // CẦN DUYỆT
      sourceLabel: 'Data source: {source}', // CẦN DUYỆT
      chartAria:
        '{label} chart: {count} samples, min {min} {unit}, average {avg} {unit}, max {max} {unit}', // CẦN DUYỆT
      sampleLabel: 'Sample {index}', // CẦN DUYỆT
      pointAria: 'Sample {index}: {value} {unit}', // CẦN DUYỆT
      tooltipPrefix: 'Time: Sample #{index}', // CẦN DUYỆT
    },
    github: {
      heading: 'GitHub Repositories', // CẦN DUYỆT
      offlineBadge: 'Offline data', // CẦN DUYỆT
      refresh: 'Refresh', // CẦN DUYỆT
      updatedAt: 'Updated {date}', // CẦN DUYỆT
    },
    form: {
      heading: 'Contact Me', // CẦN DUYỆT
      nameLabel: 'Full name', // CẦN DUYỆT
      namePlaceholder: 'e.g. Nguyen Van A', // CẦN DUYỆT
      emailLabel: 'Email', // CẦN DUYỆT
      emailPlaceholder: 'name@example.com', // CẦN DUYỆT
      messageLabel: 'Message', // CẦN DUYỆT
      messagePlaceholder: 'Enter your message (at least 10 characters)...', // CẦN DUYỆT
      submit: 'Send', // CẦN DUYỆT
      submitting: 'Sending...', // CẦN DUYỆT
      sentSuccess: 'Message sent. Thank you, {name}!', // CẦN DUYỆT
      mailtoReady: 'Prepared an email draft to {email}.', // CẦN DUYỆT
      openMailApp: 'Open mail app to send now ↗', // CẦN DUYỆT
      unconfigured:
        'Online submission is not configured yet (missing endpoint or recipient email). Your input has been preserved.', // CẦN DUYỆT
      sendFailed: 'Failed to send message. Please try again later.', // CẦN DUYỆT
    },
    errors: {
      nameRequired: 'Please enter your name.', // CẦN DUYỆT
      emailInvalid: 'Please enter a valid email address (e.g. name@example.com).', // CẦN DUYỆT
      messageTooShort: 'Message must be at least 10 characters.', // CẦN DUYỆT
      invalidRequest: 'Invalid request.', // CẦN DUYỆT
      cooldown: 'Please wait {seconds} seconds before sending again.', // CẦN DUYỆT
      httpError: 'Unable to send right now (HTTP {status}). Please try again later.', // CẦN DUYỆT
    },
    footer: {
      backToTop: 'Back to top ↑', // CẦN DUYỆT
    },
    a11y: {
      skipToContent: 'Skip to content', // CẦN DUYỆT
      mainNav: 'Primary navigation', // CẦN DUYỆT
      openMenu: 'Open navigation menu', // CẦN DUYỆT
      closeMenu: 'Close navigation menu', // CẦN DUYỆT
      switchToLight: 'Switch to light mode', // CẦN DUYỆT
      switchToDark: 'Switch to dark mode', // CẦN DUYỆT
      switchToEn: 'Switch interface language to English', // CẦN DUYỆT
      switchToVi: 'Switch interface language to Vietnamese', // CẦN DUYỆT
      loadingChart: 'Loading sensor chart', // CẦN DUYỆT
      loadingRepos: 'Loading GitHub repositories', // CẦN DUYỆT
    },
  },
};
