import { useEffect, useState } from 'react';

/** Giá trị chỉ đổi sau khi người dùng ngừng gõ `delay` mili giây. */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
