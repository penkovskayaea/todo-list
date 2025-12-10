import React, { useContext } from "react";
import { TodoContext } from "../../context/TodoContext";
import styles from "./SortButton.module.css";

function SortButton() {
	const { isAlphabetSorting, toggleSorting } = useContext(TodoContext);

	return (
		<button
			onClick={toggleSorting}
			className={`${styles.sortButton} ${
				isAlphabetSorting ? styles.active : ""
			}`}
			title={
				isAlphabetSorting
					? "Отключить сортировку"
					: "Сортировать по алфавиту"
			}
		>
			<span className={styles.icon}>A</span>
			<span className={styles.arrow}>
				{isAlphabetSorting ? "↓" : "→"}
			</span>
		</button>
	);
}

export default SortButton;
