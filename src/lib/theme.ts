export type ThemeMode = 'system' | 'light' | 'dark';

export const THEME_STORAGE_KEY = 'akshanu-theme';

export interface SceneTokens {
  background: string;
  glow: string;
  gold: string;
  accent: string;
  accent2: string;
  box: string;
  dark: boolean;
}

export function isDarkActive(): boolean {
  const explicit = document.documentElement.getAttribute('data-theme');
  if (explicit) return explicit === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function readSceneTokens(): SceneTokens {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string) => styles.getPropertyValue(name).trim() || '#000000';
  return {
    background: token('--bg'),
    glow: token('--glow'),
    gold: token('--gold'),
    accent: token('--accent'),
    accent2: token('--accent-2'),
    box: token('--box'),
    dark: isDarkActive(),
  };
}
