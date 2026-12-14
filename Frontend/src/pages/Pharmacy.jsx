/*
 * Pharmacy page component
 */
import React from 'react';

const Pharmacy = ({ pharmacies = [], loading = false, error = '', onAddPharmacy }) => {
    const records = Array.isArray(pharmacies)
        ? pharmacies.filter((pharmacy) => pharmacy && typeof pharmacy === 'object')
        : [];

    return (
        <main className="pharmacy-page" aria-labelledby="pharmacy-title">
            <header className="pharmacy-header">
                <h1 id="pharmacy-title">Pharmacy</h1>
                <p>View and manage pharmacy information.</p>
                {onAddPharmacy && (
                    <button
                        type="button"
                        className="add-pharmacy-button"
                        onClick={onAddPharmacy}
                        aria-label="Add pharmacy"
                    >
                        Add pharmacy
                    </button>
                )}
            </header>

            <section
                className="pharmacy-list-section"
                aria-labelledby="pharmacy-list-title"
                aria-busy={loading}
            >
                <h2 id="pharmacy-list-title">Pharmacy locations</h2>
                <div aria-live="polite">
                    {loading ? (
                        <p role="status">Loading pharmacy information…</p>
                    ) : error ? (
                        <p role="alert">{error}</p>
                    ) : records.length === 0 ? (
                        <p>No pharmacy information is available.</p>
                    ) : (
                        <ul className="pharmacy-list">
                            {records.map((pharmacy, index) => {
                                const name = typeof pharmacy.name === 'string' && pharmacy.name.trim()
                                    ? pharmacy.name.trim()
                                    : 'Unnamed pharmacy';
                                const address = typeof pharmacy.address === 'string'
                                    ? pharmacy.address.trim()
                                    : '';
                                const phone = typeof pharmacy.phone === 'string'
                                    ? pharmacy.phone.trim()
                                    : '';

                                return (
                                    <li
                                        className="pharmacy-item"
                                        key={pharmacy.id ?? `${name}-${index}`}
                                    >
                                        <h3>{name}</h3>
                                        {address && <p><strong>Address:</strong> {address}</p>}
                                        {phone && <p><strong>Phone:</strong> {phone}</p>}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Pharmacy;

