/**
 * useLaboratory.js
 * Custom React hook for managing laboratory data with CRUD operations and state management.
 */
import { useState } from 'react';


/**
 * Custom hook to manage laboratory data.
 * @returns {object} Laboratory state and CRUD functions
 */
const useLaboratory = () => {
    const [laboratories, setLaboratories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Add a new laboratory.
     * @param {object} lab - Laboratory object to add
     */
    const addLaboratory = (lab) => {
        setLaboratories((currentLabs) => [...currentLabs, lab]);
    };

    /**
     * Remove a laboratory by id.
     * @param {string|number} id - Laboratory id to remove
     */
    const removeLaboratory = (id) => {
        setLaboratories((currentLabs) => currentLabs.filter((lab) => lab.id !== id));
    };

    /**
     * Edit a laboratory by id.
     * @param {string|number} id - Laboratory id to edit
     * @param {object} updatedLab - Updated laboratory data
     */
    const editLaboratory = (id, updatedLab) => {
        setLaboratories((currentLabs) =>
            currentLabs.map((lab) => (lab.id === id ? { ...lab, ...updatedLab } : lab))
        );
    };

    /**
     * Reset laboratories to initial state.
     */
    const resetLaboratories = () => {
        setLaboratories([]);
        setError(null);
        setLoading(false);
    };

    return {
        laboratories,
        loading,
        error,
        addLaboratory,
        removeLaboratory,
        editLaboratory,
        resetLaboratories,
        setLoading,
        setError
    };
};

export default useLaboratory;
