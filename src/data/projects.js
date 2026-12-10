export const projects = [
  {
    id: 1,
    slug: 'uav-flight-dynamics-simulation',
    year: 2025,
    status: 'done',
    title: {
      vi: 'Mô phỏng Động lực học Bay UAV (6-DoF)',
      en: 'UAV Flight Dynamics Simulation',
    },
    description: {
      vi: 'Mô phỏng động lực học bay 6 bậc tự do của UAV và trực quan hóa quỹ đạo bằng Python.',
      en: '6-DoF UAV flight dynamics simulation and 3D trajectory visualization using Python.',
    },
    tags: ['Python', 'Matplotlib', 'Simulation'],
    role: {
      vi: 'Mô phỏng toán học & Trực quan hóa',
      en: 'Mathematical Modeling & Visualization',
    },
    highlights: [
      {
        vi: 'Xây dựng mô hình động lực học 6 bậc tự do (6-DoF) cho thiết bị bay không người lái.',
        en: 'Built a 6-degree-of-freedom (6-DoF) flight dynamics model for an unmanned aerial vehicle.',
      },
      {
        vi: 'Vẽ quỹ đạo 3D và đáp ứng góc bay theo thời gian bằng Matplotlib.',
        en: 'Plotted 3D trajectories and attitude responses over time with Matplotlib.',
      },
    ],
    cover: {
      src: '/images/projects/uav-flight-dynamics-simulation.avif',
      alt: {
        vi: 'Hình minh họa mô phỏng động lực học bay UAV (6-DoF)',
        en: '6-DoF UAV flight dynamics simulation preview',
      },
      width: 1000,
      height: 750,
    },
    featured: true,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/uav-flight-dynamics-simulation.avif'],
  },
  {
    id: 2,
    slug: '3d-coordinate-scanning-machine-design-and-prototyping',
    year: 2025,
    status: 'in-progress',
    title: {
      vi: 'Máy quét tọa độ 3D: Thiết kế & Chế tạo nguyên mẫu',
      en: '3D Coordinate Scanning Machine: Design and Prototyping',
    },
    description: {
      vi: 'Thiết kế cơ khí CAD và chế tạo nguyên mẫu máy quét tọa độ 3D kết hợp xử lý ảnh.',
      en: 'Mechanical CAD design and prototyping of a 3D coordinate scanning machine with image processing.',
    },
    tags: ['Image Processing', 'CAD', 'Hardware Design'],
    role: {
      vi: 'Thiết kế CAD & Xử lý ảnh',
      en: 'CAD Design & Image Processing',
    },
    highlights: [
      {
        vi: 'Thiết kế khung cơ khí 3 trục và lắp ráp nguyên mẫu phần cứng.',
        en: 'Designed a 3-axis mechanical frame and assembled the hardware prototype.',
      },
      {
        vi: 'Xử lý ảnh thu nhận để tái dựng tọa độ bề mặt vật thể 3D.',
        en: 'Processed captured images to reconstruct 3D object surface coordinates.',
      },
    ],
    cover: {
      src: '/images/projects/3d-coordinate-scanning-machine-design-and-prototyping.jpg',
      alt: {
        vi: 'Hình minh họa máy quét tọa độ 3D thiết kế và chế tạo nguyên mẫu',
        en: '3D coordinate scanning machine design and prototype preview',
      },
      width: 576,
      height: 267,
    },
    featured: true,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/3d-coordinate-scanning-machine-design-and-prototyping.jpg'],
  },
  {
    id: 3,
    slug: 'infrared-product-counter-circuit',
    year: 2024,
    status: 'done',
    title: {
      vi: 'Mạch đếm sản phẩm sử dụng cảm biến hồng ngoại',
      en: 'Infrared Product Counter Circuit',
    },
    description: {
      vi: 'Thiết kế và mô phỏng mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus.',
      en: 'Design and Proteus simulation of an infrared-sensor product counter circuit.',
    },
    tags: ['Proteus', 'Circuit Design', 'Digital Electronics'],
    role: {
      vi: 'Thiết kế mạch số',
      en: 'Digital Circuit Design',
    },
    highlights: [
      {
        vi: 'Thiết kế khối thu phát hồng ngoại và mạch đếm hiển thị LED 7 đoạn.',
        en: 'Designed an IR transmitter-receiver stage and a 7-segment LED counter circuit.',
      },
      {
        vi: 'Mô phỏng và kiểm tra nguyên lý hoạt động hoàn chỉnh trên Proteus.',
        en: 'Simulated and verified full circuit operation in Proteus.',
      },
    ],
    cover: {
      src: '/images/projects/infrared-product-counter-circuit.webp',
      alt: {
        vi: 'Hình minh họa mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus',
        en: 'Infrared-sensor product counter circuit simulation preview',
      },
      width: 1000,
      height: 792,
    },
    featured: false,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/infrared-product-counter-circuit.webp'],
  },
  {
    id: 4,
    slug: 'object-oriented-logistics-management-system',
    year: 2024,
    status: 'done',
    title: {
      vi: 'Hệ thống quản lý kho vận hướng đối tượng (C++)',
      en: 'Object-Oriented Logistics Management System',
    },
    description: {
      vi: 'Hệ thống quản lý kho vận và đơn hàng áp dụng lập trình hướng đối tượng bằng C++.',
      en: 'Warehouse and order management system applying object-oriented programming in C++.',
    },
    tags: ['C++', 'OOP', 'Software Engineering'],
    role: {
      vi: 'Phát triển phần mềm C++',
      en: 'C++ Software Development',
    },
    highlights: [
      {
        vi: 'Áp dụng đóng gói, kế thừa và đa hình để quản lý kiện hàng, tuyến vận chuyển và đơn hàng.',
        en: 'Applied encapsulation, inheritance, and polymorphism to manage parcels, routes, and orders.',
      },
      {
        vi: 'Tách module dữ liệu và luồng xử lý dễ mở rộng.',
        en: 'Separated data models and processing workflows for maintainability.',
      },
    ],
    cover: {
      src: '/images/projects/object-oriented-logistics-management-system.avif',
      alt: {
        vi: 'Hình minh họa hệ thống quản lý kho vận hướng đối tượng bằng C++',
        en: 'Object-oriented logistics management system preview',
      },
      width: 1000,
      height: 562,
    },
    featured: false,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/object-oriented-logistics-management-system.avif'],
  },
  {
    id: 5,
    slug: 'eeg-based-brain-computer-interface-for-uav-control',
    year: 2025,
    status: 'in-progress',
    title: {
      vi: 'Giao diện Não – Máy tính (BCI) dựa trên tín hiệu EEG điều khiển UAV',
      en: 'EEG-Based Brain-Computer Interface for UAV Control',
    },
    description: {
      vi: 'Xử lý tín hiệu điện não đồ (EEG) và học máy để phân loại lệnh điều khiển UAV.',
      en: 'EEG signal processing and machine learning for classifying UAV control commands.',
    },
    tags: ['Signal Processing', 'Machine Learning', 'Python'],
    role: {
      vi: 'Xử lý tín hiệu & Học máy',
      en: 'Signal Processing & Machine Learning',
    },
    highlights: [
      {
        vi: 'Tiền xử lý lọc nhiễu tín hiệu điện não đa kênh và trích xuất đặc trưng phổ tần.',
        en: 'Preprocessed multi-channel EEG signals and extracted spectral features.',
      },
      {
        vi: 'Huấn luyện mô hình phân loại trạng thái điều khiển hướng bay UAV.',
        en: 'Trained classification models for UAV flight direction control states.',
      },
    ],
    cover: {
      src: '/images/projects/eeg-based-brain-computer-interface-for-uav-control.avif',
      alt: {
        vi: 'Hình minh họa giao diện Não – Máy tính (BCI) điều khiển UAV bằng tín hiệu EEG',
        en: 'EEG-based Brain-Computer Interface for UAV control preview',
      },
      width: 1000,
      height: 1250,
    },
    featured: true,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/eeg-based-brain-computer-interface-for-uav-control.avif'],
  },
  {
    id: 6,
    slug: 'machine-learning-for-stroke-risk-prediction',
    year: 2025,
    status: 'done',
    title: {
      vi: 'Mô hình Học máy dự đoán nguy cơ đột quỵ',
      en: 'Machine Learning for Stroke Risk Prediction',
    },
    description: {
      vi: 'Phân tích dữ liệu y tế và xây dựng mô hình học máy dự đoán nguy cơ đột quỵ.',
      en: 'Clinical data analysis and machine learning modeling for stroke risk prediction.',
    },
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    role: {
      vi: 'Phân tích dữ liệu & Mô hình hóa',
      en: 'Data Analysis & Modeling',
    },
    highlights: [
      {
        vi: 'Làm sạch dữ liệu, xử lý mất cân bằng lớp và đánh giá các chỉ số phân loại.',
        en: 'Cleaned tabular clinical data, handled class imbalance, and evaluated classification metrics.',
      },
      {
        vi: 'So sánh hiệu năng nhiều thuật toán học máy trên tập dữ liệu lâm sàng.',
        en: 'Benchmarked multiple machine learning algorithms on the clinical dataset.',
      },
    ],
    cover: {
      src: '/images/projects/machine-learning-for-stroke-risk-prediction.avif',
      alt: {
        vi: 'Hình minh họa mô hình học máy dự đoán nguy cơ đột quỵ',
        en: 'Machine learning stroke risk prediction model preview',
      },
      width: 1000,
      height: 563,
    },
    featured: false,
    repoUrl: null,
    demoUrl: null,
    problem: null,
    approach: null,
    results: null,
    images: ['/images/projects/machine-learning-for-stroke-risk-prediction.avif'],
  },
  {
    id: 7,
    slug: 'portfolio',
    year: 2026,
    status: 'in-progress',
    title: {
      vi: 'Portfolio cá nhân (Next.js 16)',
      en: 'Personal Portfolio (Next.js 16)',
    },
    description: {
      vi: 'Portfolio song ngữ xây dựng bằng Next.js 16 App Router, React 19, TypeScript và Tailwind CSS v4.',
      en: 'Bilingual portfolio built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.',
    },
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4'],
    role: {
      vi: 'Thiết kế & Phát triển Full-stack',
      en: 'Full-stack Design & Engineering',
    },
    highlights: [
      {
        vi: 'Xây dựng portfolio song ngữ Việt–Anh bằng Next.js 16 App Router, tách lớp dữ liệu content/ khỏi giao diện để cập nhật tại một nơi.',
        en: 'Built a bilingual VI–EN portfolio with Next.js 16 App Router, decoupling typed content/ data from UI components.',
      },
      {
        vi: 'Thiết kế mô phỏng lấy mẫu Nyquist & lọc EMA thời gian thực trên Canvas cùng hệ thống kiểm tra i18n/nội dung tự động.',
        en: 'Implemented an interactive Canvas Nyquist sampling & EMA filter lab alongside automated i18n and content validation checks.',
      },
    ],
    cover: {
      src: '/images/projects/portfolio.avif',
      alt: {
        vi: 'Giao diện trang portfolio cá nhân xây dựng bằng Next.js 16',
        en: 'Personal portfolio built with Next.js 16 preview',
      },
      width: 1000,
      height: 738,
    },
    featured: false,
    repoUrl: null,
    demoUrl: null,
    problem: {
      vi: 'Xây dựng trang portfolio song ngữ vừa đạt tốc độ phản hồi tức thì, vừa thể hiện rõ năng lực kỹ thuật phần mềm hiện đại.',
      en: 'Build a bilingual engineering portfolio that delivers instant navigation while showcasing modern full-stack web architecture.',
    },
    approach: {
      vi: [
        'Áp dụng Cache Components & Partial Prerendering để giữ App Shell tĩnh phản hồi tức thì.',
        'Định tuyến song ngữ [lang] kèm proxy.ts, @modal Intercepting Routes và React 19.3 <ViewTransition>.',
        'Xác thực form phía server bằng Zod, xử lý tác vụ gửi ngầm với after().',
      ],
      en: [
        'Enabled Cache Components & Partial Prerendering for an instant static App Shell.',
        'Built [lang] sub-path i18n with proxy.ts, @modal Intercepting Routes, and React 19.3 <ViewTransition>.',
        'Validated contact submissions on the server with Zod and scheduled background delivery via after().',
      ],
    },
    results: null,
    images: ['/images/projects/portfolio.avif'],
  },
];
