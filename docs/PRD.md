# Frame: MVP product requirements

## Goal

Frame is a film diary with recommendations. A user finds films, rates and
reviews the ones they have seen, keeps a list of films to watch, and gets
suggestions based on what they liked.

The MVP follows a film from search to watchlist and viewing history. Ratings,
reviews and Swipe interactions help the user discover what to watch next.

## Target user

A person who watches films regularly and wants one place to:

- remember what they have seen and what they thought of it;
- keep a list of films to watch later;
- find the next film without scrolling through generic top lists.

## User stories

1. As a user, I want to see popular films on the home page, so that I have
   something to start from.
2. As a user, I want to search films by title, so that I can find a specific
   film.
3. As a user, I want to open a film page with its details, so that I can
   decide whether to watch it.
4. As a user, I want to rate a film from 1 to 5 and write a short review, so
   that I remember what I thought of it.
5. As a user, I want to add a film to my watchlist and remove it, so that I
   do not forget what I plan to watch.
6. As a user, I want to see my profile with my ratings, watchlist and
   statistics, so that I can see my viewing history at a glance.
7. As a user, I want recommendations based on the genres of films I rated
   highly, so that I find films I am likely to enjoy.
8. As a user, I want a swipe mode that shows one film at a time, so that I
   can quickly sort suggestions.

## Functional requirements

### Catalog and search

