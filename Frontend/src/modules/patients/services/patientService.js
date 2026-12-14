/* 
 * patientService.js
 * Service for interacting with patient-related API endpoints.
 */

const API_BASE_URL = '/api/patients';

const request = async (url, options, action) => {
    const response = await fetch(url, options);
    const text = response.status === 204 ? '' : await response.text();
    let data = null;

    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        const detail = typeof data === 'string'
            ? data
            : data?.message || data?.error;
        throw new Error(detail || `Failed to ${action} (${response.status})`);
    }

    return data;
};

export const fetchPatients = async (signal) => {
    return request(API_BASE_URL, { signal }, 'fetch patients');
};

export const fetchPatientById = async (id, signal) => {
    return request(`${API_BASE_URL}/${encodeURIComponent(id)}`, { signal }, 'fetch patient');
};

export const createPatient = async (patientData, signal) => {
    return request(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData),
        signal,
    }, 'create patient');
};

export const updatePatient = async (id, patientData, signal) => {
    return request(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData),
        signal,
    }, 'update patient');
};

export const deletePatient = async (id, signal) => {
    return request(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        signal,
    }, 'delete patient');
};



