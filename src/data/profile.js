import { education } from './education.js';
import { skillGroups } from './skills.js';

export const profile = {
  fullName: 'Đặng Hoàng Linh',
  brandName: 'Linh Hoàng',
  tagline: {
    vi: 'Nếu dám thử, bạn có thể thất bại là 99%. Còn nếu không thử thì nó chắc chắn 100%.',
    en: 'If you dare to try, the chance of failing might be 99%. If you never try, it is 100% certain.', // CẦN DUYỆT
  },
  bio: {
    vi: 'Mình tin rằng sự tò mò là khởi đầu của mọi khám phá. Mình thích đặt câu hỏi, tìm hiểu vì sao mọi thứ lại vận hành theo cách đó, giống như cách Vật lý giúp chúng ta hiểu hơn về thế giới. Và mình tin rằng, chỉ cần dám thử, biết đâu một ngày nào đó, bạn sẽ tạo ra điều gì đó mang dấu ấn của riêng mình.',
    en: 'I believe curiosity is the beginning of every discovery. I love asking questions and exploring why things work the way they do, much like how Physics helps us better understand the world. And I believe that if you simply dare to try, one day you might create something that leaves your own mark.', // CẦN DUYỆT
  },
  about: {
    vi: [
      'Mình là sinh viên ngành Vật lý Kỹ thuật tại Trường Đại học Khoa học Tự nhiên, Đại học Quốc gia TP. Hồ Chí Minh (VNU-HCMUS).', // CẦN DUYỆT
      'Mối quan tâm của mình nằm ở giao điểm giữa vật lý, phần cứng và phần mềm. Mình thích khám phá cách các nguyên lý vật lý, hệ thống điện tử và lập trình kết hợp để giải quyết những bài toán thực tế, đặc biệt trong điện tử số, hệ thống nhúng, mô hình hóa tính toán, xử lý tín hiệu và ảnh, cùng phát triển web.', // CẦN DUYỆT
    ],
    en: [
      'I’m an Engineering Physics student at the University of Science, Vietnam National University Ho Chi Minh City (VNU-HCMUS).',
      'My interests lie at the intersection of physics, hardware, and software. I enjoy exploring how physical principles, electronic systems, and programming come together to solve practical problems, particularly in digital electronics, embedded systems, computational modeling, signal and image processing, and web development.',
    ],
  },
  avatarUrl: '/me.png',
  resumeUrl: {
    vi: '',
    en: '',
  },
  contactEmail: 'danghoanglinh280205@gmail.com',
  phone: '+84 378 124 015',
  githubUsername: 'LinhHoang28',
  location: {
    vi: 'TP. Hồ Chí Minh, Việt Nam',
    en: 'Ho Chi Minh City, Vietnam',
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
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/sky.hoang.376043',
    },
  ],
};
