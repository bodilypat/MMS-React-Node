/*
 * Application select field component
 */
import React, { useId } from 'react';

const SelectField = ({ value = '', onChange, options = [], placeholder = '', className = '' }) => {
    const selectId = useId();

    return (
        <div className={`select-field ${className}`}>
            <label className="sr-only" htmlFor={selectId}>{placeholder}</label>
            <select
                id={selectId}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-label={placeholder}
            >
                <option value="" disabled>{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectField;
