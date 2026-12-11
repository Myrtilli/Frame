import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '@/api/movies.js';
import MovieGrid from '@/components/MovieGrid.jsx';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './SearchPage.module.scss';

export default function SearchPage() {
  const { copy } = useLanguage();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const movies = searchMovies(query);
  const count = movies.length;

  let status = copy.searchHint;
  if (count > 0) {
    status = copy.searchCount(count);
  } else if (query.trim()) {
    status = copy.searchEmpty;
  }

  function handleQueryChange(event) {
    const nextQuery = event.target.value;
    const nextParams = new URLSearchParams(params);
    if (nextQuery) {
      nextParams.set('q', nextQuery);
    } else {
      nextParams.delete('q');
    }
    setParams(nextParams, { replace: true });
  }

  return (
    <>
      <h1>{copy.search}</h1>
      <div className={styles.field} role="search">
        <label htmlFor="film-query">{copy.filmTitle}</label>
        <input
          className={styles.input}
          id="film-query"
          type="search"
          value={query}
          onChange={handleQueryChange}
        />
      </div>

      <p className={styles.status} role="status">
        {status}
      </p>
      {count > 0 && <MovieGrid movies={movies} />}
    </>
  );
}
