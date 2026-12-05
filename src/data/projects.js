export const projects = [
  {
    id: 1,
    slug: 'uav-flight-dynamics-simulation',
    title: 'UAV Flight Dynamics Simulation',
    description: {
      vi: 'Mô phỏng động lực học bay 6 bậc tự do của UAV và trực quan hóa quỹ đạo bằng Python.',
      en: '6-DoF UAV flight dynamics simulation and 3D trajectory visualization using Python.', // CẦN DUYỆT
    },
    tags: ['Python', 'Matplotlib', 'Simulation'],
    role: {
      vi: 'Mô phỏng toán học & Trực quan hóa',
      en: 'Mathematical Modeling & Visualization', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Xây dựng mô hình động lực học 6 bậc tự do (6-DoF) cho thiết bị bay không người lái.',
        en: 'Built a 6-degree-of-freedom (6-DoF) flight dynamics model for an unmanned aerial vehicle.', // CẦN DUYỆT
      },
      {
        vi: 'Vẽ quỹ đạo 3D và đáp ứng góc bay theo thời gian bằng Matplotlib.',
        en: 'Plotted 3D trajectories and attitude responses over time with Matplotlib.', // CẦN DUYỆT
      },
    ],
    featured: true,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
  {
    id: 2,
    slug: '3d-coordinate-scanning-machine-design-and-prototyping',
    title: '3D Coordinate Scanning Machine: Design and Prototyping',
    description: {
      vi: 'Thiết kế cơ khí CAD và chế tạo nguyên mẫu máy quét tọa độ 3D kết hợp xử lý ảnh.',
      en: 'Mechanical CAD design and prototyping of a 3D coordinate scanning machine with image processing.', // CẦN DUYỆT
    },
    tags: ['Image Processing', 'CAD', 'Hardware Design'],
    role: {
      vi: 'Thiết kế CAD & Xử lý ảnh',
      en: 'CAD Design & Image Processing', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Thiết kế khung cơ khí 3 trục và lắp ráp nguyên mẫu phần cứng.',
        en: 'Designed a 3-axis mechanical frame and assembled the hardware prototype.', // CẦN DUYỆT
      },
      {
        vi: 'Xử lý ảnh thu nhận để tái dựng tọa độ bề mặt vật thể 3D.',
        en: 'Processed captured images to reconstruct 3D object surface coordinates.', // CẦN DUYỆT
      },
    ],
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
  {
    id: 3,
    slug: 'infrared-product-counter-circuit',
    title: 'Infrared Product Counter Circuit',
    description: {
      vi: 'Thiết kế và mô phỏng mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus.',
      en: 'Design and Proteus simulation of an infrared-sensor product counter circuit.', // CẦN DUYỆT
    },
    tags: ['Proteus', 'Circuit Design', 'Digital Electronics'],
    role: {
      vi: 'Thiết kế mạch số',
      en: 'Digital Circuit Design', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Thiết kế khối thu phát hồng ngoại và mạch đếm hiển thị LED 7 đoạn.',
        en: 'Designed an IR transmitter-receiver stage and a 7-segment LED counter circuit.', // CẦN DUYỆT
      },
      {
        vi: 'Mô phỏng và kiểm tra nguyên lý hoạt động hoàn chỉnh trên Proteus.',
        en: 'Simulated and verified full circuit operation in Proteus.', // CẦN DUYỆT
      },
    ],
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
  {
    id: 4,
    slug: 'object-oriented-logistics-management-system',
    title: 'Object-Oriented Logistics Management System',
    description: {
      vi: 'Hệ thống quản lý kho vận và đơn hàng áp dụng lập trình hướng đối tượng bằng C++.',
      en: 'Warehouse and order management system applying object-oriented programming in C++.', // CẦN DUYỆT
    },
    tags: ['C++', 'OOP', 'Software Engineering'],
    role: {
      vi: 'Phát triển phần mềm C++',
      en: 'C++ Software Development', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Áp dụng đóng gói, kế thừa và đa hình để quản lý kiện hàng, tuyến vận chuyển và đơn hàng.',
        en: 'Applied encapsulation, inheritance, and polymorphism to manage parcels, routes, and orders.', // CẦN DUYỆT
      },
      {
        vi: 'Tách module dữ liệu và luồng xử lý dễ mở rộng.',
        en: 'Separated data models and processing workflows for maintainability.', // CẦN DUYỆT
      },
    ],
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
  {
    id: 5,
    slug: 'eeg-based-brain-computer-interface-for-uav-control',
    title: 'EEG-Based Brain-Computer Interface for UAV Control',
    description: {
      vi: 'Xử lý tín hiệu điện não đồ (EEG) và học máy để phân loại lệnh điều khiển UAV.',
      en: 'EEG signal processing and machine learning for classifying UAV control commands.', // CẦN DUYỆT
    },
    tags: ['Signal Processing', 'Machine Learning', 'Python'],
    role: {
      vi: 'Xử lý tín hiệu & Học máy',
      en: 'Signal Processing & Machine Learning', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Tiền xử lý lọc nhiễu tín hiệu điện não đa kênh và trích xuất đặc trưng phổ tần.',
        en: 'Preprocessed multi-channel EEG signals and extracted spectral features.', // CẦN DUYỆT
      },
      {
        vi: 'Huấn luyện mô hình phân loại trạng thái điều khiển hướng bay UAV.',
        en: 'Trained classification models for UAV flight direction control states.', // CẦN DUYỆT
      },
    ],
    featured: true,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
  {
    id: 6,
    slug: 'machine-learning-for-stroke-risk-prediction',
    title: 'Machine Learning for Stroke Risk Prediction',
    description: {
      vi: 'Phân tích dữ liệu y tế và xây dựng mô hình học máy dự đoán nguy cơ đột quỵ.',
      en: 'Clinical data analysis and machine learning modeling for stroke risk prediction.', // CẦN DUYỆT
    },
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    role: {
      vi: 'Phân tích dữ liệu & Mô hình hóa',
      en: 'Data Analysis & Modeling', // CẦN DUYỆT
    },
    highlights: [
      {
        vi: 'Làm sạch dữ liệu, xử lý mất cân bằng lớp và đánh giá các chỉ số phân loại.',
        en: 'Cleaned tabular clinical data, handled class imbalance, and evaluated classification metrics.', // CẦN DUYỆT
      },
      {
        vi: 'So sánh hiệu năng nhiều thuật toán học máy trên tập dữ liệu lâm sàng.',
        en: 'Benchmarked multiple machine learning algorithms on the clinical dataset.', // CẦN DUYỆT
      },
    ],
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: null,
  },
];
