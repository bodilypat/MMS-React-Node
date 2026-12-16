/* 
    Execute database queries and manage patient laboratory test orders.
    Patient test orders 
    backend/src/models/LaboratoryOrder.js 
*/

const mongoose = require('mongoose');

const laboratoryTestSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        code: { type: String, trim: true },
        specimen: { type: String, trim: true },
        status: {
            type: String,
            enum: ['ordered', 'collected', 'in-progress', 'completed', 'cancelled'],
            default: 'ordered',
        },
        result: { type: String, trim: true },
        referenceRange: { type: String, trim: true },
    },
    { _id: true }
);

const laboratoryOrderSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
            index: true,
        },
        orderedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        tests: {
            type: [laboratoryTestSchema],
            required: true,
            validate: {
                validator: (tests) => Array.isArray(tests) && tests.length > 0,
                message: 'A laboratory order must contain at least one test.',
            },
        },
        priority: {
            type: String,
            enum: ['routine', 'urgent', 'stat'],
            default: 'routine',
        },
        status: {
            type: String,
            enum: ['pending', 'in-progress', 'completed', 'cancelled'],
            default: 'pending',
            index: true,
        },
        notes: { type: String, trim: true },
        orderedAt: { type: Date, default: Date.now },
        completedAt: { type: Date },
    },
    { timestamps: true }
);

module.exports = mongoose.model('LaboratoryOrder', laboratoryOrderSchema);
