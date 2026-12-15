/*
 BillingDetails.jsx
 This file contains the React component for displaying the billing details.
 */
import React from 'react';

const BillingDetails = ({ billing }) => {
    if (!billing) {
        return (
            <div role="status" aria-live="polite">
                <p>No billing details available</p>
            </div>
        );
    }

    const displayValue = (value) => {
        if (value === null || value === undefined || value === '') {
            return '—';
        }

        return value;
    };

    const details = [
        ['Patient Name', billing.patientName],
        ['Billing Amount', billing.billingAmount],
        ['Billing Date', billing.billingDate],
        ['Billing Description', billing.billingDescription],
        ['Billing Status', billing.billingStatus],
        ['Payment Method', billing.paymentMethod],
        ['Insurance Provider', billing.insuranceProvider],
        ['Insurance Policy Number', billing.insurancePolicyNumber],
        ['Insurance Coverage Amount', billing.insuranceCoverageAmount]
    ];

    return (
        <section aria-labelledby="billing-details-heading">
            <h2 id="billing-details-heading">Billing Details</h2>
            <dl>
                {details.map(([label, value]) => (
                    <React.Fragment key={label}>
                        <dt>{label}</dt>
                        <dd>{displayValue(value)}</dd>
                    </React.Fragment>
                ))}
            </dl>
        </section>
    );
};

export default BillingDetails;
