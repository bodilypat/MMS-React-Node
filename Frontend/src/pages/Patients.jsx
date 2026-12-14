/*
 * Patients page component
 */
import React, { useMemo, useState } from 'react';

const getPatientName = (patient) => {
    if (patient.name) return String(patient.name).trim();

    return [patient.firstName, patient.lastName]
        .filter((part) => typeof part === 'string' && part.trim())
        .join(' ');
};

const getPatientValue = (value) => {
    if (value === null || value === undefined || String(value).trim() === '') return '—';
    return String(value);
};

const Patients = ({ patients = [], loading = false, error = null }) => {
    const [search, setSearch] = useState('');
    const patientRecords = Array.isArray(patients) ? patients : [];

    const filteredPatients = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return patientRecords;

        return patientRecords.filter((patient) => {
            const name = getPatientName(patient);
            const id = patient.id ?? patient.patientId ?? '';
            const email = patient.email ?? '';
            const phone = patient.phone ?? '';

            return `${name} ${id} ${email} ${phone}`.toLowerCase().includes(query);
        });
    }, [patientRecords, search]);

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
                        placeholder="Search by name, ID, email, or phone"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        aria-describedby="patient-search-status"
                    />
                    <span id="patient-search-status" className="sr-only" aria-live="polite">
                        {filteredPatients.length} patient{filteredPatients.length === 1 ? '' : 's'} found
                    </span>
                </div>

                {error ? (
                    <p className="patients-page__empty-state" role="alert">
                        {typeof error === 'string' ? error : 'Unable to load patient records.'}
                    </p>
                ) : loading ? (
                    <p className="patients-page__empty-state" role="status">Loading patient records…</p>
                ) : filteredPatients.length === 0 ? (
                    <p className="patients-page__empty-state">
                        {patientRecords.length === 0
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
                                    const name = getPatientName(patient);
                                    return (
                                        <tr key={id ?? `${name}-${index}`}>
                                            <td>{getPatientValue(id)}</td>
                                            <td>{getPatientValue(name)}</td>
                                            <td>{getPatientValue(patient.email)}</td>
                                            <td>{getPatientValue(patient.phone)}</td>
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

