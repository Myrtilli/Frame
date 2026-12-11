import { Route, Routes } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import useLanguage from '@/i18n/useLanguage.js';
import HomePage from '@/pages/HomePage.jsx';
import MoviePage from '@/pages/MoviePage.jsx';
import ProfilePage from '@/pages/ProfilePage.jsx';
import SearchPage from '@/pages/SearchPage.jsx';
import SwipePage from '@/pages/SwipePage.jsx';
import styles from './App.module.scss';

export default function App() {
  const { copy, language } = useLanguage();

  return (
    <div className={styles.app}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MoviePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/swipe" element={<SwipePage />} />
        </Routes>
      </main>
      <footer className={styles.credits}>
        <span>
          {copy.filmData} <a href="https://www.wikidata.org/">Wikidata</a>
        </span>
        <span>
          {copy.descriptionsAndPosters}{' '}
          <a href={`https://${language}.wikipedia.org/`}>{copy.wikipedia}</a>
        </span>
      </footer>
    </div>
  );
}
