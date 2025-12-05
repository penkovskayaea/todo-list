import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Простая проверка - выводим в консоль элемент
console.log("Root element:", document.getElementById("root"));

const container = document.getElementById("root");

if (!container) {
  console.error('Элемент с id="root" не найден в DOM!');
  console.error("Проверьте public/index.html");
} else {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
