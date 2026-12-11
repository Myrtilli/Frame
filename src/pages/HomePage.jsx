import { getPopular } from '@/api/movies.js';
import MovieCard from '@/components/MovieCard.jsx';
import useUserData from '@/hooks/useUserData.js';
import styles from './HomePage.module.scss';

const POPULAR_MOVIE_COUNT = 12;
const popularMovies = getPopular(POPULAR_MOVIE_COUNT);

export default function HomePage() {
  const { ratings } = useUserData();

  return (
    <>
      <h1>Popular films</h1>
      <ul className={styles.grid} role="list">
        {popularMovies.map((movie) => (
          <li key={movie.id} className={styles.item}>
            <MovieCard movie={movie} rating={ratings[movie.id]} />
          </li>
        ))}
      </ul>
    </>
  );
}
