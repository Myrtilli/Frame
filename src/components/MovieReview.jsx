import { useState } from 'react';
import styles from './MovieReview.module.scss';

// eslint-disable-next-line react/prop-types
export default function MovieReview({ value = '', onSave }) {
  const [text, setText] = useState(value);

  function handleSubmit(event) {
    event.preventDefault();
    onSave(text.trim());
  }

  return (
    <form className={styles.review} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="movie-review">
        Ваша рецензія
      </label>

      <textarea
        id="movie-review"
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

        <button
          className={styles.button}
          type="submit"
          disabled={text.trim() === value}
        >
          Зберегти рецензію
        </button>
      </div>
    </form>
  );
}
