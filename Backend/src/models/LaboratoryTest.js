/* 
    Execute database queries and manage records.
    Available lab tests
    backend/src/models/LaboratoryTest.js 
*/

const mongoose = require('mongoose');

const laboratoryTestSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            trim: true,
            default: '',
        },
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        preparationInstructions: {
            type: String,
            trim: true,
            default: '',
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

laboratoryTestSchema.index({ name: 1 });

module.exports = mongoose.model('LaboratoryTest', laboratoryTestSchema);
