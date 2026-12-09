/**
 * 6 nhóm lọc dự án chuẩn hóa.
 * Tag 'Python' không xuất hiện làm nút lọc nhưng vẫn hiển thị trên thẻ dự án.
 */
export const TAG_GROUPS = [
  'Embedded & Hardware',
  'Simulation',
  'Machine Learning & Data',
  'Signal & Image Processing',
  'Software Engineering',
  'Web',
];

/**
 * Bảng ánh xạ từ tag chi tiết trên dự án sang nhóm lọc tương ứng.
 * @type {Record<string, string>}
 */
export const TAG_TO_GROUP = {
  // Embedded & Hardware
  CAD: 'Embedded & Hardware',
  'Hardware Design': 'Embedded & Hardware',
  Proteus: 'Embedded & Hardware',
  'Circuit Design': 'Embedded & Hardware',
  'Digital Electronics': 'Embedded & Hardware',
  Embedded: 'Embedded & Hardware',

  // Simulation
  Simulation: 'Simulation',
  Matplotlib: 'Simulation',

  // Machine Learning & Data
  'Machine Learning': 'Machine Learning & Data',
  'Data Analysis': 'Machine Learning & Data',

  // Signal & Image Processing
  'Signal Processing': 'Signal & Image Processing',
  'Image Processing': 'Signal & Image Processing',

  // Software Engineering
  'C++': 'Software Engineering',
  OOP: 'Software Engineering',
  'Software Engineering': 'Software Engineering',

  // Web
  React: 'Web',
  'React 19': 'Web',
  'Next.js 16': 'Web',
  JavaScript: 'Web',
  TypeScript: 'Web',
  'Tailwind CSS v4': 'Web',
  Web: 'Web',
};

/**
 * Trả về danh sách các nhóm lọc (duy nhất) mà một dự án thuộc về.
 * @param {string[]} tags
 * @returns {string[]}
 */
export function getProjectGroups(tags) {
  const groups = new Set();
  for (const tag of tags) {
    const group = TAG_TO_GROUP[tag];
    if (group && TAG_GROUPS.includes(group)) {
      groups.add(group);
    }
  }
  return [...groups];
}
