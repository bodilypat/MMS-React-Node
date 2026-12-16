/* 
    Execute database queries and manage records.
    Payment transaction 
    backend/src/models/Payment.js 
*/

const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
        },
        appointment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Appointment',
            required: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        currency: {
            type: String,
            default: 'USD',
            uppercase: true,
            trim: true,
        },
        method: {
            type: String,
            enum: ['cash', 'card', 'insurance', 'online'],
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            default: 'pending',
        },
        transactionId: {
            type: String,
            trim: true,
            sparse: true,
            unique: true,
        },
        paidAt: Date,
    },
    { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);