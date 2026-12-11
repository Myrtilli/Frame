import { useState } from 'react';
import { searchMovies } from '@/api/movies.js';
import MovieGrid from '@/components/MovieGrid.jsx';
import styles from './SearchPage.module.scss';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const movies = searchMovies(query);
  const count = movies.length;

  let status = 'Enter a film title in Ukrainian or English.';
  if (count > 0) {
    status = `${count} ${count === 1 ? 'film' : 'films'} found.`;
  } else if (query.trim()) {
    status = 'No films found. Try a different title.';
  }

  return (
    <>
      <h1>Search</h1>
      <div className={styles.field} role="search">
        <label htmlFor="film-query">Film title</label>
        <input
          className={styles.input}
          id="film-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <p className={styles.status} role="status">{status}</p>
      {count > 0 && <MovieGrid movies={movies} />}
    </>
  );
}
