import { useState } from 'react';
import styles from './MoviePoster.module.scss';

export default function MoviePoster({ src, alt = '', loading }) {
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
        <span>Постер недоступний</span>
      )}
    </div>
  );
}
