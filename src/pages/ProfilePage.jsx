import { Link } from 'react-router-dom';
import { GENRE_NAMES, getMovie } from '@/api/movies.js';
import MovieGrid from '@/components/MovieGrid.jsx';
import useUserData from '@/hooks/useUserData.js';
import { localize } from '@/i18n/messages.js';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './ProfilePage.module.scss';

function getTopGenres(movies, language) {
  const genreCounts = new Map();

  for (const movie of movies) {
    for (const genre of movie.genres) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }
  }

  return [...genreCounts]
    .map(([genre, count]) => ({ name: GENRE_NAMES[genre]?.[language] ?? genre, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, language))
    .slice(0, 3)
    .map(({ name }) => name);
}

export default function ProfilePage() {
  const { language, copy } = useLanguage();
  const { ratings, watched, watchlist, toggleWatched, toggleWatchlist } = useUserData();
  const ratedMovies = Object.keys(ratings).map(getMovie).filter(Boolean);
  const watchedMovies = watched.map(getMovie).filter(Boolean).reverse();
  const savedMovies = watchlist.map(getMovie).filter(Boolean);
  const totalRating = ratedMovies.reduce((total, { id }) => total + ratings[id], 0);
  const average = ratedMovies.length
    ? (totalRating / ratedMovies.length).toLocaleString(language, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })
    : '—';
  const topGenres = getTopGenres(watchedMovies, language);

  return (
    <div className={styles.profile}>
      <h1>{copy.profile}</h1>

      <dl className={styles.stats}>
        <div>
          <dt>{copy.watchedCount}</dt>
          <dd>{watchedMovies.length}</dd>
        </div>
        <div>
          <dt>{copy.ratedCount}</dt>
          <dd>{ratedMovies.length}</dd>
        </div>
        <div>
          <dt>{copy.averageRating}</dt>
          <dd>{average}</dd>
        </div>
        <div>
          <dt>{copy.topGenres}</dt>
          <dd>{topGenres.join(', ') || '—'}</dd>
        </div>
      </dl>

      <section aria-labelledby="watched-films">
        <h2 id="watched-films">{copy.watchedFilms}</h2>
        {watchedMovies.length ? (
          <MovieGrid movies={watchedMovies} />
        ) : (
          <div className={styles.empty}>
            <p>{copy.watchedEmpty}</p>
            <Link to="/search" className={styles.action}>
              {copy.findFilm}
            </Link>
          </div>
        )}
      </section>

      <section aria-labelledby="watchlist">
        <h2 id="watchlist">{copy.watchlist}</h2>
        {savedMovies.length ? (
          <MovieGrid
            movies={savedMovies}
            renderAction={(movie) => (
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.action}
                  aria-label={copy.markFilmWatched(localize(movie.title, language).text)}
                  onClick={() => toggleWatched(movie.id)}
                >
                  {copy.watched}
                </button>
                <button
                  type="button"
                  className={styles.action}
                  aria-label={copy.removeFilm(localize(movie.title, language).text)}
                  onClick={() => toggleWatchlist(movie.id)}
                >
                  {copy.remove}
                </button>
              </div>
            )}
          />
        ) : (
          <div className={styles.empty}>
            <p>{copy.watchlistEmpty}</p>
            <Link to="/swipe" className={styles.action}>
              {copy.browseSwipe}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
