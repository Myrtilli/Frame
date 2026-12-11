import { Link, NavLink } from 'react-router-dom';
import useLanguage from '@/i18n/useLanguage.js';
import ThemeToggle from './ThemeToggle.jsx';
import styles from './Header.module.scss';

const NAV_LINKS = [
  { to: '/search', label: 'search' },
  { to: '/swipe', label: 'swipe' },
  { to: '/profile', label: 'profile' },
];

const LANGUAGES = [
  { value: 'uk', label: 'Українська', short: 'УКР' },
  { value: 'en', label: 'English', short: 'EN' },
];

export default function Header() {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Frame
      </Link>
      <div className={styles['control-track']} role="group" aria-label={copy.language}>
        {LANGUAGES.map(({ value, label, short }) => (
          <button
            key={value}
            type="button"
            lang={value}
            className={styles['language-button']}
            aria-label={label}
            aria-pressed={language === value}
            onClick={() => setLanguage(value)}
          >
            <span>{short}</span>
          </button>
        ))}
      </div>
      <nav className={styles.nav} aria-label={copy.navigation}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => (isActive ? styles.active : styles.link)}
          >
            {copy[label]}
          </NavLink>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
