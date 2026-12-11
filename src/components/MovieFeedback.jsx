import useUserData from '@/hooks/useUserData.js';
import StarRating from './StarRating.jsx';
import MovieReview from './MovieReview.jsx';
import styles from './MovieFeedback.module.scss';

// eslint-disable-next-line react/prop-types
export default function MovieFeedback({ movieId }) {
  const { ratings, reviews, rate, setReview } = useUserData();

  return (
    <section className={styles.feedback} aria-label="Оцінка та рецензія">
      <StarRating
        value={ratings[movieId] ?? 0}
        onChange={(value) => rate(movieId, value)}
      />

      <MovieReview
        key={movieId}
        value={reviews[movieId] ?? ''}
        onSave={(text) => setReview(movieId, text)}
      />
    </section>
  );
}