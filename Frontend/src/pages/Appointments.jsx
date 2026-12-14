/*
 * Appointments page component
 */

const Appointments = () => {
    return (
        <main className="appointments-page" aria-labelledby="appointments-title">
            <header className="appointments-header">
                <div>
                    <p className="appointments-eyebrow">Schedule</p>
                    <h1 id="appointments-title">Appointments</h1>
                    <p>View and manage your upcoming and previous appointments.</p>
                </div>

                <button className="appointments-primary-button" type="button">
                    Schedule appointment
                </button>
            </header>

            <section className="appointments-summary" aria-label="Appointment summary">
                <article>
                    <span>Upcoming</span>
                    <strong>0</strong>
                </article>
                <article>
                    <span>Completed</span>
                    <strong>0</strong>
                </article>
                <article>
                    <span>Cancelled</span>
                    <strong>0</strong>
                </article>
            </section>

            <section
                className="appointments-empty-state"
                aria-labelledby="appointments-empty-title"
                aria-live="polite"
            >
                <div className="appointments-empty-icon" aria-hidden="true">
                    <span>+</span>
                </div>
                <h2 id="appointments-empty-title">No appointments scheduled</h2>
                <p>
                    Your upcoming visits and past appointment details will appear
                    here once they are added to your account.
                </p>
                <button className="appointments-secondary-button" type="button">
                    Schedule appointment
                </button>
            </section>
        </main>
    );
};

export default Appointments;
