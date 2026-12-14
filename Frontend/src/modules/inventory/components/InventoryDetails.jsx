/* 
    Component for displaying inventory details.
 */
import React from 'react';

const InventoryDetails = ({ inventory }) => {
    return (
        <div>
            <h2>Inventory Details</h2>
            <p><strong>ID:</strong> {inventory.id ?? '-'}</p>
            <p><strong>Name:</strong> {inventory.name}</p>
            <p><strong>Quantity:</strong> {inventory.quantity}</p>
            <p><strong>Price:</strong> {Number(inventory.price).toLocaleString(undefined, {
                style: 'currency',
                currency: 'USD',
            })}</p>
        </div>
    );
};

export default InventoryDetails;

