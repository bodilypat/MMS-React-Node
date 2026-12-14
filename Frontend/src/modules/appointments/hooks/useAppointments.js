/*
    useAppointments.js
    src/modules/appointments/hooks/useAppointments.js
    Custom hook for managing appointments.
*/
import { useCallback, useEffect, useRef, useState } from 'react';

const useAppointments = (initialAppointments = []) => {
    const [appointments, setAppointments] = useState(initialAppointments);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const abortControllerRef = useRef(null);

    const fetchAppointments = useCallback(async () => {
        abortControllerRef.current?.abort();
        const controller = new AbortController();
        abortControllerRef.current = controller;

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/appointments', {
                signal: controller.signal,
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch appointments (${response.status})`);
            }

            const data = await response.json();
            setAppointments(data);
        } catch (requestError) {
            if (requestError.name !== 'AbortError') {
                setError(requestError);
                console.error('Failed to fetch appointments:', requestError);
            }
        } finally {
            if (!controller.signal.aborted) {
                setIsLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        fetchAppointments();

        return () => abortControllerRef.current?.abort();
    }, [fetchAppointments]);

    return {
        appointments,
        setAppointments,
        isLoading,
        error,
        refetch: fetchAppointments,
    };
};

export default useAppointments;
