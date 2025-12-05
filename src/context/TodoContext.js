import React, { createContext, useState, useEffect, useCallback } from "react";
import {
  fetchTodos,
  addTodoToFirebase,
  updateTodoInFirebase,
  deleteTodoFromFirebase,
} from "../api/firebase";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(
        "Не удалось загрузить задачи. Проверьте подключение к Firebase."
      );
      console.error("Ошибка загрузки:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = async (title) => {
    if (!title.trim()) return;

    try {
      const newTodo = {
        title: title.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      const id = await addTodoToFirebase(newTodo);
      setTodos((prev) => [...prev, { ...newTodo, id }]);
    } catch (err) {
      setError("Не удалось добавить задачу");
      console.error("Ошибка добавления:", err);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const updatedTodo = { ...todo, completed: !todo.completed };
      await updateTodoInFirebase(id, updatedTodo);
      setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
    } catch (err) {
      setError("Не удалось обновить задачу");
      console.error("Ошибка обновления:", err);
    }
  };

  const editTodo = async (id, newTitle) => {
    if (!newTitle.trim()) return;

    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const updatedTodo = { ...todo, title: newTitle.trim() };
      await updateTodoInFirebase(id, updatedTodo);
      setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
    } catch (err) {
      setError("Не удалось изменить задачу");
      console.error("Ошибка редактирования:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteTodoFromFirebase(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError("Не удалось удалить задачу");
      console.error("Ошибка удаления:", err);
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        addTodo,
        toggleTodo,
        editTodo,
        deleteTodo,
        refresh: loadTodos,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
