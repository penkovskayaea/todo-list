import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setSearchTerm } from '../../actions';
import { useDebounce } from '../../hooks/useDebounce';
import styles from './SearchBar.module.css';

function SearchBar() {
	const [searchTerm, setLocalSearchTerm] = useState('');
	const debouncedSearchTerm = useDebounce(searchTerm, 500);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(setSearchTerm(debouncedSearchTerm));
	}, [debouncedSearchTerm, dispatch]);

	return (
		<div className={styles.searchBar}>
			<div className={styles.searchIcon}>🔍</div>
			<input
				type="text"
				value={searchTerm}
				onChange={(e) => setLocalSearchTerm(e.target.value)}
				placeholder="Поиск задач..."
				className={styles.input}
			/>
			{searchTerm && (
				<button
					onClick={() => setLocalSearchTerm('')}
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
