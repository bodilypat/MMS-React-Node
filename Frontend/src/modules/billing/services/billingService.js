/* 
 * billingService.js
 * This file contains the service functions for managing billing data.
 */
import axios from 'axios';
const API_BASE_URL = '/api/billing';
export const getBillingData = async () => {
    try {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching billing data:', error);
        throw error;
    }
};

export const createBillingData = async (billing) => {
    try {
        const response = await axios.post(API_BASE_URL, billing);
        return response.data;
    } catch (error) {
        console.error('Error creating billing data:', error);
        throw error;
    }
};
export const updateBillingData = async (id, billing) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, billing);
        return response.data;
    } catch (error) {
        console.error('Error updating billing data:', error);
        throw error;
    }
};

export const deleteBillingData = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting billing data:', error);
        throw error;
    }
};


