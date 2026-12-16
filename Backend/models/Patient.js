const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, required: true, trim: true },
        dateOfBirth: { type: Date, required: true },
        gender: {
            type: String,
            enum: ['female', 'male', 'non-binary', 'other', 'prefer-not-to-say'],
        },
        phone: { type: String, trim: true },
        email: { type: String, trim: true, lowercase: true },
        address: { type: String, trim: true },
        bloodGroup: {
            type: String,
            enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        },
        medicalHistory: [
            {
                condition: { type: String, trim: true },
                notes: { type: String, trim: true },
                recordedAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
