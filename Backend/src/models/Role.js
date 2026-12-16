/* 
    Execute database queries and manage records.
    User rols 
    backend/src/models/Role.js 
*/

const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Role name is required'],
            unique: true,
            trim: true,
            lowercase: true,
            minlength: 2,
            maxlength: 50,
        },
        permissions: {
            type: [String],
            default: [],
        },
        description: {
            type: String,
            trim: true,
            maxlength: 255,
            default: '',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

roleSchema.index({ name: 1 }, { unique: true });

module.exports = mongoose.models.Role || mongoose.model('Role', roleSchema);