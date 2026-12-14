/* 
    PrescriptionForm component for managing prescription form state and logic.
 */
import React, { useState } from 'react';

const PrescriptionForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        patientName: '',
        medication: '',
        dosage: '',
        frequency: '',
        duration: '',
        notes: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                placeholder="Patient Name"
            />
            <input
                type="text"
                name="medication"
                value={formData.medication}
                onChange={handleChange}
                placeholder="Medication"
            />
            <input
                type="text"
                name="dosage"
                value={formData.dosage}
                onChange={handleChange}
                placeholder="Dosage"
            />
            <input
                type="text"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                placeholder="Frequency"
            />
            <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="Duration"
            />
            <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Notes"
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default PrescriptionForm;
