/*
 * src/utils/helpers.js
 * Helper functions for the MMS application.
 */
import { TOKEN_KEY } from './constants';

const storage = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    return window.localStorage;
};

// Get the authentication token from localStorage.
export const getToken = () => {
    try {
        return storage()?.getItem(TOKEN_KEY) ?? null;
    } catch {
        return null;
    }
};

// Store the authentication token in localStorage.
export const setToken = (token) => {
    if (typeof token !== 'string' || token.length === 0) {
        return false;
    }

    try {
        storage()?.setItem(TOKEN_KEY, token);
        return true;
    } catch {
        return false;
    }
};

// Remove the authentication token from localStorage.
export const removeToken = () => {
    try {
        storage()?.removeItem(TOKEN_KEY);
        return true;
    } catch {
        return false;
    }
};


