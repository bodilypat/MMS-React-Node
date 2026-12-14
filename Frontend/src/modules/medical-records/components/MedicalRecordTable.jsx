/* 
    MedicalTable component for displaying medical records in a table format.
 */
import React from 'react';
const MedicalTable = ({ records }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Patient Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Medical History</th>
                    <th>Current Medications</th>
                    <th>Allergies</th>
                    <th>Emergency Contact</th>
                    <th>Address</th>
                    <th>Blood Type</th>
                    <th>Height</th>
                    <th>Weight</th>
                    <th>Notes</th>
                    <th>Photo</th>
                </tr>
            </thead>
            <tbody>
                {records.map((record, index) => (
                    <tr key={index}>
                        <td>{record.patientName}</td>
                        <td>{record.age}</td>
                        <td>{record.gender}</td>
                        <td>{record.medicalHistory}</td>
                        <td>{record.currentMedications}</td>
                        <td>{record.allergies}</td>
                        <td>{record.emergencyContact}</td>
                        <td>{record.address}</td>
                        <td>{record.bloodType}</td>
                        <td>{record.height}</td>
                        <td>{record.weight}</td>
                        <td>{record.notes}</td>
                        <td>{record.photo}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default MedicalTable;
