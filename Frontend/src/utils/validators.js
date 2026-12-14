/* 
 * Validators utility functions.
 */
// Validate if a value is a non-empty string.

export const isNonEmptyString = (value) => {
    return typeof value === 'string' && value.trim().length > 0;
};

// Validate if a value is a positive number.

export const isPositiveNumber = (value) => {
    return typeof value === 'number' && value > 0;
};

// Validate if a value is a non-negative number.

export const isNonNegativeNumber = (value) => {
    return typeof value === 'number' && value >= 0;
};

// Validate if a value is an integer.

export const isInteger = (value) => {
    return typeof value === 'number' && Number.isInteger(value);
};

// Validate if a value is a floating-point number.

export const isFloat = (value) => {
    return typeof value === 'number' && !Number.isInteger(value);
};

// Validate if a value is a boolean.

export const isBoolean = (value) => {
    return typeof value === 'boolean';
};

// Validate if a value is an array.

export const isArray = (value) => {
    return Array.isArray(value);
};

// Validate if a value is an object.

export const isObject = (value) => {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
};

// Validate if a value is a function.

export const isFunction = (value) => {
    return typeof value === 'function';
};

// Validate if a value is null.

export const isNull = (value) => {
    return value === null;
};

// Validate if a value is undefined.

export const isUndefined = (value) => {
    return typeof value === 'undefined';
};

// Validate if a value is either null or undefined.

export const isNil = (value) => {
    return value === null || typeof value === 'undefined';
};

// Validate if a value is a string.

export const isString = (value) => {
    return typeof value === 'string';
};

// Validate if a value is an empty string.

export const isEmptyString = (value) => {
    return typeof value === 'string' && value.trim().length === 0;
};


    