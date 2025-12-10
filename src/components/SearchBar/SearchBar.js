import React, { useState, useEffect, useContext, useRef } from 'react';
import { TodoContext } from '../../context/TodoContext';
import { useDebounce } from '../../hooks/useDebounce';
import styles from './SearchBar.module.css';

function SearchBar() {
	const { updateSearchPhrase } = useContext(TodoContext);
	const [searchTerm, setSearchTerm] = useState('');
	const debouncedSearchTerm = useDebounce(searchTerm, 500);
	const isInitialMount = useRef(true);

	useEffect(() => {
		if (isInitialMount.current) {
			isInitialMount.current = false;
		} else {
			updateSearchPhrase(debouncedSearchTerm);
		}
	}, [debouncedSearchTerm, updateSearchPhrase]);

	return (
		<div className={styles.searchBar}>
			<div className={styles.searchIcon}>🔍</div>
			<input
				type="text"
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				placeholder="Поиск задач..."
				className={styles.input}
			/>
			{searchTerm && (
				<button
					onClick={() => {
						setSearchTerm('');
						updateSearchPhrase('');
					}}
					className={styles.clearBtn}
					title="Очистить поиск"
				>
					✕
				</button>
			)}
		</div>
	);
}

export default SearchBar;
