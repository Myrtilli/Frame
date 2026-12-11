// Builds src/api/movies.json from Wikidata and Ukrainian + English Wikipedia.
// Run: npm run build:movies
import { writeFileSync } from 'node:fs';

const OUTPUT = 'src/api/movies.json';
const CATALOG_SIZE = 100;
const WIKI_BATCH = 20;
const PAUSE_MS = 2000;
const MAX_ATTEMPTS = 6;
const OVERVIEW_MAX = 400;
const STRESS_MARK = /\u0301/g;
const HEADERS = { 'User-Agent': 'Frame-study-project/0.1 (non-commercial, educational)' };

// Well-known films from IMDb Top 250, by IMDb id. English title is only for checking the match.
const FILMS = `
tt0111161 The Shawshank Redemption
tt0068646 The Godfather
tt0468569 The Dark Knight
tt0071562 The Godfather Part II
tt0050083 12 Angry Men
tt0108052 Schindler's List
tt0167260 The Lord of the Rings: The Return of the King
tt0110912 Pulp Fiction
tt0120737 The Lord of the Rings: The Fellowship of the Ring
tt0060196 The Good, the Bad and the Ugly
tt0109830 Forrest Gump
tt0167261 The Lord of the Rings: The Two Towers
tt0137523 Fight Club
tt1375666 Inception
tt0080684 The Empire Strikes Back
tt0133093 The Matrix
tt0099685 Goodfellas
tt0073486 One Flew Over the Cuckoo's Nest
tt0114369 Se7en
tt0047478 Seven Samurai
tt0038650 It's a Wonderful Life
tt0102926 The Silence of the Lambs
tt0816692 Interstellar
tt0120815 Saving Private Ryan
tt0317248 City of God
tt0118799 Life Is Beautiful
tt0120689 The Green Mile
tt0076759 Star Wars
tt0103064 Terminator 2: Judgment Day
tt0088763 Back to the Future
tt0245429 Spirited Away
tt0054215 Psycho
tt0253474 The Pianist
tt6751668 Parasite
tt0110413 Léon: The Professional
tt0110357 The Lion King
tt0172495 Gladiator
tt0120586 American History X
tt0407887 The Departed
tt0482571 The Prestige
tt2582802 Whiplash
tt0114814 The Usual Suspects
tt0034583 Casablanca
tt1675434 The Intouchables
tt0095327 Grave of the Fireflies
tt0064116 Once Upon a Time in the West
tt0095765 Cinema Paradiso
tt0047396 Rear Window
tt0078748 Alien
tt0021749 City Lights
tt0078788 Apocalypse Now
tt0209144 Memento
tt0082971 Raiders of the Lost Ark
tt1853728 Django Unchained
tt0910970 WALL-E
tt0405094 The Lives of Others
tt0043014 Sunset Boulevard
tt0050825 Paths of Glory
tt0081505 The Shining
tt0032553 The Great Dictator
tt4154756 Avengers: Infinity War
tt0090605 Aliens
tt0057012 Dr. Strangelove
tt1345836 The Dark Knight Rises
tt0364569 Oldboy
tt0087843 Once Upon a Time in America
tt0169547 American Beauty
tt0112573 Braveheart
tt0082096 Das Boot
tt0086190 Return of the Jedi
tt0114709 Toy Story
tt0119698 Princess Mononoke
tt0045152 Singin' in the Rain
tt0180093 Requiem for a Dream
tt0338013 Eternal Sunshine of the Spotless Mind
tt0086879 Amadeus
tt0062622 2001: A Space Odyssey
tt0105236 Reservoir Dogs
tt0033467 Citizen Kane
tt0053125 North by Northwest
tt0056172 Lawrence of Arabia
tt0052357 Vertigo
tt0066921 A Clockwork Orange
tt0211915 Amélie
tt0075314 Taxi Driver
tt0093058 Full Metal Jacket
tt0086250 Scarface
tt0070735 The Sting
tt0208092 Snatch
tt0119217 Good Will Hunting
tt0112641 Casino
tt0040522 Bicycle Thieves
tt0435761 Toy Story 3
tt0361748 Inglourious Basterds
tt0266697 Kill Bill: Volume 1
tt0097576 Indiana Jones and the Last Crusade
tt0095016 Die Hard
tt0083658 Blade Runner
tt0089881 Ran
tt0117951 Trainspotting
tt0077416 The Deer Hunter
tt0120382 The Truman Show
tt0118715 The Big Lebowski
tt0107290 Jurassic Park
tt0073195 Jaws
tt0268978 A Beautiful Mind
tt0372784 Batman Begins
tt0047296 On the Waterfront
tt0457430 Pan's Labyrinth
tt0434409 V for Vendetta
tt0993846 The Wolf of Wall Street
tt1130884 Shutter Island
tt0477348 No Country for Old Men
tt0469494 There Will Be Blood
tt0198781 Monsters, Inc.
tt0266543 Finding Nemo
tt2380307 Coco
tt0167404 The Sixth Sense
tt1392190 Mad Max: Fury Road
tt0096283 My Neighbor Totoro
tt0055630 Yojimbo
tt0046912 Dial M for Murder
tt0015864 The Gold Rush
tt0075148 Rocky
tt0092005 Stand by Me
tt0080678 The Elephant Man
tt0091251 Come and See
tt15398776 Oppenheimer
tt4633694 Spider-Man: Into the Spider-Verse
tt0027977 Modern Times
tt0042192 All About Eve
tt0017136 Metropolis
tt0053604 The Apartment
tt0031381 Gone with the Wind
tt0032138 The Wizard of Oz
tt0113277 Heat
tt0105695 Unforgiven
tt0758758 Into the Wild
tt0107048 Groundhog Day
tt0120338 Titanic
tt0499549 Avatar
tt0848228 The Avengers
tt0241527 Harry Potter and the Philosopher's Stone
tt1201607 Harry Potter and the Deathly Hallows – Part 2
tt0325980 Pirates of the Caribbean: The Curse of the Black Pearl
tt0088247 The Terminator
tt0093779 The Princess Bride
tt0116282 Fargo
`
  .trim()
  .split('\n')
  .map((line) => {
    const [imdb, ...title] = line.split(' ');
    return { imdb, title: title.join(' ') };
  });

