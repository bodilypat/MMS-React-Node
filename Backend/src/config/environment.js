/* Environment Configuration
 * Medical Management System
 * src/config/environment.js
 */

const toPositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const env = process.env.NODE_ENV || 'development';

const environment = {
  env,
  isDevelopment: env === 'development',
  isTest: env === 'test',
  isProduction: env === 'production',

  server: {
    port: toPositiveInteger(process.env.PORT, 5000),
  },

  database: {
    url: process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mms',
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: process.env.CORS_CREDENTIALS !== 'false',
  },

  logging: {
    level: process.env.LOG_LEVEL || (env === 'production' ? 'info' : 'debug'),
  },
};

module.exports = environment;

