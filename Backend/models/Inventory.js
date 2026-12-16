/* 
    Stock management database model.
    Execute database queries and manage records.
*/

const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        batchNumber: {
            type: String,
            trim: true,
            default: '',
        },
        quantity: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },
        unit: {
            type: String,
            trim: true,
            default: 'units',
        },
        unitPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        reorderLevel: {
            type: Number,
            min: 0,
            default: 0,
        },
        expiryDate: {
            type: Date,
            default: null,
        },
        supplier: {
            type: String,
            trim: true,
            default: '',
        },
    },
    { timestamps: true }
);

inventorySchema.index({ name: 1 });
inventorySchema.index({ category: 1 });

inventorySchema.virtual('isLowStock').get(function () {
    return this.quantity <= this.reorderLevel;
});

// Apply stock changes atomically and prevent the quantity from becoming negative.
inventorySchema.statics.adjustStock = async function (id, amount) {
    if (!Number.isFinite(amount) || amount === 0) {
        throw new TypeError('Stock adjustment must be a non-zero number.');
    }

    const filter = { _id: id };
    if (amount < 0) filter.quantity = { $gte: Math.abs(amount) };

    const item = await this.findOneAndUpdate(
        filter,
        { $inc: { quantity: amount } },
        { new: true, runValidators: true }
    );

    if (!item) {
        throw new Error('Inventory item not found or insufficient stock.');
    }

    return item;
};

module.exports = mongoose.models.Inventory || mongoose.model('Inventory', inventorySchema);
