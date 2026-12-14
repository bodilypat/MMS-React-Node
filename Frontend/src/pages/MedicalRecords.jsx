/*
 * Medical Records page component
 */
import React from 'react';

const MedicalRecords = () => {
    return (
        <main className="medical-records-page" aria-labelledby="medical-records-title">
            <header className="medical-records-header">
                <h1 id="medical-records-title">Medical Records</h1>
                <p>View and manage patient medical records.</p>
            </header>

            <section
                className="medical-records-content"
                aria-labelledby="medical-records-section-title"
            >
                <div className="medical-records-section-heading">
                    <h2 id="medical-records-section-title">Your records</h2>
                </div>

                <div className="medical-records-empty-state" role="status">
                    <h3>No medical records available</h3>
                    <p>
                        Records will appear here when they have been added to the
                        system. If you expected to see a record, contact your care
                        team for assistance.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default MedicalRecords;

