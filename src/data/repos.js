export const GITHUB_USERNAME = 'LinhHoang28';

/** @type {string[]} */
export const REPO_WHITELIST = ['portfolio-react', 'finance_planner'];

/** @type {Record<string, { vi: string, en: string }>} */
export const REPO_DESCRIPTIONS = {
  'portfolio-react': {
    vi: 'Trang portfolio cá nhân xây dựng bằng React: lọc dự án theo nhóm, biểu đồ cảm biến SVG, tích hợp GitHub API.',
    en: 'Personal React portfolio featuring grouped project filtering, SVG sensor chart, and GitHub API integration.', // CẦN DUYỆT
  },
  finance_planner: {
    vi: 'Ứng dụng web quản lý thu chi cá nhân (đồ án môn học).',
    en: 'Personal income and expense tracking web application (course project).', // CẦN DUYỆT
  },
};
