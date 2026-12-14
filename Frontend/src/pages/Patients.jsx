/*
 * Patients page component
 */
import React, { useMemo, useState } from 'react';

const Patients = ({ patients = [], loading = false, error = null }) => {
    const [search, setSearch] = useState('');

    const filteredPatients = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return patients;

        return patients.filter((patient) => {
            const name = patient.name || [patient.firstName, patient.lastName].filter(Boolean).join(' ');
            const id = patient.id ?? patient.patientId ?? '';
            return `${name} ${id}`.toLowerCase().includes(query);
        });
    }, [patients, search]);

    return (
        <main className="patients-page" aria-labelledby="patients-title">
            <header className="patients-page__header">
                <div>
                    <h1 id="patients-title">Patients</h1>
                    <p>View and manage patient records.</p>
                </div>
            </header>

            <section aria-label="Patient records">
                <div className="patients-page__toolbar">
                    <label htmlFor="patient-search">Search patients</label>
                    <input
                        id="patient-search"
                        type="search"
                        name="patientSearch"
                        placeholder="Search by name or ID"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                {error ? (
                    <p className="patients-page__empty-state" role="alert">
                        {typeof error === 'string' ? error : 'Unable to load patient records.'}
                    </p>
                ) : loading ? (
                    <p className="patients-page__empty-state" role="status">Loading patient records…</p>
                ) : filteredPatients.length === 0 ? (
                    <p className="patients-page__empty-state">
                        {patients.length === 0
                            ? 'No patient records to display.'
                            : 'No patients match your search.'}
                    </p>
                ) : (
                    <div className="patients-page__table-wrapper">
                        <table>
                            <caption className="sr-only">Patient records</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Patient ID</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Phone</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPatients.map((patient, index) => {
                                    const id = patient.id ?? patient.patientId;
                                    const name = patient.name || [patient.firstName, patient.lastName].filter(Boolean).join(' ');
                                    return (
                                        <tr key={id ?? `${name}-${index}`}>
                                            <td>{id || '—'}</td>
                                            <td>{name || '—'}</td>
                                            <td>{patient.email || '—'}</td>
                                            <td>{patient.phone || '—'}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
};

export default Patients;

