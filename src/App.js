import React, { useContext } from 'react';
import { TodoContext } from './context/TodoContext';
import TodoItem from './components/TodoItem/TodoItem';
import TodoForm from './components/TodoForm/TodoForm';
import SearchBar from './components/SearchBar/SearchBar';
import SortButton from './components/SortButton/SortButton';
import styles from './App.module.css';

function App() {
	const { todos, loading, error, refreshTodos } = useContext(TodoContext);

	if (loading && todos.length === 0) {
		return (
			<div className={styles.container}>
				<div className={styles.loading}>Загружаем дела...</div>
			</div>
		);
	}

	return (
		<div className={styles.container}>
			<header className={styles.header}>
				<h1 className={styles.title}>Мои задачи</h1>
				<p className={styles.subtitle}>Управляй своими делами эффективно</p>
			</header>

			{error && (
				<div className={styles.errorContainer}>
					<div className={styles.error}>
						{error}
						<br />
						<small>Запустите JSON Server: npm run server</small>
					</div>
					<button onClick={refreshTodos} className={styles.retryButton}>
						Обновить
					</button>
				</div>
			)}

			<div className={styles.controls}>
				<div className={styles.searchSort}>
					<SearchBar />
					<SortButton />
				</div>
				<TodoForm />
			</div>

			{loading && todos.length > 0 && (
				<div className={styles.loadingOverlay}>Обновление...</div>
			)}

			<div className={styles.todoList}>
				{todos.length === 0 ? (
					<div className={styles.empty}>
						{error ? 'Ошибка загрузки задач' : 'Добавьте первую задачу!'}
					</div>
				) : (
					todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
				)}
			</div>

			<footer className={styles.footer}>
				<div className={styles.stats}>
					<span>Всего: {todos.length}</span>
					<span>Выполнено: {todos.filter((t) => t.completed).length}</span>
					<span>Осталось: {todos.filter((t) => !t.completed).length}</span>
				</div>
			</footer>
		</div>
	);
}

export default App;
