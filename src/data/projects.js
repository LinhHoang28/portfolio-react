/**
 * Danh sách dự án cá nhân.
 * Các trường period, role, highlights, repoUrl, demoUrl, featured đều tùy chọn (optional).
 *
 * @typedef {{
 *   id: number | string,
 *   title: string,
 *   description: string,
 *   tags: string[],
 *   period?: string,
 *   role?: string,
 *   highlights?: string[],
 *   repoUrl?: string,
 *   demoUrl?: string,
 *   featured?: boolean
 * }} ProjectItem
 */

/** @type {ProjectItem[]} */
export const projects = [
  {
    id: 1,
    title: 'UAV Flight Dynamics Simulation',
    description: 'Mô phỏng động lực học bay 6 bậc tự do của UAV và trực quan hóa quỹ đạo bằng Python.',
    tags: ['Python', 'Matplotlib', 'Simulation'],
    role: 'Mô phỏng toán học & Trực quan hóa',
    highlights: [
      'Xây dựng mô hình động lực học 6 bậc tự do (6-DoF) cho thiết bị bay không người lái.',
      'Vẽ quỹ đạo 3D và đáp ứng góc bay theo thời gian bằng Matplotlib.',
    ],
    featured: true,
  },
  {
    id: 2,
    title: '3D Coordinate Scanning Machine: Design and Prototyping',
    description: 'Thiết kế cơ khí CAD và chế tạo nguyên mẫu máy quét tọa độ 3D kết hợp xử lý ảnh.',
    tags: ['Image Processing', 'CAD', 'Hardware Design'],
    role: 'Thiết kế CAD & Xử lý ảnh',
    highlights: [
      'Thiết kế khung cơ khí 3 trục và lắp ráp nguyên mẫu phần cứng.',
      'Xử lý ảnh thu nhận để tái dựng tọa độ bề mặt vật thể 3D.',
    ],
  },
  {
    id: 3,
    title: 'Infrared Product Counter Circuit',
    description: 'Thiết kế và mô phỏng mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus.',
    tags: ['Proteus', 'Circuit Design', 'Digital Electronics'],
    role: 'Thiết kế mạch số',
    highlights: [
      'Thiết kế khối thu phát hồng ngoại và mạch đếm hiển thị LED 7 đoạn.',
      'Mô phỏng và kiểm tra nguyên lý hoạt động hoàn chỉnh trên Proteus.',
    ],
  },
  {
    id: 4,
    title: 'Object-Oriented Logistics Management System',
    description: 'Hệ thống quản lý kho vận và đơn hàng áp dụng lập trình hướng đối tượng bằng C++.',
    tags: ['C++', 'OOP', 'Software Engineering'],
    role: 'Phát triển phần mềm C++',
    highlights: [
      'Áp dụng đóng gói, kế thừa và đa hình để quản lý kiện hàng, tuyến vận chuyển và đơn hàng.',
      'Tách module dữ liệu và luồng xử lý dễ mở rộng.',
    ],
  },
  {
    id: 5,
    title: 'EEG-Based Brain-Computer Interface for UAV Control',
    description: 'Xử lý tín hiệu điện não đồ (EEG) và học máy để phân loại lệnh điều khiển UAV.',
    tags: ['Signal Processing', 'Machine Learning', 'Python'],
    role: 'Xử lý tín hiệu & Học máy',
    highlights: [
      'Tiền xử lý lọc nhiễu tín hiệu điện não đa kênh và trích xuất đặc trưng phổ tần.',
      'Huấn luyện mô hình phân loại trạng thái điều khiển hướng bay UAV.',
    ],
    featured: true,
  },
  {
    id: 6,
    title: 'Machine Learning for Stroke Risk Prediction',
    description: 'Phân tích dữ liệu y tế và xây dựng mô hình học máy dự đoán nguy cơ đột quỵ.',
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    role: 'Phân tích dữ liệu & Mô hình hóa',
    highlights: [
      'Làm sạch dữ liệu, xử lý mất cân bằng lớp và đánh giá các chỉ số phân loại.',
      'So sánh hiệu năng nhiều thuật toán học máy trên tập dữ liệu lâm sàng.',
    ],
  },
];
