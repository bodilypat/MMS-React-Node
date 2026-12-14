/*
 * Billing page component
 */
import React from 'react';

const Billing = ({ invoices = [], loading = false, error = '', onAddInvoice }) => {
    const records = Array.isArray(invoices)
        ? invoices.filter((invoice) => invoice && typeof invoice === 'object')
        : [];
    const errorMessage = typeof error === 'string' ? error : error?.message;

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

    const formatAmount = (value) => {
        if (value === null || value === undefined || value === '') return 'Not set';

        const numericAmount = Number(value);
        if (Number.isFinite(numericAmount)) {
            return numericAmount.toLocaleString(undefined, {
                style: 'currency',
                currency: 'USD'
            });
        }

        return String(value);
    };

    return (
        <main className="billing-page page-shell" aria-labelledby="billing-title">
            <header className="billing-header page-header">
                <div>
                    <p className="page-eyebrow">Financial services</p>
                    <h1 id="billing-title">Billing</h1>
                    <p className="page-description">View and manage invoices and billing records.</p>
                </div>
                {onAddInvoice && (
                    <button
                        type="button"
                        className="primary-button"
                        onClick={onAddInvoice}
                        disabled={loading}
                    >
                        <span aria-hidden="true">+</span>
                        Add invoice
                    </button>
                )}
            </header>

            <section className="billing-content" aria-labelledby="billing-list-title">
                <div className="section-heading">
                    <div>
                        <h2 id="billing-list-title">Invoices</h2>
                        {!loading && !errorMessage && (
                            <p aria-live="polite">
                                {records.length} {records.length === 1 ? 'invoice' : 'invoices'} available
                            </p>
                        )}
                    </div>
                </div>

                {loading ? (
                    <div className="billing-state" role="status" aria-live="polite">
                        <span className="loading-spinner" aria-hidden="true" />
                        <p>Loading invoices…</p>
                    </div>
                ) : errorMessage ? (
                    <div className="billing-state billing-error" role="alert">
                        <h3>Unable to load invoices</h3>
                        <p>{errorMessage}</p>
                    </div>
                ) : records.length === 0 ? (
                    <div className="billing-state billing-empty">
                        <h3>No invoices yet</h3>
                        <p>Add an invoice to begin managing billing records.</p>
                        {onAddInvoice && (
                            <button type="button" className="secondary-button" onClick={onAddInvoice}>
                                Add first invoice
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="billing-grid">
                        {records.map((invoice, index) => {
                            const title = invoice.title || invoice.invoiceName || 'Unnamed invoice';
                            const status = invoice.status || 'Pending';
                            const statusClass = String(status)
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, '-');

                            return (
                                <article
                                    className="billing-card"
                                    key={invoice.id ?? `${title}-${index}`}
                                >
                                    <div className="billing-card-header">
                                        <div>
                                            <h3>{title}</h3>
                                            {invoice.patientName && <p>Patient: {invoice.patientName}</p>}
                                        </div>
                                        <span
                                            className={`billing-status billing-status-${statusClass}`}
                                            aria-label={`Status: ${status}`}
                                        >
                                            {status}
                                        </span>
                                    </div>

                                    {invoice.description && (
                                        <p className="billing-description">{invoice.description}</p>
                                    )}

                                    <dl className="billing-details">
                                        {invoice.category && (
                                            <div>
                                                <dt>Category</dt>
                                                <dd>{invoice.category}</dd>
                                            </div>
                                        )}
                                        {invoice.amount !== null &&
                                            invoice.amount !== undefined &&
                                            invoice.amount !== '' && (
                                            <div>
                                                <dt>Amount</dt>
                                                <dd>{formatAmount(invoice.amount)}</dd>
                                            </div>
                                        )}
                                        <div>
                                            <dt>Date</dt>
                                            <dd>{formatDate(invoice.date || invoice.createdAt)}</dd>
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

export default Billing;

                        