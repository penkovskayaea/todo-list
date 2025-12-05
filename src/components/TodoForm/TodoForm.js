import React, { useState } from "react";
import styles from "./TodoForm.module.css";

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title);
      setTitle("");
      setIsExpanded(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {!isExpanded ? (
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className={styles.addButton}
        >
          + Добавить новую задачу
        </button>
      ) : (
        <div className={styles.inputGroup}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Что нужно сделать?"
            autoFocus
            className={styles.input}
          />
          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.submitBtn}>
              Добавить
            </button>
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                setTitle("");
              }}
              className={styles.cancelBtn}
            >
              Отмена
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

export default TodoForm;
