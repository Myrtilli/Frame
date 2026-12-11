import { Route, Routes } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import HomePage from '@/pages/HomePage.jsx';
import MoviePage from '@/pages/MoviePage.jsx';
import ProfilePage from '@/pages/ProfilePage.jsx';
import SearchPage from '@/pages/SearchPage.jsx';
import SwipePage from '@/pages/SwipePage.jsx';
import styles from './App.module.scss';

export default function App() {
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
    </div>
  );
}
