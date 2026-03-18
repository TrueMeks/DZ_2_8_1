import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { makeMove, resetGame } from '../../store/actions';
import { GameLayout } from './GameLayout';

export const Game = () => {
    const currentPlayer = useSelector(state => state.currentPlayer);
    const isGameEnded = useSelector(state => state.isGameEnded);
    const isDraw = useSelector(state => state.isDraw);
    const field = useSelector(state => state.field);
    const dispatch = useDispatch();

    const handleCellClick = (index) => {
        if (isGameEnded || isDraw || field[index] !== '') return;
        dispatch(makeMove(index));
    };

    const handleReset = () => {
        dispatch(resetGame());
    };

    return (
        <GameLayout
            currentPlayer={currentPlayer}
            isGameEnded={isGameEnded}
            isDraw={isDraw}
            field={field}
            onCellClick={handleCellClick}
            onReset={handleReset}
        />
    );
};