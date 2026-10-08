'use client';

import { useCallback, useEffect, useState } from 'react';

import { THEME_STORAGE_KEY } from './ThemeScript';

export type Theme = 'light' | 'dark';

const readTheme = (): Theme => {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
};

export const useTheme = (): { theme: Theme; toggle: () => void; mounted: boolean } => {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(readTheme());
    setMounted(true);
  }, []);

  const toggle = useCallback(() => {
    setTheme(current => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        return next;
      }
      return next;
    });
  }, []);

  return { theme, toggle, mounted };
};

export default useTheme;
