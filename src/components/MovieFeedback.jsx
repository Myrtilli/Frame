import useUserData from '@/hooks/useUserData.js';
import useLanguage from '@/i18n/useLanguage.js';
import StarRating from './StarRating.jsx';
import MovieReview from './MovieReview.jsx';
import styles from './MovieFeedback.module.scss';

export default function MovieFeedback({ movieId }) {
  const { copy } = useLanguage();
  const { ratings, reviews, rate, setReview } = useUserData();

  return (
    <section className={styles.feedback} aria-label={copy.feedback}>
      <StarRating value={ratings[movieId] ?? 0} onChange={(value) => rate(movieId, value)} />

      <MovieReview
        key={movieId}
        value={reviews[movieId] ?? ''}
        onSave={(text) => setReview(movieId, text)}
      />
    </section>
  );
}
