/*
    Component for displaying inventory table.
 */
import React from 'react';

const InventoryTable = ({ inventory = [] }) => {
    return (
        <table>
            <caption className="sr-only">Inventory items</caption>
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Price</th>
                </tr>
            </thead>
            <tbody>
                {inventory.length > 0 ? (
                    inventory.map((item) => (
                        <tr key={item.id ?? item.name}>
                            <td>{item.id ?? '-'}</td>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                            <td>{Number(item.price).toLocaleString(undefined, {
                                style: 'currency',
                                currency: 'USD',
                            })}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="4">No inventory items found.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default InventoryTable;

