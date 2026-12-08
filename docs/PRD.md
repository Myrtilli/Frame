# Frame: MVP product requirements

## Goal

Frame is a film diary with recommendations. A user finds films, rates and
reviews the ones they have seen, keeps a list of films to watch, and gets
suggestions based on what they liked.

The MVP shows that this loop works end to end in the browser: find, rate,
save, get recommendations.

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

- FR-1. The home page shows popular films from TMDB.
- FR-2. The search page finds films by title through TMDB.
- FR-3. Each film is shown as a card with poster, title and release year.
- FR-4. Clicking a card opens the film page.

### Film page

- FR-5. The film page at `/movie/:id` shows poster, title, year, genres,
  runtime, overview and TMDB rating.
- FR-6. The film page has controls to rate, review and add to the watchlist.

### Ratings and reviews

- FR-7. The user can give a film a rating from 1 to 5 and change it later.
- FR-8. The user can add, edit and delete a short text review.

### Watchlist

- FR-9. The user can add a film to the watchlist and remove it from the film
  page and from the profile.

### Profile

- FR-10. The profile shows rated films, the watchlist and statistics: number
  of rated films, average rating and most frequent genres.

### Recommendations

- FR-11. Recommendations come from the genres of films the user rated 4 or 5.
- FR-12. Films the user has already rated or added to the watchlist are not
  recommended.
- FR-13. If the user has no highly rated films, popular films are shown
  instead.

### Swipe mode

- FR-14. The `/swipe` page shows recommended films one card at a time.
- FR-15. Swipe right adds the film to the watchlist; swipe left skips it.
- FR-16. Swipe actions also work with buttons, not only gestures.

### Data and attribution

- FR-17. User data (ratings, reviews, watchlist) is stored in `localStorage`
  and survives a page reload.
- FR-18. For each saved film only the minimum is stored: `id`, `title`,
  `poster_path`, `genre_ids`. The profile and recommendations work without
  extra requests for saved films.
- FR-19. The app has an "About" section with an approved, unmodified TMDB
  logo, less prominent than the Frame logo, and the notice "This application
  uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise
  approved by TMDB", as the
  [TMDB API terms](https://www.themoviedb.org/api-terms-of-use) require.

## Acceptance criteria

| #     | Criterion                                                                    |
| ----- | ---------------------------------------------------------------------------- |
| AC-1  | The home page loads and shows at least one page of popular films.           |
| AC-2  | Searching for an existing title returns matching films.                     |
| AC-3  | Searching for a nonsense string shows an "empty results" message.          |
| AC-4  | Opening `/movie/:id` directly in the browser shows that film.               |
| AC-5  | A rating and review are still there after a page reload.                    |
| AC-6  | A film added to the watchlist appears in the profile; removing it there works. |
| AC-7  | Profile statistics change right after a new rating.                         |
| AC-8  | After rating a film 4 or 5, recommendations include films of its genres.   |
| AC-9  | Recommendations do not include rated or watchlisted films.                  |
| AC-10 | Swipe right adds the film to the watchlist; the next card appears.          |
| AC-11 | If TMDB is unreachable, the page shows an error message instead of breaking. |
| AC-12 | `npm run lint`, `npm run lint:styles` and `npm run build` pass on `dev`.    |

## Out of scope for the MVP

- Backend, user accounts, login, sync between devices.
- Social features: friends, following, comments, likes.
- Lists other than the watchlist.
- Diary with viewing dates and rewatches.
- Filters by year, country, director or cast.
- TV series.
- Import and export of data.
- Mobile app.

## Technical constraints

- React 19, Vite 8, SCSS Modules, `react-router-dom`.
- Data source: [TMDB API](https://developer.themoviedb.org/).
- The app runs locally through `npm run dev`; there is no public deployment.
- The TMDB token is kept in a local `.env` file as `TMDB_TOKEN`, which is
  never committed. The Vite dev server proxies `/api/tmdb` to TMDB and adds
  the token, so it never reaches the browser. Setup:
  [docs/tmdb-setup.md](tmdb-setup.md).
- The project is non-commercial: no fees, no ads. TMDB allows this use for
  free with attribution (FR-19). Data cached in `localStorage` must not be
  kept longer than 6 months.
- Text from TMDB is rendered as plain text, never as HTML.