- FR-1. The home page shows the most popular films from the built-in catalog
  (see [Film data](#film-data)).
- FR-2. The search page finds films by Ukrainian or English title, ignoring
  case. Exact matches rank first. The search query stays in the URL so Back
  returns to the same results.
- FR-3. Each film is shown as a card with poster, title and release year.
- FR-4. Clicking a card opens the film page.

### Film page

- FR-5. The film page at `/movie/:id` shows poster, title, year, genres,
  director, runtime and a short description.
- FR-6. The film page has controls to rate, review, add to the watchlist and
  mark as watched without giving a rating.

### Ratings and reviews

- FR-7. The user can give a film a rating from 1 to 5 and change it later.
- FR-8. The user can add, edit and delete a short text review.

### Watchlist

- FR-9. The user can add a film to the watchlist and remove it from the film
  page and from the profile. Marking it as watched removes it from the
  watchlist.

### Profile

- FR-10. The profile shows watched films and the watchlist. The statistics
  include separate watched and rated counts, the average rating and the
  most frequent genres among watched films.

### Recommendations

- FR-11. Ratings of 4 and 5 strengthen matching genres, with 5 worth twice
  as much as 4. Right swipes add a weaker signal, weighted toward less common
  genres. An explicit rating supersedes any Swipe signal from that film.
- FR-12. Recommendations exclude watched, rated and watchlisted films, as
  well as films skipped in the current queue.
- FR-13. Genre matches come first, with critics’ scores breaking genre ties.
  Popular films fill the rest of the queue. The card states which genres
  matched or identifies the film as a popular pick.

### Swipe mode

- FR-14. The `/swipe` page shows recommended films one card at a time.
- FR-15. Swipe right saves the film to the watchlist and influences what
  appears next. Swipe left skips it for the current queue. The last action
  can be undone, and restarting the queue restores skipped candidates.
- FR-16. Swipe actions work with both gestures and buttons. Dragging shows
  the action and highlights it once the gesture reaches the swipe threshold.

### Data and attribution

- FR-17. Ratings, reviews, watchlist, watched films, Swipe progress, language
  and theme are stored in `localStorage` and survive a page reload.
- FR-18. User data references films by ID. Pages read the film details from
  the catalog with `getMovie(id)`.
- FR-19. The footer links to Wikidata for film data and Wikipedia for descriptions and posters.

## Acceptance criteria

| #     | Criterion                                                                                                |
| ----- | -------------------------------------------------------------------------------------------------------- |
| AC-1  | The home page shows popular films right away, with no loading state.                                     |
| AC-2  | Searching for a title from the catalog, in any case, returns that film.                                  |
| AC-3  | Searching for a nonsense string shows an "empty results" message.                                        |
| AC-4  | Opening `/movie/:id` directly in the browser shows that film.                                            |
| AC-5  | A rating and review are still there after a page reload.                                                 |
| AC-6  | A film added to the watchlist appears in the profile; removing it there works.                           |
| AC-7  | Profile statistics change right after a new rating.                                                      |
| AC-8  | After rating a film 4 or 5, recommendations include films of its genres.                                 |
| AC-9  | Recommendations exclude watched, rated, watchlisted and currently skipped films.                         |
| AC-10 | Swipe right adds the film to the watchlist; the next card appears.                                       |
| AC-11 | Opening `/movie/:id` with an id that is not in the catalog shows a "film not found" message.             |
| AC-12 | `npm run lint`, `npm run lint:styles` and `npm run build` pass on `dev`.                                 |
| AC-13 | Marking a watchlisted film as watched moves it to the viewing history without affecting the rated count. |
| AC-14 | A skipped film stays skipped after reload, and undo restores the previous Swipe action.                  |
| AC-15 | The header switches the interface language, and the selection survives a reload.                         |

## Out of scope for the MVP

- Backend, user accounts, login, sync between devices.
- Social features: friends, following, comments, likes.
- Lists other than the watchlist.
- Diary with viewing dates and rewatches.
- Filters by year, country, director or cast.
- Films outside the built-in catalog; live data from an online film API.
- TV series.
- Import and export of data.
- Mobile app.

## Film data

The app has no film API. The catalog is a fixed list of 100 well-known films
from the IMDb Top 250 in `src/api/movies.json`, built once from
[Wikidata](https://www.wikidata.org/) and Wikipedia in
[Ukrainian](https://uk.wikipedia.org/) and
[English](https://en.wikipedia.org/). No key, no account and no network
requests are needed for catalog data. Posters load from `upload.wikimedia.org`,
and web fonts load from Google Fonts.

Each film has this shape:

```json
{
  "id": "Q47703",
  "title": { "uk": "Хрещений батько", "en": "The Godfather" },
  "year": 1972,
  "genres": ["drama", "crime"],
  "director": { "uk": "Френсіс Форд Коппола", "en": "Francis Ford Coppola" },
  "runtime": 175,
  "criticScore": 97,
  "overview": { "uk": "«Хрещений батько» — …", "en": "The Godfather is a 1972 …" },
  "poster": "https://upload.wikimedia.org/…"
}
```

- `id` is the film's Wikidata id, used in `/movie/:id`.
- `title`, `overview` and `director` have a Ukrainian (`uk`) and an English
  (`en`) version.
- `director` can be missing.
- `criticScore` is the Rotten Tomatoes Tomatometer percentage from Wikidata, when available.
- The list is sorted by popularity: the number of Wikipedia language editions
  that have an article about the film. "Popular films" are the first films of
  the list.
- `genres` are keys from a short fixed list of main genres, so
  recommendations can match them. Their names in both languages are in
  `GENRE_NAMES`, e.g. `GENRE_NAMES.crime.uk` is "кримінал".

`src/api/movies.js` gives the rest of the app these functions, all
synchronous:

| Function                                                              | Returns                                                                                                        |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `getPopular(count)`                                                   | the first `count` films of the list                                                                            |
| `searchMovies(query)`                                                 | films whose Ukrainian or English title contains `query`, ignoring case                                         |
| `getMovie(id)`                                                        | one film, or `undefined` if there is none                                                                      |
| `getGenres()`                                                         | all genre keys used in the catalog                                                                             |
| `discoverByGenres(genres)`                                            | films that have at least one of `genres`                                                                       |
| `getRecommendations(ratings, watchlist, { watched, skipped, liked })` | eligible films ranked by genre match, followed by popular films. Each result includes its matching genre keys. |

## Technical constraints

- React 19, Vite 8, SCSS Modules, `react-router-dom`.
- The app runs locally through `npm run dev`.
- Film data is the built-in catalog described in [Film data](#film-data).
- The project is non-commercial: no fees, no ads.
- Descriptions are rendered as plain text, never as HTML.
