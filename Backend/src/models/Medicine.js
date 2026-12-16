/* Mongoose model for medicine catalog records. */
import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Medicine name is required'],
            trim: true,
            maxlength: [200, 'Medicine name cannot exceed 200 characters'],
        },
        genericName: { type: String, trim: true, default: '' },
        brand: { type: String, trim: true, default: '' },
        category: { type: String, trim: true, default: '' },
        dosageForm: { type: String, trim: true, default: '' },
        strength: { type: String, trim: true, default: '' },
        manufacturer: { type: String, trim: true, default: '' },
        description: { type: String, trim: true, default: '' },
        isActive: { type: Boolean, default: true },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

medicineSchema.index({ name: 1, brand: 1 });
medicineSchema.index({ category: 1, isActive: 1 });
medicineSchema.index({ name: 'text', genericName: 'text', brand: 'text' });

export default mongoose.models.Medicine || mongoose.model('Medicine', medicineSchema);
