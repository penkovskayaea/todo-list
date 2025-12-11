import { SET_SEARCH_TERM, SET_SORT_BY_ALPHA } from '../actions/action-types';

const initialState = {
	searchTerm: '',
	sortByAlpha: false,
};

const uiReducer = (state = initialState, action) => {
	switch (action.type) {
		case SET_SEARCH_TERM:
			return {
				...state,
				searchTerm: action.payload,
			};
		case SET_SORT_BY_ALPHA:
			return {
				...state,
				sortByAlpha: action.payload,
			};
		default:
			return state;
	}
};

export default uiReducer;
