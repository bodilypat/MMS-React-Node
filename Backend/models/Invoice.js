/* 
    Patient invoices; execute database queries and manage records.
    backend/src/models/Invoice.js 
*/

const mongoose = require('mongoose');

const invoiceItemSchema = new mongoose.Schema(
    {
        description: { type: String, required: true, trim: true },
        quantity: { type: Number, required: true, min: 1 },
        unitPrice: { type: Number, required: true, min: 0 },
        amount: { type: Number, required: true, min: 0 },
    },
    { _id: false }
);

const invoiceSchema = new mongoose.Schema(
    {
        invoiceNumber: { type: String, required: true, unique: true, trim: true },
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        items: {
            type: [invoiceItemSchema],
            required: true,
            validate: [(items) => items.length > 0, 'An invoice must contain at least one item'],
        },
        subtotal: { type: Number, required: true, min: 0 },
        tax: { type: Number, default: 0, min: 0 },
        total: { type: Number, required: true, min: 0 },
        status: {
            type: String,
            enum: ['pending', 'paid', 'overdue', 'cancelled'],
            default: 'pending',
            index: true,
        },
        issuedAt: { type: Date, default: Date.now },
        dueAt: { type: Date },
        paidAt: { type: Date },
        notes: { type: String, trim: true },
    },
    { timestamps: true }
);

invoiceSchema.pre('validate', function calculateAmounts() {
    if (this.items?.length) {
        this.items.forEach((item) => {
            item.amount = Math.round(item.quantity * item.unitPrice * 100) / 100;
        });
        this.subtotal = Math.round(this.items.reduce((sum, item) => sum + item.amount, 0) * 100) / 100;
        this.total = Math.round((this.subtotal + this.tax) * 100) / 100;
    }
    if (this.status === 'paid' && !this.paidAt) this.paidAt = new Date();
});

invoiceSchema.index({ patient: 1, issuedAt: -1 });

module.exports = mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);