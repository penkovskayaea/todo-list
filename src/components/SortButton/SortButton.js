import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSortByAlpha } from '../../actions';
import styles from './SortButton.module.css';

function SortButton() {
	const dispatch = useDispatch();
	const sortByAlpha = useSelector((state) => state.ui.sortByAlpha);

	const handleToggle = () => {
		dispatch(setSortByAlpha(!sortByAlpha));
	};

	return (
		<button
			onClick={handleToggle}
			className={`${styles.sortButton} ${sortByAlpha ? styles.active : ''}`}
			title={sortByAlpha ? 'Отключить сортировку' : 'Сортировать по алфавиту'}
		>
			<span className={styles.icon}>A</span>
			<span className={styles.arrow}>{sortByAlpha ? '↓' : '→'}</span>
		</button>
	);
}

export default SortButton;
