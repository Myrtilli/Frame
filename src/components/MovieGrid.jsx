import MovieCard from '@/components/MovieCard.jsx';
import useUserData from '@/hooks/useUserData.js';
import styles from './MovieGrid.module.scss';

// eslint-disable-next-line react/prop-types
export default function MovieGrid({ movies }) {
  const { ratings } = useUserData();

  return (
    <ul className={styles.grid} role="list">
      {movies.map((movie) => (
        <li key={movie.id} className={styles.item}>
          <MovieCard movie={movie} rating={ratings[movie.id]} />
        </li>
      ))}
    </ul>
  );
}
