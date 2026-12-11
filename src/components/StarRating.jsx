import useLanguage from '@/i18n/useLanguage.js';
import styles from './StarRating.module.scss';

const RATINGS = [1, 2, 3, 4, 5];

export default function StarRating({ value = 0, onChange }) {
  const { copy } = useLanguage();

  return (
    <div className={styles.rating} role="group" aria-label={copy.filmRating}>
      {RATINGS.map((rating) => (
        <button
          key={rating}
          type="button"
          className={`${styles.star} ${rating <= value ? styles.active : ''}`}
          onClick={() => onChange(rating)}
          aria-label={copy.ratingValue(rating)}
          aria-pressed={rating === value}
        >
          ★
        </button>
      ))}

      <span className={styles.value}>{value}/5</span>
    </div>
  );
}
