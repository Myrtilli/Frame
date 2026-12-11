const STORAGE_KEY = 'frame:user-data';
const MIN_RATING = 1;
const MAX_RATING = 5;
const EMPTY_SWIPE = { skipped: [], liked: [], lastAction: null };
const EMPTY_DATA = {
  ratings: {},
  reviews: {},
  watchlist: [],
  watched: [],
  swipe: EMPTY_SWIPE,
};

const listeners = new Set();
let data = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    const ratings = saved.ratings ?? {};
    const watched = saved.watched ?? Object.keys(ratings);

    return {
      ...EMPTY_DATA,
      ...saved,
      ratings,
      watched,
      watchlist: (saved.watchlist ?? []).filter((id) => !watched.includes(id)),
      swipe: { ...EMPTY_SWIPE, ...saved.swipe },
    };
  } catch {
    return EMPTY_DATA;
  }
}

function save(nextData) {
  data = nextData;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Keep the current visit usable if the browser blocks storage.
  }
  listeners.forEach((listener) => listener());
}

function clearSwipeUndo(id, swipe) {
  return swipe.lastAction?.id === id ? { ...swipe, lastAction: null } : swipe;
}

function markWatched(id, current) {
  if (current.watched.includes(id)) return current;

  return {
    ...current,
    watched: [...current.watched, id],
    watchlist: current.watchlist.filter((movieId) => movieId !== id),
    swipe: clearSwipeUndo(id, current.swipe),
  };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getAll() {
  return data;
}

export function rate(id, value) {
  if (!Number.isInteger(value) || value < MIN_RATING || value > MAX_RATING) return;

  save({ ...markWatched(id, data), ratings: { ...data.ratings, [id]: value } });
}

export function toggleWatched(id) {
  if (data.watched.includes(id)) {
    save({ ...data, watched: data.watched.filter((movieId) => movieId !== id) });
  } else {
    save(markWatched(id, data));
  }
}

export function setReview(id, text) {
  const reviews = { ...data.reviews };
  const trimmedText = text.trim();
  if (trimmedText) {
    reviews[id] = trimmedText;
  } else {
    delete reviews[id];
  }

  save({ ...data, reviews });
}

export function toggleWatchlist(id) {
  if (data.watched.includes(id)) return;

  const watchlist = data.watchlist.includes(id)
    ? data.watchlist.filter((watchlistId) => watchlistId !== id)
    : [...data.watchlist, id];

  save({ ...data, watchlist, swipe: clearSwipeUndo(id, data.swipe) });
}

export function recordSwipe(id, action) {
  const { watched, watchlist, swipe } = data;
  if (watched.includes(id) || watchlist.includes(id) || swipe.skipped.includes(id)) return;

  const isSave = action === 'save';
  const addedLike = isSave && !swipe.liked.includes(id);

  save({
    ...data,
    watchlist: isSave ? [...watchlist, id] : watchlist,
    swipe: {
      skipped: action === 'skip' ? [...swipe.skipped, id] : swipe.skipped,
      liked: addedLike ? [...swipe.liked, id] : swipe.liked,
      lastAction: { id, action, addedLike },
    },
  });
}

export function undoSwipe() {
  const { swipe, watchlist } = data;
  if (!swipe.lastAction) return;

  const { id, action, addedLike } = swipe.lastAction;
  save({
    ...data,
    watchlist: action === 'save' ? watchlist.filter((movieId) => movieId !== id) : watchlist,
    swipe: {
      skipped:
        action === 'skip' ? swipe.skipped.filter((movieId) => movieId !== id) : swipe.skipped,
      liked: addedLike ? swipe.liked.filter((movieId) => movieId !== id) : swipe.liked,
      lastAction: null,
    },
  });
}

export function restartSwipe() {
  save({ ...data, swipe: { ...EMPTY_SWIPE, liked: data.swipe.liked } });
}
