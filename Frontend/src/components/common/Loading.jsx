/*
 * Application loading component
 */
import React from 'react';

const Loading = ({ message = 'Loading...' }) => {
    const normalizedMessage = typeof message === 'string' && message.trim()
        ? message
        : 'Loading...';

    return (
        <div
            className="loading"
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            <span className="loading-spinner" aria-hidden="true" />
            <p className="loading-message">{normalizedMessage}</p>
        </div>
    );
};

export default Loading;
