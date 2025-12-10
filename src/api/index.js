const API_URL = "http://localhost:3001/todos";

export const fetchTodos = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Ошибка загрузки данных");
    return await response.json();
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
    throw error;
  }
};

export const fetchTodoById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error("Ошибка загрузки задачи");
    return await response.json();
  } catch (error) {
    console.error("Ошибка загрузки задачи:", error);
    throw error;
  }
};

export const addTodo = async (todo) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error("Ошибка добавления");
    return await response.json();
  } catch (error) {
    console.error("Ошибка добавления:", error);
    throw error;
  }
};

export const updateTodo = async (id, todo) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error("Ошибка обновления");
    return await response.json();
  } catch (error) {
    console.error("Ошибка обновления:", error);
    throw error;
  }
};

export const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Ошибка удаления");
    return await response.json();
  } catch (error) {
    console.error("Ошибка удаления:", error);
    throw error;
  }
};
