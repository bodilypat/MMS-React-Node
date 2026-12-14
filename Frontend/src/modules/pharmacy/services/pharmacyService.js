/* 
    Service module for handling pharmacy-related API requests.
 */
import axios from 'axios';

const API_URL = '/api/pharmacies';

export const getPharmacies = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching pharmacies:', error);
        throw error;
    }
};

export const getPharmacyById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching pharmacy with id ${id}:`, error);
        throw error;
    }
};

export const createPharmacy = async (pharmacyData) => {
    try {
        const response = await axios.post(API_URL, pharmacyData);
        return response.data;
    } catch (error) {
        console.error('Error creating pharmacy:', error);
        throw error;
    }
};

export const updatePharmacy = async (id, pharmacyData) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, pharmacyData);
        return response.data;
    } catch (error) {
        console.error(`Error updating pharmacy with id ${id}:`, error);
        throw error;
    }
};  

export const deletePharmacy = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting pharmacy with id ${id}:`, error);
        throw error;
    }
};

