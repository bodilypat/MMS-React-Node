/* 
    Prescription records and database queries.
    Prescription records
    backend/src/models/Prescription.js 
*/

const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Doctor',
            required: true,
            index: true,
        },
        medications: [
            {
                name: { type: String, required: true, trim: true },
                dosage: { type: String, required: true, trim: true },
                frequency: { type: String, required: true, trim: true },
                duration: { type: String, trim: true },
                instructions: { type: String, trim: true },
            },
        ],
        diagnosis: { type: String, trim: true },
        notes: { type: String, trim: true },
        prescribedAt: { type: Date, default: Date.now },
        status: {
            type: String,
            enum: ['active', 'completed', 'cancelled'],
            default: 'active',
        },
    },
    { timestamps: true }
);

prescriptionSchema.index({ patient: 1, prescribedAt: -1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);
