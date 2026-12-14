/* 
    useMedicalRecord hook for managing medical record state and logic.
 */
import { useState } from 'react';

const useMedicalRecord = () => {
    const [records, setRecords] = useState([]);

    const addRecord = (record) => {
        setRecords([...records, record]);
    };

    const updateRecord = (index, updatedRecord) => {
        const newRecords = [...records];
        newRecords[index] = updatedRecord;
        setRecords(newRecords);
    };

    const deleteRecord = (index) => {
        const newRecords = records.filter((_, i) => i !== index);
        setRecords(newRecords);
    };

    return {
        records,
        addRecord,
        updateRecord,
        deleteRecord,
    };
};

export default useMedicalRecord;
