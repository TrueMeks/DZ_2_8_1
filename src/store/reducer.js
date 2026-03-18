import { MAKE_MOVE, RESET_GAME } from './types';

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const initialState = {
    currentPlayer: 'X',
    isGameEnded: false,
    isDraw: false,
    field: Array(9).fill(''),
};

const checkWinner = (field) => {
    for (let pattern of WIN_PATTERNS) {
        const [a, b, c] = pattern;
        if (field[a] && field[a] === field[b] && field[a] === field[c]) {
            return field[a];
        }
    }
    return null;
};

const checkDraw = (field) => field.every(cell => cell !== '');

export const gameReducer = (state = initialState, action) => {
    switch (action.type) {
        case MAKE_MOVE: {
            const index = action.payload;
            if (state.isGameEnded || state.isDraw || state.field[index] !== '') {
                return state;
            }

            const newField = [...state.field];
            newField[index] = state.currentPlayer;

            const winner = checkWinner(newField);
            if (winner) {
                return {
                    ...state,
                    field: newField,
                    isGameEnded: true,
                };
            }

            if (checkDraw(newField)) {
                return {
                    ...state,
                    field: newField,
                    isDraw: true,
                };
            }

            return {
                ...state,
                field: newField,
                currentPlayer: state.currentPlayer === 'X' ? '0' : 'X',
            };
        }
        case RESET_GAME:
            return initialState;
        default:
            return state;
    }
};