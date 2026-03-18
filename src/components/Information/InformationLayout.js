import React from 'react';
import PropTypes from 'prop-types';
import styles from './InformationLayout.module.css';

export const InformationLayout = ({ status }) => {
    return <div className={styles.information}>{status}</div>;
};

InformationLayout.propTypes = {
    status: PropTypes.string.isRequired,
};