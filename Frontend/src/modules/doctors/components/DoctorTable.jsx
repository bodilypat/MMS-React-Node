/* 
    DoctorTable.jsx
    src/modules/doctors/DoctorTable.jsx
    Table component for displaying doctor information.
*/
import React from 'react';

const DoctorTable = ({ doctors = [], isLoading = false }) => {
    const columnCount = 4;

    return (
        <div className="doctor-table-wrapper">
            <table className="doctor-table">
                <thead>
                    <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Specialty</th>
                        <th scope="col">Email</th>
                        <th scope="col">Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {isLoading ? (
                        <tr>
                            <td colSpan={columnCount} className="doctor-table-status">
                                Loading doctors…
                            </td>
                        </tr>
                    ) : doctors.length === 0 ? (
                        <tr>
                            <td colSpan={columnCount} className="doctor-table-status">
                                No doctors found.
                            </td>
                        </tr>
                    ) : (
                        doctors.map((doctor, index) => (
                            <tr key={doctor.id ?? doctor._id ?? `${doctor.email}-${index}`}>
                                <td>{doctor.name || '—'}</td>
                                <td>{doctor.specialty || '—'}</td>
                                <td>
                                    {doctor.email ? (
                                        <a href={`mailto:${doctor.email}`}>{doctor.email}</a>
                                    ) : '—'}
                                </td>
                                <td>
                                    {doctor.phone ? (
                                        <a href={`tel:${doctor.phone}`}>{doctor.phone}</a>
                                    ) : '—'}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DoctorTable;