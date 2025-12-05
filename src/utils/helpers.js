export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const filterTodos = (todos, searchTerm) => {
  if (!searchTerm) return todos;
  return todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

export const sortTodos = (todos, sortByAlpha) => {
  if (!sortByAlpha) return [...todos].reverse();
  return [...todos].sort((a, b) => a.title.localeCompare(b.title));
};
