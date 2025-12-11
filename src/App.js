import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadTodos } from './actions';
import TodoItem from './components/TodoItem/TodoItem';
import TodoForm from './components/TodoForm/TodoForm';
import SearchBar from './components/SearchBar/SearchBar';
import SortButton from './components/SortButton/SortButton';
import styles from './App.module.css';

function App() {
	const dispatch = useDispatch();
	const todos = useSelector((state) => state.todos.items);
	const loading = useSelector((state) => state.todos.loading);
	const error = useSelector((state) => state.todos.error);
	const searchTerm = useSelector((state) => state.ui.searchTerm);
	const sortByAlpha = useSelector((state) => state.ui.sortByAlpha);

	useEffect(() => {
		dispatch(loadTodos());
	}, [dispatch]);

	const filteredTodos = todos
		.filter((todo) => todo.title.toLowerCase().includes(searchTerm.toLowerCase()))
		.sort((a, b) => {
			if (sortByAlpha) {
				return a.title.localeCompare(b.title);
			}
			return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
		});

	if (loading) {
		return (
			<div className={styles.container}>
				<div className={styles.loading}>Загружаем дела...</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className={styles.container}>
				<div className={styles.error}>Ошибка: {error}</div>
			</div>
		);
	}

	return (
		<div className={styles.container}>
			<header className={styles.header}>
				<h1 className={styles.title}>Мои задачи</h1>
				<p className={styles.subtitle}>Управляй своими делами эффективно</p>
			</header>

			<div className={styles.controls}>
				<div className={styles.searchSort}>
					<SearchBar />
					<SortButton />
				</div>
				<TodoForm />
			</div>

			<div className={styles.todoList}>
				{filteredTodos.length === 0 ? (
					<div className={styles.empty}>
						{searchTerm ? 'Ничего не найдено' : 'Добавьте первую задачу!'}
					</div>
				) : (
					filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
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
