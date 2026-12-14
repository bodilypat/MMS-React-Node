/* 
    Custom hook for managing prescription state and actions.
 */
import { useState } from 'react';

const usePrescription = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const addPrescription = (prescription) => {
        setPrescriptions([...prescriptions, prescription]);
    };

    const removePrescription = (index) => {
        setPrescriptions(prescriptions.filter((_, i) => i !== index));
    };

    const updatePrescription = (index, updatedPrescription) => {
        setPrescriptions(prescriptions.map((prescription, i) => i === index ? updatedPrescription : prescription));
    };

    
    const getPrescription = (index) => {
        return prescriptions[index];
    };

    const clearPrescriptions = () => {
        setPrescriptions([]);
    };

    // Return all the functions and state variables for use in components
    return {
        prescriptions,
        addPrescription,
        removePrescription,
        updatePrescription,
        getPrescription,
        clearPrescriptions, 
    };
};

export default usePrescription;

