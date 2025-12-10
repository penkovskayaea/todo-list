import React, { useState, useEffect, useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "../components/TodoItem/TodoItem";
import TodoForm from "../components/TodoForm/TodoForm";
import SearchBar from "../components/SearchBar/SearchBar";
import SortButton from "../components/SortButton/SortButton";
import styles from "../App.module.css";

function HomePage() {
  const { todos, loading, error, addTodo } = useContext(TodoContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortByAlpha, setSortByAlpha] = useState(false);
  const [filteredTodos, setFilteredTodos] = useState([]);

  useEffect(() => {
    let result = [...todos];

    if (searchTerm) {
      result = result.filter((todo) =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortByAlpha) {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredTodos(result);
  }, [todos, searchTerm, sortByAlpha]);

  if (loading) {
    return (
      <div className={styles.container}>
        <div style={{ textAlign: "center", padding: "100px 20px" }}>
          Загружаем дела...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div
          style={{ textAlign: "center", padding: "100px 20px", color: "red" }}
        >
          Ошибка: {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <header
        style={{
          textAlign: "center",
          marginBottom: "40px",
          paddingBottom: "20px",
          borderBottom: "2px solid #f0f0f0",
        }}
      >
        <h1
          style={{
            fontSize: "2.8rem",
            color: "#333",
            marginBottom: "10px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Мои задачи
        </h1>
        <p style={{ color: "#666", fontSize: "1.1rem" }}>
          Управляй своими делами эффективно
        </p>
      </header>

      <div
        style={{
          background: "#f8f9fa",
          padding: "25px",
          borderRadius: "15px",
          marginBottom: "30px",
          border: "1px solid #eaeaea",
        }}
      >
        <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
          <SearchBar onSearch={setSearchTerm} />
          <SortButton isSorted={sortByAlpha} onToggle={setSortByAlpha} />
        </div>
        <TodoForm onAdd={addTodo} />
      </div>

      <div style={{ minHeight: "300px" }}>
        {filteredTodos.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#999",
              fontSize: "1.2rem",
              background: "#f8f9fa",
              borderRadius: "15px",
              border: "2px dashed #ddd",
            }}
          >
            {searchTerm ? "Ничего не найдено" : "Добавьте первую задачу!"}
          </div>
        ) : (
          filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>

      <footer
        style={{
          marginTop: "40px",
          paddingTop: "20px",
          borderTop: "2px solid #f0f0f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            color: "#666",
            fontWeight: "500",
          }}
        >
          <span
            style={{
              padding: "8px 16px",
              background: "#f0f0f0",
              borderRadius: "20px",
            }}
          >
            Всего: {todos.length}
          </span>
          <span
            style={{
              padding: "8px 16px",
              background: "#f0f0f0",
              borderRadius: "20px",
            }}
          >
            Выполнено: {todos.filter((t) => t.completed).length}
          </span>
          <span
            style={{
              padding: "8px 16px",
              background: "#f0f0f0",
              borderRadius: "20px",
            }}
          >
            Осталось: {todos.filter((t) => !t.completed).length}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
