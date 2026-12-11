import { useLayoutEffect, useState, useSyncExternalStore } from 'react';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './Header.module.scss';

const STORAGE_KEY = 'frame:theme';
const LIGHT_SCHEME = '(prefers-color-scheme: light)';

function readSavedTheme() {
  try {
    const theme = window.localStorage.getItem(STORAGE_KEY);
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
}

function subscribeToSystemTheme(listener) {
  const mediaQuery = window.matchMedia(LIGHT_SCHEME);
  mediaQuery.addEventListener('change', listener);
  return () => mediaQuery.removeEventListener('change', listener);
}

function getSystemTheme() {
  return window.matchMedia(LIGHT_SCHEME).matches ? 'light' : 'dark';
}

export default function ThemeToggle() {
  const { copy } = useLanguage();
  const [savedTheme, setSavedTheme] = useState(readSavedTheme);
  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme, () => 'dark');
  const currentTheme = savedTheme ?? systemTheme;
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';

  useLayoutEffect(() => {
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  }, [savedTheme]);

  function toggleTheme() {
    setSavedTheme(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // The theme can still change for the current visit.
    }
  }

  return (
    <button
      type="button"
      className={`${styles['control-track']} ${styles['theme-toggle']}`}
      aria-label={nextTheme === 'light' ? copy.lightTheme : copy.darkTheme}
      onClick={toggleTheme}
    >
      <span
        className={styles['theme-icon']}
        aria-hidden="true"
        data-active={currentTheme === 'light'}
      >
        ☀︎
      </span>
      <span
        className={styles['theme-icon']}
        aria-hidden="true"
        data-active={currentTheme === 'dark'}
      >
        ☾
      </span>
    </button>
  );
}
