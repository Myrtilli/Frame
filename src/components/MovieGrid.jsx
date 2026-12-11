import MovieCard from '@/components/MovieCard.jsx';
import useUserData from '@/hooks/useUserData.js';
import styles from './MovieGrid.module.scss';

export default function MovieGrid({ movies, renderAction }) {
  const { ratings } = useUserData();

  return (
    <ul className={styles.grid} role="list">
      {movies.map((movie) => (
        <li key={movie.id} className={styles.item}>
          <MovieCard movie={movie} rating={ratings[movie.id]} />
          {renderAction?.(movie)}
        </li>
      ))}
    </ul>
  );
}
