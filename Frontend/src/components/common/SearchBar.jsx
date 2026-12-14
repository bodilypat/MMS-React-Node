/*
 * Application search bar component
 */
import React, { useId } from 'react';

const SearchBar = ({ value = '', onChange, placeholder = 'Search...', className = '' }) => {
    const inputId = useId();

    const handleClear = () => {
        onChange('');
    };

    return (
        <div className={`search-bar ${className}`} role="search">
            <label className="sr-only" htmlFor={inputId}>{placeholder}</label>
            <input
                id={inputId}
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label="Search"
            />
            {value && (
                <button
                    type="button"
                    className="search-bar__clear"
                    onClick={handleClear}
                    aria-label="Clear search"
                >
                    ×
                </button>
            )}
        </div>
    );
};

export default SearchBar;

