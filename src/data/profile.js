/**
 * Hồ sơ cá nhân tập trung (Single Source of Truth).
 * Bạn có thể chỉnh sửa trực tiếp file này để cập nhật thông tin hiển thị toàn trang.
 *
 * @typedef {{ id: string, label: string, href: string }} SocialLink
 * @typedef {{ category: string, items: string[] }} SkillGroup
 * @typedef {{ institution: string, program: string, period: string, url?: string }} EducationItem
 * @typedef {{
 *   fullName: string,
 *   brandName: string,
 *   roleHeadline: string,
 *   tagline?: string,
 *   bio: string,
 *   avatarUrl?: string,
 *   resumeUrl?: string,
 *   contactEmail: string,
 *   githubUsername: string,
 *   location?: string,
 *   education: EducationItem[],
 *   skillGroups: SkillGroup[],
 *   socials: SocialLink[]
 * }} ProfileData
 */

/** @type {ProfileData} */
export const profile = {
  fullName: 'Đặng Hoàng Linh',
  brandName: 'LinhHoang28',
  roleHeadline: 'Hệ thống nhúng · Mô phỏng kỹ thuật · Phát triển Web React',
  tagline: '"Fate may draw the blueprint, but you build the life."',
  bio: 'Mình quan tâm đến hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển giao diện web hiện đại với React.',
  // Đặt ảnh đại diện vào thư mục public/ (ví dụ: public/me.png) rồi điền '/me.png'.
  avatarUrl: '',
  // Đặt file CV vào thư mục public/ (ví dụ: public/cv.pdf) rồi điền '/cv.pdf'.
  resumeUrl: '',
  // Điền email cá nhân để kích hoạt nút gửi nhanh qua ứng dụng mail ở phần Liên hệ.
  contactEmail: '',
  githubUsername: 'LinhHoang28',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  education: [
    {
      institution: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (VNU-HCMUS)',
      program: 'Khoa Vật lý – Vật lý Kỹ thuật',
      period: 'Đang cập nhật',
      url: 'https://phys.hcmus.edu.vn/',
    },
  ],
  skillGroups: [
    {
      category: 'Hệ thống nhúng & Phần cứng',
      items: ['Proteus', 'Circuit Design', 'Digital Electronics', 'CAD', 'Cảm biến LM35 / LDR'],
    },
    {
      category: 'Mô phỏng & Xử lý dữ liệu',
      items: ['Python', 'Matplotlib', 'Signal Processing', 'Machine Learning', 'Image Processing'],
    },
    {
      category: 'Phần mềm & Phát triển Web',
      items: ['React 19', 'JavaScript', 'Tailwind CSS v4', 'C++ (OOP)', 'Git / GitHub'],
    },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/LinhHoang28',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/hoàng-linh-đặng-2776a1411',
    },
  ],
};
