/*
 LaboratoryTable.jsx
 This file contains the table component for displaying laboratory data.
 */
import React from 'react';

const LaboratoryTable = ({ data = [] }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Address</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Email</th>
                </tr>
            </thead>
            <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td colSpan="4">No laboratory data available</td>
                    </tr>
                ) : (
                    data.map((lab) => (
                        <tr key={lab.id ?? lab.email ?? lab.name}>
                            <td>{lab.name ?? '-'}</td>
                            <td>{lab.address ?? '-'}</td>
                            <td>{lab.phone ?? '-'}</td>
                            <td>{lab.email ?? '-'}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
};

export default LaboratoryTable;

