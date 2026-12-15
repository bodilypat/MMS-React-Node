/* 
 BillingForm.jsx
 This file contains the React component for the billing form.
 */
import { useState } from 'react';
const BillingForm = () => {
    const [formData, setFormData] = useState({
        patientName: '',
        billingAmount: '',
        billingDate: '',
        billingDescription: '',
        billingStatus: '',
        paymentMethod: '',
        insuranceProvider: '',
        insurancePolicyNumber: '',
        insuranceCoverageAmount: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((previousFormData) => ({
            ...previousFormData,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Patient Name
                <input name="patientName" value={formData.patientName} onChange={handleChange} required />
            </label>
            <label>
                Billing Amount
                <input type="number" name="billingAmount" value={formData.billingAmount} onChange={handleChange} min="0" step="0.01" required />
            </label>
            <label>
                Billing Date
                <input type="date" name="billingDate" value={formData.billingDate} onChange={handleChange} required />
            </label>
            <label>
                Billing Description
                <textarea name="billingDescription" value={formData.billingDescription} onChange={handleChange} />
            </label>
            <label>
                Billing Status
                <select name="billingStatus" value={formData.billingStatus} onChange={handleChange} required>
                    <option value="">Select status</option>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Overdue">Overdue</option>
                </select>
            </label>
            <label>
                Payment Method
                <input name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} />
            </label>
            <label>
                Insurance Provider
                <input name="insuranceProvider" value={formData.insuranceProvider} onChange={handleChange} />
            </label>
            <label>
                Insurance Policy Number
                <input name="insurancePolicyNumber" value={formData.insurancePolicyNumber} onChange={handleChange} />
            </label>
            <label>
                Insurance Coverage Amount
                <input type="number" name="insuranceCoverageAmount" value={formData.insuranceCoverageAmount} onChange={handleChange} min="0" step="0.01" />
            </label>
            <button type="submit">Submit Billing</button>
        </form>
    );
};

export default BillingForm;

    

