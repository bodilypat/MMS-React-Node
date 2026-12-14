/*
 * Application confirm dialog component
 */
import React, { useEffect, useId, useRef } from 'react';

const ConfirmDialog = ({ message = 'Are you sure?', onConfirm, onCancel }) => {
    const titleId = useId();
    const cancelButtonRef = useRef(null);

    useEffect(() => {
        cancelButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onCancel?.();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onCancel]);

    return (
        <div className="confirm-dialog-backdrop" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCancel?.();
        }}>
            <div
                className="confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby={titleId}
            >
                <p id={titleId}>{message}</p>
                <div className="confirm-dialog-actions">
                    <button ref={cancelButtonRef} type="button" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="button" onClick={onConfirm}>
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
