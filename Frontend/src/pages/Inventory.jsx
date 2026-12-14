/*
 * Inventory page component
 */
import React from 'react';

const Inventory = ({ items = [], loading = false, error = '', onAddItem }) => {
    const records = Array.isArray(items)
        ? items.filter((item) => item && typeof item === 'object')
        : [];
    const errorMessage = typeof error === 'string' ? error : error?.message;

    return (
        <main className="inventory-page" aria-labelledby="inventory-title">
            <header className="inventory-header">
                <h1 id="inventory-title">Inventory</h1>
                <p>View and manage inventory items.</p>
                {typeof onAddItem === 'function' && (
                    <button
                        type="button"
                        className="inventory-add-button"
                        onClick={onAddItem}
                        disabled={loading}
                        aria-label="Add inventory item"
                    >
                        Add item
                    </button>
                )}
            </header>

            <section className="inventory-list" aria-labelledby="inventory-list-title">
                <h2 id="inventory-list-title">Inventory items</h2>

                {loading ? (
                    <p role="status" aria-live="polite">Loading inventory items…</p>
                ) : errorMessage ? (
                    <p role="alert">{errorMessage}</p>
                ) : records.length === 0 ? (
                    <p>No inventory items are available.</p>
                ) : (
                    <ul>
                        {records.map((item, index) => {
                            const name = typeof item.name === 'string' && item.name.trim()
                                ? item.name.trim()
                                : 'Unnamed item';
                            const quantity = item.quantity ?? item.stock;

                            return (
                                <li key={item.id ?? `${name}-${index}`}>
                                    <h3>{name}</h3>
                                    {quantity != null && (
                                        <p>
                                            <strong>Quantity:</strong>{' '}{quantity}
                                        </p>
                                    )}
                                    {item.description && <p>{item.description}</p>}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>
        </main>
    );
};

export default Inventory;

