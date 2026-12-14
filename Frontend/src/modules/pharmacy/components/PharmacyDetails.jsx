/* 
    Component for displaying detailed information about a pharmacy.
 */
import React from 'react';

const PharmacyDetails = ({ pharmacy }) => {
    if (!pharmacy) return null;

    return (
        <div>
            <h2>{pharmacy.name}</h2>
            <p>Address: {pharmacy.address}</p>
            <p>Phone: {pharmacy.phone}</p>
            <p>Email: {pharmacy.email}</p>
            <p>Website: {pharmacy.website}</p>
        </div>
    );
};

export default PharmacyDetails;

