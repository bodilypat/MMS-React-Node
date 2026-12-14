/* 
 * src/utils/formatters.js
 * Formatter functions for the MMS application.
 */
// Format a date as "YYYY-MM-DD".

export const formatDate = (date) => {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

// Format a number as a currency string.

export const formatCurrency = (amount, currency = 'USD') => {
    if (typeof amount !== 'number') {
        amount = Number(amount);
        if (isNaN(amount)) {
            return '';
        }
    }

    return amount.toLocaleString('en-US', {
        style: 'currency',
        currency,
    });
};

// Format a number as a percentage string.

export const formatPercentage = (amount) => {
    if (typeof amount !== 'number') {
        amount = Number(amount);
        if (isNaN(amount)) {
            return '';
        }
    }

    return `${(amount * 100).toFixed(2)}%`;
};

// Format a string to title case.

export const formatTitleCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};

// Format a string to snake_case.

export const formatSnakeCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '_').toLowerCase();
};

// Format a string to kebab-case.

export const formatKebabCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '-').toLowerCase();
};  

// Format a string to camelCase.

export const formatCamelCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str
        .replace(/\s(.)/g, (match, group1) => group1.toUpperCase())
        .replace(/\s+/g, '')
        .replace(/^(.)/, (match, group1) => group1.toLowerCase());
};

// Format a string to PascalCase.

export const formatPascalCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str
        .replace(/\s(.)/g, (match, group1) => group1.toUpperCase())
        .replace(/\s+/g, '')
        .replace(/^(.)/, (match, group1) => group1.toUpperCase());
};

// Format a string to CONSTANT_CASE.

export const formatConstantCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '_').toUpperCase();
};

// Format a string to dot.case.

export const formatDotCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '.').toLowerCase();
};

// Format a string to path/case.

export const formatPathCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '/').toLowerCase();
};

// Format a string to space case.

export const formatSpaceCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, ' ').toLowerCase();
};

// Format a string to Title Case with spaces.

export const formatTitleSpaceCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, ' ').replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};

// Format a string to Title Case with hyphens.

export const formatTitleHyphenCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '-').replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};

// Format a string to Title Case with underscores.

export const formatTitleUnderscoreCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '_').replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};


// Format a string to Title Case with dots.

export const formatTitleDotCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '.').replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};

// Format a string to Title Case with path separators.

export const formatTitlePathCase = (str) => {
    if (typeof str !== 'string') {
        return '';
    }

    return str.replace(/\s+/g, '/').replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};  




