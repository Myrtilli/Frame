import { useState } from 'react';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './MoviePoster.module.scss';

export default function MoviePoster({ src, alt = '', loading }) {
  const { copy } = useLanguage();
  const [failedPoster, setFailedPoster] = useState(null);

  return (
    <div className={styles.poster} aria-hidden={!alt || undefined}>
      {src && src !== failedPoster ? (
        <img
          className={styles.image}
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailedPoster(src)}
        />
      ) : (
        <span>{copy.posterUnavailable}</span>
      )}
    </div>
  );
}
