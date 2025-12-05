import React from "react";
import styles from "./SortButton.module.css";

function SortButton({ isSorted, onToggle }) {
  return (
    <button
      onClick={() => onToggle(!isSorted)}
      className={`${styles.sortButton} ${isSorted ? styles.active : ""}`}
      title={isSorted ? "Отключить сортировку" : "Сортировать по алфавиту"}
    >
      <span className={styles.icon}>A</span>
      <span className={styles.arrow}>{isSorted ? "↓" : "→"}</span>
    </button>
  );
}

export default SortButton;
