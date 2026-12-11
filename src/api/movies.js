import movies from './movies.json';

export const GENRE_NAMES = {
  drama: { uk: 'драма', en: 'drama' },
  comedy: { uk: 'комедія', en: 'comedy' },
  action: { uk: 'бойовик', en: 'action' },
  thriller: { uk: 'трилер', en: 'thriller' },
  horror: { uk: 'жахи', en: 'horror' },
  'sci-fi': { uk: 'наукова фантастика', en: 'science fiction' },
  fantasy: { uk: 'фентезі', en: 'fantasy' },
  crime: { uk: 'кримінал', en: 'crime' },
  romance: { uk: 'мелодрама', en: 'romance' },
  animation: { uk: 'анімація', en: 'animation' },
  adventure: { uk: 'пригоди', en: 'adventure' },
  war: { uk: 'воєнний', en: 'war' },
  biography: { uk: 'біографічний', en: 'biography' },
  western: { uk: 'вестерн', en: 'western' },
  mystery: { uk: 'детектив', en: 'mystery' },
  musical: { uk: 'мюзикл', en: 'musical' },
  history: { uk: 'історичний', en: 'history' },
};

const genreCounts = new Map();
for (const { genres } of movies) {
  for (const genre of genres) {
    genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
  }
}
const genres = [...genreCounts.keys()];

export function getPopular(count) {
  return movies.slice(0, count);
}

function normalizeTitle(title) {
  return title.normalize('NFC').trim().toLowerCase().replace(/[’ʼ]/g, "'").replace(/\s+/g, ' ');
}

export function searchMovies(query) {
  const normalizedQuery = normalizeTitle(query);
  if (!normalizedQuery) return [];

  const exact = [];
  const prefix = [];
  const partial = [];

  for (const movie of movies) {
    const titles = Object.values(movie.title).map(normalizeTitle);
    if (titles.includes(normalizedQuery)) {
      exact.push(movie);
    } else if (titles.some((title) => title.startsWith(normalizedQuery))) {
      prefix.push(movie);
    } else if (titles.some((title) => title.includes(normalizedQuery))) {
      partial.push(movie);
    }
  }

  return [...exact, ...prefix, ...partial];
}

export function getMovie(id) {
  return movies.find((movie) => movie.id === id);
}

export function getGenres() {
  return genres;
}

export function discoverByGenres(selectedGenres) {
  return movies.filter((movie) => movie.genres.some((genre) => selectedGenres.includes(genre)));
}

const HIGH_RATING = 4;
const SWIPE_GENRE_WEIGHT = 0.25;

export function getRecommendations(
  ratings,
  watchlist,
  { watched = [], skipped = [], liked = [] } = {},
) {
  const excludedIds = new Set([...Object.keys(ratings), ...watchlist, ...watched, ...skipped]);
  const genreWeights = new Map();

  function addGenreWeight(genre, weight) {
    genreWeights.set(genre, (genreWeights.get(genre) ?? 0) + weight);
  }

  for (const [id, rating] of Object.entries(ratings)) {
    if (rating < HIGH_RATING) continue;
    for (const genre of getMovie(id)?.genres ?? []) {
      addGenreWeight(genre, rating - HIGH_RATING + 1);
    }
  }

  for (const id of new Set(liked)) {
    if (Object.hasOwn(ratings, id)) continue;
    for (const genre of getMovie(id)?.genres ?? []) {
      const specificity = 1 - genreCounts.get(genre) / movies.length;
      addGenreWeight(genre, SWIPE_GENRE_WEIGHT * specificity);
    }
  }

  return movies
    .filter(({ id }) => !excludedIds.has(id))
    .map((movie) => {
      const matches = movie.genres
        .filter((genre) => genreWeights.get(genre) > 0)
        .sort((a, b) => genreWeights.get(b) - genreWeights.get(a));
      const score = matches.reduce((total, genre) => total + genreWeights.get(genre), 0);
      return { movie, score, matches };
    })
    .sort((a, b) => {
      const difference = b.score - a.score;
      if (difference || a.score === 0) return difference;
      return (b.movie.criticScore ?? -1) - (a.movie.criticScore ?? -1);
    })
    .map(({ movie, matches }) => ({
      ...movie,
      recommendationGenres: matches,
    }));
}
