import { useId, useState } from 'react';
import styles from './MovieReview.module.scss';

// eslint-disable-next-line react/prop-types
export default function MovieReview({ value = '', onSave }) {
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
        Ваша рецензія
      </label>

      <textarea
        id={reviewId}
        className={styles.textarea}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Поділіться своїми враженнями від фільму..."
        rows={4}
        maxLength={500}
      />

      <div className={styles.footer}>
        <span className={styles.counter}>
          {text.length}/500
        </span>

        <div className={styles.actions}>
          {value && (
            <button
              className={styles.button}
              type="button"
              onClick={handleDelete}
            >
              Видалити
            </button>
          )}

          <button
            className={styles.button}
            type="submit"
            disabled={text.trim() === value}
          >
            Зберегти рецензію
          </button>
        </div>
      </div>
    </form>
  );
}