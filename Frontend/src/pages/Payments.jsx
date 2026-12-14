import React, { useMemo, useState } from 'react';

const initialPayments = [
    { id: 'INV-1048', patient: 'Emma Wilson', service: 'General consultation', date: '2025-06-18', amount: 125, status: 'Paid', method: 'Card' },
    { id: 'INV-1047', patient: 'Michael Brown', service: 'Laboratory test', date: '2025-06-17', amount: 84, status: 'Paid', method: 'Insurance' },
    { id: 'INV-1046', patient: 'Olivia Davis', service: 'Dental care', date: '2025-06-16', amount: 210, status: 'Pending', method: '—' },
    { id: 'INV-1045', patient: 'James Miller', service: 'Physiotherapy', date: '2025-06-15', amount: 160, status: 'Paid', method: 'Cash' },
    { id: 'INV-1044', patient: 'Sophia Taylor', service: 'Prescription', date: '2025-06-14', amount: 48, status: 'Overdue', method: '—' },
];

const Payments = () => {
    const [payments, setPayments] = useState(initialPayments);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('All');
    const [showModal, setShowModal] = useState(false);

    const filteredPayments = useMemo(() => payments.filter((payment) => {
        const matchesQuery = `${payment.id} ${payment.patient} ${payment.service}`
            .toLowerCase()
            .includes(query.toLowerCase());
        const matchesStatus = status === 'All' || payment.status === status;
        return matchesQuery && matchesStatus;
    }), [payments, query, status]);

    const totals = useMemo(() => ({
        received: payments.filter((payment) => payment.status === 'Paid').reduce((sum, payment) => sum + payment.amount, 0),
        pending: payments.filter((payment) => payment.status === 'Pending').reduce((sum, payment) => sum + payment.amount, 0),
        overdue: payments.filter((payment) => payment.status === 'Overdue').reduce((sum, payment) => sum + payment.amount, 0),
    }), [payments]);

    const addPayment = (event) => {
        event.preventEvent?.();
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const amount = Number(form.get('amount'));
        if (!amount) return;

        setPayments((current) => [{
            id: `INV-${1049 + current.length - initialPayments.length}`,
            patient: form.get('patient'),
            service: form.get('service'),
            date: new Date().toISOString().slice(0, 10),
            amount,
            status: form.get('status'),
            method: form.get('method'),
        }, ...current]);
        setShowModal(false);
        event.currentTarget.reset();
    };

    const styles = `
        .payments-page { min-height: 100vh; box-sizing: border-box; padding: 32px; background: #f5f7fb; color: #172033; font-family: Inter, system-ui, -apple-system, sans-serif; }
        .payments-container { max-width: 1180px; margin: 0 auto; }
        .payments-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 28px; }
        .payments-header h1 { margin: 0 0 6px; font-size: 28px; }
        .payments-header p { margin: 0; color: #7a8499; }
        .primary-button { border: 0; border-radius: 8px; background: #3157d5; color: white; padding: 12px 16px; font-weight: 700; cursor: pointer; box-shadow: 0 5px 14px rgba(49,87,213,.18); }
        .summary-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-bottom: 24px; }
        .summary-card { background: white; border: 1px solid #e8ecf4; border-radius: 12px; padding: 20px; }
        .summary-card span { display: block; color: #7a8499; font-size: 14px; margin-bottom: 10px; }
        .summary-card strong { display: block; font-size: 26px; }
        .summary-card small { display: block; margin-top: 8px; color: #9aa2b2; }
        .toolbar { display: flex; gap: 12px; justify-content: space-between; margin-bottom: 14px; }
        .search { min-width: 280px; border: 1px solid #dde3ee; border-radius: 8px; background: white; padding: 10px 12px; outline: none; }
        .filter { border: 1px solid #dde3ee; border-radius: 8px; background: white; padding: 10px 12px; color: #4c566b; }
        .table-card { overflow: hidden; border: 1px solid #e8ecf4; border-radius: 12px; background: white; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #fafbfe; color: #7a8499; font-size: 12px; text-align: left; text-transform: uppercase; letter-spacing: .04em; padding: 13px 16px; }
        td { border-top: 1px solid #edf0f5; padding: 15px 16px; font-size: 14px; }
        .invoice { color: #3157d5; font-weight: 700; }
        .patient strong, .patient small { display: block; }
        .patient small { color: #9aa2b2; margin-top: 3px; }
        .status { display: inline-block; border-radius: 999px; padding: 5px 9px; font-size: 12px; font-weight: 700; }
        .status-paid { background: #e8f7ef; color: #23865b; }
        .status-pending { background: #fff4df; color: #9a6817; }
        .status-overdue { background: #fdebec; color: #bd4149; }
        .empty { padding: 42px; text-align: center; color: #7a8499; }
        .modal-backdrop { position: fixed; inset: 0; z-index: 10; display: grid; place-items: center; background: rgba(23,32,51,.45); padding: 20px; }
        .modal { width: min(520px, 100%); border-radius: 14px; background: white; padding: 24px; box-shadow: 0 20px 60px rgba(23,32,51,.24); }
        .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
        .modal-header h2 { margin: 0; }
        .close-button { border: 0; background: transparent; font-size: 24px; cursor: pointer; color: #7a8499; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .field { display: flex; flex-direction: column; gap: 7px; font-size: 13px; font-weight: 700; }
        .field.full { grid-column: 1 / -1; }
        .field input, .field select { box-sizing: border-box; width: 100%; border: 1px solid #dde3ee; border-radius: 8px; padding: 10px; font: inherit; }
        .modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
        .secondary-button { border: 1px solid #dde3ee; border-radius: 8px; background: white; padding: 11px 16px; cursor: pointer; }
        @media (max-width: 760px) { .payments-page { padding: 20px 14px; } .summary-grid { grid-template-columns: 1fr; } .payments-header { align-items: flex-start; } .toolbar { flex-direction: column; } .search { min-width: 0; } .table-card { overflow-x: auto; } table { min-width: 760px; } .form-grid { grid-template-columns: 1fr; } }
    `;

    return (
        <main className="payments-page">
            <style>{styles}</style>
            <div className="payments-container">
                <header className="payments-header">
                    <div>
                        <h1>Payments</h1>
                        <p>Monitor transactions and manage invoices.</p>
                    </div>
                    <button className="primary-button" type="button" onClick={() => setShowModal(true)}>+ Add payment</button>
                </header>

                <section className="summary-grid" aria-label="Payment summary">
                    <article className="summary-card"><span>Total received</span><strong>${totals.received.toLocaleString()}</strong><small>Paid transactions</small></article>
                    <article className="summary-card"><span>Pending</span><strong>${totals.pending.toLocaleString()}</strong><small>Awaiting payment</small></article>
                    <article className="summary-card"><span>Overdue</span><strong>${totals.overdue.toLocaleString()}</strong><small>Requires follow-up</small></article>
                </section>

                <section>
                    <div className="toolbar">
                        <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient, invoice or service" aria-label="Search payments" />
                        <select className="filter" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
                            <option>All</option><option>Paid</option><option>Pending</option><option>Overdue</option>
                        </select>
                    </div>

                    <div className="table-card">
                        {filteredPayments.length ? (
                            <table>
                                <thead><tr><th>Invoice</th><th>Patient</th><th>Service</th><th>Date</th><th>Amount</th><th>Status</th><th>Method</th></tr></thead>
                                <tbody>
                                    {filteredPayments.map((payment) => (
                                        <tr key={payment.id}>
                                            <td className="invoice">{payment.id}</td>
                                            <td className="patient"><strong>{payment.patient}</strong><small>Patient</small></td>
                                            <td>{payment.service}</td>
                                            <td>{new Date(`${payment.date}T00:00:00`).toLocaleDateString()}</td>
                                            <td><strong>${payment.amount.toLocaleString()}</strong></td>
                                            <td><span className={`status status-${payment.status.toLowerCase()}`}>{payment.status}</span></td>
                                            <td>{payment.method}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : <div className="empty">No payments match your search.</div>}
                    </div>
                </section>
            </div>

            {showModal && (
                <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowModal(false)}>
                    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="payment-modal-title">
                        <div className="modal-header"><h2 id="payment-modal-title">Add payment</h2><button className="close-button" type="button" aria-label="Close" onClick={() => setShowModal(false)}>×</button></div>
                        <form onSubmit={addPayment}>
                            <div className="form-grid">
                                <label className="field full">Patient name<input name="patient" required placeholder="Enter patient name" /></label>
                                <label className="field full">Service<input name="service" required placeholder="Enter service" /></label>
                                <label className="field">Amount ($)<input name="amount" type="number" min="1" step="0.01" required /></label>
                                <label className="field">Status<select name="status"><option>Paid</option><option>Pending</option><option>Overdue</option></select></label>
                                <label className="field full">Payment method<select name="method"><option>Card</option><option>Cash</option><option>Insurance</option><option>Bank transfer</option></select></label>
                            </div>
                            <div className="modal-actions"><button className="secondary-button" type="button" onClick={() => setShowModal(false)}>Cancel</button><button className="primary-button" type="submit">Save payment</button></div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Payments;


