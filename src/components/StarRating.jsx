import styles from './StarRating.module.scss';

const RATINGS = [1, 2, 3, 4, 5];

// eslint-disable-next-line react/prop-types
export default function StarRating({ value = 0, onChange }) {
  return (
    <div className={styles.rating} role="group" aria-label="Оцінка фільму">
      {RATINGS.map((rating) => (
        <button
          key={rating}
          type="button"
          className={`${styles.star} ${rating <= value ? styles.active : ''}`}
          onClick={() => onChange(rating)}
          aria-label={`Оцінка ${rating} з 5`}
          aria-pressed={rating === value}
        >
          ★
        </button>
      ))}

      <span className={styles.value}>{value}/5</span>
    </div>
  );
}