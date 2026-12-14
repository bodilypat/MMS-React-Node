/*
 * Application notification component
 */
import React from 'react';

const Notification = ({ message, type = 'info', onClose }) => {
    if (!message) return null;

    const isError = type === 'error';

    return (
        <div
            className={`notification notification-${type}`}
            role={isError ? 'alert' : 'status'}
            aria-live={isError ? 'assertive' : 'polite'}
        >
            <p>{message}</p>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close notification"
                >
                    &times;
                </button>
            )}
        </div>
    );
};

export default Notification;

