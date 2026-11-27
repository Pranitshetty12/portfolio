import { useCallback, useState } from 'react';

export type Theme = 'dark' | 'light';

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#0e0d0c' : '#f3f0e8');
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage may be unavailable (private mode); the theme still applies for this visit.
  }
}

/** Dark by default; an explicit choice is remembered. The first paint is handled in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const run = () => {
      applyTheme(next);
      setTheme(next);
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return run();

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(run);
      return;
    }

    // Fallback: briefly transition colours on every element.
    const root = document.documentElement;
    root.classList.add('theme-fading');
    run();
    window.setTimeout(() => root.classList.remove('theme-fading'), 300);
  }, [theme]);

  return { theme, toggle };
}
