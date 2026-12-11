import { useParams } from 'react-router-dom';
import { GENRE_NAMES, getMovie } from '@/api/movies.js';
import MovieFeedback from '@/components/MovieFeedback.jsx';
import MoviePoster from '@/components/MoviePoster.jsx';
import { localize } from '@/i18n/messages.js';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './MoviePage.module.scss';
import WatchlistButton from '@/components/WatchlistButton.jsx';
import useUserData from '@/hooks/useUserData.js';

export default function MoviePage() {
  const { language, copy } = useLanguage();
  const { id } = useParams();
  const { watched, watchlist, toggleWatched, toggleWatchlist } = useUserData();
  const movie = getMovie(id);

  if (!movie) return <h1>{copy.filmNotFound}</h1>;

  const { title, poster, year, runtime, director, genres, overview } = movie;
  const filmTitle = localize(title, language);
  const filmDirector = localize(director, language);
  const filmOverview = localize(overview, language);
  const genreNames = genres.map((genre) => GENRE_NAMES[genre]?.[language] ?? genre).join(', ');
  const isWatched = watched.includes(id);

  return (
    <article className={styles.movie}>
      <h1 className={styles.title} lang={filmTitle.lang}>
        {filmTitle.text}
      </h1>

      <div className={styles.poster}>
        <MoviePoster key={id} src={poster} alt={copy.posterFor(filmTitle.text)} />
      </div>

      <div className={styles.details}>
        <dl className={styles.metadata}>
          <div>
            <dt>{copy.releaseYear}</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt>{copy.runtime}</dt>
            <dd>{runtime ? copy.minutes(runtime) : copy.unknownRuntime}</dd>
          </div>
          <div>
            <dt>{copy.director}</dt>
            <dd lang={filmDirector.lang}>{filmDirector.text ?? copy.unknownDirector}</dd>
          </div>
          <div>
            <dt>{copy.genres}</dt>
            <dd>{genreNames}</dd>
          </div>
        </dl>

        <div className={styles.description}>
          <h2>{copy.overview}</h2>
          <p lang={filmOverview.lang}>{filmOverview.text}</p>
        </div>
        <div className={styles.actions}>
          {!isWatched && (
            <WatchlistButton
              isAdded={watchlist.includes(id)}
              onToggle={() => toggleWatchlist(id)}
            />
          )}
          <button
            type="button"
            className={styles['watched-button']}
            aria-label={copy.watched}
            aria-pressed={isWatched}
            onClick={() => toggleWatched(id)}
          >
            {isWatched ? `✓ ${copy.watched}` : copy.markWatched}
          </button>
        </div>
        <MovieFeedback movieId={id} />
      </div>
    </article>
  );
}
