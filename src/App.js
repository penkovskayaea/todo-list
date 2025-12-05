import React, { useState, useEffect, useContext } from "react";
import { TodoContext } from "./context/TodoContext";
import TodoItem from "./components/TodoItem/TodoItem";
import TodoForm from "./components/TodoForm/TodoForm";
import SearchBar from "./components/SearchBar/SearchBar";
import SortButton from "./components/SortButton/SortButton";
import styles from "./App.module.css";

function App() {
  const { todos, loading, error, addTodo } = useContext(TodoContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByAlpha, setSortByAlpha] = useState(false);
  const [filteredTodos, setFilteredTodos] = useState([]);

  useEffect(() => {
    let result = [...todos];

    // Фильтрация по поиску
    if (searchTerm) {
      result = result.filter((todo) =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Сортировка
    if (sortByAlpha) {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredTodos(result);
  }, [todos, searchTerm, sortByAlpha]);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загружаем дела...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Ошибка: {error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Мои задачи</h1>
        <p className={styles.subtitle}>Управляй своими делами эффективно</p>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchSort}>
          <SearchBar onSearch={setSearchTerm} />
          <SortButton isSorted={sortByAlpha} onToggle={setSortByAlpha} />
        </div>
        <TodoForm onAdd={addTodo} />
      </div>

      <div className={styles.todoList}>
        {filteredTodos.length === 0 ? (
          <div className={styles.empty}>
            {searchTerm ? "Ничего не найдено" : "Добавьте первую задачу!"}
          </div>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>

      <footer className={styles.footer}>
        <div className={styles.stats}>
          <span>Всего: {todos.length}</span>
          <span>Выполнено: {todos.filter((t) => t.completed).length}</span>
          <span>Осталось: {todos.filter((t) => !t.completed).length}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
