/* 
    AppointmentTable.jsx
    src/modules/appointments/components/AppointmentTable.jsx
    Component for displaying a table of appointments.
*/
import React from 'react';
import PropTypes from 'prop-types';

const AppointmentTable = ({ appointments, onEdit, onDelete }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Doctor ID</th>
                    <th>Patient ID</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                        <td>{appointment.date}</td>
                        <td>{appointment.time}</td>
                        <td>{appointment.doctorId}</td>
                        <td>{appointment.patientId}</td>
                        <td>
                            <button onClick={() => onEdit(appointment)}>Edit</button>
                            <button onClick={() => onDelete(appointment.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

AppointmentTable.propTypes = {
    appointments: PropTypes.array.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired
};

export default AppointmentTable;
