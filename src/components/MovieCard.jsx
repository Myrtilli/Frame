import MoviePoster from '@/components/MoviePoster.jsx';
import styles from './MovieCard.module.scss';

export default function MovieCard({ movie: { id, title, year, poster, criticScore }, rating }) {
  const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
  const hasCriticScore = Number.isInteger(criticScore) && criticScore >= 0 && criticScore <= 100;

  return (
    <a className={styles.card} href={`/movie/${id}`} lang="uk">
      <MoviePoster src={poster} loading="lazy" />

      <div className={styles.details}>
        <p className={styles.title} lang={title.uk ? undefined : 'en'}>
          {title.uk || title.en}
        </p>

        <div className={styles.metadata}>
          <div className={styles['film-metadata']}>
            <span>{year}</span>
            {hasCriticScore && (
              <span>
                <span role="img" aria-label="Оцінка критиків Rotten Tomatoes">🍅</span> {criticScore}%
              </span>
            )}
          </div>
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
