const STORAGE_KEY = 'frame:user-data';
const MIN_RATING = 1;
const MAX_RATING = 5;
const EMPTY_DATA = { ratings: {}, reviews: {}, watchlist: [] };

const listeners = new Set();
let data = load();

function load() {
  try {
    return { ...EMPTY_DATA, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return EMPTY_DATA;
  }
}

function save(nextData) {
  data = nextData;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  listeners.forEach((listener) => listener());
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

  save({ ...data, ratings: { ...data.ratings, [id]: value } });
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
  const watchlist = data.watchlist.includes(id)
    ? data.watchlist.filter((watchlistId) => watchlistId !== id)
    : [...data.watchlist, id];

  save({ ...data, watchlist });
}
