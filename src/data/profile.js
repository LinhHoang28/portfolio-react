import { education } from './education.js';
import { skillGroups } from './skills.js';

export const profile = {
  fullName: 'Đặng Hoàng Linh',
  brandName: 'LinhHoang28',
  roleHeadline: {
    vi: 'Sinh viên Vật lý Kỹ thuật · Hệ thống nhúng · Mô phỏng & Xử lý tín hiệu · React',
    en: 'Engineering Physics Student · Embedded Systems · Simulation & Signal Processing · React', // CẦN DUYỆT
  },
  tagline: '"Fate may draw the blueprint, but you build the life."',
  bio: {
    vi: 'Hiện mình phát triển các ứng dụng hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và giao diện web với React. Trong đồ án tốt nghiệp, mình đang xây dựng hệ thống UAV tích hợp LiDAR để quét không gian 3D và số hóa công trình.',
    en: 'Currently developing embedded systems, engineering simulations, signal processing pipelines, and React web interfaces. For my graduation thesis, I am building a LiDAR-integrated UAV system for 3D spatial scanning and structural digitization.', // CẦN DUYỆT
  },
  avatarUrl: '/me.png',
  resumeUrl: {
    vi: '',
    en: '',
  },
  contactEmail: '',
  githubUsername: 'LinhHoang28',
  location: {
    vi: 'TP. Hồ Chí Minh, Việt Nam',
    en: 'Ho Chi Minh City, Vietnam', // CẦN DUYỆT
  },
  education,
  skillGroups,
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
