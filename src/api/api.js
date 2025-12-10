const API_URL = 'http://localhost:3003/todos';

export const fetchTodos = async (searchPhrase = '', isAlphabetSorting = false) => {
	try {
		let url = API_URL;
		const params = new URLSearchParams();

		if (searchPhrase) {
			params.append('title_like', searchPhrase);
		}

		if (isAlphabetSorting) {
			params.append('_sort', 'title');
			params.append('_order', 'asc');
		} else {
			params.append('_sort', 'id');
			params.append('_order', 'desc');
		}

		if (params.toString()) {
			url += `?${params.toString()}`;
		}

		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Ошибка HTTP: ${response.status}`);
		}
		return await response.json();
	} catch (error) {
		console.error('Ошибка загрузки задач:', error);
		return [];
	}
};

export const addTodo = async (todo) => {
	try {
		const response = await fetch(API_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(todo),
		});

		if (!response.ok) {
			throw new Error(`Ошибка HTTP: ${response.status}`);
		}
		return await response.json();
	} catch (error) {
		console.error('Ошибка добавления задачи:', error);
		throw error;
	}
};

export const updateTodo = async (id, updates) => {
	try {
		const response = await fetch(`${API_URL}/${id}`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(updates),
		});

		if (!response.ok) {
			throw new Error(`Ошибка HTTP: ${response.status}`);
		}
		return await response.json();
	} catch (error) {
		console.error('Ошибка обновления задачи:', error);
		throw error;
	}
};

export const deleteTodo = async (id) => {
	try {
		const response = await fetch(`${API_URL}/${id}`, {
			method: 'DELETE',
		});

		if (!response.ok) {
			throw new Error(`Ошибка HTTP: ${response.status}`);
		}
		return true;
	} catch (error) {
		console.error('Ошибка удаления задачи:', error);
		throw error;
	}
};
