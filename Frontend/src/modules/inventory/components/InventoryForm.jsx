/*
    Component for managing inventory form.
 */
import React, { useState } from 'react';

const initialInventoryData = {
    name: '',
    quantity: '',
    price: ''
};

const InventoryForm = () => {
    const [inventoryData, setInventoryData] = useState(initialInventoryData);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setInventoryData((currentData) => ({
            ...currentData,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const submittedData = {
            name: inventoryData.name.trim(),
            quantity: Number(inventoryData.quantity),
            price: Number(inventoryData.price)
        };

        console.log('Inventory Data Submitted:', submittedData);
        setInventoryData(initialInventoryData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="inventory-name">Name:</label>
                <input
                    id="inventory-name"
                    type="text"
                    name="name"
                    value={inventoryData.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="inventory-quantity">Quantity:</label>
                <input
                    id="inventory-quantity"
                    type="number"
                    name="quantity"
                    min="0"
                    step="1"
                    value={inventoryData.quantity}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="inventory-price">Price:</label>
                <input
                    id="inventory-price"
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={inventoryData.price}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default InventoryForm;

