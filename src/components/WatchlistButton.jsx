import useLanguage from '@/i18n/useLanguage.js';
import styles from './WatchlistButton.module.scss';

export default function WatchlistButton({ isAdded = false, onToggle }) {
  const { copy } = useLanguage();

  return (
    <button
      type="button"
      className={`${styles.button} ${isAdded ? styles.active : ''}`}
      onClick={onToggle}
      aria-pressed={isAdded}
    >
      <span className={styles.icon} aria-hidden="true">
        {isAdded ? '✓' : '+'}
      </span>

      <span>{isAdded ? copy.inWatchlist : copy.watchlist}</span>
    </button>
  );
}
