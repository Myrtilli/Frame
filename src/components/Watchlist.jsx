import { getMovie } from '@/api/movies.js';
import MovieCard from '@/components/MovieCard.jsx';
import WatchlistButton from '@/components/WatchlistButton.jsx';
import useUserData from '@/hooks/useUserData.js';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './Watchlist.module.scss';

export default function Watchlist() {
  const { copy } = useLanguage();
  const { watchlist, ratings, toggleWatchlist } = useUserData();

  const movies = watchlist.map((id) => getMovie(id)).filter(Boolean);

  return (
    <section className={styles.section}>
      <h2>{copy.watchlist}</h2>

      {movies.length === 0 ? (
        <p className={styles.empty}>{copy.watchlistEmpty}</p>
      ) : (
        <ul className={styles.grid} role="list">
          {movies.map((movie) => (
            <li key={movie.id} className={styles.item}>
              <MovieCard movie={movie} rating={ratings[movie.id]} />

              <WatchlistButton isAdded onToggle={() => toggleWatchlist(movie.id)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
