import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { fetchTodos, addTodo as apiAddTodo, updateTodo, deleteTodo } from '../api/api';

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
	const [todos, setTodos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [isAlphabetSorting, setIsAlphabetSorting] = useState(false);
	const loadingRef = useRef(false);

	const loadTodos = useCallback(
		async (search = searchPhrase, sort = isAlphabetSorting) => {
			if (loadingRef.current) return;

			try {
				loadingRef.current = true;
				setLoading(true);
				setError(null);

				const data = await fetchTodos(search, sort);
				setTodos(data);
			} catch (err) {
				console.error('Ошибка загрузки:', err);
				setError('Не удалось загрузить задачи. Проверьте JSON Server.');
			} finally {
				setLoading(false);
				loadingRef.current = false;
			}
		},
		[searchPhrase, isAlphabetSorting],
	);

	useEffect(() => {
		loadTodos();
	}, []);

	useEffect(() => {
		if (!loadingRef.current) {
			const timer = setTimeout(() => {
				loadTodos(searchPhrase, isAlphabetSorting);
			}, 300);

			return () => clearTimeout(timer);
		}
	}, [searchPhrase, isAlphabetSorting, loadTodos]);

	const addTodo = async (title) => {
		if (!title.trim()) return;

		try {
			const newTodo = {
				title: title.trim(),
				completed: false,
			};

			const createdTodo = await apiAddTodo(newTodo);
			setTodos((prev) => [...prev, createdTodo]);
		} catch (err) {
			setError('Не удалось добавить задачу');
			console.error('Ошибка добавления:', err);
		}
	};

	const toggleTodo = async (id) => {
		const todo = todos.find((t) => t.id === id);
		if (!todo) return;

		try {
			const updatedTodo = await updateTodo(id, { completed: !todo.completed });
			setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
		} catch (err) {
			setError('Не удалось обновить задачу');
			console.error('Ошибка обновления:', err);
		}
	};

	const editTodo = async (id, newTitle) => {
		if (!newTitle.trim()) return;

		try {
			const updatedTodo = await updateTodo(id, { title: newTitle.trim() });
			setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
		} catch (err) {
			setError('Не удалось изменить задачу');
			console.error('Ошибка редактирования:', err);
		}
	};

	const removeTodo = async (id) => {
		try {
			await deleteTodo(id);
			setTodos((prev) => prev.filter((t) => t.id !== id));
		} catch (err) {
			setError('Не удалось удалить задачу');
			console.error('Ошибка удаления:', err);
		}
	};

	const updateSearchPhrase = useCallback((phrase) => {
		setSearchPhrase(phrase);
	}, []);

	const toggleSorting = useCallback(() => {
		setIsAlphabetSorting((prev) => !prev);
	}, []);

	const refreshTodos = useCallback(() => {
		loadTodos(searchPhrase, isAlphabetSorting);
	}, [loadTodos, searchPhrase, isAlphabetSorting]);

	return (
		<TodoContext.Provider
			value={{
				todos,
				loading,
				error,
				isAlphabetSorting,
				addTodo,
				toggleTodo,
				editTodo,
				removeTodo,
				updateSearchPhrase,
				toggleSorting,
				refreshTodos,
			}}
		>
			{children}
		</TodoContext.Provider>
	);
};
