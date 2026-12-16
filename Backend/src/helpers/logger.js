/*
 * Shared logging utility.
 * backend/src/helpers/logger.js
 */

const levels = { debug: 10, info: 20, warn: 30, error: 40 };
const configuredLevel = (process.env.LOG_LEVEL || 'info').toLowerCase();
const minimumLevel = levels[configuredLevel] || levels.info;

function formatValue(value) {
    if (value instanceof Error) {
        return value.stack || `${value.name}: ${value.message}`;
    }

    if (typeof value === 'string') {
        return value;
    }

    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
}

function log(level, ...values) {
    if (levels[level] < minimumLevel) {
        return;
    }

    const message = values.map(formatValue).join(' ');
    const output = `[${new Date().toISOString()}] ${level.toUpperCase()}: ${message}`;
    const write = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
    write(output);
}

export const debug = (...values) => log('debug', ...values);
export const info = (...values) => log('info', ...values);
export const warn = (...values) => log('warn', ...values);
export const error = (...values) => log('error', ...values);