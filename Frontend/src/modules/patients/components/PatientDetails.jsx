/*
 * PatientDetails.jsx
 * Component for displaying detailed information about a single patient.
 */
import React from 'react';

const getDisplayValue = (value) => {
    if (value === null || value === undefined || value === '') {
        return '—';
    }

    return value;
};

const PatientDetails = ({ patient }) => {
    if (!patient) {
        return (
            <div className="patient-details" role="status">
                <p>No patient selected.</p>
            </div>
        );
    }

    const patientName = getDisplayValue(patient.name);

    return (
        <section className="patient-details" aria-label="Patient details">
            <h2>{patientName}</h2>
            <dl>
                <div>
                    <dt>Age</dt>
                    <dd>{getDisplayValue(patient.age)}</dd>
                </div>
                <div>
                    <dt>Gender</dt>
                    <dd>{getDisplayValue(patient.gender)}</dd>
                </div>
                <div>
                    <dt>Address</dt>
                    <dd>{getDisplayValue(patient.address)}</dd>
                </div>
                <div>
                    <dt>Phone</dt>
                    <dd>
                        {patient.phone ? (
                            <a href={`tel:${patient.phone}`}>{patient.phone}</a>
                        ) : (
                            '—'
                        )}
                    </dd>
                </div>
            </dl>
        </section>
    );
};

export default PatientDetails;

