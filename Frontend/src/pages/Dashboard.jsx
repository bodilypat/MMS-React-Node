/*
 * Dashboard page component
 */

import { useEffect, useState } from 'react';

const Dashboard = () => {
    const [stats, setStats] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const loadDashboard = async () => {
            try {
                const response = await fetch('/api/dashboard', {
                    signal: controller.signal,
                    headers: { Accept: 'application/json' },
                });

                if (!response.ok) {
                    throw new Error(`Unable to load dashboard (${response.status})`);
                }

                const data = await response.json();
                setStats(Array.isArray(data?.stats) ? data.stats : []);
                setAppointments(Array.isArray(data?.appointments) ? data.appointments : []);
            } catch (loadError) {
                if (loadError.name !== 'AbortError') {
                    setError(loadError.message || 'Unable to load dashboard data');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        loadDashboard();
        return () => controller.abort();
    }, []);

    return (
        <main className="dashboard-page" aria-labelledby="dashboard-title" aria-busy={isLoading}>
            <header className="dashboard-header">
                <div>
                    <p className="dashboard-eyebrow">Overview</p>
                    <h1 id="dashboard-title">Dashboard</h1>
                </div>
                <button type="button" className="dashboard-primary-button">
                    New appointment
                </button>
            </header>

            {isLoading && (
                <p className="dashboard-status" role="status">Loading dashboard...</p>
            )}

            {error && (
                <p className="dashboard-status dashboard-error" role="alert">{error}</p>
            )}

            <section className="dashboard-stats" aria-label="Practice summary">
                {stats.map((stat) => (
                    <article className="dashboard-stat-card" key={stat.label}>
                        <p className="dashboard-stat-label">{stat.label}</p>
                        <strong className="dashboard-stat-value">{stat.value}</strong>
                        <p className="dashboard-stat-detail">{stat.detail}</p>
                    </article>
                ))}
            </section>

            <section className="dashboard-schedule" aria-labelledby="schedule-title">
                <div className="dashboard-section-header">
                    <h2 id="schedule-title">Today’s appointments</h2>
                    <button type="button" className="dashboard-link-button">
                        View calendar
                    </button>
                </div>

                <div className="dashboard-table-wrap">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th scope="col">Time</th>
                                <th scope="col">Patient</th>
                                <th scope="col">Type</th>
                                <th scope="col">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.length === 0 ? (
                                <tr>
                                    <td colSpan="4">No appointments scheduled for today.</td>
                                </tr>
                            ) : appointments.map((appointment, index) => {
                                const status = String(appointment.status || 'Unknown');
                                const statusClass = status.toLowerCase().replace(/[^a-z0-9-]/g, '');

                                return (
                                    <tr key={appointment.id ?? `${appointment.time}-${appointment.patient}-${index}`}>
                                        <td>{appointment.time}</td>
                                        <td>{appointment.patient}</td>
                                        <td>{appointment.type}</td>
                                        <td>
                                            <span className={`status-badge status-${statusClass}`}>
                                                {status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
};

export default Dashboard;

