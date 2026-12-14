/* 
 MedicalRecordForm.jsx
 This file contains the form component for managing medical records.
*/
import React, { useState } from 'react';
const MedicalRecordForm = () => {
    const [formData, setFormData] = useState({
        patientName: '',
        age: '',
        gender: '',
        medicalHistory: '',
        currentMedications: '',
        allergies: '',
        emergencyContact: '',
        address: '',
        bloodType: '',
        height: '',
        weight: '',
        notes: '',
        photo: '',

    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Patient Name:</label>
                <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Age:</label>
                <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Gender:</label>
                <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div>
                <label>Medical History:</label>
                <textarea
                    name="medicalHistory"
                    value={formData.medicalHistory}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Current Medications:</label>
                <textarea
                    name="currentMedications"
                    value={formData.currentMedications}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Allergies:</label>
                <textarea
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Emergency Contact:</label>
                <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Address:</label>
                <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Blood Type:</label>
                <input
                    type="text"
                    name="bloodType"
                    value={formData.bloodType}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Height:</label>
                <input
                    type="text"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Weight:</label>
                <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Notes:</label>
                <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Photo:</label>
                <input
                    type="file"
                    name="photo"
                    onChange={handleChange}
                />
            </div>
        </form>
    );
};

export default MedicalRecordForm;
