import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../actions';
import styles from './TodoForm.module.css';

function TodoForm() {
	const [title, setTitle] = useState('');
	const [isExpanded, setIsExpanded] = useState(false);
	const dispatch = useDispatch();

	const handleSubmit = (e) => {
		e.preventDefault();
		if (title.trim()) {
			dispatch(addTodo(title));
			setTitle('');
			setIsExpanded(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className={styles.form}>
			{!isExpanded ? (
				<button
					type="button"
					onClick={() => setIsExpanded(true)}
					className={styles.addButton}
				>
					+ Добавить новую задачу
				</button>
			) : (
				<div className={styles.inputGroup}>
					<input
						type="text"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="Что нужно сделать?"
						autoFocus
						className={styles.input}
					/>
					<div className={styles.buttonGroup}>
						<button type="submit" className={styles.submitBtn}>
							Добавить
						</button>
						<button
							type="button"
							onClick={() => {
								setIsExpanded(false);
								setTitle('');
							}}
							className={styles.cancelBtn}
						>
							Отмена
						</button>
					</div>
				</div>
			)}
		</form>
	);
}

export default TodoForm;
