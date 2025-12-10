import React from "react";
import { Link } from "react-router-dom";
import { TodoContext } from "../../context/TodoContext";
import styles from "./TodoItem.module.css";

function TodoItem({ todo }) {
  const { toggleTodo } = React.useContext(TodoContext);

  const truncateText = (text, maxLength = 60) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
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
        <Link to={`/task/${todo.id}`} className={styles.titleLink}>
          <div className={styles.title}>
            {truncateText(todo.title)}
            {todo.createdAt && (
              <span className={styles.date}>
                {new Date(todo.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </Link>
      </div>
    </div>
  );
}

export default TodoItem;
