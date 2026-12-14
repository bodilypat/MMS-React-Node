/* 
    appointmentService.js
    src/modules/appointments/services/appointmentService.js
    Service for handling appointment-related API requests.
*/
const API_BASE_URL = '/api/appointments';

const getAppointments = async ({ signal } = {}) => {
    let response;
    try {
        response = await fetch(API_BASE_URL, {
            method: 'GET',
            credentials: 'same-origin',
            headers: { Accept: 'application/json' },
            signal,
        });
    } catch (error) {
        if (error.name === 'AbortError') throw error;
        throw new Error(`Unable to connect to the appointments API: ${error.message}`);
    }

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        const message = typeof data === ' object'
            ? data.message || data.error
            : data;
        throw new Error(message || `Failed to fetch appointments (${response.status})`);
    }

    return data;
};

export default {
    getAppointments,
};

