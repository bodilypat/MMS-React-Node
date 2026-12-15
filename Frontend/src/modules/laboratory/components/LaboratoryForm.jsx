/*
 LaboratoryForm.jsx
 This file contains the form component for managing laboratory data.
 */
import React, { useState } from 'react';

const initialFormData = {
    name: '',
    address: '',
    phone: '',
    email: ''
};

const LaboratoryForm = () => {
    const [formData, setFormData] = useState(initialFormData);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setFormData(initialFormData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="laboratory-name">Name:</label>
                <input
                    id="laboratory-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="laboratory-address">Address:</label>
                <input
                    id="laboratory-address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="laboratory-phone">Phone:</label>
                <input
                    id="laboratory-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="laboratory-email">Email:</label>
                <input
                    id="laboratory-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default LaboratoryForm;
