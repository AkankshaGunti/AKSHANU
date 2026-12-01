import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';
import { THEME_STORAGE_KEY, type ThemeMode } from '../lib/theme';

const DARK_QUERY = '(prefers-color-scheme: dark)';

function storedMode(): ThemeMode {
  const value = readStorage(THEME_STORAGE_KEY);
  return value === 'light' || value === 'dark' ? value : 'system';
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(storedMode);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(DARK_QUERY).matches);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', mode);
    writeStorage(THEME_STORAGE_KEY, mode);
  }, [mode]);

  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY);
    const onChange = () => setSystemDark(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const dark = mode === 'dark' || (mode === 'system' && systemDark);
  const toggle = useCallback(() => setMode(dark ? 'light' : 'dark'), [dark]);

  return { mode, dark, toggle };
}
