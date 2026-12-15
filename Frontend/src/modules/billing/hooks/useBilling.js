/*
 * useBilling.js
 * Custom hook for managing billing data.
 */
import { useState } from 'react';

const useBilling = (initialData = []) => {
    const [billingData, setBillingData] = useState(() =>
        Array.isArray(initialData) ? initialData : []
    );

    return [billingData, setBillingData];
};

export default useBilling;
