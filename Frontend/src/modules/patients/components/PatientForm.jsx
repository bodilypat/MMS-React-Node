/* 
 PatientForm.jsx
 Component for handling patient form inputs and submissions.
 */
import React, { useState } from 'react';
const PatientForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        address: '',
        phone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({
            name: '',
            age: '',
            gender: '',
            address: '',
            phone: ''
        });
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="patient-name">Name</label>
            <input
                id="patient-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
            />
            <label htmlFor="patient-age">Age</label>
            <input
                id="patient-age"
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="0"
                max="150"
                required
            />
            <label htmlFor="patient-gender">Gender</label>
            <select
                id="patient-gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
            >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
            </select>
            <label htmlFor="patient-address">Address</label>
            <input
                id="patient-address"
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                autoComplete="street-address"
                required
            />
            <label htmlFor="patient-phone">Phone</label>
            <input
                id="patient-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                required
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default PatientForm;


