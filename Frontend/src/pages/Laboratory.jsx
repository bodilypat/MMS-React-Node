/* 
 * Laboratory page component
 */
import React from 'react';

const formatDate = (value) => {
    if (!value) return 'Not set';

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
};

const Laboratory = ({ tests = [], loading = false, error = '', onAddTest, onRetry }) => {
    const records = Array.isArray(tests)
        ? tests.filter((test) => test && typeof test === 'object')
        : [];
    const errorMessage = typeof error === 'string'
        ? error
        : error?.message;

    return (
        <main className="laboratory-page page-shell" aria-labelledby="laboratory-title">
            <header className="laboratory-header page-header">
                <div>
                    <p className="page-eyebrow">Clinical services</p>
                    <h1 id="laboratory-title">Laboratory</h1>
                    <p className="page-description">View and manage laboratory tests and results.</p>
                </div>
                {onAddTest && (
                    <button
                        type="button"
                        className="primary-button"
                        onClick={onAddTest}
                        disabled={loading}
                    >
                        <span aria-hidden="true">+</span>
                        Add test
                    </button>
                )}
            </header>

            <section className="laboratory-content" aria-labelledby="laboratory-list-title">
                <div className="section-heading">
                    <div>
                        <h2 id="laboratory-list-title">Laboratory tests</h2>
                        {!loading && !errorMessage && (
                            <p>{records.length} {records.length === 1 ? 'test' : 'tests'} available</p>
                        )}
                    </div>
                </div>

                {loading ? (
                    <div className="laboratory-state" role="status">
                        <span className="loading-spinner" aria-hidden="true" />
                        <p>Loading laboratory tests…</p>
                    </div>
                ) : errorMessage ? (
                    <div className="laboratory-state laboratory-error" role="alert">
                        <h3>Unable to load laboratory tests</h3>
                        <p>{errorMessage}</p>
                        {onRetry && (
                            <button type="button" className="secondary-button" onClick={onRetry}>
                                Retry
                            </button>
                        )}
                    </div>
                ) : records.length === 0 ? (
                    <div className="laboratory-state laboratory-empty">
                        <h3>No laboratory tests yet</h3>
                        <p>Add a test to begin managing laboratory records.</p>
                        {onAddTest && (
                            <button type="button" className="secondary-button" onClick={onAddTest}>
                                Add first test
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="laboratory-grid">
                        {records.map((test, index) => {
                            const title = test.name || test.testName || 'Unnamed test';
                            const status = test.status || 'Pending';

                            return (
                                <article
                                    className="laboratory-card"
                                    key={test.id ?? `${title}-${index}`}
                                >
                                    <div className="laboratory-card-header">
                                        <div>
                                            <h3>{title}</h3>
                                            {test.patientName && <p>Patient: {test.patientName}</p>}
                                        </div>
                                        <span className="laboratory-status">{status}</span>
                                    </div>

                                    {test.description && (
                                        <p className="laboratory-description">{test.description}</p>
                                    )}

                                    <dl className="laboratory-details">
                                        {test.category && (
                                            <div>
                                                <dt>Category</dt>
                                                <dd>{test.category}</dd>
                                            </div>
                                        )}
                                        {test.result && (
                                            <div>
                                                <dt>Result</dt>
                                                <dd>{test.result}</dd>
                                            </div>
                                        )}
                                        <div>
                                            <dt>Date</dt>
                                            <dd>{formatDate(test.date || test.createdAt)}</dd>
                                        </div>
                                    </dl>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
};

export default Laboratory;