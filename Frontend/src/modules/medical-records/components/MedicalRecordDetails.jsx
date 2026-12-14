/* 
    MedicalRecordDetails component for displaying detailed information of a single medical record.
 */
import React from 'react';

const MedicalRecordDetails = ({ record }) => {
    return (
        <div>
            <h2>Medical Record Details</h2>
            <p><strong>Patient Name:</strong> {record.patientName}</p>
            <p><strong>Age:</strong> {record.age}</p>
            <p><strong>Gender:</strong> {record.gender}</p>
            <p><strong>Medical History:</strong> {record.medicalHistory}</p>
            <p><strong>Current Medications:</strong> {record.currentMedications}</p>
            <p><strong>Allergies:</strong> {record.allergies}</p>
            <p><strong>Emergency Contact:</strong> {record.emergencyContact}</p>
            <p><strong>Address:</strong> {record.address}</p>
            <p><strong>Blood Type:</strong> {record.bloodType}</p>
            <p><strong>Height:</strong> {record.height}</p>
            <p><strong>Weight:</strong> {record.weight}</p>
            <p><strong>Notes:</strong> {record.notes}</p>
            <p><strong>Photo:</strong> {record.photo}</p>
        </div>
    );
};

export default MedicalRecordDetails;
