/*
    DoctorDetails.jsx
    src/modules/doctors/DoctorDetails.jsx
    Component for displaying detailed information about a doctor.
*/
import React from 'react';

const DoctorDetails = ({ doctor }) => {
    if (!doctor) {
        return (
            <div className="doctor-details doctor-details--empty" role="status">
                No doctor selected.
            </div>
        );
    }

    const name = doctor.name?.trim() || 'Unnamed doctor';
    const specialty = doctor.specialty?.trim() || 'Not specified';
    const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');

    return (
        <section className="doctor-details" aria-label={`Details for ${name}`}>
            <header className="doctor-details__header">
                {doctor.avatar ? (
                    <img
                        className="doctor-details__avatar"
                        src={doctor.avatar}
                        alt=""
                        onError={(event) => {
                            event.currentTarget.style.display = 'none';
                        }}
                    />
                ) : (
                    <div className="doctor-details__avatar doctor-details__avatar--initials" aria-hidden="true">
                        {initials}
                    </div>
                )}
                <div>
                    <h2>{name}</h2>
                    <p className="doctor-details__specialty">{specialty}</p>
                </div>
            </header>

            <dl className="doctor-details__information">
                <div>
                    <dt>Email</dt>
                    <dd>
                        {doctor.email ? (
                            <a href={`mailto:${doctor.email}`}>{doctor.email}</a>
                        ) : (
                            'Not provided'
                        )}
                    </dd>
                </div>
                <div>
                    <dt>Phone</dt>
                    <dd>
                        {doctor.phone ? (
                            <a href={`tel:${doctor.phone}`}>{doctor.phone}</a>
                        ) : (
                            'Not provided'
                        )}
                    </dd>
                </div>
            </dl>
        </section>
    );
};

export default DoctorDetails;
