/* Activity and access auditing model. */

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => sequelize.define('AuditLog', {
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.BIGINT,
        allowNull: true,
        field: 'user_id',
    },
    action: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    resource: {
        type: DataTypes.STRING(150),
        allowNull: true,
    },
    resourceId: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: 'resource_id',
    },
    ipAddress: {
        type: DataTypes.STRING(45),
        allowNull: true,
        field: 'ip_address',
    },
    userAgent: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'user_agent',
    },
    details: {
        type: DataTypes.JSON,
        allowNull: true,
    },
    success: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
}, {
    tableName: 'audit_logs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        { fields: ['user_id', 'created_at'] },
        { fields: ['action', 'created_at'] },
    ],
});