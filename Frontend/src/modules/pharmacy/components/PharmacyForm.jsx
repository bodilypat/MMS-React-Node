/* 
    Form component for managing pharmacy-related data.
 */
import React, { useState } from 'react';

const PharmacyForm = () => {
    const [pharmacyData, setPharmacyData] = useState({
        name: '',
        address: '',
        phone: '',
        email: '',
        website: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPharmacyData({
            ...pharmacyData,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log(pharmacyData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                value={pharmacyData.name}
                onChange={handleChange}
                placeholder="Name"
            />
            <input
                type="text"
                name="address"
                value={pharmacyData.address}
                onChange={handleChange}
                placeholder="Address"
            />
            <input
                type="text"
                name="phone"
                value={pharmacyData.phone}
                onChange={handleChange}
                placeholder="Phone"
            />
            <input
                type="email"
                name="email"
                value={pharmacyData.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <input
                type="text"
                name="website"
                value={pharmacyData.website}
                onChange={handleChange}
                placeholder="Website"
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default PharmacyForm;
