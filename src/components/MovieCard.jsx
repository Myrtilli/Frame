import { useState } from 'react';
import styles from './MovieCard.module.scss';

// eslint-disable-next-line react/prop-types
export default function MovieCard({ movie: { id, title, year, poster }, rating }) {
  const [failedPoster, setFailedPoster] = useState(null);
  const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;

  return (
    <a className={styles.card} href={`/movie/${id}`} lang="uk">
      <div className={styles.poster} aria-hidden="true">
        {poster && poster !== failedPoster ? (
          <img
            className={styles.image}
            src={poster}
            alt=""
            loading="lazy"
            onError={() => setFailedPoster(poster)}
          />
        ) : (
          <span>Постер недоступний</span>
        )}
      </div>

      <div className={styles.details}>
        <p className={styles.title} lang={title.uk ? undefined : 'en'}>
          {title.uk || title.en}
        </p>

        <div className={styles.metadata}>
          <span>{year}</span>
          {hasRating ? (
            <span className={styles.rating}>
              <span role="img" aria-label="Оцінка">★</span> {rating}/5
            </span>
          ) : (
            <span>Без оцінки</span>
          )}
        </div>
      </div>
    </a>
  );
}
