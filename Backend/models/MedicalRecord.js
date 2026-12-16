/* 
    Execute database queries and manage patient medical records.
    patient medical history
    backend/src/models/MedicalRecord.js 
 */

const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        recordedAt: {
            type: Date,
            default: Date.now,
            required: true,
        },
        chiefComplaint: {
            type: String,
            trim: true,
            maxlength: 1000,
        },
        symptoms: {
            type: [String],
            default: [],
        },
        diagnosis: {
            type: String,
            trim: true,
            maxlength: 2000,
        },
        treatment: {
            type: String,
            trim: true,
            maxlength: 5000,
        },
        medications: {
            type: [
                {
                    name: { type: String, trim: true, required: true },
                    dosage: { type: String, trim: true },
                    instructions: { type: String, trim: true },
                },
            ],
            default: [],
        },
        notes: {
            type: String,
            trim: true,
            maxlength: 10000,
        },
        recordedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    { timestamps: true }
);

medicalRecordSchema.index({ patient: 1, recordedAt: -1 });

medicalRecordSchema.statics.findForPatient = function (patientId) {
    return this.find({ patient: patientId }).sort({ recordedAt: -1 });
};

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
