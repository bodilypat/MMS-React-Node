/* 
    AppointmentForm.jsx
    src/modules/appointments/components/AppointmentForm.jsx
    Component for creating and editing appointments.
*/
import React, { useState } from 'react';
import PropTypes from 'prop-types';
const AppointmentForm = ({ appointment, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        date: appointment?.date || '',
        time: appointment?.time || '',
        doctorId: appointment?.doctorId || '',
        patientId: appointment?.patientId || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Date:</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} />
            </div>
            <div>
                <label>Time:</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} />
            </div>
            <div>
                <label>Doctor ID:</label>
                <input type="text" name="doctorId" value={formData.doctorId} onChange={handleChange} />
            </div>
            <div>
                <label>Patient ID:</label>
                <input type="text" name="patientId" value={formData.patientId} onChange={handleChange} />
            </div>
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    );
};

AppointmentForm.propTypes = {
    appointment: PropTypes.object,
    onSave: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired
};

export default AppointmentForm;
