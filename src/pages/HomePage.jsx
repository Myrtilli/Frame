import { getPopular } from '@/api/movies.js';
import MovieGrid from '@/components/MovieGrid.jsx';

const POPULAR_MOVIE_COUNT = 12;
const popularMovies = getPopular(POPULAR_MOVIE_COUNT);

export default function HomePage() {
  return (
    <>
      <h1>Popular films</h1>
      <MovieGrid movies={popularMovies} />
    </>
  );
}
