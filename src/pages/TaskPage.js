import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TodoContext } from "../context/TodoContext";
import { fetchTodoById } from "../api";
import styles from "./TaskPage.module.css";

function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editTodo, deleteTodo } = useContext(TodoContext);
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    if (id === undefined) return;

    const loadTodo = async () => {
      try {
        setLoading(true);
        const loadedTodo = await fetchTodoById(id);

        if (!loadedTodo || loadedTodo.title === undefined) {
          navigate("/404");
          return;
        }

        setTodo(loadedTodo);
        setEditText(loadedTodo.title);
      } catch (err) {
        setError("Не удалось загрузить задачу");
        console.error("Ошибка загрузки:", err);
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, [id, navigate]);

  const handleSave = async () => {
    if (editText.trim() && todo) {
      try {
        await editTodo(todo.id, editText);
        setTodo({ ...todo, title: editText });
        setIsEditing(false);
      } catch (err) {
        setError("Не удалось сохранить изменения");
      }
    }
  };

  const handleDelete = async () => {
    if (todo && window.confirm("Вы уверены, что хотите удалить эту задачу?")) {
      try {
        await deleteTodo(todo.id);
        navigate("/");
      } catch (err) {
        setError("Не удалось удалить задачу");
      }
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загружаем задачу...</div>
      </div>
    );
  }

  if (error || !todo) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>{error || "Задача не найдена"}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button onClick={() => navigate(-1)} className={styles.backButton}>
        ← Назад
      </button>

      <div className={styles.todoCard}>
        <div className={styles.header}>
          <h2 className={styles.title}>Задача #{id}</h2>
          <div className={styles.date}>
            {todo.createdAt &&
              new Date(todo.createdAt).toLocaleDateString("ru-RU")}
          </div>
        </div>

        <div className={styles.content}>
          {isEditing ? (
            <div className={styles.editSection}>
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className={styles.editInput}
                rows="4"
              />
              <div className={styles.editButtons}>
                <button onClick={handleSave} className={styles.saveButton}>
                  Сохранить
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className={styles.cancelButton}
                >
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.todoContent}>
              <p className={styles.todoText}>{todo.title}</p>
              <div className={styles.status}>
                Статус: {todo.completed ? "✅ Выполнена" : "⏳ В процессе"}
              </div>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className={styles.editButton}
            >
              Редактировать
            </button>
          )}
          <button onClick={handleDelete} className={styles.deleteButton}>
            Удалить задачу
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
