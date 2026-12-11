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

const genres = [...new Set(movies.flatMap((movie) => movie.genres))];

export function getPopular(count) {
  return movies.slice(0, count);
}

export function searchMovies(query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];

  return movies.filter((movie) =>
    Object.values(movie.title).some((title) => title.toLowerCase().includes(normalizedQuery)),
  );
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

export function getRecommendations(ratings, watchlist) {
  const excludedIds = new Set([...Object.keys(ratings), ...watchlist]);
  const likedGenres = new Set(
    Object.entries(ratings)
      .filter(([, rating]) => rating >= HIGH_RATING)
      .flatMap(([id]) => getMovie(id)?.genres ?? []),
  );
  const candidates = movies.filter((movie) => !excludedIds.has(movie.id));
  if (!likedGenres.size) return candidates;

  const countLikedGenres = (movie) => movie.genres.filter((genre) => likedGenres.has(genre)).length;

  return candidates
    .filter((movie) => countLikedGenres(movie) > 0)
    .sort((a, b) => countLikedGenres(b) - countLikedGenres(a));
}
