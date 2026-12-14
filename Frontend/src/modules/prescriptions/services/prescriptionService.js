/* 
    Service module for handling prescription-related API calls.
 */
import axios from 'axios';

const API_URL = '/api/prescriptions';

export const fetchPrescriptions = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createPrescription = async (prescription) => {
    const response = await axios.post(API_URL, prescription);
    return response.data;
};

export const updatePrescription = async (id, updatedPrescription) => {
    const response = await axios.put(`${API_URL}/${id}`, updatedPrescription);
    return response.data;
};

export const deletePrescription = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

export const getPrescription = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};



