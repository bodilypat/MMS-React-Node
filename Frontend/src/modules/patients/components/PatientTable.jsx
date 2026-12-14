/*
 * PatientTable.jsx
 * Component for displaying patient records.
 */
import React from 'react';

const PatientTable = ({ patients = [] }) => {
    return (
        <table className="patient-table">
            <thead>
                <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Age</th>
                    <th scope="col">Gender</th>
                    <th scope="col">Address</th>
                    <th scope="col">Phone</th>
                </tr>
            </thead>
            <tbody>
                {patients.length === 0 ? (
                    <tr>
                        <td colSpan="5" className="empty-state">
                            No patients found.
                        </td>
                    </tr>
                ) : (
                    patients.map((patient) => (
                        <tr key={patient.id ?? `${patient.name}-${patient.phone}`}>
                            <td>{patient.name || '—'}</td>
                            <td>{patient.age ?? '—'}</td>
                            <td>{patient.gender || '—'}</td>
                            <td>{patient.address || '—'}</td>
                            <td>{patient.phone || '—'}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
};

export default PatientTable;
