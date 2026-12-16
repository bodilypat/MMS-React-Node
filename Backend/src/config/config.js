/*
 * Application Configuration
 * Medical Management System
 * src/config/config.js
 */

require('dotenv').config();

const toBoolean = (value, defaultValue = false) => {
  if (value === undefined) return defaultValue;
  return ['true', '1', 'yes'].includes(String(value).toLowerCase());
};

const config = {
  env: process.env.NODE_ENV || 'development',
  server: {
    host: process.env.HOST || '0.0.0.0',
    port: Number(process.env.PORT) || 5000,
  },
  database: {
    uri: process.env.MONGODB_URI || process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/mms',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'change-this-secret-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  cors: {
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim()) : '*',
    credentials: toBoolean(process.env.CORS_CREDENTIALS, true),
  },
  upload: {
    directory: process.env.UPLOAD_DIR || 'uploads',
    maxFileSize: Number(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024,
  },
};

module.exports = config;

