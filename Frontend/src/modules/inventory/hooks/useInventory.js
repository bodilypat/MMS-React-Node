/* 
    Custom hook for managing inventory state and logic.
 */
import { useState } from 'react';

const useInventory = (initialInventory = []) => {
    const [inventory, setInventory] = useState(initialInventory);

    const addInventoryItem = (item) => {
        setInventory((currentInventory) => [...currentInventory, item]);
    };

    const updateInventoryItem = (id, updatedItem) => {
        setInventory((currentInventory) =>
            currentInventory.map((item) => (item.id === id ? { ...item, ...updatedItem } : item))
        );
    };

    const removeInventoryItem = (id) => {
        setInventory((currentInventory) => currentInventory.filter((item) => item.id !== id));
    };

    return {
        inventory,
        addInventoryItem,
        updateInventoryItem,
        removeInventoryItem,
    };
};

export default useInventory;
