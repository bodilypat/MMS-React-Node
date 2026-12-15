/*
 * reportService module for handling API requests related to reports in the MMS application.
 */
const API_BASE_URL = '/api/reports';

const request = async (url, options = {}) => {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Accept': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        let message = `Request failed (${response.status})`;

        try {
            const error = await response.json();
            message = error.message || error.error || message;
        } catch {
            // The server may return a non-JSON response or an empty error body.
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }

    return null;
};

const reportUrl = (reportId) => {
    if (reportId === undefined || reportId === null || String(reportId).trim() === '') {
        throw new Error('A report ID is required');
    }

    return `${API_BASE_URL}/${encodeURIComponent(reportId)}`;
};

export const fetchReport = (reportId) =>
    request(reportUrl(reportId));

export const fetchReports = () =>
    request(API_BASE_URL);

export const createReport = (reportData) =>
    request(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData),
    });

export const updateReport = (reportId, reportData) =>
    request(reportUrl(reportId), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData),
    });

export const deleteReport = (reportId) =>
    request(reportUrl(reportId), {
        method: 'DELETE',
    });

