/* 
    Service for handling inventory-related API calls and business logic.
 */
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/inventory';
const getInventory = async () => {
    try {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching inventory:', error);
        throw error;
    }
};

const addInventoryItem = async (item) => {
    try {
        const response = await axios.post(API_BASE_URL, item);
        return response.data;
    } catch (error) {
        console.error('Error adding inventory item:', error);
        throw error;
    }
};

const updateInventoryItem = async (id, updatedItem) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, updatedItem);
        return response.data;
    } catch (error) {
        console.error('Error updating inventory item:', error);
        throw error;
    }
};

export { getInventory, addInventoryItem, updateInventoryItem };
export { getInventory };