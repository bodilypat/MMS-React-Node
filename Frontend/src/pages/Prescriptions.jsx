/*
 * Prescriptions page component
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';

const Prescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const activeRequest = useRef(null);

    const loadPrescriptions = useCallback(async (signal) => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/prescriptions', {
                signal,
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error(
                    response.status === 401
                        ? 'Please sign in to view your prescriptions.'
                        : 'Unable to load prescriptions. Please try again.'
                );
            }

            const result = await response.json();
            const records = Array.isArray(result)
                ? result
                : result.prescriptions ?? result.data ?? null;

            if (!Array.isArray(records)) {
                throw new Error('The prescriptions response was invalid.');
            }

            setPrescriptions(records);
        } catch (requestError) {
            if (requestError.name !== 'AbortError') {
                setError(requestError.message || 'Unable to load prescriptions.');
            }
        } finally {
            if (!signal?.aborted) setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        activeRequest.current = controller;
        loadPrescriptions(controller.signal);

        return () => {
            controller.abort();
            activeRequest.current = null;
        };
    }, [loadPrescriptions]);

    const retry = () => {
        activeRequest.current?.abort();
        const controller = new AbortController();
        activeRequest.current = controller;
        loadPrescriptions(controller.signal);
    };

    const formatDate = (value) => {
        if (!value) return 'Not provided';
        const date = new Date(value);
        return Number.isNaN(date.getTime())
            ? 'Not provided'
            : date.toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
              });
    };

    return (
        <main className="prescriptions-page" aria-labelledby="prescriptions-title">
            <header className="prescriptions-header">
                <h1 id="prescriptions-title">Prescriptions</h1>
                <p>View and manage your prescriptions.</p>
            </header>

            <section aria-label="Prescription list" aria-live="polite">
                {loading ? (
                    <p role="status">Loading prescriptions…</p>
                ) : error ? (
                    <div role="alert">
                        <p>{error}</p>
                        <button type="button" onClick={retry}>
                            Try again
                        </button>
                    </div>
                ) : prescriptions.length === 0 ? (
                    <p>No prescriptions found.</p>
                ) : (
                    <>
                        <p>{prescriptions.length} prescription{prescriptions.length === 1 ? '' : 's'}</p>
                        <ul>
                            {prescriptions.map((prescription, index) => {
                                const medicationName = prescription.medicationName
                                    ?? prescription.name
                                    ?? 'Prescription';
                                const prescribedDate = prescription.prescribedAt
                                    ?? prescription.date;

                                return (
                                    <li key={prescription.id ?? prescription._id ?? index}>
                                        <h2>{medicationName}</h2>
                                        {prescription.dosage && <p>Dosage: {prescription.dosage}</p>}
                                        {prescription.instructions && <p>{prescription.instructions}</p>}
                                        <p>Status: {prescription.status || 'Not provided'}</p>
                                        <p>Prescribed: {formatDate(prescribedDate)}</p>
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                )}
            </section>
        </main>
    );
};

export default Prescriptions;

