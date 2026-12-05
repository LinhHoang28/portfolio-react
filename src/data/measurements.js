/** Nguồn dữ liệu cảm biến (để null nếu chưa cung cấp). */
export const sensorSource = null;

export const series = [
  {
    id: 'lm35',
    label: {
      vi: 'LM35 · nhiệt độ',
      en: 'LM35 · temperature', // CẦN DUYỆT
    },
    unit: '°C',
    points: [26.1, 26.4, 27, 28.2, 29.8, 31.5, 33.1, 34, 34.2, 33.6, 32.1, 30.4, 28.9],
  },
  {
    id: 'ldr',
    label: {
      vi: 'LDR · cường độ sáng',
      en: 'LDR · illuminance', // CẦN DUYỆT
    },
    unit: 'lux',
    points: [120, 180, 260, 410, 580, 740, 860, 910, 880, 720, 510, 310, 160],
  },
];
