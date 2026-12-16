/* 
    Execute database queries and manage records.
    Laboratory results 
    backend/src/models/LaboratoryResult.js 
*/

const mongoose = require('mongoose');

const laboratoryResultSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        testName: { type: String, required: true, trim: true },
        result: { type: String, required: true, trim: true },
        unit: { type: String, trim: true },
        referenceRange: { type: String, trim: true },
        notes: { type: String, trim: true },
        status: {
            type: String,
            enum: ['pending', 'completed', 'cancelled'],
            default: 'pending',
        },
        performedAt: { type: Date },
    },
    { timestamps: true }
);

module.exports = mongoose.model('LaboratoryResult', laboratoryResultSchema);
