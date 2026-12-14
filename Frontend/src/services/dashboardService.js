/*
 * Dashboard API service for the MMS application.
 */
import api from "./api";

/**
 * Fetches dashboard data for the MMS application.
 * Supports optional date-range and filter parameters.
 *
 * @param {object} [options]
 * @param {string} [options.startDate]
 * @param {string} [options.endDate]
 * @param {string} [options.period]
 * @param {object} [options.filters]
 * @param {AbortSignal} [options.signal]
 * @returns {Promise<object>}
 */
export const getDashboardData = async (options = {}) => {
    const { startDate, endDate, period, filters, signal } = options;

    const params = {
        ...(startDate ? { startDate } : {}),
        ...(endDate ? { endDate } : {}),
        ...(period ? { period } : {}),
        ...(filters && typeof filters === "object" ? filters : {}),
    };

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        throw new Error("Dashboard start date cannot be after end date.");
    }

    const config = {
        ...(Object.keys(params).length ? { params } : {}),
        ...(signal ? { signal } : {}),
    };

    const response = await api.get("/dashboard", config);

    if (!response || response.data === undefined) {
        throw new Error("Invalid dashboard response received.");
    }

    return response.data;
};

export default {
    getDashboardData,
};
