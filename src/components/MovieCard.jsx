import MoviePoster from '@/components/MoviePoster.jsx';
import { localize } from '@/i18n/messages.js';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './MovieCard.module.scss';

export default function MovieCard({ movie: { id, title, year, poster, criticScore }, rating }) {
  const { language, copy } = useLanguage();
  const filmTitle = localize(title, language);
  const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
  const hasCriticScore = Number.isInteger(criticScore) && criticScore >= 0 && criticScore <= 100;

  return (
    <a className={styles.card} href={`/movie/${id}`}>
      <MoviePoster src={poster} loading="lazy" />

      <div className={styles.details}>
        <p className={styles.title} lang={filmTitle.lang}>
          {filmTitle.text}
        </p>

        <div className={styles.metadata}>
          <div className={styles['film-metadata']}>
            <span>{year}</span>
            {hasCriticScore && (
              <span>
                <span role="img" aria-label={copy.criticRating}>
                  🍅
                </span>{' '}
                {criticScore}%
              </span>
            )}
          </div>
          {hasRating && (
            <span className={styles.rating}>
              <span role="img" aria-label={copy.personalRating}>
                ★
              </span>{' '}
              {rating}/5
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
