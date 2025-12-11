import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, editTodo, deleteTodo } from '../../actions';
import styles from './TodoItem.module.css';

function TodoItem({ todo }) {
	const [isEditing, setIsEditing] = useState(false);
	const [editText, setEditText] = useState(todo.title);
	const dispatch = useDispatch();

	const handleSave = () => {
		if (editText.trim()) {
			dispatch(editTodo(todo.id, editText));
			setIsEditing(false);
		}
	};

	const handleKeyPress = (e) => {
		if (e.key === 'Enter') {
			handleSave();
		} else if (e.key === 'Escape') {
			setEditText(todo.title);
			setIsEditing(false);
		}
	};

	const handleToggle = () => {
		dispatch(toggleTodo(todo.id, todo.completed));
	};

	const handleDelete = () => {
		dispatch(deleteTodo(todo.id));
	};

	return (
		<div className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
			<div className={styles.checkbox}>
				<input
					type="checkbox"
					checked={todo.completed}
					onChange={handleToggle}
					id={`todo-${todo.id}`}
				/>
				<label htmlFor={`todo-${todo.id}`}></label>
			</div>

			<div className={styles.content}>
				{isEditing ? (
					<input
						type="text"
						value={editText}
						onChange={(e) => setEditText(e.target.value)}
						onKeyDown={handleKeyPress}
						onBlur={handleSave}
						autoFocus
						className={styles.editInput}
					/>
				) : (
					<div
						className={styles.title}
						onClick={() => !todo.completed && setIsEditing(true)}
					>
						{todo.title}
						{todo.createdAt && (
							<span className={styles.date}>
								{new Date(todo.createdAt).toLocaleDateString()}
							</span>
						)}
					</div>
				)}
			</div>

			<div className={styles.actions}>
				{!todo.completed && !isEditing && (
					<button
						onClick={() => setIsEditing(true)}
						className={styles.editBtn}
						title="Редактировать"
					>
						✏️
					</button>
				)}
				<button
					onClick={handleDelete}
					className={styles.deleteBtn}
					title="Удалить"
				>
					🗑️
				</button>
			</div>
		</div>
	);
}

export default TodoItem;
