import React, { useState, useEffect } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import styles from "./SearchBar.module.css";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  return (
    <div className={styles.searchBar}>
      <div className={styles.searchIcon}>🔍</div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Поиск задач..."
        className={styles.input}
      />
      {searchTerm && (
        <button
          onClick={() => setSearchTerm("")}
          className={styles.clearBtn}
          title="Очистить поиск"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
