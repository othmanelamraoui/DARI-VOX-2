import { useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'darivox_theme_v1';
const listeners = new Set<(mode: ThemeMode) => void>();

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

let currentTheme: ThemeMode = readInitialTheme();

export function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mode === 'dark' ? '#0F141A' : '#FDFBF7');
  }
}

export function initTheme(): ThemeMode {
  currentTheme = readInitialTheme();
  applyThemeToDocument(currentTheme);
  return currentTheme;
}

export function setThemeMode(mode: ThemeMode): void {
  currentTheme = mode;
  applyThemeToDocument(mode);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access errors
  }
  for (const listener of listeners) {
    listener(currentTheme);
  }
}

export function toggleThemeMode(): ThemeMode {
  const next: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';
  setThemeMode(next);
  return next;
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(currentTheme);

  useEffect(() => {
    listeners.add(setTheme);
    setTheme(currentTheme);
    applyThemeToDocument(currentTheme);
    return () => {
      listeners.delete(setTheme);
    };
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme: setThemeMode,
    toggleTheme: toggleThemeMode,
  };
}
