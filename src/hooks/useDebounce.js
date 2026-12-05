import { useEffect, useState } from 'react';

/**
 * Trì hoãn cập nhật giá trị sau khoảng thời gian delay (mặc định 300ms)
 * để tránh lọc/tính toán lại liên tục khi người dùng đang gõ.
 */
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
