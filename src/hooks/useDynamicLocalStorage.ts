import { useEffect, useRef, useState } from 'react';

export function useDynamicLocalStorage<T>(key: string | null, initialValue: T) {
  const initialValueRef = useRef(initialValue);

  const [value, setValue] = useState<T>(() => {
    if (!key) {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Only re-sync when key changes, not on every render (initialValue may be a new
  // array/object reference each render, which would cause an infinite update loop).
  useEffect(() => {
    if (!key) {
      setValue(initialValueRef.current);
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      setValue(item ? (JSON.parse(item) as T) : initialValueRef.current);
    } catch {
      setValue(initialValueRef.current);
    }
  }, [key]);

  useEffect(() => {
    if (!key) {
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors for limited environments
    }
  }, [key, value]);

  return [value, setValue] as const;
}
