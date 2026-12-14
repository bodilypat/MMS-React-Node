/* 
    medicalRecordService for handling API requests related to medical records.
 */
import axios from 'axios';

const API_URL = '/api/medical-records';

const medicalRecordService = {
    getAll: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },
    getById: async (id) => {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    },
    create: async (record) => {
        const response = await axios.post(API_URL, record);
        return response.data;
    },
    update: async (id, record) => {
        const response = await axios.put(`${API_URL}/${id}`, record);
        return response.data;
    },
    delete: async (id) => {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    },
};

export default medicalRecordService;
