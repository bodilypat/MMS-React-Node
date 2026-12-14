/*
 * Authentication API service for the MMS application.
 */
import api from "./api";

/**
 * Sends credentials to the authentication endpoint.
 * @param {object} credentials
 * @returns {Promise<object>}
 */
export const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return data;
};

/**
 * Creates a new MMS user account.
 * @param {object} userData
 * @returns {Promise<object>}
 */
export const register = async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
};

/**
 * Ends the current authenticated session.
 * @returns {Promise<object>}
 */
export const logout = async () => {
    const { data } = await api.post("/auth/logout");
    return data;
};

export default {
    login,
    register,
    logout,
};

