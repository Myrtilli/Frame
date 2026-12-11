import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import styles from './Header.module.scss';

const NAV_LINKS = [
  { to: '/search', label: 'Search' },
  { to: '/swipe', label: 'Swipe' },
  { to: '/profile', label: 'Profile' },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Frame
      </Link>
      <nav className={styles.nav}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => (isActive ? styles.active : styles.link)}
          >
            {label}
          </NavLink>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
