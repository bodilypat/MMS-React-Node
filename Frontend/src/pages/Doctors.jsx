/*
 * Doctors page component
 */
import React, { useEffect, useMemo, useState } from 'react';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    const [requestKey, setRequestKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

        const loadDoctors = async () => {
            setStatus('loading');
            setError('');

            try {
                const response = await fetch(`${apiUrl}/api/doctors`, {
                    signal: controller.signal,
                    headers: { Accept: 'application/json' },
                });

                if (!response.ok) {
                    throw new Error(`Unable to load doctors (${response.status}).`);
                }

                const result = await response.json();
                const records = Array.isArray(result)
                    ? result
                    : Array.isArray(result?.doctors)
                        ? result.doctors
                        : Array.isArray(result?.data)
                            ? result.data
                            : null;

                if (!Array.isArray(records)) {
                    throw new Error('Unexpected doctors response format.');
                }

                setDoctors(records);
                setStatus('success');
            } catch (requestError) {
                if (requestError.name !== 'AbortError') {
                    setError(requestError.message || 'Unable to load doctors.');
                    setStatus('error');
                }
            }
        };

        loadDoctors();
        return () => controller.abort();
    }, [requestKey]);

    const filteredDoctors = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return doctors;

        return doctors.filter((doctor) =>
            [doctor?.name, doctor?.specialty, doctor?.email, doctor?.department]
                .filter(Boolean)
                .some((value) => String(value).toLowerCase().includes(query))
        );
    }, [doctors, search]);

    const retry = () => setRequestKey((current) => current + 1);

    return (
        <main className="doctors-page" aria-labelledby="doctors-title">
            <section className="doctors-page__content">
                <h1 id="doctors-title">Doctors</h1>
                <p className="doctors-page__description">
                    Find and manage medical professionals.
                </p>

                <label className="doctors-page__search">
                    <span className="visually-hidden">Search doctors</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by name, specialty, or email"
                        disabled={status !== 'success'}
                    />
                </label>

                {status === 'loading' && <p role="status" aria-live="polite">Loading doctors…</p>}

                {status === 'error' && (
                    <div role="alert">
                        <p>{error}</p>
                        <button type="button" onClick={retry}>Try again</button>
                    </div>
                )}

                {status === 'success' && (
                    <>
                        <p aria-live="polite">
                            {filteredDoctors.length} {filteredDoctors.length === 1 ? 'doctor' : 'doctors'}
                        </p>
                        {filteredDoctors.length ? (
                            <ul className="doctors-page__list">
                                {filteredDoctors.map((doctor, index) => (
                                    <li
                                        key={doctor.id || doctor._id || `${doctor.email || doctor.name || 'doctor'}-${index}`}
                                        className="doctors-page__item"
                                    >
                                        <h2>{doctor.name || 'Unnamed doctor'}</h2>
                                        {doctor.specialty && <p>{doctor.specialty}</p>}
                                        {doctor.department && <p>{doctor.department}</p>}
                                        {doctor.email && <a href={`mailto:${doctor.email}`}>{doctor.email}</a>}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>{search ? 'No doctors match your search.' : 'No doctors are available.'}</p>
                        )}
                    </>
                )}
            </section>
        </main>
    );
};

export default Doctors;
