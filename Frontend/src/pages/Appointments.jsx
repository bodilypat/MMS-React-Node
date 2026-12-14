/*
 * Appointments page component
 */

const Appointments = () => {
    return (
        <main className="appointments-page" aria-labelledby="appointments-title">
            <header>
                <h1 id="appointments-title">Appointments</h1>
                <p>View and manage your scheduled appointments.</p>
            </header>

            <section
                className="appointments-empty-state"
                aria-labelledby="appointments-empty-title"
                aria-live="polite"
            >
                <h2 id="appointments-empty-title">Your appointments will appear here</h2>
                <p>
                    There are no appointment records to display. Once appointments
                    are added to your account, you can review their dates and details
                    here.
                </p>
            </section>
        </main>
    );
};

export default Appointments;
