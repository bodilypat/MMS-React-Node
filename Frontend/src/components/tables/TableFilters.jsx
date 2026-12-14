/* 
 * Application table filters component
 */
import React from 'react';

const TableFilters = ({ filters = [] }) => {
    return (
        <div className="table-filters">
            {filters.map((filter, index) => (
                <div key={index} className="table-filter">
                    <label>{filter.label}</label>
                    {filter.component}
                </div>
            ))}
        </div>
    );
};

export default TableFilters;
