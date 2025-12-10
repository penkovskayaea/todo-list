import React from "react";
import { Routes, Route } from "react-router-dom";
import { TodoProvider } from "./context/TodoContext";
import HomePage from "./pages/HomePage";
import TaskPage from "./pages/TaskPage";
import NotFoundPage from "./pages/NotFoundPage";
import styles from "./App.module.css";

function App() {
  return (
    <TodoProvider>
      <div className={styles.container}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/task/:id" element={<TaskPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </TodoProvider>
  );
}

export default App;
