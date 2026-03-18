import React from 'react';
import PropTypes from 'prop-types';
import { Information } from '../Information/Information';
import { Field } from '../Field/Field';
import styles from './GameLayout.module.css';

export const GameLayout = ({
    currentPlayer,
    isGameEnded,
    isDraw,
    field,
    onCellClick,
    onReset,
}) => {
    return (
        <div className={styles.game}>
            <Information
                currentPlayer={currentPlayer}
                isGameEnded={isGameEnded}
                isDraw={isDraw}
            />
            <Field field={field} onCellClick={onCellClick} />
            <button className={styles.resetButton} onClick={onReset}>
                Начать заново
            </button>
        </div>
    );
};

GameLayout.propTypes = {
    currentPlayer: PropTypes.string.isRequired,
    isGameEnded: PropTypes.bool.isRequired,
    isDraw: PropTypes.bool.isRequired,
    field: PropTypes.arrayOf(PropTypes.string).isRequired,
    onCellClick: PropTypes.func.isRequired,
    onReset: PropTypes.func.isRequired,
};