/* 
    PrescriptionTable component for displaying a table of prescriptions.
 */
import React from 'react';

const PrescriptionTable = ({ prescriptions }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Patient Name</th>
                    <th>Medication</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                    <th>Notes</th>
                </tr>
            </thead>
            <tbody>
                {prescriptions.map((prescription, index) => (
                    <tr key={index}>
                        <td>{prescription.patientName}</td>
                        <td>{prescription.medication}</td>
                        <td>{prescription.dosage}</td>
                        <td>{prescription.frequency}</td>
                        <td>{prescription.duration}</td>
                        <td>{prescription.notes}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default PrescriptionTable;

