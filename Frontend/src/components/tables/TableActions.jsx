/* 
 * Application table actions component
 */
import React from 'react';

const TableActions = ({ actions = [] }) => {
    return (
        <div className="table-actions">
            {actions.map((action, index) => (
                <button key={index} onClick={action.onClick}>
                    {action.label}
                </button>
            ))}
        </div>
    );
};

export default TableActions;

