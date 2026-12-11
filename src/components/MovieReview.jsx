import { useId, useState } from 'react';
import useLanguage from '@/i18n/useLanguage.js';
import styles from './MovieReview.module.scss';

export default function MovieReview({ value = '', onSave }) {
  const { copy } = useLanguage();
  const [text, setText] = useState(value);
  const reviewId = useId();

  function handleSubmit(event) {
    event.preventDefault();
    onSave(text.trim());
  }

  function handleDelete() {
    setText('');
    onSave('');
  }

  return (
    <form className={styles.review} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor={reviewId}>
        {copy.review}
      </label>

      <textarea
        id={reviewId}
        className={styles.textarea}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={copy.reviewHint}
        rows={4}
        maxLength={500}
      />

      <div className={styles.footer}>
        <span className={styles.counter}>{text.length}/500</span>

        <div className={styles.actions}>
          {value && (
            <button className={styles.button} type="button" onClick={handleDelete}>
              {copy.deleteReview}
            </button>
          )}

          <button className={styles.button} type="submit" disabled={text.trim() === value}>
            {copy.saveReview}
          </button>
        </div>
      </div>
    </form>
  );
}
