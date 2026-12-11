import { getPopular } from '@/api/movies.js';
import useLanguage from '@/i18n/useLanguage.js';
import MovieGrid from '@/components/MovieGrid.jsx';

const POPULAR_MOVIE_COUNT = 12;
const popularMovies = getPopular(POPULAR_MOVIE_COUNT);

export default function HomePage() {
  const { copy } = useLanguage();

  return (
    <>
      <h1>{copy.popularFilms}</h1>
      <MovieGrid movies={popularMovies} />
    </>
  );
}
