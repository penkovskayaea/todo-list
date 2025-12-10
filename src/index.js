import React from 'react';
import ReactDOM from 'react-dom/client';
import { TodoProvider } from './context/TodoContext';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (!container) {
	console.error('Элемент с id="root" не найден в DOM!');
	console.error('Проверьте public/index.html');
} else {
	const root = ReactDOM.createRoot(container);
	root.render(
		<React.StrictMode>
			<TodoProvider>
				<App />
			</TodoProvider>
		</React.StrictMode>,
	);
}
