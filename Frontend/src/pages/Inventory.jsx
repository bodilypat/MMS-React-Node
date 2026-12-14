/* 
 * Inventory page component
 */
import React from 'react';
const Inventory = ({ items = [], loading = false, error = '', onAddItem }) => {
    const records = Array.isArray(items) ? items.filter((item) => item && typeof item === 'object') : [];
    const errorMessage = typeof error === 'string' ? error : error?.message;
    return (
        <main className="inventory-page" aria-labelledby="inventory-title">
            <header className="inventory-header">
                <h1 id="inventory-title">Inventory</h1>
                <p>View and manage inventory items.</p>
                {onAddItem && (
                    <button type="button" onClick={onAddItem} disabled={loading}>
                        Add item
                    </button>
                )}
            </header>
            <section aria-labelledby="inventory-list-title">
                <h2 id="inventory-list-title">Inventory items</h2>
                {loading ? (
                    <p role="status">Loading inventory items…</p>
                ) : errorMessage ? (
                    <p role="alert">{errorMessage}</p>
                ) : records.length === 0 ? (
                    <p>No inventory items are available.</p>
                ) : (
                    <ul>
                        {records.map((item, index) => (
                            <li key={item.id ?? `${item.name || 'item'}-${index}`}>
                                <h3>{item.name || 'Unnamed item'}</h3>
                                {item.quantity != null && <p>Quantity: {item.quantity}</p>}
                                {item.description && <p>{item.description}</p>}
                            </li>
                        ))}
                    </ul>
                )}
            </section>      
        </main>
    );
};

export default Inventory;

