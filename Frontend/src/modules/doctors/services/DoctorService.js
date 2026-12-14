/*
    DoctorService.js
    src/modules/doctors/services/DoctorService.js
    Service module for handling doctor-related API requests.
*/

import axios from 'axios';

const API_BASE_URL = '/api/doctors';

const doctorClient = axios.create({
    timeout: 10000
});

const validateId = (id) => {
    if (id === null || id === undefined || id === '') {
        throw new Error('A valid doctor ID is required');
    }

    return encodeURIComponent(String(id));
};

const request = async (method, url, data) => {
    try {
        const response = await doctorClient({ method, url, data });
        return response.data;
    } catch (error) {
        const status = error.response?.status;
        const message = error.response?.data?.message || error.message;

        console.error(`Error making ${method.toUpperCase()} request to ${url}${status ? ` (${status})` : ''}:`, message);
        throw error;
    }
};

const DoctorService = {
    getAll: () => request('get', API_BASE_URL),
    getById: (id) => request('get', `${API_BASE_URL}/${validateId(id)}`),
    create: (doctor) => request('post', API_BASE_URL, doctor),
    update: (id, doctor) => request('put', `${API_BASE_URL}/${validateId(id)}`, doctor),
    remove: (id) => request('delete', `${API_BASE_URL}/${validateId(id)}`)
};

export default DoctorService;

