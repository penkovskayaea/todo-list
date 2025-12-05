import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  remove,
  push,
  child,
} from "firebase/database";

// Конфигурация Firebase (заменить на свои данные)
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export const fetchTodos = async () => {
  try {
    const dbRef = ref(database, "todos");
    const snapshot = await get(dbRef);

    if (snapshot.exists()) {
      const data = snapshot.val();
      return Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
    }
    return [];
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
    throw error;
  }
};

export const addTodoToFirebase = async (todo) => {
  try {
    const newTodoRef = push(ref(database, "todos"));
    await set(newTodoRef, todo);
    return newTodoRef.key;
  } catch (error) {
    console.error("Ошибка добавления:", error);
    throw error;
  }
};

export const updateTodoInFirebase = async (id, todo) => {
  try {
    const todoRef = ref(database, `todos/${id}`);
    await update(todoRef, todo);
  } catch (error) {
    console.error("Ошибка обновления:", error);
    throw error;
  }
};

export const deleteTodoFromFirebase = async (id) => {
  try {
    const todoRef = ref(database, `todos/${id}`);
    await remove(todoRef);
  } catch (error) {
    console.error("Ошибка удаления:", error);
    throw error;
  }
};