// English genre label keyword -> genre key used in the catalog. Order is the display order.
const GENRES = [
  [/drama/, 'drama'],
  [/comedy/, 'comedy'],
  [/action/, 'action'],
  [/thriller/, 'thriller'],
  [/horror/, 'horror'],
  [/science fiction/, 'sci-fi'],
  [/fantasy/, 'fantasy'],
  [/crime|gangster|heist/, 'crime'],
  [/romance|romantic/, 'romance'],
  [/animat/, 'animation'],
  [/adventure/, 'adventure'],
  [/\bwar\b/, 'war'],
  [/biograph/, 'biography'],
  [/western/, 'western'],
  [/mystery|detective/, 'mystery'],
  [/musical/, 'musical'],
  [/histor/, 'history'],
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, { headers: HEADERS });
    if (response.ok) return response.json();
    if (response.status !== 429 || attempt === MAX_ATTEMPTS) {
      throw new Error(`HTTP ${response.status} for ${url.slice(0, 120)}`);
    }
    const waitSeconds = Number(response.headers.get('retry-after')) || attempt * 30;
    console.log(`  rate limited, waiting ${waitSeconds}s`);
    await sleep(waitSeconds * 1000);
  }
}

async function fetchWikidata() {
  const values = FILMS.map(({ imdb }) => `"${imdb}"`).join(' ');
  const query = `
SELECT ?film ?imdb (SAMPLE(?label) AS ?enLabel) ?article ?links (MIN(?date) AS ?pub) (MIN(?dur) AS ?runtime)
       (SAMPLE(?dirLabel) AS ?director) (SAMPLE(?dirEnLabel) AS ?directorEn) (SAMPLE(?enArt) AS ?enArticle)
       (GROUP_CONCAT(DISTINCT ?genreEn; separator="|") AS ?genres)
WHERE {
  VALUES ?imdb { ${values} }
  ?film wdt:P345 ?imdb; wikibase:sitelinks ?links.
  ?article schema:about ?film; schema:isPartOf <https://uk.wikipedia.org/>.
  OPTIONAL { ?film rdfs:label ?label FILTER(LANG(?label) IN ("en", "mul")) }
  OPTIONAL { ?film wdt:P577 ?date }
  OPTIONAL { ?film wdt:P2047 ?dur }
  OPTIONAL { ?enArt schema:about ?film; schema:isPartOf <https://en.wikipedia.org/>. }
  OPTIONAL {
    ?film wdt:P57 ?dir.
    ?dir rdfs:label ?dirLabel FILTER(LANG(?dirLabel) = "uk")
    OPTIONAL { ?dir rdfs:label ?dirEnLabel FILTER(LANG(?dirEnLabel) IN ("en", "mul")) }
  }
  OPTIONAL {
    { ?film wdt:P136 ?genre } UNION { ?film wdt:P31 ?genre }
    ?genre rdfs:label ?genreEn FILTER(LANG(?genreEn) = "en")
  }
}
GROUP BY ?film ?imdb ?article ?links`;
  const data = await getJson(
    `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`,
  );
  return data.results.bindings;
}

// Rotten Tomatoes "Tomatometer score" (review score P444, method P459), newest value per film.
const TOMATOMETER = 'Q108403393';

async function fetchCriticScores(filmIds) {
  const values = filmIds.map((id) => `wd:${id}`).join(' ');
  const query = `
SELECT ?film ?score ?date WHERE {
  VALUES ?film { ${values} }
  ?film p:P444 ?statement.
  ?statement ps:P444 ?score; pq:P459 wd:${TOMATOMETER}.
  OPTIONAL { ?statement pq:P585 ?date }
}`;
  const data = await getJson(
    `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`,
  );
  const newest = new Map();
  for (const row of data.results.bindings) {
    const id = row.film.value.split('/').pop();
    const date = row.date?.value ?? '';
    const percent = Number.parseInt(row.score.value, 10);
    if (Number.isNaN(percent) || (newest.has(id) && newest.get(id).date >= date)) continue;
    newest.set(id, { percent, date });
  }
  return new Map([...newest].map(([id, { percent }]) => [id, percent]));
}

