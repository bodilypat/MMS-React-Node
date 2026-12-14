/* 
    Table component for displaying pharmacy-related data.
 */
import React from 'react';

const PharmacyTable = ({ pharmacies }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Website</th>
                </tr>
            </thead>
            <tbody>
                {pharmacies.map((pharmacy) => (
                    <tr key={pharmacy.id}>
                        <td>{pharmacy.name}</td>
                        <td>{pharmacy.address}</td>
                        <td>{pharmacy.phone}</td>
                        <td>{pharmacy.email}</td>
                        <td>{pharmacy.website}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default PharmacyTable;

