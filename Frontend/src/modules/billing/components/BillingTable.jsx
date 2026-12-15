/*
 BillingTable.jsx
 This file contains the React component for displaying the billing table.
 */
import React from 'react';

const BillingTable = ({ billingData = [] }) => {
    return (
        <table aria-label="Billing records">
            <thead>
                <tr>
                    <th scope="col">Patient Name</th>
                    <th scope="col">Billing Amount</th>
                    <th scope="col">Billing Date</th>
                    <th scope="col">Billing Description</th>
                    <th scope="col">Billing Status</th>
                    <th scope="col">Payment Method</th>
                    <th scope="col">Insurance Provider</th>
                    <th scope="col">Insurance Policy Number</th>
                    <th scope="col">Insurance Coverage Amount</th>
                </tr>
            </thead>
            <tbody>
                {billingData.length === 0 ? (
                    <tr>
                        <td colSpan="9" style={{ textAlign: 'center' }}>
                            No billing records found
                        </td>
                    </tr>
                ) : (
                    billingData.map((billing, index) => (
                        <tr key={billing.id ?? billing._id ?? index}>
                            <td>{billing.patientName}</td>
                            <td>{billing.billingAmount}</td>
                            <td>{billing.billingDate}</td>
                            <td>{billing.billingDescription}</td>
                            <td>{billing.billingStatus}</td>
                            <td>{billing.paymentMethod}</td>
                            <td>{billing.insuranceProvider}</td>
                            <td>{billing.insurancePolicyNumber}</td>
                            <td>{billing.insuranceCoverageAmount}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );
};

export default BillingTable;