async function fetchWikipedia(lang, titles) {
  const pages = new Map();
  for (let i = 0; i < titles.length; i += WIKI_BATCH) {
    const batch = titles.slice(i, i + WIKI_BATCH);
    const params = new URLSearchParams({
      action: 'query',
      prop: lang === 'uk' ? 'pageimages|extracts' : 'extracts',
      piprop: 'thumbnail',
      pithumbsize: '500',
      exintro: '1',
      explaintext: '1',
      exsentences: '3',
      exlimit: String(WIKI_BATCH),
      redirects: '1',
      format: 'json',
      titles: batch.join('|'),
    });
    const data = await getJson(`https://${lang}.wikipedia.org/w/api.php?${params}`);
    const rename = new Map();
    for (const { from, to } of [...(data.query.normalized ?? []), ...(data.query.redirects ?? [])]) {
      rename.set(from, to);
    }
    const byTitle = new Map(Object.values(data.query.pages).map((page) => [page.title, page]));
    for (const original of batch) {
      let title = original;
      while (rename.has(title)) title = rename.get(title);
      pages.set(original, byTitle.get(title));
    }
    await sleep(PAUSE_MS);
  }
  return pages;
}

function toGenres(labels) {
  const lower = labels.toLowerCase();
  return GENRES.filter(([pattern]) => pattern.test(lower)).map(([, name]) => name);
}

function shorten(text) {
  if (text.length <= OVERVIEW_MAX) return text;
  return `${text.slice(0, text.lastIndexOf(' ', OVERVIEW_MAX))}…`;
}

const rows = await fetchWikidata();
const expected = new Map(FILMS.map(({ imdb, title }) => [imdb, title]));
const found = new Set(rows.map((row) => row.imdb.value));
console.log(`wikidata: ${rows.length} of ${FILMS.length} films have a Ukrainian article`);
for (const { imdb, title } of FILMS) if (!found.has(imdb)) console.log(`  missing: ${imdb} ${title}`);
for (const row of rows) {
  const label = row.enLabel?.value ?? '';
  const want = expected.get(row.imdb.value);
  if (label.toLowerCase().replace(/[^a-z0-9]/g, '') !== want.toLowerCase().replace(/[^a-z0-9]/g, '')) console.log(`  label check: ${row.imdb.value} "${want}" vs "${label}"`);
}

const articleTitle = (url) => decodeURIComponent(url.split('/wiki/')[1]);
const stripQualifier = (title) => title.replace(/\s*\([^)]*\)$/, '');
const toOverview = (page) => (page?.extract ? shorten(page.extract.replace(STRESS_MARK, '').trim()) : undefined);

const ukTitles = rows.map((row) => articleTitle(row.article.value));
const enTitles = rows.filter((row) => row.enArticle).map((row) => articleTitle(row.enArticle.value));
const criticScores = await fetchCriticScores(rows.map((row) => row.film.value.split('/').pop()));
const ukPages = await fetchWikipedia('uk', ukTitles);
const enPages = await fetchWikipedia('en', enTitles);

const movies = rows
  .map((row, index) => {
    const ukPage = ukPages.get(ukTitles[index]);
    const enPage = row.enArticle ? enPages.get(articleTitle(row.enArticle.value)) : undefined;
    const id = row.film.value.split('/').pop();
    const movie = {
      id,
      title: {
        uk: ukPage && stripQualifier(ukPage.title),
        en: enPage ? stripQualifier(enPage.title) : row.enLabel?.value,
      },
      year: row.pub ? Number(row.pub.value.slice(0, 4)) : undefined,
      genres: toGenres(row.genres?.value ?? ''),
      director: row.director && { uk: row.director.value, en: row.directorEn?.value ?? row.director.value },
      runtime: row.runtime ? Math.round(Number(row.runtime.value)) : undefined,
      criticScore: criticScores.get(id),
      overview: { uk: toOverview(ukPage), en: toOverview(enPage) },
      poster: ukPage?.thumbnail?.source.split('?')[0],
    };
    return { movie, links: Number(row.links.value) };
  })
  .filter(({ movie }) => {
    const missing = ['year', 'poster'].filter((key) => !movie[key]);
    for (const field of ['title', 'overview']) {
      for (const lang of ['uk', 'en']) if (!movie[field][lang]) missing.push(`${field}.${lang}`);
    }
    if (!movie.genres.length) missing.push('genres');
    if (missing.length) console.log(`  dropped ${movie.id} ${movie.title.uk}: no ${missing.join(', ')}`);
    return !missing.length;
  })
  .sort((a, b) => b.links - a.links || a.movie.id.localeCompare(b.movie.id))
  .slice(0, CATALOG_SIZE)
  .map(({ movie }) => movie);

writeFileSync(OUTPUT, `${JSON.stringify(movies, null, 2)}\n`);
console.log(`written: ${movies.length} films to ${OUTPUT}`);
