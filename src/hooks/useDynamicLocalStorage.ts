import { useEffect, useState } from 'react';

export function useDynamicLocalStorage<T>(key: string | null, initialValue: T) {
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

  useEffect(() => {
    if (!key) {
      setValue(initialValue);
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      setValue(item ? (JSON.parse(item) as T) : initialValue);
    } catch {
      setValue(initialValue);
    }
  }, [key, initialValue]);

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
