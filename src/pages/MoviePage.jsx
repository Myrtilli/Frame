import { useParams } from 'react-router-dom';
import { GENRE_NAMES, getMovie } from '@/api/movies.js';
import MoviePoster from '@/components/MoviePoster.jsx';
import styles from './MoviePage.module.scss';
import WatchlistButton from '@/components/WatchlistButton.jsx';
import useUserData from '@/hooks/useUserData.js';

export default function MoviePage() {
  const { id } = useParams();
  const { watchlist, toggleWatchlist } = useUserData();
  const movie = getMovie(id);

  if (!movie) return <h1>Film not found</h1>;

  const { title, poster, year, runtime, director, genres, overview } = movie;
  const filmTitle = title.uk || title.en;
  const genreNames = genres.map((genre) => GENRE_NAMES[genre].uk).join(', ');

  return (
    <article className={styles.movie} lang="uk">
      <h1 className={styles.title} lang={title.uk ? undefined : 'en'}>{filmTitle}</h1>

      <div className={styles.poster}>
        <MoviePoster key={id} src={poster} alt={`Постер фільму «${filmTitle}»`} />
      </div>

      <div className={styles.details}>
        <dl className={styles.metadata}>
          <div>
            <dt>Рік виходу</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt>Тривалість</dt>
            <dd>{runtime ? `${runtime} хв` : 'Невідома'}</dd>
          </div>
          <div>
            <dt>Режисер</dt>
            <dd lang={!director?.uk && director?.en ? 'en' : undefined}>
              {director?.uk || director?.en || 'Невідомий'}
            </dd>
          </div>
          <div>
            <dt>Жанри</dt>
            <dd>{genreNames}</dd>
          </div>
        </dl>

        <div className={styles.description}>
          <h2>Опис</h2>
          <p lang={overview.uk ? undefined : 'en'}>{overview.uk || overview.en}</p>
        </div>
        <WatchlistButton
          isAdded={watchlist.includes(id)}
          onToggle={() => toggleWatchlist(id)}
        />
      </div>
    </article>
  );
}
