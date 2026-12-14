/* 
    Custom hook for managing pharmacy-related data.
 */
import { useState, useEffect } from 'react';

const usePharmacy = () => {
    const [pharmacies, setPharmacies] = useState([]);

    useEffect(() => {
        // Fetch pharmacy data from an API or other source
        const fetchPharmacies = async () => {
            try {
                const response = await fetch('/api/pharmacies');
                const data = await response.json();
                setPharmacies(data);
            } catch (error) {
                console.error('Error fetching pharmacies:', error);
            }
        };

        fetchPharmacies();
    }, []);

    return pharmacies;
};

export default usePharmacy;

