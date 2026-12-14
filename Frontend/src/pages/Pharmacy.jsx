/*
 * Pharmacy page component
 */
import React from 'react';

const Pharmacy = ({ pharmacies = [], loading = false, error = '', onAddPharmacy }) => {
    const records = Array.isArray(pharmacies) ? pharmacies : [];

    return (
        <main className="pharmacy-page" aria-labelledby="pharmacy-title">
            <header className="pharmacy-header">
                <h1 id="pharmacy-title">Pharmacy</h1>
                <p>View and manage pharmacy information.</p>
                {onAddPharmacy && (
                    <button type="button" onClick={onAddPharmacy}>
                        Add pharmacy
                    </button>
                )}
            </header>

            <section aria-labelledby="pharmacy-list-title">
                <h2 id="pharmacy-list-title">Pharmacy locations</h2>
                {loading ? (
                    <p role="status">Loading pharmacy information…</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : records.length === 0 ? (
                    <p>No pharmacy information is available.</p>
                ) : (
                    <ul>
                        {records.map((pharmacy, index) => (
                            <li key={pharmacy.id ?? `${pharmacy.name || 'pharmacy'}-${index}`}>
                                <h3>{pharmacy.name || 'Unnamed pharmacy'}</h3>
                                {pharmacy.address && <p>{pharmacy.address}</p>}
                                {pharmacy.phone && <p>{pharmacy.phone}</p>}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
};

export default Pharmacy;

