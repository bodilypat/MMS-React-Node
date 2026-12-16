/* 
    Medical Management System
    Execute database queries and manage records.
    backend/src/models/Doctor.js 
 */

const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        specialization: {
            type: String,
            required: true,
            trim: true,
        },
        qualification: {
            type: String,
            trim: true,
        },
        experience: {
            type: Number,
            min: 0,
            default: 0,
        },
        consultationFee: {
            type: Number,
            min: 0,
            default: 0,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
