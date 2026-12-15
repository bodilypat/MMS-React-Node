/*
 * LaboratoryDetails.jsx
 * Displays detailed information about a laboratory.
 */
import React from 'react';

const LaboratoryDetails = ({ lab }) => {
    if (!lab) {
        return null;
    }

    const details = [
        { label: 'Address', value: lab.address },
        { label: 'Phone', value: lab.phone },
        { label: 'Email', value: lab.email }
    ].filter(({ value }) => value);

    return (
        <section aria-label="Laboratory details">
            {lab.name && <h2>{lab.name}</h2>}
            {details.map(({ label, value }) => (
                <p key={label}>
                    <strong>{label}:</strong>{' '}
                    {value}
                </p>
            ))}
        </section>
    );
};

export default LaboratoryDetails;
