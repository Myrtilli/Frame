import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GENRE_NAMES, getRecommendations } from '@/api/movies.js';
import MovieCard from '@/components/MovieCard.jsx';
import useLanguage from '@/i18n/useLanguage.js';
import useUserData from '@/hooks/useUserData.js';
import styles from './SwipePage.module.scss';

const SWIPE_THRESHOLD = 80;
const EXIT_DURATION_MS = 240;

export default function SwipePage() {
  const { copy, language } = useLanguage();
  const { ratings, watchlist, watched, swipe, recordSwipe, restartSwipe, undoSwipe } =
    useUserData();
  const { skipped, liked } = swipe;

  const [dragOffset, setDragOffset] = useState(0);
  const [isReturning, setIsReturning] = useState(false);
  const [exitingMovie, setExitingMovie] = useState(null);
  const cardRef = useRef(null);
  const exitAnimation = useRef(null);
  const dragStart = useRef(null);
  const wasDragged = useRef(false);

  const [nextMovie] = useMemo(
    () => getRecommendations(ratings, watchlist, { watched, skipped, liked }),
    [ratings, watchlist, watched, skipped, liked],
  );
  const movie = exitingMovie ?? nextMovie;
  const matchingGenres = movie?.recommendationGenres
    .slice(0, 2)
    .map((genre) => GENRE_NAMES[genre]?.[language] ?? genre);
  const dragDistance = Math.abs(dragOffset);
  const previewAction = dragOffset > 0 ? 'save' : 'skip';
  const showPreview = !isReturning && dragDistance >= 14;

  useEffect(
    () => () => {
      const animation = exitAnimation.current;
      exitAnimation.current = null;
      animation?.cancel();
    },
    [],
  );

  function returnCard() {
    setIsReturning(true);
    setDragOffset(0);
  }

  function swipeCard(action) {
    if (!movie || exitAnimation.current) return;

    const card = cardRef.current;
    dragStart.current = null;
    setIsReturning(false);

    if (!card?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDragOffset(0);
      recordSwipe(movie.id, action);
      return;
    }

    const direction = action === 'save' ? 1 : -1;
    const distance = Math.max(window.innerWidth / 2, Math.abs(dragOffset)) + card.offsetWidth;
    const animation = card.animate(
      [
        { transform: getComputedStyle(card).transform, opacity: 1 },
        {
          transform: `translateX(${direction * distance}px) rotate(${direction * 16}deg)`,
          opacity: 0,
        },
      ],
      { duration: EXIT_DURATION_MS, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'forwards' },
    );

    exitAnimation.current = animation;
    setExitingMovie(movie);
    recordSwipe(movie.id, action);

    function finishExit() {
      if (exitAnimation.current !== animation) return;

      exitAnimation.current = null;
      wasDragged.current = false;
      setDragOffset(0);
      setExitingMovie(null);
    }

    animation.finished.then(finishExit, finishExit);
  }

  function handlePointerDown(event) {
    if (exitAnimation.current || !event.isPrimary || event.button !== 0) return;

    dragStart.current = { pointerId: event.pointerId, x: event.clientX };
    wasDragged.current = false;
    setIsReturning(false);
  }

  function handlePointerMove(event) {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) return;

    const offset = event.clientX - start.x;

    if (!wasDragged.current && Math.abs(offset) > 10) {
      wasDragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    setDragOffset(offset);
  }

  function handlePointerUp(event) {
    const start = dragStart.current;
    if (start?.pointerId !== event.pointerId) return;

    dragStart.current = null;
    const offset = event.clientX - start.x;

    if (Math.abs(offset) >= SWIPE_THRESHOLD) {
      swipeCard(offset > 0 ? 'save' : 'skip');
    } else {
      returnCard();
    }
  }

  function handlePointerCancel(event) {
    if (dragStart.current?.pointerId !== event.pointerId) return;

    dragStart.current = null;
    returnCard();
  }

  function handleClickCapture(event) {
    if (exitAnimation.current || (event.detail > 0 && wasDragged.current)) {
      event.preventDefault();
      event.stopPropagation();
      wasDragged.current = false;
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.intro}>
        <h1>{copy.swipeMode}</h1>
        {movie && (
          <p className={styles.reason}>
            {matchingGenres.length ? copy.genreMatch(matchingGenres.join(', ')) : copy.popularFilm}
          </p>
        )}
      </div>

      {movie ? (
        <div
          key={movie.id}
          ref={cardRef}
          className={isReturning ? `${styles.card} ${styles.returning}` : styles.card}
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
          {showPreview && (
            <span
              className={`${styles.preview} ${styles[`${previewAction}-preview`]}`}
              data-ready={dragDistance >= SWIPE_THRESHOLD}
              aria-hidden="true"
            >
              {previewAction === 'save' ? copy.swipeSave : copy.swipeSkip}
            </span>
          )}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>{copy.queueEmpty}</p>
          {swipe.skipped.length > 0 && (
            <button type="button" className={styles['queue-action']} onClick={restartSwipe}>
              {copy.restartQueue}
            </button>
          )}
          <Link to="/" className={styles['queue-action']}>
            {copy.browseCatalog}
          </Link>
        </div>
      )}

      <div className={styles.actions}>
        {movie && (
          <button
            type="button"
            className={`${styles.button} ${styles.skip}`}
            onClick={() => swipeCard('skip')}
            disabled={Boolean(exitingMovie)}
            aria-label={copy.skipFilm}
          >
            ✕
          </button>
        )}
        {swipe.lastAction && (
          <button
            type="button"
            className={styles.button}
            onClick={undoSwipe}
            disabled={Boolean(exitingMovie)}
            aria-label={copy.undo}
          >
            ↶
          </button>
        )}
        {movie && (
          <button
            type="button"
            className={`${styles.button} ${styles.like}`}
            onClick={() => swipeCard('save')}
            disabled={Boolean(exitingMovie)}
            aria-label={copy.addToWatchlist}
          >
            ✓
          </button>
        )}
      </div>
    </section>
  );
}
