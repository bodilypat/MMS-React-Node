/*
 laboratoryService.js
 This file contains the service functions for interacting with the laboratory API.
 */
import axios from 'axios';

const API_URL = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/laboratories`;

const laboratoryApi = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getLaboratories = async () => {
    try {
        const { data } = await laboratoryApi.get('/');
        return data;
    } catch (error) {
        console.error('Error fetching laboratories:', error);
        throw error;
    }
};

