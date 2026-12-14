/* 
    PrescriptionDetails component for displaying the details of a single prescription.
 */
import React from 'react';

const PrescriptionDetails = ({ prescription }) => {
    return (
        <div>
            <p><strong>Patient Name:</strong> {prescription.patientName}</p>
            <p><strong>Medication:</strong> {prescription.medication}</p>
            <p><strong>Dosage:</strong> {prescription.dosage}</p>
            <p><strong>Frequency:</strong> {prescription.frequency}</p>
            <p><strong>Duration:</strong> {prescription.duration}</p>
            <p><strong>Notes:</strong> {prescription.notes}</p>
        </div>
    );
};

export default PrescriptionDetails;

