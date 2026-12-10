import styles from './WatchlistButton.module.scss';

// eslint-disable-next-line react/prop-types
export default function WatchlistButton({ isAdded = false, onToggle }) {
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

      <span>
        {isAdded ? 'У списку перегляду' : 'Хочу подивитись'}
      </span>
    </button>
  );
}