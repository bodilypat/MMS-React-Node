/*
  useReport custom hook for fetching and managing report data in the MMS application.
*/

import { useEffect, useState } from 'react';

const useReport = (reportId) => {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(Boolean(reportId));
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!reportId) {
            setReport(null);
            setError(null);
            setLoading(false);
            return undefined;
        }

        const controller = new AbortController();

        const fetchReport = async () => {
            setLoading(true);
            setError(null);
            setReport(null);

            try {
                const response = await fetch(`/api/reports/${encodeURIComponent(reportId)}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`Failed to fetch report (${response.status})`);
                }

                const data = await response.json();
                setReport(data);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err instanceof Error ? err : new Error('Failed to fetch report'));
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchReport();

        return () => controller.abort();
    }, [reportId]);

    return { report, loading, error };
};

export default useReport;