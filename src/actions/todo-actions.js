import * as api from '../api/firebase';
import {
	TODOS_LOADING,
	TODOS_LOADED,
	TODOS_ERROR,
	TODO_ADDED,
	TODO_UPDATED,
	TODO_DELETED,
	SET_SEARCH_TERM,
	SET_SORT_BY_ALPHA,
} from './action-types';

export const loadTodos = () => async (dispatch) => {
	dispatch({ type: TODOS_LOADING });
	try {
		const todos = await api.fetchTodos();
		dispatch({ type: TODOS_LOADED, payload: todos });
	} catch (error) {
		dispatch({ type: TODOS_ERROR, payload: error.message });
	}
};

export const addTodo = (title) => async (dispatch) => {
	try {
		const todo = { title, completed: false, createdAt: new Date().toISOString() };
		const id = await api.addTodoToFirebase(todo);
		dispatch({ type: TODO_ADDED, payload: { ...todo, id } });
	} catch (error) {
		dispatch({ type: TODOS_ERROR, payload: error.message });
	}
};

export const toggleTodo = (id, completed) => async (dispatch, getState) => {
	try {
		const todo = getState().todos.items.find((t) => t.id === id);
		const updatedTodo = { ...todo, completed: !completed };
		await api.updateTodoInFirebase(id, updatedTodo);
		dispatch({ type: TODO_UPDATED, payload: updatedTodo });
	} catch (error) {
		dispatch({ type: TODOS_ERROR, payload: error.message });
	}
};

export const editTodo = (id, title) => async (dispatch, getState) => {
	try {
		const todo = getState().todos.items.find((t) => t.id === id);
		const updatedTodo = { ...todo, title };
		await api.updateTodoInFirebase(id, updatedTodo);
		dispatch({ type: TODO_UPDATED, payload: updatedTodo });
	} catch (error) {
		dispatch({ type: TODOS_ERROR, payload: error.message });
	}
};

export const deleteTodo = (id) => async (dispatch) => {
	try {
		await api.deleteTodoFromFirebase(id);
		dispatch({ type: TODO_DELETED, payload: id });
	} catch (error) {
		dispatch({ type: TODOS_ERROR, payload: error.message });
	}
};

export const setSearchTerm = (term) => ({
	type: SET_SEARCH_TERM,
	payload: term,
});

export const setSortByAlpha = (sortByAlpha) => ({
	type: SET_SORT_BY_ALPHA,
	payload: sortByAlpha,
});
