import { useRef, useState } from 'react';
import { getRecommendations } from '@/api/movies.js';
import MovieCard from '@/components/MovieCard.jsx';
import useUserData from '@/hooks/useUserData.js';
import styles from './SwipePage.module.scss';

export default function SwipePage() {
  const { ratings, watchlist, toggleWatchlist } = useUserData();
  const [skippedIds, setSkippedIds] = useState([]);

  const [dragOffset, setDragOffset] = useState(0);
  const dragStart = useRef(null);
  const wasDragged = useRef(false);

  const recommendations = getRecommendations(ratings, watchlist).filter(
    (movie) => !skippedIds.includes(movie.id),
  );

  const movie = recommendations[0];

  function handleSkip() {
    if (!movie) return;

    setSkippedIds((previous) => [...previous, movie.id]);
  }

  function handleLike() {
    if (!movie) return;

    if (!watchlist.includes(movie.id)) {
      toggleWatchlist(movie.id);
    }
  }

  function handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;

    dragStart.current = event.clientX;
    wasDragged.current = false;
  }

  function handlePointerMove(event) {
    if (dragStart.current === null) return;

    const offset = event.clientX - dragStart.current;

    if (Math.abs(offset) > 10) {
      wasDragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    setDragOffset(offset);
  }

  function handlePointerUp(event) {
    if (dragStart.current === null) return;

    const offset = event.clientX - dragStart.current;

    dragStart.current = null;
    setDragOffset(0);

    if (offset > 80) {
      handleLike();
    } else if (offset < -80) {
      handleSkip();
    }
  }

  function handlePointerCancel() {
    dragStart.current = null;
    setDragOffset(0);
  }

  function handleClickCapture(event) {
    if (wasDragged.current) {
      event.preventDefault();
      event.stopPropagation();
      wasDragged.current = false;
    }
  }

return (
  <section className={styles.page} lang="uk">
    <h1>Свайп-режим</h1>

    {movie ? (
      <>
        <div
          className={styles.card}
          style={{
            transform: `translateX(${dragOffset}px) rotate(${dragOffset / 20}deg)`,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          <MovieCard movie={movie} />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.skip}`}
            onClick={handleSkip}
            aria-label="Пропустити фільм"
          >
            ✕
          </button>

          <button
            type="button"
            className={`${styles.button} ${styles.like}`}
            onClick={handleLike}
            aria-label="Додати до списку перегляду"
          >
            ✓
          </button>
        </div>
      </>
    ) : (
      <p className={styles.empty}>
        Наразі більше немає рекомендацій.
      </p>
    )}
  </section>
);
}