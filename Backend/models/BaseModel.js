/*
    Reusable class provides common database operations.
    backend/src/models/BaseModel.js
*/

const db = require('../config/db');

class BaseModel {
    constructor(tableName) {
        if (!tableName || !/^[a-zA-Z0_][a-zA-Z0-9_]*$/.test(tableName)) {
            throw new Error('A valid table name is required');
        }

        this.tableName = tableName;
        this.database = db;
    }

    async findAll() {
        const [rows] = await this.database.query(`SELECT * FROM \`${this.tableName}\``);
        return rows;
    }

    async findById(id) {
        const [rows] = await this.database.execute(
            `SELECT * FROM \`${this.tableName}\` WHERE id = ? LIMIT 1`,
            [id]
        );

        return rows[0] || null;
    }

    async create(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('Data to insert must be an object');
        }

        const columns = Object.keys(data);
        if (columns.length === 0) {
            throw new Error('No data provided to insert');
        }

        const values = Object.values(data);
        const columnSql = columns.map((column) => `\`${column}\``).join(', ');
        const placeholders = columns.map(() => '?').join(', ');

        const [result] = await this.database.execute(
            `INSERT INTO \`${this.tableName}\` (${columnSql}) VALUES (${placeholders})`,
            values
        );

        return this.findById(result.insertId);
    }

    async update(id, data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('Data to update must be an object');
        }

        const columns = Object.keys(data);
        if (columns.length === 0) {
            throw new Error('No data provided to update');
        }

        const values = Object.values(data);
        const assignments = columns.map((column) => `\`${column}\` = ?`).join(', ');

        const [result] = await this.database.execute(
            `UPDATE \`${this.tableName}\` SET ${assignments} WHERE id = ?`,
            [...values, id]
        );

        if (result.affectedRows === 0) {
            return null;
        }

        return this.findById(id);
    }

    async delete(id) {
        const [result] = await this.database.execute(
            `DELETE FROM \`${this.tableName}\` WHERE id = ?`,
            [id]
        );

        return result.affectedRows > 0;
    }
}

module.exports = BaseModel;

