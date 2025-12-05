import React, { useState } from "react";
import { TodoContext } from "../../context/TodoContext";
import styles from "./TodoItem.module.css";

function TodoItem({ todo }) {
  const { toggleTodo, editTodo, deleteTodo } = React.useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleSave = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditText(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`${styles.todoItem} ${todo.completed ? styles.completed : ""}`}
    >
      <div className={styles.checkbox}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`}></label>
      </div>

      <div className={styles.content}>
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSave}
            autoFocus
            className={styles.editInput}
          />
        ) : (
          <div
            className={styles.title}
            onClick={() => !todo.completed && setIsEditing(true)}
          >
            {todo.title}
            {todo.createdAt && (
              <span className={styles.date}>
                {new Date(todo.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>
        )}
      </div>

      <div className={styles.actions}>
        {!todo.completed && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className={styles.editBtn}
            title="Редактировать"
          >
            ✏️
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className={styles.deleteBtn}
          title="Удалить"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
