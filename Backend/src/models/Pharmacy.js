/* 
    Execute database queries and manage records.
    Dispensing records 
    backend/src/models/Pharmacy.js
 */

const mongoose = require('mongoose');

const dispensingRecordSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        medication: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Medication',
            required: true,
            index: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        dosage: {
            type: String,
            trim: true,
            required: true,
        },
        dispensedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        dispensedAt: {
            type: Date,
            default: Date.now,
            required: true,
        },
        notes: {
            type: String,
            trim: true,
            default: '',
        },
    },
    { timestamps: true }
);

dispensingRecordSchema.index({ patient: 1, dispensedAt: -1 });

module.exports = mongoose.model('DispensingRecord', dispensingRecordSchema);