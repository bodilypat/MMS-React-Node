/*
 * usePatients.js
 * Custom hook for managing patient data.
 */
import { useCallback, useEffect, useState } from 'react';

const usePatients = (fetchUrl = '/api/patients') => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPatients = useCallback(async (signal) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(fetchUrl, { signal });
            if (!response.ok) {
                throw new Error(`Failed to fetch patients (${response.status})`);
            }

            const data = await response.json();
            setPatients(Array.isArray(data) ? data : []);
        } catch (err) {
            if (err.name !== 'AbortError') {
                setError(err instanceof Error ? err : new Error('Failed to fetch patients'));
            }
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [fetchUrl]);

    useEffect(() => {
        const controller = new AbortController();
        fetchPatients(controller.signal);

        return () => controller.abort();
    }, [fetchPatients]);

    const refresh = useCallback(() => {
        const controller = new AbortController();
        return fetchPatients(controller.signal);
    }, [fetchPatients]);

    return { patients, loading, error, refresh };
};

export default usePatients;
