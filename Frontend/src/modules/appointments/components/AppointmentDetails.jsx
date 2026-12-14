/*
    AppointmentDetails.jsx
    src/modules/appointments/components/AppointmentDetails.jsx
    Component for displaying the details of a single appointment.
*/

import React from 'react';
import PropTypes from 'prop-types';

const formatDate = (date) => {
    if (!date) return 'Not available';

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

const formatTime = (time) => {
    if (!time) return 'Not available';

    const timeParts = /^([01]?\d|2[0-3]):([0-5]\d)/.exec(time);
    if (!timeParts) return time;

    const hours = Number(timeParts[1]);
    const minutes = timeParts[2];
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;

    return `${displayHours}:${minutes} ${period}`;
};

const AppointmentDetails = ({ appointment }) => {
    if (!appointment) {
        return <p role="status">Appointment information is not available.</p>;
    }

    return (
        <section aria-labelledby="appointment-details-heading">
            <h2 id="appointment-details-heading">Appointment Details</h2>
            <dl>
                <dt>Date</dt>
                <dd>{formatDate(appointment.date)}</dd>

                <dt>Time</dt>
                <dd>{formatTime(appointment.time)}</dd>

                <dt>Doctor ID</dt>
                <dd>{appointment.doctorId ?? 'Not available'}</dd>

                <dt>Patient ID</dt>
                <dd>{appointment.patientId ?? 'Not available'}</dd>

                {appointment.status && (
                    <>
                        <dt>Status</dt>
                        <dd>{appointment.status}</dd>
                    </>
                )}

                {appointment.reason && (
                    <>
                        <dt>Reason</dt>
                        <dd>{appointment.reason}</dd>
                    </>
                )}
            </dl>
        </section>
    );
};

AppointmentDetails.propTypes = {
    appointment: PropTypes.shape({
        date: PropTypes.string,
        time: PropTypes.string,
        doctorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        patientId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        status: PropTypes.string,
        reason: PropTypes.string
    }).isRequired
};

export default AppointmentDetails;


