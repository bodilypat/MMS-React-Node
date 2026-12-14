/*
 * Medical Records page component
 */
import React from 'react';

const MedicalRecords = () => {
    return (
        <main className="medical-records-page" aria-labelledby="medical-records-title">
            <header className="medical-records-header">
                <p className="medical-records-eyebrow">Patient information</p>
                <h1 id="medical-records-title">Medical Records</h1>
                <p className="medical-records-description">
                    View and manage your patient medical records.
                </p>
            </header>

            <section
                className="medical-records-content"
                aria-labelledby="medical-records-section-title"
            >
                <div className="medical-records-section-heading">
                    <h2 id="medical-records-section-title">Your records</h2>
                </div>

                <div className="medical-records-empty-state" role="status">
                    <div className="medical-records-empty-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" focusable="false">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 2.5L17.5 8H14ZM8 12h8M8 16h5" />
                        </svg>
                    </div>
                    <h3>No medical records available</h3>
                    <p>
                        Records will appear here once they have been added to the
                        system. If you expected to see a record, contact your care
                        team for assistance.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default MedicalRecords;

