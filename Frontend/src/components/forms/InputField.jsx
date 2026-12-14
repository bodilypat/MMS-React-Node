/*
 * Application input field component
 */
import React, { useId } from 'react';

const InputField = ({ value = '', onChange, placeholder = '', type = 'text', className = '' }) => {
    const inputId = useId();

    return (
        <div className={`input-field ${className}`}>
            <label className="sr-only" htmlFor={inputId}>{placeholder}</label>
            <input
                id={inputId}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
            />
        </div>
    );
};

export default InputField;
